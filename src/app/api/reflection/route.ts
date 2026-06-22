import { NextRequest, NextResponse } from "next/server";
import { generateJSON, getApiKey } from "@/lib/llm";
import { reflectionSystem, reflectionPrompt } from "@/lib/prompts";
import { Persona, UserContext } from "@/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  if (!getApiKey()) {
    return NextResponse.json({ error: "Missing AI key." }, { status: 500 });
  }

  try {
    const { user, personas } = (await req.json()) as {
      user: UserContext;
      personas: Persona[];
    };

    if (!user || !Array.isArray(personas) || personas.length === 0) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const raw = await generateJSON(reflectionSystem(), reflectionPrompt(user, personas));

    let parsed: { letter?: string; steps?: unknown[]; closing?: string };
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { error: "The letter smudged. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      letter: typeof parsed.letter === "string" ? parsed.letter : "",
      steps: Array.isArray(parsed.steps)
        ? parsed.steps.filter((s): s is string => typeof s === "string").slice(0, 3)
        : [],
      closing: typeof parsed.closing === "string" ? parsed.closing : "",
    });
  } catch (err) {
    console.error("REFLECTION_ERROR:", (err as Error)?.message);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
