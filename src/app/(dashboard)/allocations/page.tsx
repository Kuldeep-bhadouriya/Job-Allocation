"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  AllocationResult,
  AssignmentResult,
  AvailabilityInput,
  PersonInput,
  PlaceInput,
} from "@/types/allocation";
import {
  demoAvailability,
  demoHistory,
  demoPeople,
  demoPlaces,
} from "@/lib/mock-data";

function clonePlacesWithCapacity(base: PlaceInput[]): PlaceInput[] {
  return base.map((place) => ({ ...place }));
}

export default function AllocationsPage() {
  const [month, setMonth] = useState("2026-04");
  const [activePeopleCount, setActivePeopleCount] = useState(demoPeople.length);
  const [places, setPlaces] = useState<PlaceInput[]>(clonePlacesWithCapacity(demoPlaces));
  const [result, setResult] = useState<AllocationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activePeople = useMemo<PersonInput[]>(
    () => demoPeople.slice(0, Math.max(1, activePeopleCount)),
    [activePeopleCount],
  );

  const activeAvailability = useMemo<AvailabilityInput[]>(
    () => demoAvailability.map((item) => ({ ...item, month })),
    [month],
  );

  async function generatePlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/allocations", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-user-role": "MANAGER",
        },
        body: JSON.stringify({
          month,
          people: activePeople,
          places,
          history: demoHistory,
          availability: activeAvailability,
        }),
      });

      const payload = (await response.json()) as
        | { result: AllocationResult }
        | { message: string };

      if (!response.ok || !("result" in payload)) {
        throw new Error("message" in payload ? payload.message : "Unable to generate plan");
      }

      setResult(payload.result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Failed to generate allocation plan");
    } finally {
      setLoading(false);
    }
  }

  function updateCapacity(placeId: string, value: number) {
    setPlaces((current) =>
      current.map((place) =>
        place.id === placeId ? { ...place, capacity: Math.max(1, Math.min(10, value)) } : place,
      ),
    );
  }

  function applyManualOverride(personId: string, placeId: string) {
    setResult((current) => {
      if (!current) {
        return current;
      }

      const nextAssignments: AssignmentResult[] = current.assignments.map((assignment) => {
        if (assignment.personId !== personId) {
          return assignment;
        }

        const nextPlace = places.find((place) => place.id === placeId);
        if (!nextPlace) {
          return assignment;
        }

        return {
          ...assignment,
          placeId: nextPlace.id,
          placeName: nextPlace.name,
          requiredRole: nextPlace.requiredRole,
          source: "MANUAL_OVERRIDE",
        };
      });

      return {
        ...current,
        assignments: nextAssignments,
      };
    });
  }

  return (
    <div className="space-y-6 pb-10">
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <h2 className="text-2xl font-semibold">Monthly Allocation Board</h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
          Select the month, control how many people are in the pool, tune each place capacity, then generate an
          allocation. You can manually override placements afterward.
        </p>

        <form className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]" onSubmit={generatePlan}>
          <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--elevated)] p-4">
            <label className="block text-sm font-medium">
              Month
              <input
                type="month"
                value={month}
                onChange={(event) => setMonth(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm font-medium">
              People in allocation pool
              <input
                type="number"
                min={1}
                max={demoPeople.length}
                value={activePeopleCount}
                onChange={(event) => setActivePeopleCount(Number(event.target.value))}
                className="mt-2 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Generating..." : "Generate Allocation"}
            </button>
            {error ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--elevated)] p-4">
            <p className="text-sm font-semibold">Place Capacity Controls</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {places.map((place) => (
                <label key={place.id} className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3 text-sm">
                  <span className="block font-medium">{place.name}</span>
                  <span className="block text-xs text-[var(--muted)]">Role: {place.requiredRole}</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={place.capacity}
                    onChange={(event) => updateCapacity(place.id, Number(event.target.value))}
                    className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--elevated)] px-2 py-1"
                  />
                </label>
              ))}
            </div>
          </div>
        </form>
      </section>

      {result ? (
        <section className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-semibold">Assignments ({result.assignments.length})</h3>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Fairness index {result.fairnessIndex}
              </p>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="text-[var(--muted)]">
                    <th className="pb-2 pr-4">Person</th>
                    <th className="pb-2 pr-4">Role</th>
                    <th className="pb-2 pr-4">Place</th>
                    <th className="pb-2 pr-4">Source</th>
                    <th className="pb-2">Override</th>
                  </tr>
                </thead>
                <tbody>
                  {result.assignments.map((assignment) => (
                    <tr key={assignment.personId} className="border-t border-[var(--line)]">
                      <td className="py-3 pr-4">{assignment.personName}</td>
                      <td className="py-3 pr-4">{assignment.requiredRole}</td>
                      <td className="py-3 pr-4">{assignment.placeName}</td>
                      <td className="py-3 pr-4">{assignment.source}</td>
                      <td className="py-3">
                        <select
                          value={assignment.placeId}
                          onChange={(event) => applyManualOverride(assignment.personId, event.target.value)}
                          className="rounded-lg border border-[var(--line)] bg-[var(--elevated)] px-2 py-1"
                        >
                          {places.map((place) => (
                            <option key={place.id} value={place.id}>
                              {place.name}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                Unfilled Slots
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                {result.unfilledSlots.length === 0 ? (
                  <li>All slots filled.</li>
                ) : (
                  result.unfilledSlots.map((slot) => (
                    <li key={`${slot.placeId}-${slot.requiredRole}`}>
                      {slot.placeName} ({slot.requiredRole})
                    </li>
                  ))
                )}
              </ul>
            </article>

            <article className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                Unassigned People
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                {result.unassignedPeople.length === 0 ? (
                  <li>Everyone allocated.</li>
                ) : (
                  result.unassignedPeople.map((person) => (
                    <li key={person.id}>{person.name}</li>
                  ))
                )}
              </ul>
            </article>
          </div>
        </section>
      ) : null}
    </div>
  );
}
