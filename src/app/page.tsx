"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { BigButton } from "@/components/ui/BigButton";
import { APP_NAME } from "@/lib/constants";
import { UserContext } from "@/types";

const LOADING_LINES = [
  "Standing at your crossroads…",
  "Following three paths into the future…",
  "Letting ten years pass…",
  "Meeting who you could become…",
];

export default function HomePage() {
  const router = useRouter();
  const { setSession } = useStore();

  const [form, setForm] = useState<UserContext>({
    name: "",
    age: 16,
    crossroad: "",
    passions: "",
  });
  const [loading, setLoading] = useState(false);
  const [loadingLine, setLoadingLine] = useState(LOADING_LINES[0]);
  const [error, setError] = useState<string | null>(null);

  const canSubmit =
    form.name.trim() && form.crossroad.trim().length > 4 && form.passions.trim().length > 4;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || loading) return;
    setError(null);
    setLoading(true);

    let i = 0;
    const cycle = setInterval(() => {
      i = (i + 1) % LOADING_LINES.length;
      setLoadingLine(LOADING_LINES[i]);
    }, 1600);

    try {
      const res = await fetch("/api/personas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSession(form, data.personas);
      router.push("/selves");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    } finally {
      clearInterval(cycle);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="mb-8 flex items-center gap-4 text-path-amber" aria-hidden="true">
          <span className="h-px w-10 bg-path-amber/50" />
          <span className="font-display text-2xl italic tracking-widest">I · II · III</span>
          <span className="h-px w-10 bg-path-amber/50" />
        </div>
        <p className="animate-fade-in font-display text-2xl italic text-text-primary text-balance" aria-live="polite">
          {loadingLine}
        </p>
        <p className="mt-3 kicker text-sm text-text-muted">this takes a few seconds</p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col px-6 py-12">
      {/* Hero */}
      <header className="animate-slide-up text-center">
        <span className="kicker inline-flex items-center gap-3 text-sm text-text-muted">
          <span className="h-px w-6 bg-ink-400" aria-hidden="true" />
          {APP_NAME}
          <span className="h-px w-6 bg-ink-400" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] text-text-primary sm:text-6xl text-balance">
          Meet <span className="ink-accent">who you could become</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-text-secondary text-balance">
          Tell us where you stand today. You&apos;ll meet three versions of yourself,
          ten years on — and you can talk to each one.
        </p>
      </header>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-10 animate-slide-up space-y-5" style={{ animationDelay: "0.1s" }}>
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-secondary">
              Your name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Alex"
              maxLength={40}
              className="w-full rounded-button border border-ink-400 bg-ink-700 px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-brand-primary focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="age" className="mb-1.5 block text-sm font-medium text-text-secondary">
              Age
            </label>
            <input
              id="age"
              type="number"
              min={13}
              max={25}
              value={form.age}
              onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
              className="w-full rounded-button border border-ink-400 bg-ink-700 px-4 py-3 text-text-primary focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="crossroad" className="mb-1.5 block text-sm font-medium text-text-secondary">
            What crossroad are you facing?
          </label>
          <textarea
            id="crossroad"
            value={form.crossroad}
            onChange={(e) => setForm({ ...form, crossroad: e.target.value })}
            placeholder="e.g. Should I study what's safe, or chase music? Do I stay in my town or leave?"
            rows={3}
            maxLength={400}
            className="w-full resize-none rounded-button border border-ink-400 bg-ink-700 px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-brand-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="passions" className="mb-1.5 block text-sm font-medium text-text-secondary">
            What do you love or care about?
          </label>
          <textarea
            id="passions"
            value={form.passions}
            onChange={(e) => setForm({ ...form, passions: e.target.value })}
            placeholder="e.g. drawing, helping people, video games, my little sister, the ocean…"
            rows={2}
            maxLength={300}
            className="w-full resize-none rounded-button border border-ink-400 bg-ink-700 px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-brand-primary focus:outline-none"
          />
        </div>

        {error && (
          <p className="rounded-button border border-status-error/30 bg-status-error/10 px-4 py-3 text-sm text-status-error">
            {error}
          </p>
        )}

        <BigButton type="submit" size="large" fullWidth disabled={!canSubmit}>
          Glimpse my futures →
        </BigButton>
        <p className="text-center text-xs text-text-muted">
          Private by design — nothing you write is saved to any account.
        </p>
      </form>
    </main>
  );
}
