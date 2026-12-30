"use client";

import Link from "next/link";
import { Check, ArrowUpLeft, Sparkles, Clock, ExternalLink } from "lucide-react";
import type { PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { cn, formatPackagePrice } from "@/lib/utils";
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
      className={cn(
        "group relative flex h-full flex-col rounded-3xl p-5 sm:p-6 transition-transform transition-shadow duration-200 hover:-translate-y-1 overflow-hidden",
        "bg-white border",
        pkg.isPopular
          ? "border-[#7C3AED] ring-2 ring-[#7C3AED]/15 shadow-[0_18px_40px_-14px_rgba(124,58,237,0.22)]"
          : theme.border,
        !pkg.isPopular && "shadow-[0_10px_28px_-14px_rgba(15,23,42,0.09)]",
        theme.hoverShadow
      )}
    >
      {/* Crisp refined top accent bar */}
      <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", theme.gradient)} />

      {/* Header row */}
      <div className="flex items-start justify-between gap-2 pt-1">
        <div className="min-w-0">
          {serviceName && (
            <p className={cn("text-[11px] font-extrabold tracking-wide mb-1 truncate", theme.accentText)}>
              {serviceName}
            </p>
          )}
          <h3 className="text-lg sm:text-xl font-black text-staky-ink truncate">{pkg.name}</h3>
        </div>

        <div className="flex flex-col items-end gap-1 shrink-0">
          {pkg.isPopular && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full bg-gradient-to-r px-2.5 py-1 text-[10px] font-extrabold text-white shadow-sm",
                theme.gradient
              )}
            >
              <Sparkles className="h-3 w-3" />
              <span>{lang === "ar" ? "الأكثر طلباً" : "Popular"}</span>
            </span>
          )}
          {pkg.isProposedPrice && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
              {lang === "ar" ? "مقترح" : "Proposed"}
            </span>
          )}
        </div>
      </div>

      <p className="mt-2.5 text-xs sm:text-sm text-staky-slate leading-relaxed line-clamp-2 min-h-[2.6rem]">
        {pkg.tagline[lang]}
      </p>

      {/* Clean tinted price box */}
      <div className={cn("mt-4 rounded-2xl p-4 border", theme.softBg, theme.border)}>
        {priceInfo.prefix && (
          <p className={cn("text-[11px] font-extrabold mb-0.5", theme.accentText)}>
            {priceInfo.prefix}
          </p>
        )}
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-2xl sm:text-3xl font-black tracking-tight text-staky-ink" dir="ltr">
            {priceInfo.main}
          </span>
          {priceInfo.suffix && (
            <span className="text-xs font-bold text-staky-muted">{priceInfo.suffix}</span>
          )}
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-staky-muted">
          <Clock className={cn("h-3.5 w-3.5 shrink-0", theme.accentText)} />
          <span>{pkg.deliveryDays[lang]}</span>
        </div>
      </div>

      {/* Features */}
      <ul className="mt-5 space-y-2.5 flex-1">
        {pkg.features.slice(0, 4).map((feat, i) => (
          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-staky-slate leading-snug">
            <span
              className={cn(
                "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white",
                theme.iconBg
              )}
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
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "معاينة نموذج حي (Live Demo)" : "View Live Demo"}</span>
          </a>
        )}
        <Link
          href={`/packages/${pkg.slug}`}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r px-4 py-3 text-sm font-extrabold text-white transition hover:opacity-95 active:scale-[0.98]",
            theme.buttonStyle
          )}
        >
          <span>{lang === "ar" ? "عرض تفاصيل الباقة" : "View Package Details"}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
        <Link
          href={`/order?service=${pkg.serviceSlug}&package=${pkg.id}`}
          className="inline-flex items-center justify-center rounded-2xl bg-slate-50 px-4 py-2.5 text-xs font-bold text-staky-ink border border-slate-200 hover:bg-white hover:border-slate-300 transition"
        >
          {lang === "ar" ? "اطلب هذه الباقة مباشرة" : "Order Directly"}
        </Link>
      </div>
    </div>
  );
}
