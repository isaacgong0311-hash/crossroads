import { NextRequest, NextResponse } from "next/server";
import { streamChat, getApiKey } from "@/lib/llm";
import { chatSystem } from "@/lib/prompts";
import { MAX_MESSAGES, MAX_TOKENS } from "@/lib/constants";
import { Message, Persona, UserContext } from "@/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  if (!getApiKey()) {
    return NextResponse.json(
      { error: "The app is missing its AI key." },
      { status: 500 }
    );
  }

  try {
    const { messages, persona, user } = (await req.json()) as {
      messages: Message[];
      persona: Persona;
      user: UserContext;
    };

    if (!Array.isArray(messages) || !persona || !user) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const trimmed = messages.slice(-MAX_MESSAGES);
    const history = trimmed.map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: m.content,
    }));

    const completion = await streamChat(chatSystem(persona, user), history, MAX_TOKENS);

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const text = chunk.choices[0]?.delta?.content ?? "";
            if (text) controller.enqueue(new TextEncoder().encode(text));
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("CHAT_ERROR:", (err as Error)?.message);
    return NextResponse.json(
      { error: "Your future self went quiet. Please try again." },
      { status: 500 }
    );
  }
}
