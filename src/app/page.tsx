import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--canvas)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_20%_10%,oklch(90%_0.07_198/.5),transparent_70%),radial-gradient(70%_50%_at_90%_20%,oklch(90%_0.06_50/.45),transparent_72%)]" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-16 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
          Job Allocation Hub
        </p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
          Allocate teams across places each month with fairness and full traceability.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg">
          This implementation includes role-aware assignment, leave handling, manual override controls,
          notifications, CSV templates, and an audit-ready workflow optimized for operations managers.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-95"
          >
            Open Operations Console
          </Link>
          <Link
            href="/dashboard/allocations"
            className="rounded-xl border border-[var(--line)] bg-[var(--panel)] px-5 py-3 text-sm font-semibold"
          >
            Go to Allocation Board
          </Link>
        </div>
      </main>
    </div>
  );
}
