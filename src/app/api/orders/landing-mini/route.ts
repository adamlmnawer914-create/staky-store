import { NextResponse } from "next/server";
import { z } from "zod";
import { createOrder, readStore, saveOrderUploadedFile } from "@/lib/db";
import { calculatePriceByTier } from "@/lib/utils";
import type {
  LandingMiniBrief,
  OrderUploadedAsset,
  ProjectOrder,
} from "@/types/store";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_DOC_BYTES = 8 * 1024 * 1024; // 8 MB

const ALLOWED_LOGO_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
]);

const ALLOWED_RASTER_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
]);

const ALLOWED_ADDITIONAL_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
]);

const uploadedInputSchema = z.object({
  name: z.string().trim().min(1).max(180),
  mimeType: z.string().trim().min(3).max(100),
  size: z.number().int().positive().max(MAX_DOC_BYTES),
  dataUrl: z.string().min(20),
});

const hexColorRegex = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;

const landingMiniOrderSchema = z
  .object({
    // Stage 1: Brand & Company
    brandName: z.string().trim().min(2, "اسم الشركة أو العلامة التجارية مطلوب").max(120),
    brandLogo: uploadedInputSchema.nullable().optional(),
    businessType: z.string().trim().min(2, "نوع النشاط التجاري مطلوب").max(100),
    businessSummary: z.string().trim().min(6, "يرجى كتابة وصف مختصر للنشاط التجاري").max(1200),
    socialLinks: z.string().trim().max(800).optional().default(""),

    // Stage 2: Product Info
    productName: z.string().trim().min(2, "اسم المنتج مطلوب").max(140),
    productImages: z
      .array(uploadedInputSchema)
      .min(1, "يرجى رفع صورة واحدة للمنتج على الأقل")
      .max(6, "الحد الأقصى 6 صور للمنتج"),
    productPrice: z.string().trim().min(1, "سعر المنتج مطلوب").max(80),
    productDescription: z.string().trim().min(10, "يرجى كتابة وصف واضح للمنتج (10 أحرف على الأقل)").max(2500),
    productFeatures: z
      .array(z.string().trim().min(2).max(220))
      .min(1, "يرجى إضافة ميزة واحدة للمنتج على الأقل")
      .max(12),
    hasPromo: z.boolean(),
    originalPrice: z.string().trim().max(80).optional().default(""),
    promoPrice: z.string().trim().max(80).optional().default(""),
    promoDetails: z.string().trim().max(500).optional().default(""),

    // Stage 3: Design & Identity
    designStyle: z.enum(["minimal", "luxury", "modern", "creative"]),
    paletteName: z.string().trim().max(80).optional().default(""),
    primaryColor: z.string().trim().regex(hexColorRegex, "لون الهوية الأساسي غير صالح"),
    accentColor: z.string().trim().regex(hexColorRegex, "اللون الثانوي غير صالح"),
    designReferenceImage: uploadedInputSchema.nullable().optional(),
    designNotes: z.string().trim().max(1500).optional().default(""),

    // Stage 4: Strictly Approved Catalog Language Only (1 language)
    languageId: z.string().trim().min(1, "يرجى اختيار لغة تنفيذ الصفحة من القائمة المعتمدة"),
    languageVariant: z.string().trim().max(80).optional().default(""),

    // Stage 5: Contact Settings
    ordersWhatsappNumber: z
      .string()
      .trim()
      .min(7, "رقم WhatsApp لاستقبال الطلبات مطلوب")
      .max(30)
      .refine((v) => /\d{7,}/.test(v.replace(/[^\d]/g, "")), "يرجى إدخال رقم WhatsApp صحيح"),
    ctaButtonText: z.string().trim().min(2, "نص زر الطلب مطلوب").max(80),
    extraContactLinks: z.string().trim().max(800).optional().default(""),

    // Stage 6: Domain & Additional Materials
    ownsDomain: z.boolean(),
    domainName: z.string().trim().max(160).optional().default(""),
    extraReferenceLinks: z.string().trim().max(1000).optional().default(""),
    additionalFiles: z.array(uploadedInputSchema).max(4).optional().default([]),
  })
  .superRefine((data, ctx) => {
    if (data.hasPromo) {
      if (!data.originalPrice.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["originalPrice"],
          message: "يرجى إدخال السعر الأصلي قبل التخفيض",
        });
      }
      if (!data.promoPrice.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["promoPrice"],
          message: "يرجى إدخال سعر العرض الترويجي",
        });
      }
      if (!data.promoDetails.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["promoDetails"],
          message: "يرجى توضيح تفاصيل التخفيض أو العرض",
        });
      }
    }
    if (data.ownsDomain) {
      const d = data.domainName.trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
      if (!d || !/^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/.test(d)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["domainName"],
          message: "يرجى إدخال اسم دومين صالح (مثال: mybrand.ma أو store.com)",
        });
      }
    }
  });

