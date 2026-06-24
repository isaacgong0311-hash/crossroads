"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { useCouncil } from "@/hooks/useCouncil";
import { ACCENT_THEME } from "@/lib/constants";
import { ChatInput } from "@/components/chat/ChatInput";

export default function CouncilPage() {
  const router = useRouter();
  const { user, personas, ready } = useStore();
  const { columns, ask, anyLoading, askedOnce } = useCouncil(personas, user);
  const scrollRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [lastQuestion, setLastQuestion] = useState("");

  useEffect(() => {
    if (ready && (!user || personas.length === 0)) router.replace("/");
  }, [ready, user, personas.length, router]);

  useEffect(() => {
    for (const id of Object.keys(columns)) {
      const el = scrollRefs.current[id];
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [columns]);

  if (!ready || !user || personas.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center text-text-muted">
        Gathering your futures…
      </main>
    );
  }

  function handleAsk(text: string) {
    setLastQuestion(text);
    ask(text);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6">
      <header className="animate-fade-in flex items-center justify-between gap-4">
        <button
          onClick={() => router.push("/selves")}
          className="text-sm text-text-muted hover:text-text-secondary"
        >
          ← my selves
        </button>
        <div className="text-center">
          <h1 className="font-display text-2xl font-semibold text-text-primary sm:text-3xl">
            The Council
          </h1>
          <p className="text-xs text-text-muted">
            Ask once. Hear all three futures answer at the same time.
          </p>
        </div>
        <button
          onClick={() => router.push("/reflection")}
          className="text-sm text-text-muted hover:text-text-secondary"
        >
          letter →
        </button>
      </header>

      {lastQuestion && (
        <div className="animate-fade-in mt-5 flex justify-center">
          <p className="rounded-card border border-ink-400 bg-ink-600/80 px-5 py-2.5 text-center text-text-primary">
            <span className="text-text-muted">You asked:</span> {lastQuestion}
          </p>
        </div>
      )}

      <div className="mt-6 grid flex-1 gap-4 md:grid-cols-3">
        {personas.map((p, i) => {
          const theme = ACCENT_THEME[p.accent];
          const col = columns[p.id] ?? { messages: [], loading: false };
          const assistantMessages = col.messages.filter((m) => m.role === "assistant");
          const latest = assistantMessages[assistantMessages.length - 1];

          return (
            <section
              key={p.id}
              className={`flex min-h-[360px] flex-col overflow-hidden border-t-2 ${theme.border} border-x border-b border-x-ink-400 border-b-ink-400 bg-ink-600/50`}
            >
              <div className={`flex items-center gap-3 border-b border-ink-400 px-4 py-3`}>
                <span className={`font-display text-3xl italic leading-none ${theme.text}`} aria-hidden="true">
                  {["I", "II", "III", "IV", "V"][i] ?? i + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display font-semibold text-text-primary">
                    {p.name}, {p.age}
                  </p>
                  <p className={`kicker truncate text-xs ${theme.text}`}>{p.pathLabel}</p>
                </div>
              </div>

              <div
                ref={(el) => {
                  scrollRefs.current[p.id] = el;
                }}
                className="flex-1 overflow-y-auto px-4 py-4"
                aria-live="polite"
              >
                {!askedOnce && (
                  <p className="text-sm leading-relaxed text-text-muted">{p.openingLine}</p>
                )}
                {latest && (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                    {latest.content || (
                      <span className="inline-flex gap-1 align-middle">
                        <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-text-muted" />
                        <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-text-muted" />
                        <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-text-muted" />
                      </span>
                    )}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-4 -mx-4 sm:-mx-6">
        <ChatInput
          onSend={handleAsk}
          isLoading={anyLoading}
          placeholder="Ask all three at once…"
        />
      </div>
    </main>
  );
}
