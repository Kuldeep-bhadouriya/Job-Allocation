import {
  AllocationRequest,
  AllocationResult,
  AssignmentResult,
  PersonInput,
} from "@/types/allocation";
import { computeFairnessIndex, scoreCandidate } from "@/server/services/fairness.service";

export function generateAllocation(request: AllocationRequest): AllocationResult {
  const assignedPeople = new Set<string>();
  const assignmentLoad = new Map<string, number>();

  const assignmentSlots = request.places.flatMap((place) =>
    Array.from({ length: place.capacity }, (_, index) => ({
      slotId: `${place.id}-${index + 1}`,
      place,
    })),
  );

  const assignments: AssignmentResult[] = [];
  const unfilledSlots: AllocationResult["unfilledSlots"] = [];

  for (const slot of assignmentSlots) {
    const candidates = request.people
      .filter((person) => !assignedPeople.has(person.id))
      .map((person) => ({
        person,
        score: scoreCandidate({
          person,
          place: slot.place,
          month: request.month,
          history: request.history,
          availability: request.availability,
          currentLoad: assignmentLoad,
        }),
      }))
      .filter((entry) => Number.isFinite(entry.score))
      .sort((a, b) => b.score - a.score);

    const winner = candidates[0];

    if (!winner) {
      unfilledSlots.push({
        placeId: slot.place.id,
        placeName: slot.place.name,
        requiredRole: slot.place.requiredRole,
      });
      continue;
    }

    assignedPeople.add(winner.person.id);
    assignmentLoad.set(winner.person.id, (assignmentLoad.get(winner.person.id) ?? 0) + 1);

    assignments.push({
      personId: winner.person.id,
      personName: winner.person.name,
      placeId: slot.place.id,
      placeName: slot.place.name,
      requiredRole: slot.place.requiredRole,
      fairnessScore: Number(winner.score.toFixed(2)),
      source: "AUTO",
    });
  }

  const unassignedPeople: PersonInput[] = request.people.filter(
    (person) => !assignedPeople.has(person.id),
  );

  const fairnessIndex = computeFairnessIndex(
    request.people.length,
    request.people.map((person) => assignmentLoad.get(person.id) ?? 0),
  );

  return {
    month: request.month,
    assignments,
    unassignedPeople,
    unfilledSlots,
    fairnessIndex,
  };
}
