"use client";

import { Role, DirectoryKind } from "@/types/roles";
import { buildFilterUrl } from "@/lib/directory/filters";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function DirectorySidebar({ kind, role }: { kind: DirectoryKind; role: Role }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const sectionTitle = kind === "founders" ? "Founder Directory" : "Company Directory";

  return (
    <aside className="space-y-6 rounded-xl border p-4">
      <div>
        <h2 className="font-semibold">{sectionTitle}</h2>
        <button
          className="mt-2 text-sm underline"
          onClick={() => router.push(pathname)}
        >
          Clear filters
        </button>
      </div>

      <div>
        <p className="text-xs uppercase text-muted-foreground">Location</p>
        {["SF", "NYC", "Remote"].map((location) => (
          <button
            key={location}
            className="mt-2 block text-sm"
            onClick={() => router.push(buildFilterUrl(pathname, { location, page: 1 }, new URLSearchParams(searchParams.toString())))}
          >
            {searchParams.get("location") === location ? "✓ " : ""}{location}
          </button>
        ))}
      </div>

      {role !== "CONSUMER" && (
        <div>
          <p className="text-xs uppercase text-muted-foreground">Lister shortcuts</p>
          <a className="block text-sm" href="/dashboard/listings">My Listings</a>
          <a className="block text-sm" href="/dashboard/claim">Claim Profile</a>
        </div>
      )}

      {role === "ADMIN" && (
        <div>
          <p className="text-xs uppercase text-muted-foreground">Admin shortcuts</p>
          <a className="block text-sm" href="/admin/listings">Pending approvals</a>
          <a className="block text-sm" href="/admin/listings?tab=reported">Reported profiles</a>
          <a className="block text-sm" href="/admin">Admin shortcuts</a>
        </div>
      )}
    </aside>
  );
}
