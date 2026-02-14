import { NextRequest, NextResponse } from "next/server";
import { reviewListing } from "@/server/admin/actions";

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const result = await reviewListing(body.kind, body.id, body.status, body.adminId);
  return NextResponse.json(result);
}
