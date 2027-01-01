import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  TIER_MULTIPLIERS,
  type Lang,
  type PackageItem,
  type PricingTierId,
} from "@/types/store";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = "212658230526";
export const DISPLAY_PHONE = "+212 658-230-526";

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function calculatePriceByTier(basePrice: number, tier: PricingTierId): number {
  const multiplier = TIER_MULTIPLIERS[tier] ?? 1;
  return Math.round(basePrice * multiplier);
}

export function getHighestTier(tiers: PricingTierId[]): PricingTierId {
  if (tiers.includes("tier3")) return "tier3";
  if (tiers.includes("tier2")) return "tier2";
  return "tier1";
}

export function calculatePriceForTiers(basePrice: number, tiers: PricingTierId[]): {
  tier: PricingTierId;
  multiplier: number;
  finalPrice: number;
} {
  const tier = getHighestTier(tiers);
  const multiplier = TIER_MULTIPLIERS[tier] ?? 1;
  return {
    tier,
    multiplier,
    finalPrice: Math.round(basePrice * multiplier),
  };
}

export function formatPackagePrice(
  pkg: Pick<PackageItem, "price" | "isStartingFrom" | "isMonthly">,
  lang: Lang = "ar"
): { main: string; prefix?: string; suffix?: string } {
  const formatted = `${formatNumber(pkg.price)} DH`;
  const prefix = pkg.isStartingFrom
    ? lang === "ar"
      ? "ابتداءً من"
      : "Starting from"
    : undefined;
  const suffix = pkg.isMonthly ? (lang === "ar" ? "/ شهر" : "/ month") : undefined;
  return {
    main: pkg.isStartingFrom ? `${formatted}+` : formatted,
    prefix,
    suffix,
  };
}

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER): string {
  const cleanPhone = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getServiceWhatsAppMessage(serviceName: string, lang: Lang = "ar"): string {
  if (lang === "en") {
    return `Hello STAKY STORE 👋\nI would like to inquire about the "${serviceName}" service and get advice on the right package for my project.`;
  }
  return `مرحباً STAKY STORE 👋\nأرغب في الاستفسار عن خدمة «${serviceName}» ومعرفة الباقة الأنسب لمشروعي.`;
}

export function getPackageWhatsAppMessage(
  serviceName: string,
  pkg: Pick<PackageItem, "name" | "price" | "isStartingFrom" | "isMonthly">,
  lang: Lang = "ar",
  projectLanguageLabel?: string,
  pricePendingReview?: boolean
): string {
  const priceText = pricePendingReview
    ? lang === "en"
      ? "Pending language review"
      : "يُحدد بعد مراجعة اللغة المطلوبة"
    : `${pkg.isStartingFrom ? (lang === "en" ? "Starting from " : "ابتداءً من ") : ""}${formatNumber(pkg.price)} DH${pkg.isStartingFrom ? "+" : ""}${pkg.isMonthly ? (lang === "en" ? "/month" : "/شهر") : ""}`;
  const langLine = projectLanguageLabel
    ? lang === "en"
      ? `\nProject language/dialect: ${projectLanguageLabel}`
      : `\nلغة/لهجة المشروع: ${projectLanguageLabel}`
    : "";
  if (lang === "en") {
    return `Hello STAKY STORE 👋\nI am interested in the package "${pkg.name}" (${priceText}) under "${serviceName}".${langLine}\nCould you share the next steps to get started?`;
  }
  return `مرحباً STAKY STORE 👋\nأنا مهتم بباقة «${pkg.name}» (${priceText}) ضمن خدمة «${serviceName}».${langLine}\nهل يمكنكم تزويدي بالتفاصيل والخطوات التالية للبدء؟`;
}

export function getOrderWhatsAppMessage(
  reference: string,
  fullName: string,
  serviceName: string,
  packageName: string,
  lang: Lang = "ar",
  projectLanguageLabel?: string
): string {
  const langLine = projectLanguageLabel
    ? lang === "en"
      ? `\nLanguage/Dialect: ${projectLanguageLabel}`
      : `\nاللغة/اللهجة: ${projectLanguageLabel}`
    : "";
  if (lang === "en") {
    return `Hello STAKY STORE 👋\nI just submitted a project request (#${reference}).\nName: ${fullName}\nService: ${serviceName}\nPackage: ${packageName}${langLine}\nLooking forward to discussing the details.`;
  }
  return `مرحباً STAKY STORE 👋\nلقد أرسلت طلب مشروع جديد برقم مرجعي (#${reference}).\nالاسم: ${fullName}\nالخدمة: ${serviceName}\nالباقة: ${packageName}${langLine}\nبانتظار تواصلكم لمناقشة التفاصيل.`;
}

export function getLandingMiniWhatsAppMessage(params: {
  reference: string;
  brandName: string;
  productName: string;
  languageLabel: string;
  finalPrice: number;
  designStyle: string;
  lang: Lang;
}): string {
  const { reference, brandName, productName, languageLabel, finalPrice, designStyle, lang } = params;
  if (lang === "en") {
    return [
      `Hello STAKY STORE 👋`,
      `I have submitted my Landing Mini order (#${reference}).`,
      `• Brand: ${brandName}`,
      `• Product: ${productName}`,
      `• Style: ${designStyle.toUpperCase()}`,
      `• Language: ${languageLabel}`,
      `• Final Price: ${formatNumber(finalPrice)} DH`,
      `Looking forward to reviewing the preview link!`,
    ].join("\n");
  }
  return [
    `مرحباً STAKY STORE 👋`,
    `تم تسجيل طلبي لباقة Landing Mini بنجاح برقم مرجعي (#${reference}).`,
    `• العلامة التجارية: ${brandName}`,
    `• المنتج: ${productName}`,
    `• أسلوب التصميم: ${designStyle.toUpperCase()}`,
    `• لغة الصفحة: ${languageLabel}`,
    `• السعر النهائي: ${formatNumber(finalPrice)} DH`,
    `بانتظار تواصلكم ومشاركة رابط المعاينة.`,
  ].join("\n");
}
