import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--bg-primary)] px-4 py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="glass-strong relative max-w-md rounded-3xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#10233F] to-[#163B65] text-white shadow-sm">
          <Compass className="h-7 w-7 text-[#34d399]" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#12A879]">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          The route you requested doesn&apos;t exist on this portfolio. Head back home to explore projects, experience, and Bansi AI.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10233F] to-[#163B65] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
