"use client";

import { useRouter } from "next/navigation";
import { Persona } from "@/types";
import { ACCENT_THEME } from "@/lib/constants";

export function PersonaCard({ persona, index }: { persona: Persona; index: number }) {
  const router = useRouter();
  const theme = ACCENT_THEME[persona.accent];

  return (
    <button
      onClick={() => router.push(`/talk/${persona.id}`)}
      style={{ animationDelay: `${index * 0.12}s` }}
      className={`group animate-slide-up flex h-full w-full flex-col rounded-card border ${theme.border} bg-ink-600 p-6 text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:${theme.glow} focus-visible:outline-none focus-visible:shadow-focus`}
    >
      {/* Accent header */}
      <div className="flex items-center justify-between">
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${theme.soft} border ${theme.border} text-3xl`} aria-hidden="true">
          {persona.emoji}
        </div>
        <span className={`rounded-pill ${theme.soft} px-3 py-1 text-xs font-semibold uppercase tracking-wide ${theme.text}`}>
          {persona.pathLabel}
        </span>
      </div>

      <h2 className="mt-5 text-xl font-bold text-text-primary">
        {persona.name}, {persona.age}
      </h2>
      <p className={`mt-1 text-sm font-medium ${theme.text}`}>{persona.headline}</p>

      <div className="mt-4 space-y-3 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wide text-text-muted">The choice that led here</p>
          <p className="mt-0.5 text-text-secondary">{persona.pivotalChoice}</p>
        </div>
        <p className="leading-relaxed text-text-secondary line-clamp-4">{persona.backstory}</p>
      </div>

      <div className="mt-auto pt-6">
        <span className={`inline-flex items-center gap-2 text-sm font-semibold ${theme.text}`}>
          Talk to this self
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </button>
  );
}
