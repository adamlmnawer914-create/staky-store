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
        "group relative flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden",
        "bg-white/92 backdrop-blur-xl ring-1",
        pkg.isPopular ? "ring-2 ring-violet-500/70 shadow-[0_24px_56px_-18px_rgba(124,58,237,0.28)]" : theme.ring,
        theme.shadow
      )}
    >
      {/* Unique luxurious top accent strip */}
      <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", theme.gradient)} />

      {/* Soft ambient color glow in corner */}
      <div
        className={cn(
          "pointer-events-none absolute -top-10 -end-10 h-28 w-28 rounded-full bg-gradient-to-br opacity-15 blur-2xl transition-opacity group-hover:opacity-30",
          theme.gradient
        )}
      />

      {/* Popular Badge */}
      {pkg.isPopular && (
        <div
          className={cn(
            "relative z-10 mb-3 self-start inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-1 text-[11px] font-extrabold text-white shadow-sm",
            theme.gradient
          )}
        >
          <Sparkles className="h-3 w-3" />
          <span>{lang === "ar" ? "الأكثر طلباً" : "Most Popular"}</span>
        </div>
      )}

      <div className="relative z-10 flex items-start justify-between gap-2">
        <div>
          {serviceName && (
            <p className={cn("text-[11px] font-extrabold mb-1", theme.text)}>{serviceName}</p>
          )}
          <h3 className="text-xl font-black text-staky-ink">{pkg.name}</h3>
        </div>
        {pkg.isProposedPrice && (
          <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700 ring-1 ring-amber-200">
            {lang === "ar" ? "مقترح" : "Proposed"}
          </span>
        )}
      </div>

      <p className="relative z-10 mt-2 text-xs sm:text-sm text-staky-slate leading-relaxed line-clamp-2 min-h-[2.6rem]">
        {pkg.tagline[lang]}
      </p>

      {/* Price box with package-specific luxury tint */}
      <div className={cn("relative z-10 mt-5 rounded-2xl bg-gradient-to-br p-4 ring-1", theme.softBg, theme.ring)}>
        {priceInfo.prefix && (
          <p className={cn("text-[11px] font-extrabold mb-0.5", theme.text)}>{priceInfo.prefix}</p>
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
          <Clock className={cn("h-3.5 w-3.5", theme.text)} />
          <span>{pkg.deliveryDays[lang]}</span>
        </div>
      </div>

      {/* Features preview */}
      <ul className="relative z-10 mt-5 space-y-2.5 flex-1">
        {pkg.features.slice(0, 4).map((feat, i) => (
          <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-staky-slate">
            <span
              className={cn(
                "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-sm",
                theme.gradient
              )}
            >
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            <span>{feat[lang]}</span>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-2">
        {pkg.demoUrl && (
          <a
            href={pkg.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-2.5 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-200/80 hover:from-emerald-100 hover:to-teal-100 transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "معاينة نموذج حي (Live Demo)" : "View Live Demo"}</span>
          </a>
        )}
        <Link
          href={`/packages/${pkg.slug}`}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r px-4 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:opacity-95 hover:scale-[1.01]",
            theme.gradient
          )}
        >
          <span>{lang === "ar" ? "عرض تفاصيل الباقة" : "View Package Details"}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
        <Link
          href={`/order?service=${pkg.serviceSlug}&package=${pkg.id}`}
          className={cn(
            "inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 text-xs font-bold text-staky-ink ring-1 hover:bg-slate-50 transition",
            theme.ring
          )}
        >
          {lang === "ar" ? "اطلب هذه الباقة مباشرة" : "Order Directly"}
        </Link>
      </div>
    </div>
  );
}
