"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { BigButton } from "@/components/ui/BigButton";

interface Reflection {
  letter: string;
  steps: string[];
  closing: string;
}

export default function ReflectionPage() {
  const router = useRouter();
  const { user, personas, ready, reset } = useStore();
  const [data, setData] = useState<Reflection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (ready && (!user || personas.length === 0)) router.replace("/");
  }, [ready, user, personas.length, router]);

  useEffect(() => {
    if (!ready || !user || personas.length === 0 || fetchedRef.current) return;
    fetchedRef.current = true;
    (async () => {
      try {
        const res = await fetch("/api/reflection", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user, personas }),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Something went wrong.");
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    })();
  }, [ready, user, personas]);

  function startOver() {
    reset();
    router.push("/");
  }

  if (!ready || !user) {
    return <main className="flex min-h-screen items-center justify-center text-text-muted">Loading…</main>;
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-14">
      <header className="animate-fade-in text-center">
        <div className="mx-auto mb-4 flex w-fit gap-2 text-3xl">
          <span>🜂</span>
        </div>
        <h1 className="text-3xl font-bold text-text-primary sm:text-4xl">A letter from all of you</h1>
        <p className="mt-2 text-sm text-text-muted">Written by your three futures, for you today.</p>
      </header>

      {!data && !error && (
        <div className="mt-12 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-4 animate-pulse rounded-pill bg-ink-600" style={{ width: `${90 - i * 12}%` }} />
          ))}
          <p className="pt-4 text-center text-sm text-text-muted">Gathering their words…</p>
        </div>
      )}

      {error && (
        <div className="mt-10 rounded-card border border-status-error/30 bg-status-error/10 p-6 text-center">
          <p className="text-status-error">{error}</p>
          <button onClick={() => location.reload()} className="mt-3 text-sm text-text-secondary underline">
            Try again
          </button>
        </div>
      )}

      {data && (
        <article className="mt-10 animate-slide-up">
          <div className="rounded-card border border-ink-400 bg-ink-600/80 p-7 shadow-card">
            <p className="font-serif text-lg leading-relaxed text-text-primary whitespace-pre-wrap">
              {data.letter}
            </p>
            <p className="mt-5 text-right font-serif italic text-text-secondary">— all of us</p>
          </div>

          {data.steps.length > 0 && (
            <section className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-text-muted">
                Three things you could do this week
              </h2>
              <ul className="mt-4 space-y-3">
                {data.steps.map((step, i) => {
                  const accents = ["bg-amber-gradient", "bg-teal-gradient", "bg-rose-gradient"];
                  return (
                    <li key={i} className="flex items-start gap-3 rounded-card border border-ink-400 bg-ink-600 p-4">
                      <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-pill text-sm font-bold text-white ${accents[i % 3]}`}>
                        {i + 1}
                      </span>
                      <span className="pt-1 text-text-primary">{step}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {data.closing && (
            <p className="mt-10 text-center text-xl font-display text-gradient text-balance">
              {data.closing}
            </p>
          )}

          <div className="mt-10 flex flex-col items-center gap-3">
            <BigButton variant="secondary" onClick={() => router.push("/selves")}>
              ← back to my selves
            </BigButton>
            <button onClick={startOver} className="text-sm text-text-muted underline hover:text-text-secondary">
              start a new crossroad
            </button>
          </div>
        </article>
      )}
    </main>
  );
}
