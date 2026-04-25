"use client";

import { useEffect, useState } from "react";

interface AuditEvent {
  id: string;
  action: string;
  actorRole: string;
  resourceType: string;
  resourceId: string;
  reason?: string;
  at: string;
}

interface Notification {
  id: string;
  recipientEmail: string;
  title: string;
  message: string;
  createdAt: string;
}

export default function AuditPage() {
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      const response = await fetch("/api/allocations", {
        headers: {
          "x-user-role": "MANAGER",
        },
        signal: controller.signal,
      });

      if (!response.ok) {
        return;
      }

      const payload = (await response.json()) as {
        auditEvents?: AuditEvent[];
        notifications?: Notification[];
      };

      setAuditEvents(payload.auditEvents ?? []);
      setNotifications(payload.notifications ?? []);
    }

    load().catch(() => undefined);
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-6 pb-10">
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <h2 className="text-2xl font-semibold">Audit and Notifications</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Every generated allocation and override should be traceable. This starter uses in-memory logs and can be
          replaced with persistent storage using Prisma models.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
          <h3 className="text-lg font-semibold">Audit Timeline</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {auditEvents.length === 0 ? (
              <li className="text-[var(--muted)]">No audit events yet. Generate an allocation first.</li>
            ) : (
              auditEvents.map((event) => (
                <li key={event.id} className="rounded-xl border border-[var(--line)] bg-[var(--elevated)] p-3">
                  <p className="font-semibold">
                    {event.action} {event.resourceType}
                  </p>
                  <p className="mt-1 text-[var(--muted)]">
                    Resource: {event.resourceId} | Role: {event.actorRole}
                  </p>
                  <p className="mt-1 text-[var(--muted)]">{event.reason ?? "No reason provided"}</p>
                  <p className="mt-2 text-xs text-[var(--muted)]">{new Date(event.at).toLocaleString()}</p>
                </li>
              ))
            )}
          </ul>
        </article>

        <article className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] p-6">
          <h3 className="text-lg font-semibold">Recent Notifications</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {notifications.length === 0 ? (
              <li className="text-[var(--muted)]">No notifications sent yet.</li>
            ) : (
              notifications.map((item) => (
                <li key={item.id} className="rounded-xl border border-[var(--line)] bg-[var(--elevated)] p-3">
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-[var(--muted)]">To: {item.recipientEmail}</p>
                  <p className="mt-1 text-[var(--muted)]">{item.message}</p>
                  <p className="mt-2 text-xs text-[var(--muted)]">{new Date(item.createdAt).toLocaleString()}</p>
                </li>
              ))
            )}
          </ul>
        </article>
      </section>
    </div>
  );
}
