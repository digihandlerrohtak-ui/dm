import { DirectoryQuery } from "@/lib/validation/directory";

export function buildFilterUrl(pathname: string, patch: Partial<DirectoryQuery>, currentSearch: URLSearchParams) {
  const params = new URLSearchParams(currentSearch);

  Object.entries(patch).forEach(([key, value]) => {
    if (value === undefined || value === "") {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
  });

  if (patch.page === undefined) {
    params.set("page", "1");
  }

  return `${pathname}?${params.toString()}`;
}

export function buildDirectoryWhere(query: DirectoryQuery) {
  return {
    ...(query.q
      ? {
          OR: [
            { name: { contains: query.q, mode: "insensitive" as const } },
            { headline: { contains: query.q, mode: "insensitive" as const } },
            { description: { contains: query.q, mode: "insensitive" as const } },
          ],
        }
      : {}),
    ...(query.location ? { location: { equals: query.location, mode: "insensitive" as const } } : {}),
    ...(query.industry ? { industryTags: { has: query.industry } } : {}),
    status: "APPROVED" as const,
  };
}
