import { NextResponse } from "next/server";
import { z } from "zod";
import { createLanguageSuggestion } from "@/lib/db";
import type { LanguageSuggestion } from "@/types/store";

const suggestSchema = z.object({
  requestedLanguage: z.string().trim().min(2, "يرجى كتابة اسم اللغة أو اللهجة").max(120),
  packageId: z.string().trim().max(100).optional(),
  packageName: z.string().trim().max(120).optional(),
  serviceSlug: z.string().trim().max(120).optional(),
  customerName: z.string().trim().max(120).optional(),
  customerPhone: z.string().trim().max(30).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = suggestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "يرجى إدخال اسم اللغة أو اللهجة المطلوبة." },
        { status: 400 }
      );
    }

    const suggestion: LanguageSuggestion = {
      id: `lsug-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      requestedLanguage: parsed.data.requestedLanguage,
      packageId: parsed.data.packageId || undefined,
      packageName: parsed.data.packageName || undefined,
      serviceSlug: parsed.data.serviceSlug || undefined,
      customerName: parsed.data.customerName || undefined,
      customerPhone: parsed.data.customerPhone || undefined,
      status: "pending",
    };

    createLanguageSuggestion(suggestion);
    return NextResponse.json({ success: true, suggestion }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "تعذر إرسال الاقتراح حالياً." }, { status: 500 });
  }
}
