import {
  AssignmentHistoryInput,
  AvailabilityInput,
  PersonInput,
  PlaceInput,
} from "@/types/allocation";

interface CandidateContext {
  person: PersonInput;
  place: PlaceInput;
  month: string;
  history: AssignmentHistoryInput[];
  availability: AvailabilityInput[];
  currentLoad: Map<string, number>;
}

function isAvailable(personId: string, month: string, availability: AvailabilityInput[]): boolean {
  const monthRecord = availability.find(
    (entry) => entry.personId === personId && entry.month === month,
  );
  if (!monthRecord) {
    return true;
  }

  return monthRecord.status === "AVAILABLE";
}

function countRecentAssignments(personId: string, history: AssignmentHistoryInput[]): number {
  return history.filter((item) => item.personId === personId).length;
}

function assignedToSamePlaceLastMonth(
  personId: string,
  placeId: string,
  history: AssignmentHistoryInput[],
): boolean {
  const latest = history
    .filter((item) => item.personId === personId)
    .sort((a, b) => b.month.localeCompare(a.month))[0];

  return Boolean(latest && latest.placeId === placeId);
}

export function scoreCandidate(context: CandidateContext): number {
  const { person, place, month, history, availability, currentLoad } = context;

  if (!person.roles.includes(place.requiredRole)) {
    return Number.NEGATIVE_INFINITY;
  }

  if (!isAvailable(person.id, month, availability)) {
    return Number.NEGATIVE_INFINITY;
  }

  let score = 100;

  const totalAssigned = countRecentAssignments(person.id, history);
  score -= totalAssigned * 3;

  const load = currentLoad.get(person.id) ?? 0;
  score -= load * 30;

  if (assignedToSamePlaceLastMonth(person.id, place.id, history)) {
    score -= 25;
  }

  if (person.preferredPlaces?.includes(place.id)) {
    score += 8;
  }

  return score;
}

export function computeFairnessIndex(totalPeople: number, assignmentCounts: number[]): number {
  if (totalPeople === 0 || assignmentCounts.length === 0) {
    return 1;
  }

  const avg = assignmentCounts.reduce((sum, count) => sum + count, 0) / totalPeople;
  if (avg === 0) {
    return 1;
  }

  const variance =
    assignmentCounts.reduce((sum, count) => sum + (count - avg) ** 2, 0) /
    assignmentCounts.length;

  const normalized = Math.min(1, Math.sqrt(variance) / (avg + 1));
  return Number((1 - normalized).toFixed(3));
}
