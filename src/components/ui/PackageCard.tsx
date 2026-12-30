"use client";

import Link from "next/link";
import { Check, ArrowUpLeft, Sparkles, Clock, ExternalLink } from "lucide-react";
import type { PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { formatPackagePrice } from "@/lib/utils";
import { getPackageTheme } from "@/lib/package-themes";

export function PackageCard({
  pkg,
  serviceName,
}: {
  pkg: PackageItem;
  serviceName?: string;
  gradient?: string;
}) {
  const { lang } = useApp();
  const priceInfo = formatPackagePrice(pkg, lang);
  const theme = getPackageTheme(pkg.slug, pkg.tierOrder);

  return (
    <div
      style={{
        background: theme.cardBg,
        borderColor: pkg.isPopular ? theme.primary : theme.border,
        boxShadow: theme.shadow,
      }}
      className="group relative flex h-full flex-col rounded-3xl p-5 sm:p-6 border-2 transition-transform duration-200 hover:-translate-y-1.5 overflow-hidden"
    >
      {/* Signature vibrant top gradient bar */}
      <div
        style={{ background: theme.topBar }}
        className="absolute inset-x-0 top-0 h-2"
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-2 pt-2">
        <div className="min-w-0">
          {serviceName && (
            <p
              style={{ color: theme.text }}
              className="text-[11px] font-extrabold tracking-wide mb-1 truncate"
            >
              {serviceName}
            </p>
          )}
          <h3 className="text-lg sm:text-xl font-black text-staky-ink truncate">
            {pkg.name}
          </h3>
        </div>

        <div className="flex flex-col items-end gap-1 shrink-0">
          {pkg.isPopular && (
            <span
              style={{
                background: theme.buttonGradient,
              }}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm"
            >
              <Sparkles className="h-3 w-3" />
              <span>{lang === "ar" ? "الأكثر طلباً" : "Popular"}</span>
            </span>
          )}
          {pkg.isProposedPrice && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-300">
              {lang === "ar" ? "مقترح" : "Proposed"}
            </span>
          )}
        </div>
      </div>

      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 min-h-[2.6rem]">
        {pkg.tagline[lang]}
      </p>

      {/* Richly tinted price showcase box */}
      <div
        style={{
          background: theme.priceBg,
          borderColor: theme.priceBorder,
        }}
        className="mt-4 rounded-2xl p-4 border"
      >
        {priceInfo.prefix && (
          <p
            style={{ color: theme.text }}
            className="text-[11px] font-extrabold mb-0.5"
          >
            {priceInfo.prefix}
          </p>
        )}
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span
            className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900"
            dir="ltr"
          >
            {priceInfo.main}
          </span>
          {priceInfo.suffix && (
            <span className="text-xs font-bold text-slate-600">
              {priceInfo.suffix}
            </span>
          )}
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
          <Clock style={{ color: theme.primary }} className="h-3.5 w-3.5 shrink-0" />
          <span>{pkg.deliveryDays[lang]}</span>
        </div>
      </div>

      {/* Features with unique palette checkmark badges */}
      <ul className="mt-5 space-y-2.5 flex-1">
        {pkg.features.slice(0, 4).map((feat, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug"
          >
            <span
              style={{ background: theme.buttonGradient }}
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
            >
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            <span>{feat[lang]}</span>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="mt-6 grid grid-cols-1 gap-2">
        {pkg.demoUrl && (
          <a
            href={pkg.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700 transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "معاينة نموذج حي (Live Demo)" : "View Live Demo"}</span>
          </a>
        )}
        <Link
          href={`/packages/${pkg.slug}`}
          style={{
            background: theme.buttonGradient,
            boxShadow: theme.buttonShadow,
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-extrabold text-white transition hover:brightness-105 active:scale-[0.98]"
        >
          <span>{lang === "ar" ? "عرض تفاصيل الباقة" : "View Package Details"}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
        <Link
          href={`/order?service=${pkg.serviceSlug}&package=${pkg.id}`}
          style={{ borderColor: theme.border, color: theme.text }}
          className="inline-flex items-center justify-center rounded-2xl bg-white/95 px-4 py-2.5 text-xs font-extrabold border hover:bg-white transition"
        >
          {lang === "ar" ? "اطلب هذه الباقة مباشرة" : "Order Directly"}
        </Link>
      </div>
    </div>
  );
}