function decodeAndVerifyFile(
  item: z.infer<typeof uploadedInputSchema>,
  allowedMimes: Set<string>,
  maxBytes: number,
  labelAr: string
): { buffer: Buffer; mimeType: string } {
  if (!allowedMimes.has(item.mimeType)) {
    throw new Error(`صيغة الملف غير مدعومة في (${labelAr}): ${item.name}`);
  }
  const match = item.dataUrl.match(/^data:([a-zA-Z0-9.+/-]+);base64,([A-Za-z0-9+/=\r\n]+)$/);
  if (!match) {
    throw new Error(`بيانات الملف المرفوع غير صالحة (${labelAr}): ${item.name}`);
  }
  const headerMime = match[1].toLowerCase();
  if (!allowedMimes.has(headerMime)) {
    throw new Error(`نوع محتوى الملف غير مسموح به (${labelAr}): ${item.name}`);
  }

  const buffer = Buffer.from(match[2], "base64");
  if (buffer.byteLength === 0 || buffer.byteLength > maxBytes) {
    throw new Error(
      `حجم الملف (${item.name}) يتجاوز الحد المسموح (${Math.round(maxBytes / (1024 * 1024))}MB).`
    );
  }

  // Magic-byte signature verification
  if (headerMime === "image/png") {
    if (buffer.byteLength < 8 || buffer[0] !== 0x89 || buffer[1] !== 0x50 || buffer[2] !== 0x4e || buffer[3] !== 0x47) {
      throw new Error(`الملف (${item.name}) ليس صورة PNG صالحة.`);
    }
  } else if (headerMime === "image/jpeg") {
    if (buffer.byteLength < 3 || buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) {
      throw new Error(`الملف (${item.name}) ليس صورة JPG صالحة.`);
    }
  } else if (headerMime === "image/webp") {
    const riff = buffer.subarray(0, 4).toString("ascii");
    const webp = buffer.subarray(8, 12).toString("ascii");
    if (buffer.byteLength < 12 || riff !== "RIFF" || webp !== "WEBP") {
      throw new Error(`الملف (${item.name}) ليس صورة WebP صالحة.`);
    }
  } else if (headerMime === "application/pdf") {
    const pdfSig = buffer.subarray(0, 5).toString("ascii");
    if (pdfSig !== "%PDF-") {
      throw new Error(`الملف (${item.name}) ليس مستند PDF صالحاً.`);
    }
  } else if (headerMime === "image/svg+xml") {
    const text = buffer.toString("utf8");
    if (!/<svg[\s>]/i.test(text) || /<script[\s>]|on\w+\s*=|javascript:/i.test(text)) {
      throw new Error(`ملف الشعار SVG (${item.name}) غير صالح أو يحتوي على عناصر غير آمنة.`);
    }
  }

  return { buffer, mimeType: headerMime };
}

