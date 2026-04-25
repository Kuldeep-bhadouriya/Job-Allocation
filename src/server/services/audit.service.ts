import { AuditEventInput } from "@/types/allocation";

const events: Array<AuditEventInput & { id: string; at: string }> = [];

export function recordAuditEvent(event: AuditEventInput) {
  const item = {
    ...event,
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
  };
  events.unshift(item);
  return item;
}

export function getAuditEvents(limit = 100) {
  return events.slice(0, limit);
}
