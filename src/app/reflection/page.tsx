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
        <p className="kicker text-sm text-text-muted">from your three futures</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-text-primary sm:text-5xl">
          A letter from <span className="ink-accent">all of you</span>
        </h1>
        <div className="mx-auto mt-5 flex w-fit items-center gap-3 text-path-amber" aria-hidden="true">
          <span className="h-px w-8 bg-path-amber/50" />
          <span className="font-display text-sm italic tracking-widest">I · II · III</span>
          <span className="h-px w-8 bg-path-amber/50" />
        </div>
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
          <div className="border-y border-ink-400 bg-ink-600/40 px-2 py-9 sm:px-8">
            <p className="dropcap font-serif text-lg leading-[1.8] text-text-primary whitespace-pre-wrap">
              {data.letter}
            </p>
            <p className="mt-6 text-right font-display text-lg italic text-path-amber">— all of us</p>
          </div>

          {data.steps.length > 0 && (
            <section className="mt-10">
              <h2 className="kicker text-sm text-text-muted">three things you could do this week</h2>
              <ul className="mt-5 divide-y divide-ink-400 border-y border-ink-400">
                {data.steps.map((step, i) => {
                  const inks = ["text-path-amber", "text-path-teal", "text-path-rose"];
                  return (
                    <li key={i} className="flex items-baseline gap-4 py-4">
                      <span className={`font-display text-2xl italic leading-none ${inks[i % 3]}`}>
                        {["I", "II", "III", "IV", "V"][i] ?? i + 1}
                      </span>
                      <span className="text-text-primary">{step}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {data.closing && (
            <p className="mx-auto mt-12 max-w-lg text-center font-display text-2xl italic text-text-primary text-balance">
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
