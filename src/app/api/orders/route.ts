import { NextResponse } from "next/server";
import { z } from "zod";
import { createLanguageSuggestion, createOrder, readStore } from "@/lib/db";
import { calculatePriceByTier } from "@/lib/utils";
import type { ProjectOrder } from "@/types/store";

const orderSchema = z.object({
  fullName: z.string().trim().min(2, "الاسم الكامل مطلوب").max(120),
  phone: z.string().trim().min(7, "رقم الهاتف مطلوب").max(30),
  companyName: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("البريد الإلكتروني غير صالح").optional().or(z.literal("")),
  serviceSlug: z.string().trim().min(1),
  packageId: z.string().trim().min(1),
  projectLanguageId: z.string().trim().max(100).optional().default(""),
  projectLanguageVariant: z.string().trim().max(80).optional().default(""),
  projectLanguageCustom: z.string().trim().max(120).optional().default(""),
  projectDescription: z.string().trim().min(10, "يرجى كتابة وصف مختصر للمشروع (10 أحرف على الأقل)").max(4000),
  budget: z.string().trim().max(120).optional().default(""),
  referenceLinks: z.string().trim().max(1000).optional().default(""),
  uploadedFiles: z
    .array(
      z.object({
        name: z.string().max(200),
        size: z.number().max(25 * 1024 * 1024),
        type: z.string().max(100),
      })
    )
    .max(8)
    .optional()
    .default([]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "يرجى التحقق من الحقول المطلوبة.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const store = readStore();
    const pkg = store.packages.find((p) => p.id === parsed.data.packageId && p.isVisible);
    const service = store.services.find((s) => s.slug === parsed.data.serviceSlug) || store.services.find((s) => s.id === pkg?.serviceId);

    if (!pkg || !service) {
      return NextResponse.json({ error: "الخدمة أو الباقة المختارة غير موجودة." }, { status: 404 });
    }
    if (service.isComingSoon) {
      return NextResponse.json(
        { error: "هذه الخدمة غير متاحة للطلب حالياً (Coming Soon)." },
        { status: 400 }
      );
    }

    const customLang = parsed.data.projectLanguageCustom?.trim() || "";
    const langOption = parsed.data.projectLanguageId
      ? store.projectLanguages.find(
          (l) => l.id === parsed.data.projectLanguageId && l.isActive
        )
      : undefined;

    if (!langOption && !customLang) {
      return NextResponse.json(
        { error: "يرجى اختيار لغة أو لهجة تنفيذ المشروع، أو كتابة اللغة المطلوبة." },
        { status: 400 }
      );
    }

    const isCustomPending = !langOption && Boolean(customLang);
    const computedPrice = langOption
      ? calculatePriceByTier(pkg.price, langOption.tier)
      : 0;
    const multiplier = langOption
      ? langOption.tier === "tier3"
        ? 4
        : langOption.tier === "tier2"
          ? 2
          : 1
      : undefined;
    const validVariant =
      langOption?.variants?.includes(parsed.data.projectLanguageVariant)
        ? parsed.data.projectLanguageVariant
        : undefined;

    const reference = `STK-${new Date().getFullYear().toString().slice(-2)}${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: ProjectOrder = {
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      reference,
      createdAt: new Date().toISOString(),
      status: "new",
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      companyName: parsed.data.companyName || undefined,
      email: parsed.data.email || undefined,
      serviceSlug: service.slug,
      serviceName: service.name.ar,
      packageId: pkg.id,
      packageName: pkg.name,
      packagePrice: computedPrice,
      basePackagePrice: pkg.price,
      pricingTier: langOption?.tier,
      pricingMultiplier: multiplier,
      projectLanguageId: langOption?.id,
      projectLanguageName: langOption ? langOption.nameAr : customLang,
      projectLanguageNameEn: langOption ? langOption.nameEn : undefined,
      projectLanguageVariant: validVariant,
      projectLanguageCustom: isCustomPending ? customLang : undefined,
      pricePendingReview: isCustomPending || undefined,
      isStartingFrom: pkg.isStartingFrom,
      isMonthly: pkg.isMonthly,
      projectDescription: parsed.data.projectDescription,
      budget: parsed.data.budget || undefined,
      referenceLinks: parsed.data.referenceLinks || undefined,
      uploadedFiles: parsed.data.uploadedFiles,
    };

    createOrder(newOrder);

    if (isCustomPending) {
      createLanguageSuggestion({
        id: `lsug-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        requestedLanguage: customLang,
        packageId: pkg.id,
        packageName: pkg.name,
        serviceSlug: service.slug,
        customerName: parsed.data.fullName,
        customerPhone: parsed.data.phone,
        status: "pending",
      });
    }

    return NextResponse.json(
      {
        success: true,
        order: {
          reference: newOrder.reference,
          fullName: newOrder.fullName,
          serviceName: newOrder.serviceName,
          packageName: newOrder.packageName,
          packagePrice: newOrder.packagePrice,
          basePackagePrice: newOrder.basePackagePrice,
          projectLanguageName: newOrder.projectLanguageName,
          projectLanguageNameEn: newOrder.projectLanguageNameEn,
          projectLanguageVariant: newOrder.projectLanguageVariant,
          pricePendingReview: newOrder.pricePendingReview,
          isStartingFrom: newOrder.isStartingFrom,
          isMonthly: newOrder.isMonthly,
          createdAt: newOrder.createdAt,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "تعذر إرسال الطلب حالياً. يرجى المحاولة لاحقاً." }, { status: 500 });
  }
}
