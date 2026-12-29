import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { deleteFaqItem, upsertFaqItem } from "@/lib/db";

const faqSchema = z.object({
  id: z.string().optional(),
  question: z.object({ ar: z.string().min(3), en: z.string().min(3) }),
  answer: z.object({ ar: z.string().min(3), en: z.string().min(3) }),
  category: z.enum(["general", "service"]).default("general"),
});

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = faqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid FAQ item" }, { status: 400 });
  }
  const saved = upsertFaqItem({
    ...parsed.data,
    id: parsed.data.id || `faq-${Date.now()}`,
  });
  return NextResponse.json({ success: true, item: saved });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const ok = deleteFaqItem(id);
  return NextResponse.json({ success: ok });
}
