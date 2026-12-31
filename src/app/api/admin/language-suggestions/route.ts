import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { updateLanguageSuggestion, upsertProjectLanguage, readStore } from "@/lib/db";
import { LANGUAGE_GROUPS } from "@/data/seed-languages";

const patchSchema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(["pending", "approved", "dismissed"]),
  assignedTier: z.enum(["tier1", "tier2", "tier3"]).optional(),
  addToCatalog: z.boolean().optional().default(false),
  groupId: z.string().trim().optional().default("foreign"),
  nameEn: z.string().trim().optional(),
  notes: z.string().trim().max(500).optional(),
});

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const updated = updateLanguageSuggestion(parsed.data.id, {
      status: parsed.data.status,
      ...(parsed.data.assignedTier ? { assignedTier: parsed.data.assignedTier } : {}),
      ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
    });
    if (!updated) {
      return NextResponse.json({ error: "Suggestion not found" }, { status: 404 });
    }

    let createdLanguage = null;
    if (
      parsed.data.status === "approved" &&
      parsed.data.addToCatalog &&
      parsed.data.assignedTier
    ) {
      const store = readStore();
      const grp = LANGUAGE_GROUPS.find((g) => g.id === parsed.data.groupId) || LANGUAGE_GROUPS[7];
      createdLanguage = upsertProjectLanguage({
        id: `lang-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        nameAr: updated.requestedLanguage,
        nameEn: parsed.data.nameEn?.trim() || updated.requestedLanguage,
        groupId: grp.id,
        groupLabel: grp.label,
        tier: parsed.data.assignedTier,
        isActive: true,
        order: store.projectLanguages.length + 100,
      });
    }

    return NextResponse.json({ success: true, suggestion: updated, createdLanguage });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
