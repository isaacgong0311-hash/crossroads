import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 text-7xl" aria-hidden="true">🌫️</div>
      <h1 className="text-3xl font-bold text-text-primary">This path doesn&apos;t exist</h1>
      <p className="mt-3 text-text-secondary">
        That future hasn&apos;t been written. Let&apos;s head back to the crossroad.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-button bg-brand-gradient px-7 py-3 font-semibold text-white shadow-button transition hover:brightness-110"
      >
        ← Back to the start
      </Link>
    </main>
  );
}
