import { FilterBar } from "@/components/directory/filter-bar";
import { DirectorySidebar } from "@/components/directory/sidebar";
import { searchDirectory } from "@/server/directory/search";

export default async function CompaniesDirectoryPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const data = await searchDirectory("companies", searchParams);

  return (
    <main className="grid gap-4 p-6 lg:grid-cols-[260px_1fr]">
      <DirectorySidebar kind="companies" role="CONSUMER" />
      <section className="space-y-4">
        <FilterBar />
        <div className="rounded border p-4 text-sm">{data.total} results</div>
        <ul className="space-y-2">
          {data.items.map((item) => (
            <li key={item.id} className="rounded border p-4">{item.name}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
