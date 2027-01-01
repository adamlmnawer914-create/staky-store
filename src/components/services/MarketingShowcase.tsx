"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Megaphone,
  TrendingUp,
  Target,
  Search,
  BarChart3,
  Share2,
  FileText,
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

export function MarketingShowcase({ service, packages }: { service: Service; packages: PackageItem[] }) {
  const { lang, store } = useApp();
  const waUrl = buildWhatsAppUrl(getServiceWhatsAppMessage(service.name[lang], lang), store.settings.whatsappNumber);

  const channels = [
    { icon: Target, label: "Meta Ads", color: "from-blue-600 to-indigo-500" },
    { icon: Share2, label: "TikTok Ads", color: "from-pink-600 to-rose-500" },
    { icon: Search, label: "Google & SEO", color: "from-cyan-500 to-blue-600" },
    { icon: FileText, label: lang === "ar" ? "صناعة المحتوى" : "Content", color: "from-violet-600 to-purple-600" },
    { icon: TrendingUp, label: "CRO Growth", color: "from-emerald-500 to-teal-500" },
    { icon: BarChart3, label: lang === "ar" ? "تقارير شهرية" : "KPI Reports", color: "from-amber-500 to-orange-500" },
  ];

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== GROWTH ANALYTICS HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#ECFEFF] via-[#EFF6FF] to-[#F5F3FF]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-cyan-700 transition mb-8 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-cyan-700 border border-cyan-200 shadow-sm">
                  <Megaphone className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 08 • التسويق الرقمي" : "Service 08 • Digital Marketing"}</span>
                </span>
                <span className="rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                  {packages.length === 1
                    ? lang === "ar"
                      ? "باقة شهرية متاحة"
                      : "1 Monthly Plan"
                    : `${packages.length} ${lang === "ar" ? "باقات شهرية" : "Monthly Plans"}`}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    حوّل الظهور الرقمي إلى <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">مبيعات حقيقية</span> كل شهر
                  </>
                ) : (
                  <>
                    Turn Reach Into <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">Real Monthly Sales</span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-staky-slate leading-relaxed max-w-xl mx-auto lg:mx-0">
                {service.intro[lang]}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a href="#packages" className="btn-staky-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white">
                  <span className="relative z-10">
                    {packages.length === 1
                      ? lang === "ar"
                        ? "تصفح الباقة الشهرية المتاحة"
                        : "View Available Monthly Plan"
                      : lang === "ar"
                        ? `تصفح الباقات الشهرية (${packages.length})`
                        : `View ${packages.length} Monthly Plans`}
                  </span>
                  <ArrowUpLeft className="relative z-10 h-5 w-5" />
                </a>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white">
                  <MessageCircle className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">{lang === "ar" ? "استشارة عبر WhatsApp" : "Ask on WhatsApp"}</span>
                </a>
              </div>
            </div>

            {/* Growth Funnel Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-white border border-cyan-200/80 p-5 sm:p-6 shadow-[0_28px_64px_-20px_rgba(6,182,212,0.28)] space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-black text-cyan-700 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    {lang === "ar" ? "نموذج قمع النمو الشهري" : "Monthly Growth Funnel"}
                  </span>
                  <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[10px] font-bold text-cyan-700 border border-cyan-200">
                    Retainer
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { lbl: lang === "ar" ? "الوعي والوصول (Reach)" : "Awareness & Reach", w: "w-full", c: "from-cyan-500 to-blue-500" },
                    { lbl: lang === "ar" ? "التفاعل والزيارات (Traffic)" : "Engagement & Traffic", w: "w-4/5", c: "from-blue-600 to-indigo-500" },
                    { lbl: lang === "ar" ? "الطلبات والمبيعات (Sales)" : "Leads & Conversions", w: "w-3/5", c: "from-violet-600 to-pink-500" },
                  ].map((bar) => (
                    <div key={bar.lbl} className="space-y-1">
                      <p className="text-[11px] font-bold text-slate-600">{bar.lbl}</p>
                      <div className="h-8 w-full rounded-xl bg-slate-100 p-1">
                        <div className={cn("h-full rounded-lg bg-gradient-to-r", bar.w, bar.c)} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {[
                    { k: "Ads", v: "Meta/TikTok" },
                    { k: "SEO", v: "Google" },
                    { k: "Report", v: lang === "ar" ? "شهري" : "Monthly" },
                  ].map((m) => (
                    <div key={m.k} className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-center">
                      <p className="text-[10px] font-bold text-slate-400">{m.k}</p>
                      <p className="text-xs font-black text-staky-ink mt-0.5">{m.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.label} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", ch.color)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-staky-ink">{ch.label}</span>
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
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا ندير لك شهرياً؟" : "Monthly Deliverables", items: service.whatWeDeliver, bg: "from-white to-cyan-50/70", border: "border-cyan-200", iconBg: "from-cyan-500 to-blue-600", dot: "bg-cyan-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي نحلّها" : "Problems Solved", items: service.problemsSolved, bg: "from-white to-rose-50/60", border: "border-rose-200", iconBg: "from-rose-500 to-pink-500", dot: "bg-rose-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب الخدمة؟" : "Who It Fits", items: service.idealFor, bg: "from-white to-blue-50/70", border: "border-blue-200", iconBg: "from-blue-600 to-indigo-500", dot: "bg-blue-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة حملات" : "Practical Examples", items: service.practicalExamples, bg: "from-white to-violet-50/70", border: "border-violet-200", iconBg: "from-violet-600 to-purple-600", dot: "bg-violet-500" },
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
        <SectionHeader badge={lang === "ar" ? "دورة النمو الشهرية" : "Growth Loop"} title={lang === "ar" ? "كيف ندير حملاتك الشهرية في STAKY STORE" : "Monthly Marketing Workflow"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-cyan-500 to-blue-600", "from-blue-600 to-indigo-500", "from-violet-600 to-purple-600", "from-pink-500 to-rose-500", "from-emerald-500 to-teal-500"];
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
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-cyan-700">{step.duration[lang]}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ==================== COMPARISON ==================== */}
      {packages.length > 1 && (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader badge={lang === "ar" ? "مقارنة الباقات الشهرية" : "Monthly Guide"} title={service.comparison.title[lang]} subtitle={service.comparison.subtitle[lang]} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.comparison.columns.map((col, i) => (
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
      )}

      {/* ==================== PACKAGES ==================== */}
      <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "الباقات الشهرية" : "Monthly Plans"}
          title={lang === "ar" ? "حوّل الانتباه إلى مبيعات مستمرة" : "Turn Attention Into Consistent Sales"}
          subtitle={
            packages.length === 1
              ? lang === "ar"
                ? "باقة شهرية متاحة للنمو والتسويق الرقمي"
                : "1 monthly plan available for growth & marketing"
              : lang === "ar"
                ? `${packages.length} باقات شهرية متاحة للنمو والتسويق الرقمي`
                : `${packages.length} monthly plans available for growth & marketing`
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} serviceName="Monthly Plan" />
          ))}
        </div>
      </section>
    </div>
  );
}
