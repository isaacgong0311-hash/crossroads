"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { PersonaCard } from "@/components/selves/PersonaCard";
import { BigButton } from "@/components/ui/BigButton";

export default function SelvesPage() {
  const router = useRouter();
  const { user, personas, ready } = useStore();

  useEffect(() => {
    if (ready && (!user || personas.length === 0)) router.replace("/");
  }, [ready, user, personas.length, router]);

  if (!ready || !user || personas.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center text-text-muted">
        Loading your futures…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="animate-fade-in text-center">
        <Link href="/" className="text-sm text-text-muted hover:text-text-secondary">
          ← start over
        </Link>
        <p className="kicker mt-6 text-sm text-text-muted">three roads from here</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-text-primary sm:text-5xl text-balance">
          Three futures, <span className="ink-accent">{user.name}</span>.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-text-secondary text-balance">
          Each one is you in {personas[0].age - user.age} years, shaped by a different choice you
          could make about <span className="text-text-primary">“{user.crossroad}”</span>. Step into
          a conversation with whichever one calls to you.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {personas.map((p, i) => (
          <PersonaCard key={p.id} persona={p} index={i} />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <button
          onClick={() => router.push("/council")}
          className="group inline-flex items-center gap-2 border-b border-path-amber/40 pb-0.5 text-sm text-path-amber transition hover:border-path-amber"
        >
          <span className="kicker">ask all three at once</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </button>

        <div className="mt-2 flex flex-col items-center gap-3">
          <p className="text-sm text-text-muted">Talked to a few of them?</p>
          <BigButton variant="secondary" onClick={() => router.push("/reflection")}>
            Read the letter from all of you
          </BigButton>
        </div>
      </div>
    </main>
  );
}
