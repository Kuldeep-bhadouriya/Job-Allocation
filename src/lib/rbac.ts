import { AppRole } from "@/types/allocation";

export type Permission =
  | "allocation:read"
  | "allocation:write"
  | "availability:write"
  | "audit:read"
  | "admin:manage";

const permissionsByRole: Record<AppRole, Permission[]> = {
  ADMIN: [
    "allocation:read",
    "allocation:write",
    "availability:write",
    "audit:read",
    "admin:manage",
  ],
  MANAGER: ["allocation:read", "allocation:write", "availability:write", "audit:read"],
  VIEWER: ["allocation:read"],
};

export function normalizeRole(raw: string | null | undefined): AppRole {
  if (raw === "ADMIN" || raw === "MANAGER" || raw === "VIEWER") {
    return raw;
  }
  return "VIEWER";
}

export function hasPermission(role: AppRole, permission: Permission): boolean {
  return permissionsByRole[role].includes(permission);
}

export function assertPermission(role: AppRole, permission: Permission): void {
  if (!hasPermission(role, permission)) {
    throw new Error(`forbidden:${permission}`);
  }
}
