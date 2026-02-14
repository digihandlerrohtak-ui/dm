import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@100xfounder.com" },
    update: {},
    create: { email: "admin@100xfounder.com", name: "Admin", role: UserRole.ADMIN },
  });

  const lister = await prisma.user.upsert({
    where: { email: "lister@100xfounder.com" },
    update: {},
    create: { email: "lister@100xfounder.com", name: "Lister", role: UserRole.LISTER },
  });

  await prisma.founder.createMany({
    data: [
      { name: "Ava Chen", headline: "AI founder", location: "SF", industryTags: ["AI"], createdById: lister.id, updatedById: lister.id, status: "APPROVED" },
      { name: "Leo Park", headline: "Fintech builder", location: "NYC", industryTags: ["Fintech"], createdById: admin.id, updatedById: admin.id, status: "APPROVED" }
    ],
    skipDuplicates: true,
  });
}

main().finally(async () => prisma.$disconnect());
