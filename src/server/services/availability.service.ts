import { AvailabilityInput } from "@/types/allocation";

export function upsertAvailability(
  current: AvailabilityInput[],
  update: AvailabilityInput,
): AvailabilityInput[] {
  const index = current.findIndex(
    (item) => item.personId === update.personId && item.month === update.month,
  );

  if (index === -1) {
    return [...current, update];
  }

  const next = [...current];
  next[index] = update;
  return next;
}
