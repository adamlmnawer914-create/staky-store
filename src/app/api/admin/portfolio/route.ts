import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { deletePortfolioItem, upsertPortfolioItem } from "@/lib/db";

const portfolioSchema = z.object({
  id: z.string().optional(),
  title: z.object({ ar: z.string().min(2), en: z.string().min(2) }),
  serviceSlug: z.string().min(2),
  serviceLabel: z.object({ ar: z.string().min(2), en: z.string().min(2) }),
  category: z.string().default("web"),
  badge: z.enum(["Demo", "Concept"]).default("Concept"),
  description: z.object({ ar: z.string().min(4), en: z.string().min(4) }),
  tags: z.array(z.string()).default([]),
  gradient: z.string().default("from-violet-500 via-blue-500 to-cyan-400"),
  accent: z.string().default("#7C3AED"),
  previewUrl: z.string().optional(),
  visualType: z
    .enum(["landing", "ecommerce", "mobile", "system", "ai", "branding", "uiux", "motion"])
    .default("landing"),
  isVisible: z.boolean().default(true),
});

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = portfolioSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid portfolio item" }, { status: 400 });
  }
  const saved = upsertPortfolioItem({
    ...parsed.data,
    id: parsed.data.id || `port-${Date.now()}`,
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
  const ok = deletePortfolioItem(id);
  return NextResponse.json({ success: ok });
}
