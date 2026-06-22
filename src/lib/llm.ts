import Groq from "groq-sdk";
import { MODEL } from "./constants";

export function getApiKey(): string | undefined {
  return process.env.GROQ_API_KEY;
}

function client(): Groq {
  const key = getApiKey();
  if (!key) throw new Error("Missing GROQ_API_KEY environment variable");
  return new Groq({ apiKey: key });
}

export type ChatRole = "system" | "user" | "assistant";
export interface LLMMessage {
  role: ChatRole;
  content: string;
}

// One-shot JSON generation (persona generation + reflection).
export async function generateJSON(
  system: string,
  prompt: string
): Promise<string> {
  const res = await client().chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: system },
      { role: "user", content: prompt },
    ],
    temperature: 1.0,
    max_tokens: 2048,
    response_format: { type: "json_object" },
  });
  return res.choices[0]?.message?.content ?? "";
}

// Streaming chat (talking to a future self).
export async function streamChat(
  system: string,
  history: LLMMessage[],
  maxTokens: number
) {
  return client().chat.completions.create({
    model: MODEL,
    messages: [{ role: "system", content: system }, ...history],
    temperature: 0.85,
    max_tokens: maxTokens,
    stream: true,
  });
}
