import {
  AllocationRequest,
  AssignmentHistoryInput,
  AvailabilityInput,
  PersonInput,
  PlaceInput,
} from "@/types/allocation";

export const demoPeople: PersonInput[] = [
  {
    id: "p-1",
    name: "Aarav Mehta",
    email: "aarav@example.com",
    roles: ["Field Ops", "Quality"],
    preferredPlaces: ["pl-1", "pl-3"],
  },
  {
    id: "p-2",
    name: "Sana Khan",
    email: "sana@example.com",
    roles: ["Field Ops"],
    preferredPlaces: ["pl-2"],
  },
  {
    id: "p-3",
    name: "Ritika Sharma",
    email: "ritika@example.com",
    roles: ["Quality", "Planning"],
    preferredPlaces: ["pl-3"],
  },
  {
    id: "p-4",
    name: "Dev Patel",
    email: "dev@example.com",
    roles: ["Planning"],
    preferredPlaces: ["pl-2", "pl-4"],
  },
  {
    id: "p-5",
    name: "Niharika Rao",
    email: "niharika@example.com",
    roles: ["Field Ops", "Planning"],
    preferredPlaces: ["pl-4"],
  },
  {
    id: "p-6",
    name: "Kabir Gupta",
    email: "kabir@example.com",
    roles: ["Quality"],
    preferredPlaces: ["pl-1"],
  },
];

export const demoPlaces: PlaceInput[] = [
  { id: "pl-1", name: "Plant A", capacity: 2, requiredRole: "Field Ops" },
  { id: "pl-2", name: "Plant B", capacity: 1, requiredRole: "Planning" },
  { id: "pl-3", name: "Quality Hub", capacity: 2, requiredRole: "Quality" },
  { id: "pl-4", name: "Regional Desk", capacity: 1, requiredRole: "Planning" },
];

export const demoHistory: AssignmentHistoryInput[] = [
  { personId: "p-1", placeId: "pl-1", month: "2026-03" },
  { personId: "p-2", placeId: "pl-1", month: "2026-03" },
  { personId: "p-3", placeId: "pl-3", month: "2026-03" },
  { personId: "p-4", placeId: "pl-2", month: "2026-03" },
  { personId: "p-5", placeId: "pl-4", month: "2026-03" },
  { personId: "p-6", placeId: "pl-3", month: "2026-03" },
];

export const demoAvailability: AvailabilityInput[] = [
  { personId: "p-2", month: "2026-04", status: "LEAVE" },
  { personId: "p-6", month: "2026-04", status: "AVAILABLE" },
];

export const demoAllocationRequest: AllocationRequest = {
  month: "2026-04",
  people: demoPeople,
  places: demoPlaces,
  history: demoHistory,
  availability: demoAvailability,
};
