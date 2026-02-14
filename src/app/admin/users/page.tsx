import { listUsers } from "@/server/admin/actions";

export default async function AdminUsersPage() {
  const users = await listUsers();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Admin / Users</h1>
      <ul className="mt-4 space-y-2">
        {users.map((user) => (
          <li className="rounded border p-3" key={user.id}>{user.email} · {user.role} · {user.status}</li>
        ))}
      </ul>
    </main>
  );
}