function generateUniqueReference(existingRefs: Set<string>): string {
  const yearSuffix = new Date().getFullYear().toString().slice(-2);
  for (let attempt = 0; attempt < 20; attempt++) {
    const rand = Math.floor(10000 + Math.random() * 90000);
    const ref = `STK-LM-${yearSuffix}${rand}`;
    if (!existingRefs.has(ref)) return ref;
  }
  return `STK-LM-${Date.now().toString(36).toUpperCase()}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = landingMiniOrderSchema.safeParse(body);

    if (!parsed.success) {
      const flat = parsed.error.flatten();
      const firstFieldError = Object.values(flat.fieldErrors).flat()[0];
      return NextResponse.json(
        {
          error: firstFieldError || "يرجى التحقق من جميع الحقول المطلوبة قبل إرسال الطلب.",
          details: flat.fieldErrors,
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const store = readStore();
    const pkg = store.packages.find((p) => p.id === "pkg-landing-mini" && p.isVisible);
    const service = pkg ? store.services.find((s) => s.id === pkg.serviceId) : undefined;

    if (!pkg || !service || service.isComingSoon) {
      return NextResponse.json(
        { error: "باقة Landing Mini غير متاحة للطلب حالياً." },
        { status: 403 }
      );
    }

    // Strict catalog-only language validation (linked directly to Admin-managed projectLanguages)
    const langOpt = (store.projectLanguages || []).find(
      (l) => l.id === d.languageId && l.isActive
    );
    if (!langOpt) {
      return NextResponse.json(
        { error: "يرجى اختيار لغة أو لهجة معتمدة ومفعّلة في STAKY Store." },
        { status: 400 }
      );
    }

    const validVariant =
      d.languageVariant && langOpt.variants?.includes(d.languageVariant)
        ? d.languageVariant
        : undefined;

    const languageDirection: "rtl" | "ltr" =
      langOpt.groupId === "foreign" ? "ltr" : "rtl";

    const finalPrice = calculatePriceByTier(pkg.price, langOpt.tier);
    const multiplier = langOpt.tier === "tier3" ? 4 : langOpt.tier === "tier2" ? 2 : 1;

    // Validate all uploaded files BEFORE persisting anything
    const pendingToSave: {
      category: OrderUploadedAsset["category"];
      name: string;
      buffer: Buffer;
      mimeType: string;
      dataUrl: string;
    }[] = [];

    if (d.brandLogo) {
      const verified = decodeAndVerifyFile(d.brandLogo, ALLOWED_LOGO_MIMES, MAX_IMAGE_BYTES, "الشعار");
      pendingToSave.push({
        category: "logo",
        name: d.brandLogo.name,
        buffer: verified.buffer,
        mimeType: verified.mimeType,
        dataUrl: d.brandLogo.dataUrl,
      });
    }

    for (const img of d.productImages) {
      const verified = decodeAndVerifyFile(img, ALLOWED_RASTER_MIMES, MAX_IMAGE_BYTES, "صور المنتج");
      pendingToSave.push({
        category: "product",
        name: img.name,
        buffer: verified.buffer,
        mimeType: verified.mimeType,
        dataUrl: img.dataUrl,
      });
    }

    if (d.designReferenceImage) {
      const verified = decodeAndVerifyFile(
        d.designReferenceImage,
        ALLOWED_RASTER_MIMES,
        MAX_IMAGE_BYTES,
        "الصورة المرجعية للتصميم"
      );
      pendingToSave.push({
        category: "design_reference",
        name: d.designReferenceImage.name,
        buffer: verified.buffer,
        mimeType: verified.mimeType,
        dataUrl: d.designReferenceImage.dataUrl,
      });
    }

    for (const extra of d.additionalFiles) {
      const verified = decodeAndVerifyFile(
        extra,
        ALLOWED_ADDITIONAL_MIMES,
        MAX_DOC_BYTES,
        "الملفات الإضافية"
      );
      pendingToSave.push({
        category: "additional",
        name: extra.name,
        buffer: verified.buffer,
        mimeType: verified.mimeType,
        dataUrl: extra.dataUrl,
      });
    }

    const existingRefs = new Set(store.orders.map((o) => o.reference));
    const reference = generateUniqueReference(existingRefs);
    const orderId = `ord-lm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    // Persist files & link to unique order reference
    const uploadedAssets: OrderUploadedAsset[] = pendingToSave.map((f, idx) => {
      const saved = saveOrderUploadedFile(reference, f.name, f.buffer, f.mimeType);
      const keepInlinePreview =
        f.mimeType.startsWith("image/") && f.dataUrl.length <= 420_000;
      return {
        id: `ast-${idx + 1}-${Date.now().toString(36)}`,
        category: f.category,
        name: f.name,
        mimeType: f.mimeType,
        size: f.buffer.byteLength,
        url: saved.url,
        ...(keepInlinePreview ? { previewDataUrl: f.dataUrl } : {}),
      };
    });

    const cleanDomain = d.ownsDomain
      ? d.domainName.trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "")
      : undefined;

    const brief: LandingMiniBrief = {
      brandName: d.brandName,
      businessType: d.businessType,
      businessSummary: d.businessSummary,
      ...(d.socialLinks ? { socialLinks: d.socialLinks } : {}),
      productName: d.productName,
      productPrice: d.productPrice,
      productDescription: d.productDescription,
      productFeatures: d.productFeatures,
      hasPromo: d.hasPromo,
      ...(d.hasPromo
        ? {
            originalPrice: d.originalPrice,
            promoPrice: d.promoPrice,
            promoDetails: d.promoDetails,
          }
        : {}),
      designStyle: d.designStyle,
      ...(d.paletteName ? { paletteName: d.paletteName } : {}),
      primaryColor: d.primaryColor,
      accentColor: d.accentColor,
      ...(d.designNotes ? { designNotes: d.designNotes } : {}),
      languageDirection,
      ordersWhatsappNumber: d.ordersWhatsappNumber,
      ctaButtonText: d.ctaButtonText,
      ...(d.extraContactLinks ? { extraContactLinks: d.extraContactLinks } : {}),
      ownsDomain: d.ownsDomain,
      ...(cleanDomain ? { domainName: cleanDomain } : {}),
      ...(d.extraReferenceLinks ? { extraReferenceLinks: d.extraReferenceLinks } : {}),
    };

    const langLabelAr = `${langOpt.nameAr}${validVariant ? ` (${validVariant})` : ""}`;
    const langLabelEn = `${langOpt.nameEn}${validVariant ? ` (${validVariant})` : ""}`;

    const summaryDescription = [
      `[Landing Mini] العلامة: ${d.brandName} (${d.businessType})`,
      `المنتج: ${d.productName} — السعر: ${d.hasPromo ? `${d.promoPrice} بدلاً من ${d.originalPrice} (${d.promoDetails})` : d.productPrice}`,
      `الأسلوب: ${d.designStyle.toUpperCase()} | الألوان: ${d.primaryColor} + ${d.accentColor}`,
      `زر الطلب: "${d.ctaButtonText}" → WhatsApp: ${d.ordersWhatsappNumber}`,
      `الدومين: ${d.ownsDomain && cleanDomain ? cleanDomain : "سيشتريه العميل لاحقاً"}`,
    ].join(" • ");

    const newOrder: ProjectOrder = {
      id: orderId,
      reference,
      createdAt: new Date().toISOString(),
      status: "new",
      orderSource: "landing-mini",
      fullName: d.brandName,
      phone: d.ordersWhatsappNumber,
      companyName: d.brandName,
      serviceSlug: service.slug,
      serviceName: service.name.ar,
      packageId: pkg.id,
      packageName: pkg.name,
      packagePrice: finalPrice,
      basePackagePrice: pkg.price,
      pricingTier: langOpt.tier,
      pricingMultiplier: multiplier,
      projectLanguageId: langOpt.id,
      projectLanguageName: langLabelAr,
      projectLanguageNameEn: langLabelEn,
      projectLanguageVariant: validVariant,
      projectLanguagesSelected: [
        {
          languageId: langOpt.id,
          nameAr: langOpt.nameAr,
          nameEn: langOpt.nameEn,
          ...(validVariant ? { variant: validVariant } : {}),
          tier: langOpt.tier,
        },
      ],
      isStartingFrom: false,
      isMonthly: false,
      projectDescription: summaryDescription,
      referenceLinks: [d.socialLinks, d.extraContactLinks, d.extraReferenceLinks]
        .filter(Boolean)
        .join(" | ") || undefined,
      uploadedFiles: uploadedAssets.map((a) => ({
        name: a.name,
        size: a.size,
        type: a.mimeType,
        url: a.url,
      })),
      uploadedAssets,
      landingMiniBrief: brief,
    };

    createOrder(newOrder);

    return NextResponse.json(
      {
        success: true,
        order: {
          id: newOrder.id,
          reference: newOrder.reference,
          createdAt: newOrder.createdAt,
          brandName: d.brandName,
          productName: d.productName,
          designStyle: d.designStyle,
          packageName: pkg.name,
          basePackagePrice: pkg.price,
          packagePrice: finalPrice,
          pricingTier: langOpt.tier,
          pricingMultiplier: multiplier,
          projectLanguageName: langLabelAr,
          projectLanguageNameEn: langLabelEn,
          languageDirection,
          ordersWhatsappNumber: d.ordersWhatsappNumber,
          ctaButtonText: d.ctaButtonText,
          ownsDomain: d.ownsDomain,
          domainName: cleanDomain,
          assetsCount: uploadedAssets.length,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const msg =
      err instanceof Error && err.message
        ? err.message
        : "تعذر حفظ الطلب أو رفع الملفات حالياً. يرجى المحاولة مرة أخرى.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
