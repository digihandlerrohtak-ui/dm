import { PrismaClient, UserRole, UserStatus } from "@prisma/client";

const prisma = new PrismaClient();

export async function listUsers() {
  return prisma.user.findMany({ orderBy: { createdAt: "desc" } });
}

export async function updateUserRole(userId: string, role: UserRole) {
  return prisma.user.update({ where: { id: userId }, data: { role } });
}

export async function deactivateUser(userId: string) {
  return prisma.user.update({ where: { id: userId }, data: { status: UserStatus.DEACTIVATED } });
}

export async function reviewListing(kind: "founder" | "company", id: string, status: "APPROVED" | "REJECTED", adminId: string) {
  const op = kind === "founder" ? prisma.founder.update({ where: { id }, data: { status, updatedById: adminId } }) : prisma.company.update({ where: { id }, data: { status, updatedById: adminId } });
  return op;
}

export async function getActivityLogs() {
  return prisma.activityLog.findMany({ take: 200, orderBy: { createdAt: "desc" } });
}
