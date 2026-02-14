import { getActivityLogs } from "@/server/admin/actions";

export default async function AdminActivityPage() {
  const logs = await getActivityLogs();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Admin / Activity</h1>
      <ul className="mt-4 space-y-2">
        {logs.map((log) => (
          <li className="rounded border p-3" key={log.id}>{log.action} · {String(log.entityType ?? "-")}</li>
        ))}
      </ul>
    </main>
  );
}
