import { describe, expect, it } from "vitest";
import { buildDirectoryWhere, buildFilterUrl } from "../../src/lib/directory/filters";

describe("directory filters", () => {
  it("builds prisma where clause from query", () => {
    const where = buildDirectoryWhere({ q: "ava", location: "SF", industry: "AI", sort: "updatedAt", order: "desc", page: 1, pageSize: 20 });
    expect(where.status).toBe("APPROVED");
    expect(where.location).toEqual({ equals: "SF", mode: "insensitive" });
    expect(where.industryTags).toEqual({ has: "AI" });
  });

  it("syncs patch to url and resets page", () => {
    const url = buildFilterUrl("/directory", { location: "NYC" } as any, new URLSearchParams("page=3&q=seed"));
    expect(url).toContain("location=NYC");
    expect(url).toContain("page=1");
  });
});
