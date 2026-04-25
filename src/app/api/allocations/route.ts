import { NextResponse } from "next/server";
import { z } from "zod";
import { demoAllocationRequest } from "@/lib/mock-data";
import { normalizeRole, assertPermission } from "@/lib/rbac";
import { generateAllocation } from "@/server/services/allocation.service";
import { getAuditEvents, recordAuditEvent } from "@/server/services/audit.service";
import {
  listNotifications,
  sendInAppNotification,
} from "@/server/services/notification.service";

const requestSchema = z.object({
  month: z.string().regex(/^\\d{4}-\\d{2}$/),
  people: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      email: z.string().email(),
      roles: z.array(z.string()).min(1),
      preferredPlaces: z.array(z.string()).optional(),
    }),
  ),
  places: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      capacity: z.number().int().min(1).max(25),
      requiredRole: z.string(),
    }),
  ),
  history: z.array(
    z.object({
      personId: z.string(),
      placeId: z.string(),
      month: z.string(),
    }),
  ),
  availability: z.array(
    z.object({
      personId: z.string(),
      month: z.string(),
      status: z.enum(["AVAILABLE", "LEAVE", "UNAVAILABLE"]),
    }),
  ),
});

function resolveRole(request: Request) {
  return normalizeRole(request.headers.get("x-user-role"));
}

function errorResponse(error: unknown) {
  if (error instanceof Error && error.message.startsWith("forbidden:")) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ message: "Request failed" }, { status: 500 });
}

export async function GET(request: Request) {
  try {
    const role = resolveRole(request);
    assertPermission(role, "allocation:read");

    const sampleResult = generateAllocation(demoAllocationRequest);

    return NextResponse.json({
      request: demoAllocationRequest,
      result: sampleResult,
      auditEvents: getAuditEvents(20),
      notifications: listNotifications(20),
    });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const role = resolveRole(request);
    assertPermission(role, "allocation:write");

    const body = await request.json();
    const payload = requestSchema.parse(body);

    const result = generateAllocation(payload);

    for (const assignment of result.assignments) {
      const person = payload.people.find((candidate) => candidate.id === assignment.personId);
      if (!person) {
        continue;
      }

      sendInAppNotification(
        person.email,
        `New assignment for ${payload.month}`,
        `${assignment.personName} assigned to ${assignment.placeName} (${assignment.requiredRole}).`,
      );
    }

    recordAuditEvent({
      action: "CREATE",
      actorId: "api-user",
      actorRole: role,
      resourceType: "ALLOCATION",
      resourceId: payload.month,
      after: result,
      reason: "Monthly allocation generated",
    });

    return NextResponse.json({ result });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: error.issues,
        },
        { status: 400 },
      );
    }

    return errorResponse(error);
  }
}
