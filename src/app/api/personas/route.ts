import { NextRequest, NextResponse } from "next/server";
import { generateJSON, getApiKey } from "@/lib/llm";
import { personaGenSystem, personaGenPrompt } from "@/lib/prompts";
import { ACCENTS, YEARS_AHEAD } from "@/lib/constants";
import { Persona, UserContext } from "@/types";

export const runtime = "nodejs";
export const maxDuration = 60;

function clean(s: unknown, fallback = ""): string {
  return typeof s === "string" ? s.trim() : fallback;
}

export async function POST(req: NextRequest) {
  if (!getApiKey()) {
    return NextResponse.json(
      { error: "The app is missing its AI key. Add GROQ_API_KEY to .env.local." },
      { status: 500 }
    );
  }

  try {
    const body = (await req.json()) as Partial<UserContext>;
    const name = clean(body.name) || "you";
    const age = Number(body.age) || 16;
    const crossroad = clean(body.crossroad);
    const passions = clean(body.passions);

    if (!crossroad || !passions) {
      return NextResponse.json(
        { error: "Please share your crossroad and what you care about." },
        { status: 400 }
      );
    }

    const ctx: UserContext = { name, age, crossroad, passions };
    const raw = await generateJSON(personaGenSystem(), personaGenPrompt(ctx));

    let parsed: { personas?: unknown[] };
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { error: "The futures came back blurry. Please try again." },
        { status: 502 }
      );
    }

    const list = Array.isArray(parsed.personas) ? parsed.personas.slice(0, 3) : [];
    if (list.length < 3) {
      return NextResponse.json(
        { error: "Could not glimpse all three futures. Please try again." },
        { status: 502 }
      );
    }

    const personas: Persona[] = list.map((p, i) => {
      const item = p as Record<string, unknown>;
      return {
        id: `self-${i + 1}`,
        accent: ACCENTS[i],
        pathLabel: clean(item.pathLabel, "A Path"),
        name: clean(item.name, name),
        age: Number(item.age) || age + YEARS_AHEAD,
        headline: clean(item.headline),
        pivotalChoice: clean(item.pivotalChoice),
        backstory: clean(item.backstory),
        emoji: clean(item.emoji, "✨"),
        openingLine: clean(item.openingLine, "Hey. It's me — you, later."),
      };
    });

    return NextResponse.json({ personas });
  } catch (err) {
    console.error("PERSONAS_ERROR:", (err as Error)?.message);
    return NextResponse.json(
      { error: "Something went wrong reaching your futures. Please try again." },
      { status: 500 }
    );
  }
}
