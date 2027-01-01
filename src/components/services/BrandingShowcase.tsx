"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Palette,
  PenTool,
  BookOpen,
  Package,
  Type,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Users,
  Lightbulb,
} from "lucide-react";
import type { Service, PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

export function BrandingShowcase({ service, packages }: { service: Service; packages: PackageItem[] }) {
  const { lang, store } = useApp();
  const waUrl = buildWhatsAppUrl(getServiceWhatsAppMessage(service.name[lang], lang), store.settings.whatsappNumber);

  const hasFlagshipBranding = packages.some((p) =>
    ["brand-signature", "brand-enterprise"].includes(p.slug)
  );
  const hasBrandBusiness = packages.some((p) => p.slug === "brand-business");
  const visibleComparisonColumns = (
    hasFlagshipBranding ? service.comparison.columns : service.comparison.columns.slice(0, 2)
  ).map((col, idx) =>
    idx === 1 && !hasBrandBusiness
      ? {
          ...col,
          label: {
            ar: "Brand Starter (هوية متكاملة)",
            en: "Brand Starter (Full Identity)",
          },
        }
      : col
  );

  const pillars = [
    { icon: PenTool, label: lang === "ar" ? "تصميم الشعار" : "Logo Mark", color: "from-pink-600 to-rose-500" },
    { icon: Palette, label: lang === "ar" ? "الألوان" : "Color System", color: "from-orange-500 to-amber-500" },
    { icon: Type, label: lang === "ar" ? "الخطوط" : "Typography", color: "from-violet-600 to-fuchsia-500" },
    { icon: BookOpen, label: lang === "ar" ? "Brand Book" : "Brand Book", color: "from-indigo-600 to-blue-500" },
    { icon: Package, label: lang === "ar" ? "التغليف" : "Packaging", color: "from-emerald-500 to-teal-500" },
    { icon: Sparkles, label: lang === "ar" ? "قوالب السوشيال" : "Social Kit", color: "from-rose-500 to-pink-500" },
  ];

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== EDITORIAL MOODBOARD HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#FFF1F2] via-[#FFF7ED] to-[#FDF4FF]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-pink-700 transition mb-8 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-rose-700 border border-rose-200 shadow-sm">
                  <Palette className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 05 • الهوية البصرية" : "Service 05 • Branding"}</span>
                </span>
                <span className="rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                  {packages.length} {lang === "ar" ? "باقات" : "Packages"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    هوية بصرية <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">تُميَّز وتُتذكَّر</span> من النظرة الأولى
                  </>
                ) : (
                  <>
                    Brand Identities <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">Built to Stand Out</span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-staky-slate leading-relaxed max-w-xl mx-auto lg:mx-0">
                {service.intro[lang]}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a href="#packages" className="btn-staky-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white">
                  <span className="relative z-10">{lang === "ar" ? `تصفح الباقات (${packages.length})` : `Explore ${packages.length} Packages`}</span>
                  <ArrowUpLeft className="relative z-10 h-5 w-5" />
                </a>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white">
                  <MessageCircle className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">{lang === "ar" ? "استشارة عبر WhatsApp" : "Ask on WhatsApp"}</span>
                </a>
              </div>
            </div>

            {/* Creative Brand Moodboard Deck */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-white border border-rose-200/80 p-5 sm:p-6 shadow-[0_28px_64px_-20px_rgba(236,72,153,0.28)] space-y-4">
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { c: "bg-[#7C3AED]", h: "#7C3AED" },
                    { c: "bg-[#EC4899]", h: "#EC4899" },
                    { c: "bg-[#F97316]", h: "#F97316" },
                    { c: "bg-[#FACC15]", h: "#FACC15" },
                  ].map((sw) => (
                    <div key={sw.h} className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
                      <div className={cn("h-16 sm:h-20", sw.c)} />
                      <p className="bg-white py-1.5 text-center text-[9px] font-black text-slate-600" dir="ltr">{sw.h}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 p-5 text-white">
                    <p className="text-[10px] font-bold text-amber-300 uppercase tracking-widest">Typography</p>
                    <p className="text-3xl font-black mt-1">أب Aa</p>
                    <p className="text-[11px] text-slate-300 mt-1">Cairo • Plus Jakarta</p>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 p-5 border border-rose-200/80 flex flex-col justify-between">
                    <p className="text-[10px] font-extrabold text-rose-600 uppercase tracking-widest">Brand Book</p>
                    <p className="text-base font-black text-staky-ink leading-snug mt-1">
                      {lang === "ar" ? "SVG • PDF • PNG • AI" : "Vector Masters Ready"}
                    </p>
                    <span className="mt-2 inline-block self-start rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-rose-700 border border-rose-200">
                      Print & Digital
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", p.color)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-staky-ink">{p.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== BENTO ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا نسلمك؟" : "What We Deliver", items: service.whatWeDeliver, bg: "from-white to-pink-50/70", border: "border-pink-200", iconBg: "from-pink-500 to-rose-500", dot: "bg-pink-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي نحلّها" : "Problems We Solve", items: service.problemsSolved, bg: "from-white to-orange-50/70", border: "border-orange-200", iconBg: "from-orange-500 to-amber-500", dot: "bg-orange-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب الخدمة؟" : "Who Is This For?", items: service.idealFor, bg: "from-white to-violet-50/70", border: "border-violet-200", iconBg: "from-violet-600 to-fuchsia-500", dot: "bg-violet-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة تطبيقية" : "Practical Examples", items: service.practicalExamples, bg: "from-white to-rose-50/70", border: "border-rose-200", iconBg: "from-rose-600 to-pink-500", dot: "bg-rose-500" },
          ].map((c, idx) => {
            const Icon = c.icon;
            return (
              <Reveal key={idx} delay={idx * 0.05}>
                <div className={cn("h-full rounded-3xl bg-gradient-to-br border p-6 sm:p-7 shadow-sm", c.bg, c.border)}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", c.iconBg)}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl font-black text-staky-ink">{c.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {c.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 leading-relaxed">
                        <span className={cn("mt-2 h-2 w-2 rounded-full shrink-0", c.dot)} />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ==================== PROCESS ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader badge={lang === "ar" ? "الرحلة الإبداعية" : "Creative Process"} title={lang === "ar" ? "كيف نصنع هوية علامتك التجارية" : "Brand Creation Stages"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-pink-600 to-rose-500", "from-orange-500 to-amber-500", "from-violet-600 to-fuchsia-500", "from-rose-500 to-orange-400", "from-indigo-600 to-purple-600"];
            return (
              <Reveal key={step.step} delay={i * 0.05}>
                <div className="relative h-full rounded-3xl bg-white border border-slate-200/80 p-5 flex flex-col shadow-sm overflow-hidden">
                  <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", grads[i % grads.length])} />
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", grads[i % grads.length])}>
                      <DynamicIcon name={step.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-black text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">0{step.step}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-staky-ink">{step.title[lang]}</h3>
                  <p className="mt-2 text-xs text-staky-slate leading-relaxed flex-1">{step.description[lang]}</p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-rose-600">{step.duration[lang]}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ==================== COMPARISON ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader badge={lang === "ar" ? "مقارنة المستويات" : "Tier Guide"} title={service.comparison.title[lang]} subtitle={service.comparison.subtitle[lang]} />
        <div
          className={cn(
            "grid grid-cols-1 gap-6",
            visibleComparisonColumns.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          )}
        >
          {visibleComparisonColumns.map((col, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden h-full shadow-md">
                <div className={cn("p-6 bg-gradient-to-br text-white", col.color)}>
                  <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-extrabold mb-3">{col.badge[lang]}</span>
                  <h3 className="text-xl font-black">{col.label[lang]}</h3>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    {col.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                        <span>{pt[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================== PACKAGES ==================== */}
      <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "باقات الهوية البصرية" : "Branding Packages"}
          title={lang === "ar" ? "هوية تُعرف قبل أن تُقرأ" : "A Brand Recognized Before a Word Is Read"}
          subtitle={lang === "ar" ? `${packages.length} باقات متاحة لبناء علامتك التجارية` : `${packages.length} packages available for your brand identity`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} serviceName="Branding" />
          ))}
        </div>
      </section>
    </div>
  );
}
