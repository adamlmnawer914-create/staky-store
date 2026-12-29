import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readStore } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = readStore();
  return NextResponse.json({
    session,
    store,
  });
}
