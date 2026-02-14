import { NextResponse } from "next/server";
import { getActivityLogs } from "@/server/admin/actions";

export async function GET() {
  return NextResponse.json(await getActivityLogs());
}
