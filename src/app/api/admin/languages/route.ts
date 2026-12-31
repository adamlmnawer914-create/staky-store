import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { deleteProjectLanguage, readStore, upsertProjectLanguage } from "@/lib/db";
import { LANGUAGE_GROUPS } from "@/data/seed-languages";
import type { ProjectLanguageOption } from "@/types/store";

const createSchema = z.object({
  id: z.string().trim().optional(),
  nameAr: z.string().trim().min(1).max(100),
  nameEn: z.string().trim().min(1).max(100),
  groupId: z.string().trim().min(1).max(60),
  groupLabel: z.object({ ar: z.string().trim().min(1), en: z.string().trim().min(1) }).optional(),
  tier: z.enum(["tier1", "tier2", "tier3"]),
  variants: z.array(z.string().trim().min(1).max(60)).optional(),
  isActive: z.boolean().optional().default(true),
  order: z.number().int().min(0).max(9999).optional(),
});

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", details: parsed.error.flatten() }, { status: 400 });
    }
    const store = readStore();
    const grp = LANGUAGE_GROUPS.find((g) => g.id === parsed.data.groupId);
    const id =
      parsed.data.id ||
      `lang-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    const item: ProjectLanguageOption = {
      id,
      nameAr: parsed.data.nameAr,
      nameEn: parsed.data.nameEn,
      groupId: parsed.data.groupId,
      groupLabel: parsed.data.groupLabel || grp?.label || { ar: parsed.data.groupId, en: parsed.data.groupId },
      tier: parsed.data.tier,
      ...(parsed.data.variants && parsed.data.variants.length > 0
        ? { variants: parsed.data.variants }
        : {}),
      isActive: parsed.data.isActive,
      order: parsed.data.order ?? store.projectLanguages.length + 100,
    };

    const saved = upsertProjectLanguage(item);
    return NextResponse.json({ success: true, item: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save language" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  const ok = deleteProjectLanguage(id);
  if (!ok) {
    return NextResponse.json({ error: "Language not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
