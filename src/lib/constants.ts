import { Accent } from "@/types";

export const MODEL = "llama-3.3-70b-versatile";
export const MAX_TOKENS = 700;
export const MAX_MESSAGES = 16;

export const APP_NAME = "Crossroads";
export const APP_TAGLINE = "Meet who you could become.";

export const YEARS_AHEAD = 10;

// Fixed visual identity for each of the three paths.
export const ACCENTS: Accent[] = ["amber", "teal", "rose"];

export const ACCENT_THEME: Record<
  Accent,
  {
    text: string;
    bg: string;
    border: string;
    glow: string;
    gradient: string;
    ring: string;
    soft: string;
  }
> = {
  amber: {
    text: "text-path-amber",
    bg: "bg-path-amber",
    border: "border-path-amber",
    glow: "shadow-glow-amber",
    gradient: "bg-amber-gradient",
    ring: "ring-path-amber",
    soft: "bg-path-amber/10",
  },
  teal: {
    text: "text-path-teal",
    bg: "bg-path-teal",
    border: "border-path-teal",
    glow: "shadow-glow-teal",
    gradient: "bg-teal-gradient",
    ring: "ring-path-teal",
    soft: "bg-path-teal/10",
  },
  rose: {
    text: "text-path-rose",
    bg: "bg-path-rose",
    border: "border-path-rose",
    glow: "shadow-glow-rose",
    gradient: "bg-rose-gradient",
    ring: "ring-path-rose",
    soft: "bg-path-rose/10",
  },
};

export const STORAGE_KEY = "crossroads-session-v1";
