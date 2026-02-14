import { NextRequest, NextResponse } from "next/server";
import { deactivateUser, listUsers, updateUserRole } from "@/server/admin/actions";

export async function GET() {
  return NextResponse.json(await listUsers());
}

export async function PATCH(request: NextRequest) {
  const body = await request.json();
  if (body.action === "deactivate") return NextResponse.json(await deactivateUser(body.userId));
  return NextResponse.json(await updateUserRole(body.userId, body.role));
}
