import { NextResponse } from "next/server";
import { z } from "zod";
import { createLanguageSuggestion, createOrder, readStore } from "@/lib/db";
import { calculatePriceForTiers } from "@/lib/utils";
import type { PricingTierId, ProjectOrder, SelectedLanguageEntry } from "@/types/store";

const selectedLangItemSchema = z.object({
  languageId: z.string().trim().max(100).optional(),
  variant: z.string().trim().max(80).optional(),
  customText: z.string().trim().max(120).optional(),
});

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
  projectLanguagesSelected: z.array(selectedLangItemSchema).max(5).optional(),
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
    const rawPkg = store.packages.find(
      (p) => p.id === parsed.data.packageId || p.slug === parsed.data.packageId
    );
    const service = rawPkg
      ? store.services.find((s) => s.id === rawPkg.serviceId)
      : undefined;

    if (!rawPkg || !service) {
      return NextResponse.json({ error: "الخدمة أو الباقة المختارة غير موجودة." }, { status: 404 });
    }
    if (parsed.data.serviceSlug && service.slug !== parsed.data.serviceSlug) {
      return NextResponse.json(
        { error: "الباقة المختارة لا تتبع للخدمة المحددة." },
        { status: 400 }
      );
    }
    if (service.isComingSoon) {
      return NextResponse.json(
        { error: "هذه الخدمة غير متاحة للطلب حالياً (Coming Soon)." },
        { status: 403 }
      );
    }
    if (!rawPkg.isVisible) {
      return NextResponse.json(
        { error: "هذه الباقة غير متاحة للطلب حالياً." },
        { status: 403 }
      );
    }
    const pkg = rawPkg;

    const requiredCount = pkg.includedLanguages && pkg.includedLanguages > 1 ? pkg.includedLanguages : 1;

    // Normalize into array of selections (supports both multi-lang and single-lang payloads)
    const rawSelections =
      parsed.data.projectLanguagesSelected && parsed.data.projectLanguagesSelected.length > 0
        ? parsed.data.projectLanguagesSelected
        : parsed.data.projectLanguageId || parsed.data.projectLanguageCustom
          ? [
              {
                languageId: parsed.data.projectLanguageId || undefined,
                variant: parsed.data.projectLanguageVariant || undefined,
                customText: parsed.data.projectLanguageCustom || undefined,
              },
            ]
          : [];

    if (rawSelections.length === 0) {
      return NextResponse.json(
        { error: "يرجى اختيار لغة أو لهجة تنفيذ المشروع قبل إرسال الطلب." },
        { status: 400 }
      );
    }

    if (rawSelections.length > requiredCount) {
      return NextResponse.json(
        { error: `لا يُسمح باختيار أكثر من ${requiredCount} لغات ضمن هذه الباقة.` },
        { status: 400 }
      );
    }

    if (requiredCount > 1 && rawSelections.length < requiredCount) {
      return NextResponse.json(
        {
          error:
            requiredCount === 2
              ? "يرجى اختيار اللغتين المطلوبتين لهذه الباقة."
              : `يرجى اختيار ${requiredCount} لغات مختلفة لهذه الباقة.`,
        },
        { status: 400 }
      );
    }

    const seenIds = new Set<string>();
    const resolvedEntries: SelectedLanguageEntry[] = [];
    const customSuggestions: string[] = [];

    for (const entry of rawSelections) {
      const customText = entry.customText?.trim() || "";
      if (entry.languageId) {
        const opt = store.projectLanguages.find(
          (l) => l.id === entry.languageId && l.isActive
        );
        if (!opt) {
          return NextResponse.json(
            { error: "إحدى اللغات المختارة غير متوفرة حالياً." },
            { status: 400 }
          );
        }
        if (seenIds.has(opt.id)) {
          return NextResponse.json(
            { error: "لا يمكن اختيار اللغة أو اللهجة نفسها مرتين." },
            { status: 400 }
          );
        }
        seenIds.add(opt.id);
        const validVariant =
          entry.variant && opt.variants?.includes(entry.variant)
            ? entry.variant
            : undefined;
        resolvedEntries.push({
          languageId: opt.id,
          nameAr: opt.nameAr,
          nameEn: opt.nameEn,
          ...(validVariant ? { variant: validVariant } : {}),
          tier: opt.tier,
        });
      } else if (customText) {
        if (seenIds.has(`custom:${customText.toLowerCase()}`)) {
          return NextResponse.json(
            { error: "لا يمكن اختيار اللغة نفسها مرتين." },
            { status: 400 }
          );
        }
        seenIds.add(`custom:${customText.toLowerCase()}`);
        customSuggestions.push(customText);
        resolvedEntries.push({
          nameAr: customText,
          customText,
        });
      } else {
        return NextResponse.json(
          { error: "يرجى استكمال اختيار جميع اللغات المطلوبة." },
          { status: 400 }
        );
      }
    }

    const hasCustomPending = customSuggestions.length > 0;
    const tiers: PricingTierId[] = resolvedEntries
      .map((e) => e.tier)
      .filter((t): t is PricingTierId => Boolean(t));

    const pricingCalc = !hasCustomPending && tiers.length > 0
      ? calculatePriceForTiers(pkg.price, tiers)
      : null;

    const combinedNameAr = resolvedEntries
      .map((e) => `${e.nameAr}${e.variant ? ` (${e.variant})` : ""}`)
      .join(" + ");
    const combinedNameEn = resolvedEntries
      .map((e) => `${e.nameEn || e.nameAr}${e.variant ? ` (${e.variant})` : ""}`)
      .join(" + ");
    const primaryEntry = resolvedEntries[0];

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
      packagePrice: pricingCalc ? pricingCalc.finalPrice : 0,
      basePackagePrice: pkg.price,
      pricingTier: pricingCalc?.tier,
      pricingMultiplier: pricingCalc?.multiplier,
      projectLanguageId: primaryEntry?.languageId,
      projectLanguageName: combinedNameAr,
      projectLanguageNameEn: combinedNameEn,
      projectLanguageVariant: primaryEntry?.variant,
      projectLanguageCustom: hasCustomPending ? customSuggestions.join(", ") : undefined,
      projectLanguagesSelected: resolvedEntries,
      pricePendingReview: hasCustomPending || undefined,
      isStartingFrom: pkg.isStartingFrom,
      isMonthly: pkg.isMonthly,
      projectDescription: parsed.data.projectDescription,
      budget: parsed.data.budget || undefined,
      referenceLinks: parsed.data.referenceLinks || undefined,
      uploadedFiles: parsed.data.uploadedFiles,
    };

    createOrder(newOrder);

    for (const sug of customSuggestions) {
      createLanguageSuggestion({
        id: `lsug-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        requestedLanguage: sug,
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
          projectLanguagesSelected: newOrder.projectLanguagesSelected,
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
