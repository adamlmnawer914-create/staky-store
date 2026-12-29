import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Lang, PackageItem } from "@/types/store";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_NUMBER = "212658230526";
export const DISPLAY_PHONE = "+212 658-230-526";

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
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
  lang: Lang = "ar"
): string {
  const priceText = `${pkg.isStartingFrom ? (lang === "en" ? "Starting from " : "ابتداءً من ") : ""}${formatNumber(pkg.price)} DH${pkg.isStartingFrom ? "+" : ""}${pkg.isMonthly ? (lang === "en" ? "/month" : "/شهر") : ""}`;
  if (lang === "en") {
    return `Hello STAKY STORE 👋\nI am interested in the package "${pkg.name}" (${priceText}) under "${serviceName}".\nCould you share the next steps to get started?`;
  }
  return `مرحباً STAKY STORE 👋\nأنا مهتم بباقة «${pkg.name}» (${priceText}) ضمن خدمة «${serviceName}».\nهل يمكنكم تزويدي بالتفاصيل والخطوات التالية للبدء؟`;
}

export function getOrderWhatsAppMessage(
  reference: string,
  fullName: string,
  serviceName: string,
  packageName: string,
  lang: Lang = "ar"
): string {
  if (lang === "en") {
    return `Hello STAKY STORE 👋\nI just submitted a project request (#${reference}).\nName: ${fullName}\nService: ${serviceName}\nPackage: ${packageName}\nLooking forward to discussing the details.`;
  }
  return `مرحباً STAKY STORE 👋\nلقد أرسلت طلب مشروع جديد برقم مرجعي (#${reference}).\nالاسم: ${fullName}\nالخدمة: ${serviceName}\nالباقة: ${packageName}\nبانتظار تواصلكم لمناقشة التفاصيل.`;
}
