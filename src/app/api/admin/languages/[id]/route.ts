import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { updateProjectLanguageById } from "@/lib/db";
import { LANGUAGE_GROUPS } from "@/data/seed-languages";

const patchSchema = z.object({
  nameAr: z.string().trim().min(1).max(100).optional(),
  nameEn: z.string().trim().min(1).max(100).optional(),
  groupId: z.string().trim().min(1).max(60).optional(),
  tier: z.enum(["tier1", "tier2", "tier3"]).optional(),
  variants: z.array(z.string().trim().min(1).max(60)).optional(),
  isActive: z.boolean().optional(),
  order: z.number().int().min(0).max(9999).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", details: parsed.error.flatten() }, { status: 400 });
    }
    const grp = parsed.data.groupId
      ? LANGUAGE_GROUPS.find((g) => g.id === parsed.data.groupId)
      : undefined;

    const updated = updateProjectLanguageById(id, {
      ...parsed.data,
      ...(grp ? { groupLabel: grp.label } : {}),
    });
    if (!updated) {
      return NextResponse.json({ error: "Language not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, item: updated });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
