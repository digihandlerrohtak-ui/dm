import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function AdminListingsPage() {
  const founders = await prisma.founder.findMany({ where: { status: "PENDING" }, take: 20, orderBy: { updatedAt: "desc" } });
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Admin / Listings</h1>
      <ul className="mt-4 space-y-2">
        {founders.map((founder) => (
          <li className="rounded border p-3" key={founder.id}>{founder.name} · {founder.status}</li>
        ))}
      </ul>
    </main>
  );
}
