import { describe, expect, it } from "vitest";
import { generateAllocation } from "@/server/services/allocation.service";
import { demoAllocationRequest } from "@/lib/mock-data";

describe("generateAllocation", () => {
  it("creates assignments for matching role slots", () => {
    const result = generateAllocation(demoAllocationRequest);

    expect(result.assignments.length).toBeGreaterThan(0);
    expect(result.fairnessIndex).toBeGreaterThanOrEqual(0);
    expect(result.fairnessIndex).toBeLessThanOrEqual(1);
  });

  it("respects leave status for target month", () => {
    const result = generateAllocation(demoAllocationRequest);
    const hasLeavePerson = result.assignments.some((assignment) => assignment.personId === "p-2");

    expect(hasLeavePerson).toBe(false);
  });
});
