export default function ImportsPage() {
  return (
    <div className="space-y-6 pb-10">
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <h2 className="text-2xl font-semibold">CSV Import and Export</h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Import people, places, and availability using CSV. Export assignment outputs for sharing with operations.
          Parser utilities are already included in the codebase and ready for API wiring to persistent import jobs.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <h3 className="text-lg font-semibold">People CSV Template</h3>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--elevated)] p-3 text-xs text-[var(--muted)]">
id,name,email,roles,preferredPlaces
p-1,Aarav Mehta,aarav@example.com,Field Ops|Quality,pl-1|pl-3
p-2,Sana Khan,sana@example.com,Field Ops,pl-2
          </pre>
        </article>
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <h3 className="text-lg font-semibold">Places CSV Template</h3>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--elevated)] p-3 text-xs text-[var(--muted)]">
id,name,capacity,requiredRole
pl-1,Plant A,2,Field Ops
pl-2,Plant B,1,Planning
          </pre>
        </article>
      </section>
    </div>
  );
}
