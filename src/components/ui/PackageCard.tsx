"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowUpLeft, Sparkles, Clock, ExternalLink, Crown } from "lucide-react";
import type { PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { formatPackagePrice, cn } from "@/lib/utils";
import { getPackageTheme } from "@/lib/package-themes";

export const PackageCard = React.memo(function PackageCard({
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
  const isLux = Boolean(theme.isLuxury);

  return (
    <div
      style={{
        background: theme.cardBg,
        borderColor: pkg.isPopular && !isLux ? theme.primary : theme.border,
        boxShadow: theme.shadow,
      }}
      className={cn(
        "group relative flex h-full flex-col rounded-3xl p-5 sm:p-6 border-2 transition-transform duration-150 md:hover:-translate-y-1 active:scale-[0.99] overflow-hidden",
        isLux && "ring-1 ring-amber-400/50"
      )}
    >
      {/* Signature vibrant or gold-metallic top bar */}
      <div
        style={{ background: theme.topBar }}
        className={cn("absolute inset-x-0 top-0", isLux ? "h-2.5" : "h-2")}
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
          {isLux && theme.luxuryLabel && (
            <span
              style={{ background: theme.badgeBg, color: theme.badgeText }}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold shadow-sm border border-amber-400/40"
            >
              <Crown className="h-3 w-3" />
              <span>{theme.luxuryLabel[lang].split("•")[0].trim()}</span>
            </span>
          )}
          {!isLux && pkg.isPopular && (
            <span
              style={{ background: theme.buttonGradient }}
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

      {/* Price showcase box — Dark prestigious vault look for luxury tiers */}
      <div
        style={{
          background: theme.priceBg,
          borderColor: theme.priceBorder,
        }}
        className="mt-4 rounded-2xl p-4 border"
      >
        {priceInfo.prefix && (
          <p
            style={{ color: isLux ? "#FDE047" : theme.text }}
            className="text-[11px] font-extrabold mb-0.5"
          >
            {priceInfo.prefix}
          </p>
        )}
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span
            className={cn(
              "text-2xl sm:text-3xl font-black tracking-tight",
              isLux ? "text-white" : "text-slate-900"
            )}
            dir="ltr"
          >
            {priceInfo.main}
          </span>
          {priceInfo.suffix && (
            <span className={cn("text-xs font-bold", isLux ? "text-slate-200" : "text-slate-600")}>
              {priceInfo.suffix}
            </span>
          )}
        </div>
        <div className={cn("mt-2 flex items-center gap-1.5 text-[11px] font-bold", isLux ? "text-amber-200" : "text-slate-700")}>
          <Clock style={{ color: isLux ? "#FDE047" : theme.primary }} className="h-3.5 w-3.5 shrink-0" />
          <span>{pkg.deliveryDays[lang]}</span>
        </div>
      </div>

      {/* Features */}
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
          href={
            pkg.standaloneOrderUrl
              ? pkg.standaloneOrderUrl
              : pkg.standaloneOrderPending
                ? `/packages/${pkg.slug}#package-order-vault`
                : `/order?service=${pkg.serviceSlug}&package=${pkg.id}`
          }
          style={{ borderColor: theme.border, color: isLux ? "#0F172A" : theme.text }}
          className="inline-flex items-center justify-center rounded-2xl bg-white/95 px-4 py-2.5 text-xs font-extrabold border hover:bg-white transition"
        >
          {pkg.orderCtaLabel
            ? pkg.orderCtaLabel[lang]
            : lang === "ar"
              ? "اطلب هذه الباقة مباشرة"
              : "Order Directly"}
        </Link>
      </div>
    </div>
  );
});
