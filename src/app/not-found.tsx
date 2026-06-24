import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="kicker text-sm text-text-muted">a road not taken</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-text-primary">
        This path doesn&apos;t exist
      </h1>
      <p className="mt-3 text-text-secondary">
        That future hasn&apos;t been written. Let&apos;s head back to the crossroad.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-button bg-text-primary px-7 py-3 font-display font-semibold text-ink-900 transition hover:bg-white"
      >
        ← Back to the start
      </Link>
    </main>
  );
}
