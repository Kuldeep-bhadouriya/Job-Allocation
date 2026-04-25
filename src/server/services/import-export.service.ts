import Papa from "papaparse";
import { PersonInput, PlaceInput } from "@/types/allocation";

export function parsePeopleCsv(csvText: string): PersonInput[] {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  if (result.errors.length > 0) {
    throw new Error(result.errors[0].message);
  }

  return result.data.map((row, index) => ({
    id: row.id?.trim() || `person-${index + 1}`,
    name: row.name?.trim() || "Unnamed",
    email: row.email?.trim() || `unknown-${index + 1}@example.com`,
    roles: (row.roles || "")
      .split("|")
      .map((role) => role.trim())
      .filter(Boolean),
    preferredPlaces: (row.preferredPlaces || "")
      .split("|")
      .map((place) => place.trim())
      .filter(Boolean),
  }));
}

export function parsePlacesCsv(csvText: string): PlaceInput[] {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  if (result.errors.length > 0) {
    throw new Error(result.errors[0].message);
  }

  return result.data.map((row, index) => ({
    id: row.id?.trim() || `place-${index + 1}`,
    name: row.name?.trim() || `Place ${index + 1}`,
    capacity: Number(row.capacity || 1),
    requiredRole: row.requiredRole?.trim() || "General",
  }));
}

export function exportAssignmentsCsv(
  assignments: Array<{
    personName: string;
    placeName: string;
    requiredRole: string;
    fairnessScore: number;
  }>,
): string {
  return Papa.unparse(assignments);
}
