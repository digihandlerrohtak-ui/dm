"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildFilterUrl } from "@/lib/directory/filters";

export function FilterBar() {
  const pathname = usePathname();
  const search = useSearchParams();
  const router = useRouter();

  const apply = (patch: Record<string, string>) => {
    router.push(buildFilterUrl(pathname, patch, new URLSearchParams(search.toString())));
  };

  return (
    <div className="flex flex-wrap gap-2">
      <input
        className="rounded border px-2 py-1"
        placeholder="Search"
        defaultValue={search.get("q") ?? ""}
        onBlur={(e) => apply({ q: e.currentTarget.value, page: "1" })}
      />
      <select
        className="rounded border px-2 py-1"
        value={search.get("sort") ?? "updatedAt"}
        onChange={(e) => apply({ sort: e.target.value, page: "1" })}
      >
        <option value="updatedAt">Recently updated</option>
        <option value="name">Name</option>
      </select>
    </div>
  );
}
