import { NextResponse } from "next/server";
import { getPublicStoreData } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = getPublicStoreData();
  return NextResponse.json(data);
}
