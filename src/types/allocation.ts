export type AppRole = "ADMIN" | "MANAGER" | "VIEWER";

export type AvailabilityStatus = "AVAILABLE" | "LEAVE" | "UNAVAILABLE";

export interface PersonInput {
  id: string;
  name: string;
  email: string;
  roles: string[];
  preferredPlaces?: string[];
}

export interface PlaceInput {
  id: string;
  name: string;
  capacity: number;
  requiredRole: string;
}

export interface AssignmentHistoryInput {
  personId: string;
  placeId: string;
  month: string;
}

export interface AvailabilityInput {
  personId: string;
  month: string;
  status: AvailabilityStatus;
}

export interface AllocationRequest {
  month: string;
  people: PersonInput[];
  places: PlaceInput[];
  history: AssignmentHistoryInput[];
  availability: AvailabilityInput[];
}

export interface AssignmentResult {
  personId: string;
  personName: string;
  placeId: string;
  placeName: string;
  requiredRole: string;
  fairnessScore: number;
  source: "AUTO" | "MANUAL_OVERRIDE";
}

export interface AllocationResult {
  month: string;
  assignments: AssignmentResult[];
  unassignedPeople: PersonInput[];
  unfilledSlots: Array<{
    placeId: string;
    placeName: string;
    requiredRole: string;
  }>;
  fairnessIndex: number;
}

export interface AuditEventInput {
  action: "CREATE" | "UPDATE" | "DELETE" | "OVERRIDE";
  actorId: string;
  actorRole: AppRole;
  resourceType: "ALLOCATION" | "AVAILABILITY" | "PLACE" | "PERSON";
  resourceId: string;
  before?: unknown;
  after?: unknown;
  reason?: string;
}
