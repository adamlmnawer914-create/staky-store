"use client";

import Link from "next/link";
import { Check, ArrowUpLeft, Sparkles, Clock, ExternalLink } from "lucide-react";
import type { PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { cn, formatPackagePrice } from "@/lib/utils";

export function PackageCard({
  pkg,
  serviceName,
  gradient = "from-violet-600 via-blue-500 to-pink-500",
}: {
  pkg: PackageItem;
  serviceName?: string;
  gradient?: string;
}) {
  const { lang } = useApp();
  const priceInfo = formatPackagePrice(pkg, lang);

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5",
        pkg.isPopular
          ? "bg-white/95 shadow-[0_24px_56px_-18px_rgba(124,58,237,0.28)] ring-2 ring-violet-500/70"
          : "glass-card hover:shadow-glass-hover"
      )}
    >
      {/* Top gradient bar for popular */}
      {pkg.isPopular && (
        <div className="absolute -top-3.5 start-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 px-3.5 py-1 text-[11px] font-extrabold text-white shadow-md">
          <Sparkles className="h-3 w-3" />
          <span>{lang === "ar" ? "الأكثر طلباً" : "Most Popular"}</span>
        </div>
      )}

      <div className="flex items-start justify-between gap-2">
        <div>
          {serviceName && (
            <p className="text-[11px] font-bold text-violet-600 mb-1">{serviceName}</p>
          )}
          <h3 className="text-xl font-extrabold text-staky-ink">{pkg.name}</h3>
        </div>
        {pkg.isProposedPrice && (
          <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700 ring-1 ring-amber-200">
            {lang === "ar" ? "مقترح" : "Proposed"}
          </span>
        )}
      </div>

      <p className="mt-2 text-xs sm:text-sm text-staky-slate leading-relaxed line-clamp-2 min-h-[2.6rem]">
        {pkg.tagline[lang]}
      </p>

      {/* Price */}
      <div className="mt-5 rounded-2xl bg-gradient-to-br from-slate-50 to-violet-50/50 p-4 ring-1 ring-slate-100">
        {priceInfo.prefix && (
          <p className="text-[11px] font-bold text-violet-600 mb-0.5">{priceInfo.prefix}</p>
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
          <Clock className="h-3.5 w-3.5 text-blue-500" />
          <span>{pkg.deliveryDays[lang]}</span>
        </div>
      </div>

      {/* Features preview */}
      <ul className="mt-5 space-y-2.5 flex-1">
        {pkg.features.slice(0, 4).map((feat, i) => (
          <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-staky-slate">
            <span
              className={cn(
                "mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white",
                gradient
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
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 px-4 py-2.5 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-200/80 hover:from-emerald-100 hover:to-cyan-100 transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "معاينة نموذج حي (Live Demo)" : "View Live Demo"}</span>
          </a>
        )}
        <Link
          href={`/packages/${pkg.slug}`}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-bold transition-all",
            pkg.isPopular
              ? "staky-gradient-btn text-white"
              : "bg-slate-900 text-white hover:bg-violet-700"
          )}
        >
          <span>{lang === "ar" ? "عرض تفاصيل الباقة" : "View Package Details"}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
        <Link
          href={`/order?service=${pkg.serviceSlug}&package=${pkg.id}`}
          className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 text-xs font-bold text-staky-ink ring-1 ring-slate-200 hover:bg-violet-50 hover:text-violet-700 hover:ring-violet-200 transition"
        >
          {lang === "ar" ? "اطلب هذه الباقة مباشرة" : "Order Directly"}
        </Link>
      </div>
    </div>
  );
}
