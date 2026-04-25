import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/allocations", label: "Allocations" },
  { href: "/dashboard/availability", label: "Availability" },
  { href: "/dashboard/audit", label: "Audit" },
  { href: "/dashboard/imports", label: "Imports" },
];

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--canvas)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_50%_at_10%_0%,oklch(88%_0.07_200/.45),transparent_70%),radial-gradient(60%_40%_at_100%_20%,oklch(86%_0.08_45/.4),transparent_70%)]" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-8 px-4 py-6 md:grid-cols-[220px_1fr] md:px-8">
        <aside className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-4 backdrop-blur-sm md:sticky md:top-6 md:h-fit">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
            Job Allocation
          </p>
          <h1 className="mt-2 text-xl font-semibold leading-tight">Operations Console</h1>
          <nav className="mt-6 flex flex-wrap gap-2 md:flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl border border-transparent px-3 py-2 text-sm text-[var(--muted)] transition-colors hover:border-[var(--line)] hover:bg-[var(--elevated)] hover:text-[var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mt-6 text-xs leading-5 text-[var(--muted)]">
            Store dates in UTC, assign monthly, and tune fairness with manual overrides when operations need it.
          </p>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
