import { NextResponse } from "next/server";
import { demoAllocationRequest } from "@/lib/mock-data";
import { generateAllocation } from "@/server/services/allocation.service";
import { recordAuditEvent } from "@/server/services/audit.service";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const expected = `Bearer ${process.env.CRON_SECRET ?? "dev-secret"}`;

  if (authHeader !== expected) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const result = generateAllocation(demoAllocationRequest);

  recordAuditEvent({
    action: "CREATE",
    actorId: "cron-system",
    actorRole: "ADMIN",
    resourceType: "ALLOCATION",
    resourceId: demoAllocationRequest.month,
    after: result,
    reason: "Automated monthly allocation run",
  });

  return NextResponse.json({
    status: "completed",
    month: result.month,
    assignments: result.assignments.length,
    fairnessIndex: result.fairnessIndex,
  });
}
