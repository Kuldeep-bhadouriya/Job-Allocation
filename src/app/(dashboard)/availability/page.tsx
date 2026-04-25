"use client";

import { useMemo, useState } from "react";
import { demoAvailability, demoPeople } from "@/lib/mock-data";
import { AvailabilityStatus } from "@/types/allocation";

interface AvailabilityRow {
  personId: string;
  name: string;
  status: AvailabilityStatus;
}

export default function AvailabilityPage() {
  const [month, setMonth] = useState("2026-04");
  const [rows, setRows] = useState<AvailabilityRow[]>(() =>
    demoPeople.map((person) => ({
      personId: person.id,
      name: person.name,
      status:
        demoAvailability.find((entry) => entry.personId === person.id)?.status ??
        "AVAILABLE",
    })),
  );

  const summary = useMemo(() => {
    return rows.reduce(
      (acc, row) => {
        acc[row.status] += 1;
        return acc;
      },
      {
        AVAILABLE: 0,
        LEAVE: 0,
        UNAVAILABLE: 0,
      } as Record<AvailabilityStatus, number>,
    );
  }, [rows]);

  function changeStatus(personId: string, status: AvailabilityStatus) {
    setRows((current) =>
      current.map((row) => (row.personId === personId ? { ...row, status } : row)),
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <h2 className="text-2xl font-semibold">Availability Planner</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Maintain leave and unavailability before running monthly allocation. These statuses directly affect eligibility.
        </p>

        <label className="mt-6 block max-w-xs text-sm font-medium">
          Month
          <input
            type="month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--line)] bg-[var(--elevated)] px-3 py-2"
          />
        </label>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Available</p>
          <p className="mt-2 text-3xl font-semibold">{summary.AVAILABLE}</p>
        </article>
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Leave</p>
          <p className="mt-2 text-3xl font-semibold">{summary.LEAVE}</p>
        </article>
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Unavailable</p>
          <p className="mt-2 text-3xl font-semibold">{summary.UNAVAILABLE}</p>
        </article>
      </section>

      <section className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-[var(--muted)]">
              <th className="pb-2">Person</th>
              <th className="pb-2">Status for {month}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.personId} className="border-t border-[var(--line)]">
                <td className="py-3">{row.name}</td>
                <td className="py-3">
                  <select
                    value={row.status}
                    onChange={(event) =>
                      changeStatus(row.personId, event.target.value as AvailabilityStatus)
                    }
                    className="rounded-lg border border-[var(--line)] bg-[var(--elevated)] px-3 py-1"
                  >
                    <option value="AVAILABLE">Available</option>
                    <option value="LEAVE">Leave</option>
                    <option value="UNAVAILABLE">Unavailable</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
