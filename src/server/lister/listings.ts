import { PrismaClient } from "@prisma/client";
import { canManageListing } from "@/lib/auth/guards";
import { Role } from "@/types/roles";

const prisma = new PrismaClient();

export async function updateFounderListing(input: { listingId: string; userId: string; role: Role; data: { headline?: string; bio?: string } }) {
  const founder = await prisma.founder.findUniqueOrThrow({ where: { id: input.listingId } });
  const canManage = canManageListing(input.role, founder.createdById, input.userId);
  if (!canManage) throw new Error("Forbidden");

  const updated = await prisma.founder.update({
    where: { id: input.listingId },
    data: { ...input.data, updatedById: input.userId, status: "PENDING" },
  });

  await prisma.activityLog.create({
    data: {
      userId: input.userId,
      action: "listing.updated",
      entityType: "FOUNDER",
      entityId: input.listingId,
      metadata: input.data,
    },
  });

  return updated;
}
