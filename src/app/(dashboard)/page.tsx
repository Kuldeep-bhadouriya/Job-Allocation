import Link from "next/link";
import { demoAllocationRequest } from "@/lib/mock-data";
import { generateAllocation } from "@/server/services/allocation.service";

const stats = [
  {
    title: "Target Scale",
    value: "500",
    unit: "people",
    detail: "Designed for medium orgs with 20-50 places",
  },
  {
    title: "Auto Rotation",
    value: "Day 1",
    unit: "monthly",
    detail: "Scheduler endpoint ready for cloud cron integration",
  },
  {
    title: "Controls",
    value: "6",
    unit: "modules",
    detail: "Allocation, availability, audit, imports, roles, notifications",
  },
];

export default function DashboardPage() {
  const result = generateAllocation(demoAllocationRequest);

  return (
    <div className="space-y-8 pb-10">
      <section className="rounded-[2rem] border border-[var(--line)] bg-[var(--panel)] p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
          Overview
        </p>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
              Allocate people across places, rebalance monthly, and keep decisions auditable.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              This starter implementation supports role-based matching, leave-aware filtering, fairness scoring,
              manual overrides, and change traces. Use it as the baseline for production API + DB wiring.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/dashboard/allocations"
                className="rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition hover:brightness-95"
              >
                Open Allocation Board
              </Link>
              <Link
                href="/dashboard/audit"
                className="rounded-xl border border-[var(--line)] bg-[var(--elevated)] px-4 py-2 text-sm font-semibold"
              >
                View Audit Trail
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--elevated)] p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Latest simulation</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--muted)]">Month</dt>
                <dd className="font-semibold">{result.month}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--muted)]">Assignments</dt>
                <dd className="font-semibold">{result.assignments.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--muted)]">Unfilled Slots</dt>
                <dd className="font-semibold">{result.unfilledSlots.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--muted)]">Fairness Index</dt>
                <dd className="font-semibold">{result.fairnessIndex}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => (
          <article key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{item.title}</p>
            <p className="mt-2 text-3xl font-semibold leading-none">{item.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{item.unit}</p>
            <p className="mt-4 text-sm text-[var(--muted)]">{item.detail}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
