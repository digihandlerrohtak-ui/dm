import { PrismaClient } from "@prisma/client";
import { buildDirectoryWhere } from "@/lib/directory/filters";
import { directoryQuerySchema } from "@/lib/validation/directory";

const prisma = new PrismaClient();

export async function searchDirectory(kind: "founders" | "companies", rawQuery: Record<string, string | string[] | undefined>) {
  const query = directoryQuerySchema.parse(rawQuery);
  const where = buildDirectoryWhere(query);
  const skip = (query.page - 1) * query.pageSize;

  if (kind === "founders") {
    const [items, total, recentlyUpdated] = await Promise.all([
      prisma.founder.findMany({ where, orderBy: { [query.sort]: query.order }, skip, take: query.pageSize }),
      prisma.founder.count({ where }),
      prisma.founder.findMany({ where: { status: "APPROVED" }, orderBy: { updatedAt: "desc" }, take: 5, select: { id: true, name: true, updatedAt: true } }),
    ]);
    return { items, total, recentlyUpdated, query };
  }

  const [items, total, recentlyUpdated] = await Promise.all([
    prisma.company.findMany({ where, orderBy: { [query.sort]: query.order }, skip, take: query.pageSize }),
    prisma.company.count({ where }),
    prisma.company.findMany({ where: { status: "APPROVED" }, orderBy: { updatedAt: "desc" }, take: 5, select: { id: true, name: true, updatedAt: true } }),
  ]);

  return { items, total, recentlyUpdated, query };
}
