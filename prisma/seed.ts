import { PrismaClient, AvailabilityStatus, AllocationRunStatus, AllocationSource, RoleScope } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const roles = ["Field Ops", "Planning", "Quality"];

  const roleRows = await Promise.all(
    roles.map((name) =>
      prisma.role.upsert({
        where: { name },
        update: {},
        create: { name },
      }),
    ),
  );

  const adminPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@joballoc.local" },
    update: {},
    create: {
      name: "System Admin",
      email: "admin@joballoc.local",
      passwordHash: adminPassword,
      roleScope: RoleScope.ADMIN,
    },
  });

  const people = [
    { code: "EMP-001", name: "Aarav Mehta", email: "aarav@example.com", preferredPlaces: ["PL-A", "QH"] },
    { code: "EMP-002", name: "Sana Khan", email: "sana@example.com", preferredPlaces: ["PL-B"] },
    { code: "EMP-003", name: "Ritika Sharma", email: "ritika@example.com", preferredPlaces: ["QH"] },
    { code: "EMP-004", name: "Dev Patel", email: "dev@example.com", preferredPlaces: ["PL-B", "RD"] },
  ];

  const personRows = await Promise.all(
    people.map((person) =>
      prisma.person.upsert({
        where: { employeeCode: person.code },
        update: {
          name: person.name,
          email: person.email,
          preferredPlaces: person.preferredPlaces,
        },
        create: {
          employeeCode: person.code,
          name: person.name,
          email: person.email,
          preferredPlaces: person.preferredPlaces,
        },
      }),
    ),
  );

  const places = [
    { code: "PL-A", name: "Plant A", capacity: 2, role: "Field Ops" },
    { code: "PL-B", name: "Plant B", capacity: 1, role: "Planning" },
    { code: "QH", name: "Quality Hub", capacity: 1, role: "Quality" },
  ];

  const placeRows = await Promise.all(
    places.map((place) =>
      prisma.place.upsert({
        where: { code: place.code },
        update: {
          name: place.name,
          capacity: place.capacity,
        },
        create: {
          code: place.code,
          name: place.name,
          capacity: place.capacity,
        },
      }),
    ),
  );

  for (const place of placeRows) {
    const requested = places.find((entry) => entry.code === place.code);
    const role = roleRows.find((entry) => entry.name === requested?.role);
    if (!role) {
      continue;
    }

    await prisma.placeRole.upsert({
      where: {
        placeId_roleId: {
          placeId: place.id,
          roleId: role.id,
        },
      },
      update: {},
      create: {
        placeId: place.id,
        roleId: role.id,
      },
    });
  }

  const personRolePairs = [
    [0, "Field Ops"],
    [0, "Quality"],
    [1, "Field Ops"],
    [2, "Planning"],
    [2, "Quality"],
    [3, "Planning"],
  ] as const;

  for (const [personIndex, roleName] of personRolePairs) {
    const role = roleRows.find((entry) => entry.name === roleName);
    const person = personRows[personIndex];
    if (!role || !person) {
      continue;
    }

    await prisma.personRole.upsert({
      where: {
        personId_roleId: {
          personId: person.id,
          roleId: role.id,
        },
      },
      update: {},
      create: {
        personId: person.id,
        roleId: role.id,
      },
    });
  }

  const run = await prisma.allocationRun.upsert({
    where: { month: "2026-04" },
    update: {},
    create: {
      month: "2026-04",
      status: AllocationRunStatus.COMPLETED,
      fairnessIndex: 0.88,
      startedAt: new Date(),
      completedAt: new Date(),
    },
  });

  await prisma.personAvailability.upsert({
    where: {
      personId_month: {
        personId: personRows[1].id,
        month: "2026-04",
      },
    },
    update: { status: AvailabilityStatus.LEAVE },
    create: {
      personId: personRows[1].id,
      month: "2026-04",
      status: AvailabilityStatus.LEAVE,
      note: "Planned leave",
    },
  });

  await prisma.allocation.create({
    data: {
      allocationRunId: run.id,
      month: "2026-04",
      personId: personRows[0].id,
      placeId: placeRows[0].id,
      source: AllocationSource.AUTO,
      fairnessScore: 92,
    },
  });

  console.log("Seed data inserted successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
