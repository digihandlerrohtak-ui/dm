export function RecentlyUpdated({ items }: { items: Array<{ id: string; name: string; updatedAt: Date }> }) {
  return (
    <section className="rounded-xl border p-4">
      <h3 className="font-semibold">Recently updated</h3>
      <ul className="mt-2 space-y-1 text-sm">
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </section>
  );
}
