import { NextRequest, NextResponse } from "next/server";
import { searchDirectory } from "@/server/directory/search";

export async function GET(request: NextRequest) {
  const kind = (request.nextUrl.searchParams.get("kind") ?? "founders") as "founders" | "companies";
  const data = await searchDirectory(kind, Object.fromEntries(request.nextUrl.searchParams.entries()));
  return NextResponse.json(data);
}
