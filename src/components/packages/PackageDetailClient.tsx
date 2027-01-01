"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Check,
  X,
  Clock,
  RefreshCw,
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Info,
  ShieldAlert,
  ExternalLink,
  Crown,
  ShieldCheck,
  Layers,
  Target,
  Zap,
  Globe2,
  ChevronDown,
  ClipboardList,
  GitBranch,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  buildWhatsAppUrl,
  calculatePriceForTiers,
  cn,
  formatNumber,
  formatPackagePrice,
  getPackageWhatsAppMessage,
} from "@/lib/utils";
import { getPackageTheme } from "@/lib/package-themes";
import {
  ProjectLanguageSelector,
  type SelectedProjectLanguage,
} from "@/components/packages/ProjectLanguageSelector";
import type { PricingTierId } from "@/types/store";

const MultiLanguageSelector = dynamic(() =>
  import("@/components/packages/MultiLanguageSelector").then((m) => m.MultiLanguageSelector)
);

export function PackageDetailClient({ slug }: { slug: string }) {
  const { lang, store } = useApp();
  const comingSoonIds = new Set(store.services.filter((s) => s.isComingSoon).map((s) => s.id));
  const pkg = store.packages.find(
    (p) => p.slug === slug && p.isVisible && !comingSoonIds.has(p.serviceId)
  );
  const [selectedLangs, setSelectedLangs] = useState<SelectedProjectLanguage[]>([
    { mode: "none" },
  ]);
  const [standaloneNoticeOpen, setStandaloneNoticeOpen] = useState(false);

  if (!pkg) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-staky-ink">
          {lang === "ar" ? "هذه الباقة غير متاحة حالياً" : "This Package Is Currently Unavailable"}
        </h1>
        <p className="mt-3 text-sm text-staky-slate">
          {lang === "ar"
            ? "الباقة المطلوبة غير متوفرة للعرض أو الطلب حالياً. يمكنك تصفح الباقات المتاحة."
            : "The requested package is not currently available for viewing or ordering."}
        </p>
        <Link
          href="/packages"
          className="mt-6 inline-flex items-center gap-2 rounded-full staky-gradient-btn px-6 py-3 text-sm font-bold text-white"
        >
          {lang === "ar" ? "تصفح الباقات المتاحة" : "Browse Available Packages"}
        </Link>
      </div>
    );
  }

  const service = store.services.find((s) => s.id === pkg.serviceId);

  if (service?.isComingSoon) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 mb-5">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          <span>Coming Soon</span>
        </span>
        <h1 className="text-3xl font-extrabold text-staky-ink">
          {service.name[lang]}
        </h1>
        <p className="mt-3 text-sm text-staky-slate">
          {lang === "ar"
            ? "هذه الباقة غير متاحة للطلب حالياً. يمكنك الاطلاع على تفاصيل الخدمة أو تصفح الباقات المتاحة."
            : "This package is not currently available for ordering. You can view the service status or browse available packages."}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 rounded-full staky-gradient-btn px-6 py-3 text-sm font-bold text-white"
          >
            {lang === "ar" ? "عرض حالة الخدمة" : "View Service Status"}
          </Link>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-6 py-3 text-sm font-bold text-staky-ink hover:bg-slate-200 transition"
          >
            {lang === "ar" ? "تصفح الباقات المتاحة" : "Browse Available Packages"}
          </Link>
        </div>
      </div>
    );
  }

  const group = service?.groups.find((g) => g.id === pkg.groupId);
  const siblings = store.packages
    .filter((p) => p.groupId === pkg.groupId && p.isVisible && !comingSoonIds.has(p.serviceId))
    .sort((a, b) => a.tierOrder - b.tierOrder);

  const requiredCount = pkg.includedLanguages && pkg.includedLanguages > 1 ? pkg.includedLanguages : 1;
  const slots = Array.from(
    { length: requiredCount },
    (_, i) => selectedLangs[i] || { mode: "none" as const }
  );
  const filledSlots = slots.filter(
    (s) => (s.mode === "catalog" && Boolean(s.option)) || (s.mode === "custom" && Boolean(s.customText))
  );
  const isCustomPending = filledSlots.some((s) => s.mode === "custom");
  const isAllSelected = filledSlots.length === requiredCount;
  const catalogTiers = filledSlots
    .map((s) => (s.mode === "catalog" ? s.option?.tier : undefined))
    .filter((t): t is PricingTierId => Boolean(t));

  const pricingCalc =
    !isCustomPending && catalogTiers.length > 0
      ? calculatePriceForTiers(pkg.price, catalogTiers)
      : null;

  const isCatalogSelected = !isCustomPending && catalogTiers.length > 0;
  const effectivePrice = pricingCalc ? pricingCalc.finalPrice : pkg.price;

  const displayPkg = {
    ...pkg,
    price: effectivePrice,
  };
  const priceInfo = formatPackagePrice(displayPkg, lang);
  const theme = getPackageTheme(pkg.slug, pkg.tierOrder);
  const isLux = Boolean(theme.isLuxury);

  const selectedLangLabel =
    filledSlots.length > 0
      ? filledSlots
          .map((s) =>
            s.mode === "catalog" && s.option
              ? `${s.option.nameAr}${s.variant ? ` (${s.variant})` : ""}`
              : s.customText || ""
          )
          .filter(Boolean)
          .join(" + ")
      : undefined;

  const orderParams = new URLSearchParams();
  if (!pkg.standaloneOrderUrl) {
    orderParams.set("service", pkg.serviceSlug);
    orderParams.set("package", pkg.id);
  }
  if (requiredCount > 1 && filledSlots.length > 0) {
    const encoded = filledSlots
      .map((s) => ({
        languageId: s.mode === "catalog" ? s.languageId : undefined,
        variant: s.mode === "catalog" ? s.variant : undefined,
        customText: s.mode === "custom" ? s.customText : undefined,
      }));
    orderParams.set("langMulti", JSON.stringify(encoded));
  } else if (filledSlots[0]?.mode === "catalog" && filledSlots[0].option) {
    orderParams.set("langOption", filledSlots[0].option.id);
    if (filledSlots[0].variant) orderParams.set("variant", filledSlots[0].variant);
  } else if (filledSlots[0]?.mode === "custom" && filledSlots[0].customText && !pkg.standaloneOrderUrl) {
    orderParams.set("customLang", filledSlots[0].customText);
  }
  const baseOrderPath = pkg.standaloneOrderUrl || "/order";
  const qs = orderParams.toString();
  const orderHref = qs ? `${baseOrderPath}?${qs}` : baseOrderPath;
  const isStandalonePending = Boolean(pkg.standaloneOrderPending && !pkg.standaloneOrderUrl);
  const orderCtaText = pkg.orderCtaLabel
    ? pkg.orderCtaLabel[lang]
    : lang === "ar"
      ? "اطلب هذه الباقة"
      : "Order This Package";

  const handleStandalonePendingClick = () => {
    setStandaloneNoticeOpen(true);
    if (typeof window !== "undefined") {
      const el = document.getElementById("package-order-vault");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const waUrl = buildWhatsAppUrl(
    getPackageWhatsAppMessage(
      service?.name[lang] || pkg.serviceSlug,
      displayPkg,
      lang,
      selectedLangLabel,
      isCustomPending
    ),
    store.settings.whatsappNumber
  );

  return (
    <div className="pb-20 overflow-hidden">
      {/* ==================== LUXURY THEMED HERO ==================== */}
      <section
        style={{ background: theme.cardBg }}
        className="relative border-b border-slate-200/80 pt-8 pb-14 sm:pt-12 sm:pb-20"
      >
        {/* Signature Top Metallic/Gradient Ribbon */}
        <div
          style={{ background: theme.topBar }}
          className={cn("absolute inset-x-0 top-0", isLux ? "h-2.5" : "h-2")}
        />

        {/* Soft ambient desktop glow + dot grid */}
        <div className="pointer-events-none absolute inset-0 bg-soft-grid opacity-35" />
        <div
          className="hidden md:block pointer-events-none absolute -top-24 end-10 h-72 w-72 rounded-full blur-3xl opacity-25"
          style={{ background: theme.primary }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 mb-8">
            <Link href="/" className="hover:text-violet-700 transition">
              {lang === "ar" ? "الرئيسية" : "Home"}
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/packages" className="hover:text-violet-700 transition">
              {lang === "ar" ? "الباقات" : "Packages"}
            </Link>
            {service && (
              <>
                <span className="text-slate-300">/</span>
                <Link href={`/services/${service.slug}`} className="hover:text-violet-700 transition">
                  {service.shortTitle[lang]}
                </Link>
              </>
            )}
            <span className="text-slate-300">/</span>
            <span style={{ color: theme.text }} className="font-extrabold">
              {pkg.name}
            </span>
          </nav>

          {/* Hero Split Grid — Instant SSR paint (zero opacity:0 delay & zero CLS) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Right / Primary Copy */}
            <div className="lg:col-span-7 space-y-5">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                {service && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-staky-ink border border-slate-200/80 shadow-sm">
                    <span
                      style={{ background: theme.buttonGradient }}
                      className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                    >
                      <DynamicIcon name={service.icon} className="h-3 w-3" />
                    </span>
                    <span>
                      {service.number} — {group?.shortLabel[lang] || service.shortTitle[lang]}
                    </span>
                  </span>
                )}

                {isLux && theme.luxuryLabel && (
                  <span
                    style={{ background: theme.badgeBg, color: theme.badgeText }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold shadow-sm border border-amber-400/45"
                  >
                    <Crown className="h-3.5 w-3.5" />
                    <span>{theme.luxuryLabel[lang]}</span>
                  </span>
                )}

                {!isLux && pkg.isPopular && (
                  <span
                    style={{ background: theme.buttonGradient }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{lang === "ar" ? "الأكثر طلباً" : "Most Popular"}</span>
                  </span>
                )}

                {pkg.isProposedPrice && (
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 border border-amber-300">
                    {lang === "ar" ? "سعر أولي مقترح قابل للتعديل" : "Proposed Editable Price"}
                  </span>
                )}
              </div>

              {/* Package Name */}
              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-black tracking-tight leading-[1.12] text-slate-900">
                {pkg.name}
              </h1>

              {/* Tagline & Full Description */}
              <p
                style={{ color: theme.text }}
                className="text-lg sm:text-xl font-extrabold leading-relaxed"
              >
                {pkg.tagline[lang]}
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {pkg.description[lang]}
              </p>

              {/* Target Audience Highlight Box when custom package spec is active */}
              {pkg.deliveryWorkflow && (
                <div
                  style={{ borderColor: theme.border }}
                  className="rounded-2xl bg-white/95 border p-4 sm:p-5 shadow-sm max-w-2xl flex items-start gap-3.5"
                >
                  <span
                    style={{ background: theme.buttonGradient }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                  >
                    <Target className="h-5 w-5" />
                  </span>
                  <div>
                    <p style={{ color: theme.text }} className="text-xs font-extrabold">
                      {lang === "ar" ? "الفئة المستهدفة" : "Target Audience"}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                      {pkg.bestFor[lang]}
                    </p>
                  </div>
                </div>
              )}

              {/* Quick Trust Chips */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-700 border border-slate-200/80 shadow-sm">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>{lang === "ar" ? "بدون دفع مسبق عند الطلب" : "No upfront online payment"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-700 border border-slate-200/80 shadow-sm">
                  <Zap style={{ color: theme.primary }} className="h-4 w-4" />
                  <span>{lang === "ar" ? "متجاوب بالكامل RTL/LTR" : "Responsive RTL/LTR"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-700 border border-slate-200/80 shadow-sm">
                  <Layers style={{ color: theme.primary }} className="h-4 w-4" />
                  <span>
                    {pkg.features.length} {lang === "ar" ? "ميزة أساسية مشمولة" : "core deliverables"}
                  </span>
                </span>
              </div>
            </div>

            {/* Left / Prestigious Pricing & Order Vault Card */}
            <div
              id="package-order-vault"
              className="lg:col-span-5 scroll-mt-24"
            >
              <div
                style={{
                  borderColor: theme.border,
                  boxShadow: theme.shadow,
                }}
                className={cn(
                  "rounded-[2rem] bg-white border-2 p-6 sm:p-8 relative overflow-hidden",
                  isLux && "ring-2 ring-amber-400/50"
                )}
              >
                <div
                  style={{ background: theme.topBar }}
                  className={cn("absolute inset-x-0 top-0", isLux ? "h-2.5" : "h-2")}
                />

                {/* Price Showcase Box */}
                <div
                  style={{
                    background: theme.priceBg,
                    borderColor: theme.priceBorder,
                  }}
                  className="rounded-2xl p-5 sm:p-6 border mt-1 text-center sm:text-start"
                >
                  <p
                    style={{ color: isLux ? "#FDE047" : theme.text }}
                    className="text-xs font-extrabold uppercase tracking-wider mb-1.5"
                  >
                    {isCustomPending
                      ? lang === "ar"
                        ? "لغة/لهجة قيد المراجعة"
                        : "Pending language review"
                      : isAllSelected
                        ? lang === "ar"
                          ? "السعر النهائي حسب اختيارك"
                          : "Final price for your selection"
                        : requiredCount > 1 && filledSlots.length > 0
                          ? lang === "ar"
                            ? `اختر ${requiredCount - filledSlots.length} لغة متبقية`
                            : `Select ${requiredCount - filledSlots.length} more language(s)`
                          : lang === "ar"
                            ? requiredCount > 1
                              ? `السعر الأساسي (اختر ${requiredCount} لغات لتأكيد السعر)`
                              : "السعر الأساسي (اختر اللغة لتحديد السعر النهائي)"
                            : requiredCount > 1
                              ? `Base price (select ${requiredCount} languages)`
                              : "Base price (select language to calculate final price)"}
                  </p>
                  {isCustomPending ? (
                    <div className="space-y-1">
                      <p
                        className={cn(
                          "text-2xl sm:text-3xl font-black tracking-tight",
                          isLux ? "text-white" : "text-slate-900"
                        )}
                      >
                        {lang === "ar" ? "يُحدد بعد المراجعة" : "Confirmed after review"}
                      </p>
                      <p className={cn("text-xs font-semibold", isLux ? "text-amber-200" : "text-slate-600")}>
                        {selectedLangLabel}
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-center sm:justify-start gap-2 flex-wrap">
                      <span
                        className={cn(
                          "text-4xl sm:text-5xl font-black tracking-tight",
                          isLux ? "text-white" : "text-slate-900"
                        )}
                        dir="ltr"
                      >
                        {priceInfo.main}
                      </span>
                      {priceInfo.suffix && (
                        <span
                          className={cn(
                            "text-sm font-extrabold",
                            isLux ? "text-amber-200" : "text-slate-600"
                          )}
                        >
                          {priceInfo.suffix}
                        </span>
                      )}
                    </div>
                  )}
                  {isCatalogSelected && selectedLangLabel && (
                    <a
                      href="#project-language-selector"
                      className={cn(
                        "mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition",
                        isLux
                          ? "bg-white/15 text-amber-200 ring-1 ring-amber-300/40 hover:bg-white/25"
                          : "bg-white text-violet-700 ring-1 ring-violet-200/90 shadow-sm hover:bg-violet-50"
                      )}
                    >
                      <Globe2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{selectedLangLabel}</span>
                      <span className="text-[10px] opacity-75">
                        {lang === "ar" ? "تغيير" : "Change"}
                      </span>
                    </a>
                  )}
                  {!isCatalogSelected && !isCustomPending && (
                    <a
                      href="#project-language-selector"
                      className={cn(
                        "group mt-3.5 w-full inline-flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-all",
                        isLux
                          ? "bg-white/12 text-white ring-1 ring-amber-300/45 hover:bg-white/20"
                          : "bg-white/95 text-staky-ink ring-1 ring-violet-200 shadow-sm hover:ring-violet-400 hover:shadow-md"
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-white shadow-sm",
                            isLux
                              ? "bg-amber-400/90 text-slate-900"
                              : "bg-gradient-to-br from-violet-600 to-blue-600"
                          )}
                        >
                          <Globe2 className="h-4 w-4" />
                        </span>
                        <span className="truncate">
                          {requiredCount > 1
                            ? lang === "ar"
                              ? `اختر لغات المشروع (${requiredCount})`
                              : `Choose ${requiredCount} languages`
                            : lang === "ar"
                              ? "اختر لغة أو لهجة المشروع"
                              : "Choose project language / dialect"}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-y-0.5",
                          isLux ? "bg-white/15 text-amber-200" : "bg-violet-50 text-violet-600"
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </a>
                  )}
                  <div
                    className={cn(
                      "mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs font-bold",
                      isLux ? "text-slate-200" : "text-slate-700"
                    )}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Clock style={{ color: isLux ? "#FDE047" : theme.primary }} className="h-4 w-4" />
                      {pkg.deliveryDays[lang]}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw style={{ color: isLux ? "#FDE047" : theme.primary }} className="h-4 w-4" />
                      {pkg.revisions[lang]}
                    </span>
                  </div>
                </div>

                {pkg.isStartingFrom && (
                  <div className="mt-4 flex items-start gap-2 rounded-2xl bg-violet-50 p-3.5 text-xs font-semibold text-violet-900 border border-violet-200/80">
                    <Info className="h-4 w-4 shrink-0 mt-0.5 text-violet-600" />
                    <span>
                      {lang === "ar"
                        ? "السعر النهائي يعتمد على نطاق المشروع، عدد الوحدات/الشاشات، والتكاملات المطلوبة."
                        : "Final price depends on exact project scope, screens/modules, and integrations."}
                    </span>
                  </div>
                )}

                {/* Primary & Secondary 3D CTAs */}
                <div className="mt-6 space-y-3">
                  {pkg.demoUrl && (
                    <a
                      href={pkg.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-50 via-violet-50 to-pink-50 px-6 py-3.5 text-sm font-extrabold text-violet-800 border border-violet-200 hover:border-violet-300 transition shadow-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{lang === "ar" ? "معاينة نموذج حي لهذه الباقة" : "Preview Live Demo"}</span>
                    </a>
                  )}

                  {isStandalonePending ? (
                    <button
                      type="button"
                      onClick={() => setStandaloneNoticeOpen((v) => !v)}
                      className="group btn-staky-3d w-full inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-sm sm:text-base font-extrabold text-white"
                    >
                      <span className="relative z-10">{orderCtaText}</span>
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/25 ring-1 ring-white/40 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-0.5">
                        <ArrowUpLeft className="h-4 w-4" />
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={orderHref}
                      className="group btn-staky-3d w-full inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-sm sm:text-base font-extrabold text-white"
                    >
                      <span className="relative z-10">{orderCtaText}</span>
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/25 ring-1 ring-white/40 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-0.5">
                        <ArrowUpLeft className="h-4 w-4" />
                      </span>
                    </Link>
                  )}

                  {isStandalonePending && standaloneNoticeOpen && (
                    <div className="rounded-2xl bg-violet-50/90 border border-violet-200 p-4 text-xs font-bold text-violet-950 leading-relaxed space-y-1.5">
                      <p className="font-extrabold text-violet-800 flex items-center gap-1.5">
                        <Info className="h-4 w-4 shrink-0 text-violet-600" />
                        <span>
                          {lang === "ar"
                            ? `نموذج طلب ${pkg.name} المستقل قيد التجهيز`
                            : `Dedicated ${pkg.name} Order Form Coming Soon`}
                        </span>
                      </p>
                      <p className="text-slate-700 font-semibold">
                        {lang === "ar"
                          ? `سيُربط زر «${orderCtaText}» قريباً بنموذج طلب مستقل خاص بهذه الباقة. يمكنك حالياً التواصل وطلب الباقة مباشرة عبر زر WhatsApp أدناه.`
                          : `The "${orderCtaText}" button will soon connect to a dedicated standalone form for this package. In the meantime, you can inquire or order directly via WhatsApp below.`}
                      </p>
                    </div>
                  )}

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group btn-whatsapp-3d w-full inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-3.5 text-sm sm:text-base font-extrabold text-white"
                  >
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/25 ring-1 ring-white/40 transition-transform group-hover:scale-110">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <span className="relative z-10">{lang === "ar" ? "استفسر عبر WhatsApp" : "Ask via WhatsApp"}</span>
                  </a>
                </div>

                <p className="mt-4 text-center text-[11px] font-semibold text-slate-500">
                  {lang === "ar"
                    ? "نراجع طلبك ونتفق على التفاصيل الكاملة قبل أي دفع."
                    : "We review your brief and confirm scope before any payment."}
                </p>
              </div>
            </div>
          </div>

          {/* 4-Card Key Specs Ribbon */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Clock,
                label: lang === "ar" ? "مدة التنفيذ المتوقعة" : "Estimated Timeline",
                value: pkg.deliveryDays[lang],
              },
              {
                icon: RefreshCw,
                label: lang === "ar" ? "جولات التعديل" : "Revision Coverage",
                value: pkg.revisions[lang],
              },
              {
                icon: Target,
                label: lang === "ar" ? "الفئة المستهدفة" : "Ideal For",
                value: pkg.bestFor[lang],
              },
              {
                icon: Layers,
                label: lang === "ar" ? "مستوى الباقة" : "Package Tier",
                value: `${pkg.tierOrder} / ${siblings.length} — ${theme.name}`,
              },
            ].map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <div
                  key={idx}
                  style={{ borderColor: theme.border }}
                  className="rounded-2xl bg-white/95 border p-4 sm:p-5 shadow-sm flex items-start gap-3.5"
                >
                  <span
                    style={{ background: theme.buttonGradient }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-500">{spec.label}</p>
                    <p className="mt-0.5 text-sm font-extrabold text-slate-900 leading-snug">
                      {spec.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== MAIN CONTENT SECTIONS ==================== */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 space-y-14">
        {/* 0A. Available Languages & Tier Pricing Overview (when specified on package) */}
        {pkg.availableLanguagesNote && (
          <Reveal>
            <section
              style={{ borderColor: theme.border }}
              className="rounded-[2rem] bg-white border p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span
                    style={{ background: theme.badgeBg, color: theme.badgeText }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold mb-2.5"
                  >
                    <Globe2 className="h-3.5 w-3.5" />
                    <span>{lang === "ar" ? "اللغات المتاحة ونظام التسعير" : "Available Languages & Pricing Tiers"}</span>
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-staky-ink">
                    {lang === "ar"
                      ? "لغة واحدة: العربية أو الفرنسية أو الإنجليزية"
                      : "Single Language: Arabic, French, or English"}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {pkg.availableLanguagesNote[lang]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {[
                  {
                    tier: lang === "ar" ? "الصنف اللغوي الأول" : "Language Tier 1",
                    mult: "×1",
                    amount: `${formatNumber(pkg.price)} DH`,
                    desc: lang === "ar" ? "السعر الأساسي المعتمد" : "Base package price",
                    tone: "from-emerald-50/80 to-teal-50/40 border-emerald-200 text-emerald-800",
                  },
                  {
                    tier: lang === "ar" ? "الصنف اللغوي الثاني" : "Language Tier 2",
                    mult: "×2",
                    amount: `${formatNumber(pkg.price * 2)} DH`,
                    desc: lang === "ar" ? "ضعف السعر الأساسي" : "2× base package price",
                    tone: "from-blue-50/80 to-indigo-50/40 border-blue-200 text-blue-800",
                  },
                  {
                    tier: lang === "ar" ? "الصنف اللغوي الثالث" : "Language Tier 3",
                    mult: "×4",
                    amount: `${formatNumber(pkg.price * 4)} DH`,
                    desc: lang === "ar" ? "أربعة أضعاف السعر الأساسي" : "4× base package price",
                    tone: "from-violet-50/80 to-fuchsia-50/40 border-violet-200 text-violet-800",
                  },
                ].map((t) => (
                  <div
                    key={t.mult}
                    className={cn("rounded-2xl bg-gradient-to-br border p-4 flex items-center justify-between gap-3", t.tone)}
                  >
                    <div>
                      <p className="text-xs font-extrabold">{t.tier}</p>
                      <p className="text-[11px] font-semibold text-slate-600 mt-0.5">{t.desc}</p>
                    </div>
                    <div className="text-end" dir="ltr">
                      <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-black shadow-sm border border-current/20">
                        {t.mult}
                      </span>
                      <p className="text-base sm:text-lg font-black text-slate-900 mt-1">{t.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* 0. Project Language & Dialect Selector */}
        <Reveal>
          {requiredCount > 1 ? (
            <MultiLanguageSelector
              lang={lang}
              options={store.projectLanguages || []}
              count={requiredCount}
              values={slots}
              onChange={(next) => setSelectedLangs(next)}
              packageId={pkg.id}
              packageName={pkg.name}
              serviceSlug={pkg.serviceSlug}
              accentColor={theme.primary}
            />
          ) : (
            <ProjectLanguageSelector
              lang={lang}
              options={store.projectLanguages || []}
              value={slots[0]}
              onChange={(next) => setSelectedLangs([next])}
              packageId={pkg.id}
              packageName={pkg.name}
              serviceSlug={pkg.serviceSlug}
              accentColor={theme.primary}
              allowCustomLanguage={!pkg.availableLanguagesNote}
            />
          )}
        </Reveal>

        {/* 1. Deliverables Grid */}
        <Reveal>
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <span
                  style={{ background: theme.badgeBg, color: theme.badgeText }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold mb-3"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "تفاصيل التسليم" : "Deliverables Breakdown"}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-staky-ink">
                  {lang === "ar" ? "ما الذي ستحصل عليه في هذه الباقة؟" : "Everything Included in This Package"}
                </h2>
              </div>
              <span className="text-xs font-extrabold text-slate-500">
                {pkg.features.length} {lang === "ar" ? "مزايا مشمولة" : "included features"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pkg.features.map((feat, i) => (
                <div
                  key={i}
                  style={{ borderColor: theme.border }}
                  className="rounded-3xl bg-white border p-5 shadow-sm hover:shadow-md transition flex items-start gap-3.5"
                >
                  <span
                    style={{ background: theme.buttonGradient }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                  >
                    <Check className="h-4.5 w-4.5 stroke-[3]" />
                  </span>
                  <div>
                    <span style={{ color: theme.text }} className="text-[10px] font-black tracking-wider">
                      0{i + 1}
                    </span>
                    <p className="text-sm font-bold text-slate-800 leading-relaxed mt-0.5">
                      {feat[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 1B. App Ultimate Multi-Market Breakdown */}
        {pkg.slug === "app-ultimate" && (
          <Reveal>
            <section className="rounded-[2rem] bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1 text-xs font-extrabold text-violet-700 border border-violet-200/80 mb-3">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "تفاصيل بنية الأسواق الدولية" : "Multi-Market Architecture Scope"}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-staky-ink">
                  {lang === "ar"
                    ? "تعدد الدول والعملات واللغات وإعدادات كل سوق"
                    : "Multi-Country, Multi-Currency & Multi-Language Capabilities"}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-staky-slate leading-relaxed max-w-3xl">
                  {lang === "ar"
                    ? "تشمل النسخة الأساسية حتى 3 دول و3 عملات و3 لغات مع بنية تقنية قابلة للتوسع لإضافة أسواق أخرى لاحقاً حسب الحاجة."
                    : "Base scope includes up to 3 countries, 3 currencies, and 3 languages with an extensible architecture to add more markets later."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: lang === "ar" ? "1. تعدد الدول (Multi-Country)" : "1. Multi-Country Support",
                    items: lang === "ar"
                      ? [
                          "تحديد الدول التي يعمل فيها التطبيق.",
                          "تخصيص الخدمات والمناطق المتاحة لكل دولة.",
                          "إعداد بيانات كل دولة بشكل مستقل عند الحاجة.",
                          "تفعيل أو تعطيل أي دولة من لوحة التحكم.",
                        ]
                      : [
                          "Define active countries supported by the app.",
                          "Customize services & regions per country.",
                          "Configure country-specific metadata independently.",
                          "Enable or disable markets from the admin panel.",
                        ],
                    tone: "from-violet-50/70 to-blue-50/40 border-violet-200/80",
                  },
                  {
                    title: lang === "ar" ? "2. تعدد العملات (Multi-Currency)" : "2. Multi-Currency Support",
                    items: lang === "ar"
                      ? [
                          "دعم عملات مختلفة حسب الدولة والسوق.",
                          "عرض الأسعار بالعملة المناسبة للمستخدم.",
                          "إمكانية تحديد أسعار مستقلة لكل دولة.",
                          "إعداد العملة الافتراضية ودعم التحويل عند الحاجة.",
                        ]
                      : [
                          "Support distinct currencies per country.",
                          "Display prices in the user's market currency.",
                          "Independent pricing overrides per country.",
                          "Default currency per market & FX conversion support.",
                        ],
                    tone: "from-emerald-50/70 to-teal-50/40 border-emerald-200/80",
                  },
                  {
                    title: lang === "ar" ? "3. تعدد اللغات (Multi-Language)" : "3. Multi-Language Support",
                    items: lang === "ar"
                      ? [
                          "دعم عدة لغات وواجهات داخل التطبيق.",
                          "دعم RTL للعربية و LTR للإنجليزية والفرنسية وغيرها.",
                          "تغيير لغة التطبيق بسهولة من إعدادات المستخدم.",
                          "إدارة الترجمات وإضافة لغات جديدة مستقبلاً.",
                        ]
                      : [
                          "Multiple app languages & localized screens.",
                          "Automatic RTL for Arabic & LTR for EN/FR/etc.",
                          "In-app language switcher in user settings.",
                          "Manage translations & extend languages later.",
                        ],
                    tone: "from-pink-50/70 to-rose-50/40 border-pink-200/80",
                  },
                  {
                    title: lang === "ar" ? "4. لوحة الإدارة الموحدة" : "4. Unified Admin Control",
                    items: lang === "ar"
                      ? [
                          "إدارة الدول المدعومة وتفعيلها أو تعطيلها.",
                          "إدارة العملات وأسعار المنتجات والخدمات لكل دولة.",
                          "إدارة اللغات المتاحة وإعدادات كل سوق بشكل مستقل.",
                          "إضافة أسواق إضافية لاحقاً كإضافة مستقلة حسب النطاق.",
                        ]
                      : [
                          "Manage active countries and market availability.",
                          "Control currencies & per-country pricing rules.",
                          "Manage available languages & per-market configs.",
                          "Additional markets beyond base scope quoted separately.",
                        ],
                    tone: "from-amber-50/70 to-orange-50/40 border-amber-200/80",
                  },
                ].map((block) => (
                  <div
                    key={block.title}
                    className={cn("rounded-3xl bg-gradient-to-br border p-5 sm:p-6 space-y-3", block.tone)}
                  >
                    <h3 className="text-base sm:text-lg font-black text-staky-ink">{block.title}</h3>
                    <ul className="space-y-2">
                      {block.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                          <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* 2. Scope Clarity (Limits vs Not Included) */}
        <Reveal>
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50/70 border border-blue-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-black text-staky-ink">
                    {lang === "ar" ? "حدود العمل" : "Scope Limits"}
                  </h2>
                  <p className="text-xs font-semibold text-slate-500">
                    {lang === "ar" ? "لضمان وضوح النطاق والجدول الزمني" : "Clear boundaries for smooth delivery"}
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {pkg.scopeLimits.map((lim, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 leading-relaxed">
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                    <span>{lim[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-white to-rose-50/70 border border-rose-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-md">
                  <X className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-black text-staky-ink">
                    {lang === "ar" ? "الخدمات غير المشمولة" : "Services Not Included"}
                  </h2>
                  <p className="text-xs font-semibold text-slate-500">
                    {pkg.deliveryWorkflow
                      ? lang === "ar"
                        ? "بنود خارج نطاق وسعر هذه الباقة"
                        : "Items outside the scope and price of this package"
                      : lang === "ar"
                        ? "يمكن إضافتها عند الحاجة بالاتفاق"
                        : "Available separately if needed"}
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {pkg.notIncluded.map((no, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 leading-relaxed">
                    <X className="h-4 w-4 text-rose-500 shrink-0 mt-1" />
                    <span>{no[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* 3. What Client Needs to Provide Before Execution (when specified) */}
        {pkg.clientRequirements && pkg.clientRequirements.length > 0 && (
          <Reveal>
            <section
              style={{ borderColor: theme.border }}
              className="rounded-[2rem] bg-gradient-to-br from-white via-slate-50/50 to-amber-50/35 border p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3.5">
                  <span
                    style={{ background: theme.buttonGradient }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                  >
                    <ClipboardList className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-staky-ink">
                      {lang === "ar"
                        ? "ما يجب على العميل توفيره قبل التنفيذ"
                        : "What You Need to Provide Before We Start"}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      {lang === "ar"
                        ? "تجهيز هذه العناصر يضمن تسليم الصفحة خلال 24–48 ساعة بدقة."
                        : "Preparing these items ensures smooth delivery within 24–48 hours."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {pkg.clientRequirements.map((req, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-slate-200/85 p-4 shadow-sm flex items-start gap-3"
                  >
                    <span
                      style={{ background: theme.badgeBg, color: theme.badgeText }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-black"
                    >
                      0{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                      {req[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* 4. Custom Package Hosting, Preview & Delivery Workflow OR Parent Service Workflow Strip */}
        {pkg.deliveryWorkflow && pkg.deliveryWorkflow.length > 0 ? (
          <Reveal>
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span
                    style={{ background: theme.badgeBg, color: theme.badgeText }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold mb-3"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>{lang === "ar" ? "الاستضافة والمعاينة والتسليم" : "Hosting, Preview & Delivery"}</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-staky-ink">
                    {lang === "ar"
                      ? "طريقة المعاينة والنشر والتسليم النهائي"
                      : "Preview, Deployment & Final Handover Process"}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {lang === "ar"
                      ? `مسار النشر المعتمد عبر GitHub و Vercel لباقة ${pkg.name} في 8 خطوات واضحة.`
                      : `Our 8-step GitHub & Vercel deployment and domain connection workflow for ${pkg.name}.`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {pkg.deliveryWorkflow.map((step) => (
                  <div
                    key={step.step}
                    style={{ borderColor: theme.border }}
                    className="rounded-3xl bg-white border p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <span
                          style={{ background: theme.buttonGradient }}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-black text-white shadow-sm"
                        >
                          0{step.step}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          {lang === "ar" ? `الخطوة ${step.step}` : `Step ${step.step}`}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-staky-ink leading-snug">
                        {step.title[lang]}
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                        {step.description[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {pkg.deliveryNote && (
                <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm font-bold text-amber-950 leading-relaxed">
                  <Info className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                  <span>{pkg.deliveryNote[lang]}</span>
                </div>
              )}
            </section>
          </Reveal>
        ) : (
          service &&
          service.processSteps.length > 0 && (
          <Reveal>
            <section>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-staky-ink">
                    {lang === "ar" ? "كيف ننفّذ هذه الباقة؟" : "How We Execute This Package"}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {lang === "ar"
                      ? `مراحل العمل المعتمدة ضمن خدمة ${service.shortTitle.ar}`
                      : `Our proven workflow for ${service.shortTitle.en}`}
                  </p>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  style={{ color: theme.text }}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? `عرض صفحة ${service.shortTitle.ar} الكاملة` : `Full ${service.shortTitle.en} Page`}</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {service.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-sm flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        style={{ background: theme.buttonGradient }}
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                      >
                        <DynamicIcon name={step.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-black text-slate-400">0{step.step}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-staky-ink leading-snug">
                      {step.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-slate-500 leading-relaxed flex-1">
                      {step.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
          )
        )}

        {/* 5. Luxury Sibling Comparison Table */}
        {siblings.length > 1 && (
        <Reveal>
          <section>
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-staky-ink">
                {lang === "ar" ? "قارن مع باقي باقات نفس الفئة" : "Compare With Other Tiers"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {lang === "ar"
                  ? "انتقل بسهولة بين المستويات لاختيار الأنسب لميزانيتك وأهدافك."
                  : "Switch seamlessly between tiers to match your scope and budget."}
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md overflow-x-auto">
              <table className="w-full min-w-[680px] text-start border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-extrabold text-slate-600">
                    <th className="px-5 py-4 text-start">{lang === "ar" ? "الباقة" : "Package"}</th>
                    <th className="px-5 py-4 text-start">{lang === "ar" ? "السعر" : "Price"}</th>
                    <th className="px-5 py-4 text-start">{lang === "ar" ? "المدة" : "Timeline"}</th>
                    <th className="px-5 py-4 text-start">{lang === "ar" ? "التعديلات" : "Revisions"}</th>
                    <th className="px-5 py-4 text-end">{lang === "ar" ? "إجراء" : "Action"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {siblings.map((sib) => {
                    const isCurrent = sib.id === pkg.id;
                    const p = formatPackagePrice(sib, lang);
                    const sTheme = getPackageTheme(sib.slug, sib.tierOrder);
                    return (
                      <tr
                        key={sib.id}
                        style={isCurrent ? { background: sTheme.cardBg } : undefined}
                        className="transition-colors hover:bg-slate-50/70"
                      >
                        <td className="px-5 py-4 font-extrabold text-staky-ink">
                          <span className="inline-flex items-center gap-2.5">
                            <span
                              style={{ background: sTheme.buttonGradient }}
                              className="h-3 w-3 rounded-full shrink-0"
                            />
                            <span>{sib.name}</span>
                            {isCurrent && (
                              <span
                                style={{ background: sTheme.badgeBg, color: sTheme.badgeText }}
                                className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                              >
                                {lang === "ar" ? "الحالية" : "Current"}
                              </span>
                            )}
                          </span>
                        </td>
                        <td className="px-5 py-4 font-black text-slate-900" dir="ltr">
                          {p.prefix ? `${p.prefix} ` : ""}
                          {p.main}
                          {p.suffix ? ` ${p.suffix}` : ""}
                        </td>
                        <td className="px-5 py-4 text-slate-600">{sib.deliveryDays[lang]}</td>
                        <td className="px-5 py-4 text-slate-600">{sib.revisions[lang]}</td>
                        <td className="px-5 py-4 text-end">
                          {isCurrent ? (
                            isStandalonePending ? (
                              <button
                                type="button"
                                onClick={handleStandalonePendingClick}
                                style={{ background: sTheme.buttonGradient }}
                                className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-extrabold text-white shadow-sm"
                              >
                                {orderCtaText}
                              </button>
                            ) : (
                              <Link
                                href={
                                  sib.standaloneOrderUrl
                                    ? sib.standaloneOrderUrl
                                    : `/order?service=${sib.serviceSlug}&package=${sib.id}`
                                }
                                style={{ background: sTheme.buttonGradient }}
                                className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-extrabold text-white shadow-sm"
                              >
                                {sib.orderCtaLabel ? sib.orderCtaLabel[lang] : lang === "ar" ? "اطلبها الآن" : "Order"}
                              </Link>
                            )
                          ) : (
                            <Link
                              href={`/packages/${sib.slug}`}
                              className="inline-flex items-center rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-200 transition"
                            >
                              {lang === "ar" ? "عرض" : "View"}
                            </Link>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </Reveal>
        )}

        {/* 6. Bottom Ready-to-Start Banner */}
        <Reveal>
          <section
            style={{ background: theme.cardBg, borderColor: theme.border }}
            className="rounded-[2.25rem] border-2 p-7 sm:p-10 shadow-lg relative overflow-hidden"
          >
            <div style={{ background: theme.topBar }} className="absolute inset-x-0 top-0 h-2" />
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-start">
                <p style={{ color: theme.text }} className="text-xs font-extrabold uppercase tracking-wider mb-1">
                  {pkg.name} • {isCustomPending ? (lang === "ar" ? "يُحدد بعد المراجعة" : "Pending review") : priceInfo.main}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-staky-ink">
                  {lang === "ar" ? "جاهز للانطلاق بهذه الباقة؟" : "Ready to Kick Off With This Package?"}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  {lang === "ar"
                    ? "أرسل طلبك الآن أو راسلنا مباشرة عبر WhatsApp لمناقشة مشروعك."
                    : "Submit your request now or message us directly on WhatsApp."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                {isStandalonePending ? (
                  <button
                    type="button"
                    onClick={handleStandalonePendingClick}
                    className="btn-staky-3d inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-extrabold text-white"
                  >
                    <span className="relative z-10">{orderCtaText}</span>
                    <ArrowUpLeft className="relative z-10 h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    href={orderHref}
                    className="btn-staky-3d inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-extrabold text-white"
                  >
                    <span className="relative z-10">{orderCtaText}</span>
                    <ArrowUpLeft className="relative z-10 h-4 w-4" />
                  </Link>
                )}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-3d inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-extrabold text-white"
                >
                  <MessageCircle className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{lang === "ar" ? "استفسر عبر WhatsApp" : "WhatsApp"}</span>
                </a>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
