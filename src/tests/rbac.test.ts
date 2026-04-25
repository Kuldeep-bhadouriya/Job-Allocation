import { describe, expect, it } from "vitest";
import { assertPermission, hasPermission, normalizeRole } from "@/lib/rbac";

describe("rbac", () => {
  it("normalizes invalid roles to VIEWER", () => {
    expect(normalizeRole("UNKNOWN")).toBe("VIEWER");
  });

  it("allows manager to write allocations", () => {
    expect(hasPermission("MANAGER", "allocation:write")).toBe(true);
  });

  it("blocks viewer from allocation writes", () => {
    expect(() => assertPermission("VIEWER", "allocation:write")).toThrowError(
      "forbidden:allocation:write",
    );
  });
});
