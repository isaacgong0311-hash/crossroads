"use client";

import { useRouter } from "next/navigation";
import { Persona } from "@/types";
import { ACCENT_THEME } from "@/lib/constants";

const ROMAN = ["I", "II", "III", "IV", "V"];

export function PersonaCard({ persona, index }: { persona: Persona; index: number }) {
  const router = useRouter();
  const theme = ACCENT_THEME[persona.accent];

  return (
    <button
      onClick={() => router.push(`/talk/${persona.id}`)}
      style={{ animationDelay: `${index * 0.12}s` }}
      className={`group animate-slide-up relative flex h-full w-full flex-col border-t-2 ${theme.border} border-x border-b border-x-ink-400 border-b-ink-400 bg-ink-600/70 p-7 text-left transition-all duration-200 hover:-translate-y-1 hover:bg-ink-600 focus-visible:outline-none focus-visible:shadow-focus`}
    >
      {/* Numeral + path label */}
      <div className="flex items-baseline justify-between">
        <span className={`font-display text-5xl italic leading-none ${theme.text}`} aria-hidden="true">
          {ROMAN[index] ?? index + 1}
        </span>
        <span className={`kicker text-xs ${theme.text}`}>{persona.pathLabel}</span>
      </div>

      <h2 className="mt-6 font-display text-2xl font-semibold text-text-primary">
        {persona.name}, {persona.age}
      </h2>
      <p className={`mt-1 font-display italic text-text-secondary`}>{persona.headline}</p>

      <hr className="rule my-5" />

      <div className="space-y-4 text-sm">
        <div>
          <p className="kicker text-xs text-text-muted">the choice that led here</p>
          <p className="mt-1 text-text-secondary">{persona.pivotalChoice}</p>
        </div>
        <p className="leading-relaxed text-text-secondary line-clamp-4">{persona.backstory}</p>
      </div>

      <div className="mt-auto pt-7">
        <span className={`inline-flex items-center gap-2 text-sm ${theme.text}`}>
          <span className="kicker">talk to this self</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </button>
  );
}
