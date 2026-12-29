import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { updatePackageById } from "@/lib/db";

const patchSchema = z.object({
  price: z.number().min(0).max(10000000).optional(),
  isStartingFrom: z.boolean().optional(),
  isMonthly: z.boolean().optional(),
  isPopular: z.boolean().optional(),
  isVisible: z.boolean().optional(),
  isProposedPrice: z.boolean().optional(),
  name: z.string().trim().min(2).max(80).optional(),
  tagline: z.object({ ar: z.string().min(2), en: z.string().min(2) }).optional(),
  features: z.array(z.object({ ar: z.string().min(1), en: z.string().min(1) })).optional(),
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
    const updated = updatePackageById(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, package: updated });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
