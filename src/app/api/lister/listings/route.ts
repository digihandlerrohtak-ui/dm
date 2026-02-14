import { NextRequest, NextResponse } from "next/server";
import { updateFounderListing } from "@/server/lister/listings";

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const updated = await updateFounderListing(body);
  return NextResponse.json(updated);
}
