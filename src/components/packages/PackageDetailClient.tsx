"use client";

import React from "react";
import Link from "next/link";
import {
  Check,
  X,
  Plus,
  Clock,
  RefreshCw,
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Info,
  ShieldAlert,
  ExternalLink,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import {
  buildWhatsAppUrl,
  cn,
  formatNumber,
  formatPackagePrice,
  getPackageWhatsAppMessage,
} from "@/lib/utils";
import { getPackageTheme } from "@/lib/package-themes";

export function PackageDetailClient({ slug }: { slug: string }) {
  const { lang, store } = useApp();
  const pkg = store.packages.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-staky-ink">
          {lang === "ar" ? "الباقة غير موجودة" : "Package not found"}
        </h1>
        <Link
          href="/packages"
          className="mt-6 inline-flex items-center gap-2 rounded-full staky-gradient-btn px-6 py-3 text-sm font-bold text-white"
        >
          {lang === "ar" ? "تصفح جميع الباقات" : "Browse All Packages"}
        </Link>
      </div>
    );
  }

  const service = store.services.find((s) => s.id === pkg.serviceId);
  const siblings = store.packages
    .filter((p) => p.groupId === pkg.groupId)
    .sort((a, b) => a.tierOrder - b.tierOrder);
  const priceInfo = formatPackagePrice(pkg, lang);
  const theme = getPackageTheme(pkg.slug, pkg.tierOrder);

  const waUrl = buildWhatsAppUrl(
    getPackageWhatsAppMessage(service?.name[lang] || pkg.serviceSlug, pkg, lang),
    store.settings.whatsappNumber
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-staky-muted mb-8">
        <Link href="/" className="hover:text-violet-700">
          {lang === "ar" ? "الرئيسية" : "Home"}
        </Link>
        <span>/</span>
        {service && (
          <>
            <Link href={`/services/${service.slug}`} className="hover:text-violet-700">
              {service.shortTitle[lang]}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-staky-ink">{pkg.name}</span>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Details Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card-strong rounded-[2rem] p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              {service && (
                <span className="rounded-full bg-violet-50 px-3.5 py-1 text-xs font-extrabold text-violet-700 ring-1 ring-violet-100">
                  {service.number} — {service.shortTitle[lang]}
                </span>
              )}
              {pkg.isPopular && (
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-3 py-1 text-xs font-extrabold text-white">
                  <Sparkles className="h-3 w-3" />
                  {lang === "ar" ? "الأكثر طلباً" : "Most Popular"}
                </span>
              )}
              {pkg.isProposedPrice && (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                  {lang === "ar" ? "سعر أولي مقترح قابل للتعديل" : "Proposed Editable Price"}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-staky-ink">
              {pkg.name}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-staky-slate leading-relaxed">
              {pkg.description[lang]}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span>{lang === "ar" ? "مدة التنفيذ" : "Delivery Time"}</span>
                </div>
                <p className="text-sm font-extrabold text-staky-ink">{pkg.deliveryDays[lang]}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1">
                  <RefreshCw className="h-4 w-4 text-violet-500" />
                  <span>{lang === "ar" ? "التعديلات" : "Revisions"}</span>
                </div>
                <p className="text-sm font-extrabold text-staky-ink">{pkg.revisions[lang]}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1">
                  <Sparkles className="h-4 w-4 text-pink-500" />
                  <span>{lang === "ar" ? "مناسبة لـ" : "Best For"}</span>
                </div>
                <p className="text-xs font-bold text-staky-ink leading-snug">{pkg.bestFor[lang]}</p>
              </div>
            </div>
          </div>

          {/* Included Features */}
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-staky-ink mb-5">
              {lang === "ar" ? "المميزات وما تتضمنه الباقة بالتفصيل" : "What's Included"}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {pkg.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-2xl bg-emerald-50/55 p-3.5 text-sm font-semibold text-staky-ink ring-1 ring-emerald-100"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{feat[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Scope Limits & Not Included */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <ShieldAlert className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-extrabold text-staky-ink">
                  {lang === "ar" ? "حدود العمل" : "Scope Limits"}
                </h2>
              </div>
              <ul className="space-y-2.5">
                {pkg.scopeLimits.map((lim, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-staky-slate">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                    <span>{lim[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <X className="h-5 w-5 text-rose-500" />
                <h2 className="text-lg font-extrabold text-staky-ink">
                  {lang === "ar" ? "ما الذي لا تتضمنه؟" : "Not Included"}
                </h2>
              </div>
              <ul className="space-y-2.5">
                {pkg.notIncluded.map((no, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-staky-slate">
                    <X className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{no[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Optional Add-ons */}
          {pkg.addons.length > 0 && (
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <h2 className="text-lg font-extrabold text-staky-ink mb-4">
                {lang === "ar" ? "إضافات مدفوعة محتملة" : "Optional Paid Add-ons"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.addons.map((addon, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3.5 ring-1 ring-slate-200/70"
                  >
                    <span className="flex items-center gap-2 text-sm font-bold text-staky-ink">
                      <Plus className="h-4 w-4 text-violet-600" />
                      {addon.name[lang]}
                    </span>
                    <span className="text-xs font-extrabold text-violet-700 shrink-0" dir="ltr">
                      +{formatNumber(addon.price)} DH
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Order Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div
            style={{
              background: theme.cardBg,
              borderColor: theme.border,
              boxShadow: theme.shadow,
            }}
            className={cn(
              "rounded-[2rem] p-6 sm:p-7 border-2 relative overflow-hidden",
              theme.isLuxury && "ring-1 ring-amber-400/60"
            )}
          >
            <div style={{ background: theme.topBar }} className="absolute inset-x-0 top-0 h-2.5" />
            {theme.isLuxury && theme.luxuryLabel && (
              <span
                style={{ background: theme.badgeBg, color: theme.badgeText }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold mb-3 border border-amber-400/40"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{theme.luxuryLabel[lang]}</span>
              </span>
            )}
            {priceInfo.prefix && (
              <p className="text-xs font-extrabold text-violet-600 mb-1">{priceInfo.prefix}</p>
            )}
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-4xl font-black text-staky-ink" dir="ltr">
                {priceInfo.main}
              </span>
              {priceInfo.suffix && (
                <span className="text-sm font-bold text-staky-muted">{priceInfo.suffix}</span>
              )}
            </div>

            {pkg.isStartingFrom && (
              <div className="mt-3 flex items-start gap-2 rounded-2xl bg-violet-50 p-3 text-xs font-semibold text-violet-800">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-violet-600" />
                <span>
                  {lang === "ar"
                    ? "السعر النهائي يعتمد على نطاق المشروع، عدد الوحدات/الشاشات، والتكاملات المطلوبة."
                    : "Final price depends on exact project scope, screens/modules, and integrations."}
                </span>
              </div>
            )}

            <div className="mt-6 space-y-3">
              {pkg.demoUrl && (
                <a
                  href={pkg.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-50 via-violet-50 to-pink-50 px-6 py-3.5 text-sm font-extrabold text-violet-700 ring-1 ring-violet-200 hover:from-blue-100 hover:to-pink-100 transition"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{lang === "ar" ? "معاينة نموذج حي لهذه الباقة" : "Preview Live Demo"}</span>
                </a>
              )}
              <Link
                href={`/order?service=${pkg.serviceSlug}&package=${pkg.id}`}
                className="group btn-staky-3d w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-sm sm:text-base font-extrabold text-white"
              >
                <span className="relative z-10">{lang === "ar" ? "اطلب هذه الباقة" : "Order This Package"}</span>
                <ArrowUpLeft className="relative z-10 h-5 w-5 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-whatsapp-3d w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold text-white"
              >
                <MessageCircle className="relative z-10 h-5 w-5 transition-transform group-hover:scale-110" />
                <span className="relative z-10">{lang === "ar" ? "استفسر عبر WhatsApp" : "Ask via WhatsApp"}</span>
              </a>
            </div>

            <p className="mt-4 text-center text-[11px] font-semibold text-staky-muted">
              {lang === "ar"
                ? "لا يوجد دفع إلكتروني الآن — نراجع طلبك ونتواصل معك قبل الاتفاق."
                : "No online payment required now — we review your request first."}
            </p>
          </div>

          {service && (
            <Link
              href={`/services/${service.slug}`}
              className="glass-card rounded-2xl px-5 py-4 flex items-center justify-between text-sm font-bold text-staky-ink hover:text-violet-700 transition"
            >
              <span className="flex items-center gap-2">
                <ArrowRight className="h-4 w-4" />
                {lang === "ar" ? `العودة إلى ${service.shortTitle.ar}` : `Back to ${service.shortTitle.en}`}
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Sibling Package Comparison Table */}
      <section className="mt-20">
        <h2 className="text-2xl sm:text-3xl font-black text-staky-ink mb-6">
          {lang === "ar" ? "مقارنة مع باقي باقات نفس الفئة" : "Compare With Other Tiers"}
        </h2>
        <div className="glass-card-strong rounded-3xl overflow-x-auto">
          <table className="w-full min-w-[680px] text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/80 text-xs font-extrabold text-slate-600">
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
                return (
                  <tr
                    key={sib.id}
                    className={cn(
                      "transition-colors",
                      isCurrent ? "bg-violet-50/75" : "hover:bg-slate-50/70"
                    )}
                  >
                    <td className="px-5 py-4 font-extrabold text-staky-ink">
                      <span className="inline-flex items-center gap-2">
                        {sib.name}
                        {isCurrent && (
                          <span className="rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            {lang === "ar" ? "الحالية" : "Current"}
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-extrabold text-violet-700" dir="ltr">
                      {p.prefix ? `${p.prefix} ` : ""}
                      {p.main}
                      {p.suffix ? ` ${p.suffix}` : ""}
                    </td>
                    <td className="px-5 py-4 text-staky-slate">{sib.deliveryDays[lang]}</td>
                    <td className="px-5 py-4 text-staky-slate">{sib.revisions[lang]}</td>
                    <td className="px-5 py-4 text-end">
                      {isCurrent ? (
                        <Link
                          href={`/order?service=${sib.serviceSlug}&package=${sib.id}`}
                          className="inline-flex items-center rounded-full staky-gradient-btn px-4 py-1.5 text-xs font-bold text-white"
                        >
                          {lang === "ar" ? "اطلبها" : "Order"}
                        </Link>
                      ) : (
                        <Link
                          href={`/packages/${sib.slug}`}
                          className="inline-flex items-center rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold text-staky-ink hover:bg-violet-100 hover:text-violet-700 transition"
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
    </div>
  );
}
