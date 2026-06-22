export type Accent = "amber" | "teal" | "rose";

export interface UserContext {
  name: string;
  age: number;
  crossroad: string; // the decision or question they're wrestling with
  passions: string; // what they care about / are drawn to
}

export interface Persona {
  id: string;
  accent: Accent;
  pathLabel: string; // e.g. "The Builder"
  name: string; // future first name (same as user)
  age: number; // user age + 10
  headline: string; // one-line identity
  pivotalChoice: string; // the choice that led here
  backstory: string; // 2-4 sentences of the life this self lived
  emoji: string;
  openingLine: string; // first thing they say when you start talking
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export type VoiceStatus = "idle" | "listening" | "processing" | "error";
export type TtsStatus = "idle" | "speaking";
