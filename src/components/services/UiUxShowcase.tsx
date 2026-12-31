"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowRight,
  Layers,
  Info,
  CheckCircle2,
  AlertCircle,
  Users,
  Lightbulb,
  MousePointerClick,
  GitBranch,
  Component,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import type { Service, PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { ComingSoonNotice } from "@/components/services/ComingSoonNotice";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

/**
 * UI/UX Design showcase — dynamically respects service.isComingSoon
 * from the Admin Dashboard.
 */
export function UiUxShowcase({ service, packages = [] }: { service: Service; packages?: PackageItem[] }) {
  const { lang, store } = useApp();
  const isComingSoon = Boolean(service.isComingSoon);
  const waUrl = buildWhatsAppUrl(getServiceWhatsAppMessage(service.name[lang], lang), store.settings.whatsappNumber);

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== FIGMA CANVAS HERO (COMING SOON) ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#FFF7ED] via-[#FDF2F8] to-[#F5F3FF]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-orange-300/25 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-orange-700 transition mb-8 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-orange-700 border border-orange-200 shadow-sm">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 06 • UI/UX Design" : "Service 06 • UI/UX Design"}</span>
                </span>
                {isComingSoon ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>Coming Soon</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                    {packages.length} {lang === "ar" ? "باقات" : "Packages"}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    تصميم <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 bg-clip-text text-transparent">واجهات وتجربة</span> المستخدم
                  </>
                ) : (
                  <>
                    <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 bg-clip-text text-transparent">UI/UX & Product</span> Design Studio
                  </>
                )}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-staky-slate leading-relaxed max-w-xl mx-auto lg:mx-0">
                {service.intro[lang]}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                {isComingSoon ? (
                  <a
                    href="#coming-soon-notice"
                    className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-amber-600 transition"
                  >
                    <span>Coming Soon</span>
                    <Info className="h-4 w-4" />
                  </a>
                ) : (
                  <>
                    <a href="#packages" className="btn-staky-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white">
                      <span className="relative z-10">{lang === "ar" ? `تصفح الباقات (${packages.length})` : `Explore ${packages.length} Packages`}</span>
                      <ArrowUpLeft className="relative z-10 h-5 w-5" />
                    </a>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white">
                      <MessageCircle className="relative z-10 h-5 w-5" />
                      <span className="relative z-10">{lang === "ar" ? "استشارة عبر WhatsApp" : "Ask on WhatsApp"}</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Figma Artboard Canvas Visual */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[2rem] bg-white border border-orange-200/80 p-5 sm:p-6 shadow-[0_28px_64px_-20px_rgba(249,115,22,0.25)] bg-soft-grid">
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-extrabold text-orange-700 border border-orange-200">
                    Figma Canvas • Auto Layout
                  </span>
                  {isComingSoon && (
                    <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-extrabold text-white">
                      Coming Soon
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white p-4 border-2 border-dashed border-orange-300 space-y-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-orange-600">
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>Wireframe</span>
                    </div>
                    <div className="h-3 w-3/4 rounded bg-slate-200" />
                    <div className="h-10 rounded-xl bg-slate-100" />
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-6 rounded bg-slate-100" />
                      <div className="h-6 rounded bg-slate-100" />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 border-2 border-pink-300 shadow-sm space-y-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-pink-600">
                      <Component className="h-3.5 w-3.5" />
                      <span>High-Fi UI</span>
                    </div>
                    <div className="h-3 w-3/4 rounded bg-pink-300" />
                    <div className="h-10 rounded-xl bg-gradient-to-r from-orange-400 via-pink-500 to-violet-500" />
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-6 rounded-lg bg-violet-100" />
                      <div className="h-6 rounded-lg bg-orange-100" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-3.5 border border-violet-200 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-violet-700">
                    <MousePointerClick className="h-4 w-4" />
                    <span>Interactive Prototype & Design Tokens</span>
                  </div>
                  <Sparkles className="h-4 w-4 text-orange-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== COMING SOON OR PACKAGES ==================== */}
      {isComingSoon ? (
        <ComingSoonNotice service={service} />
      ) : (
        <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <SectionHeader
            badge={lang === "ar" ? "باقات تصميم UI/UX" : "UI/UX Packages"}
            title={lang === "ar" ? "واجهات وتجربة مستخدم مدروسة بالكامل" : "Thoughtful Product Interfaces & Design Systems"}
            subtitle={lang === "ar" ? `${packages.length} باقات متاحة لتصميم UI/UX` : `${packages.length} packages available for UI/UX design`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} serviceName="UI/UX Design" />
            ))}
          </div>
        </section>
      )}

      {/* ==================== BENTO ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا تشمل الخدمة مستقبلاً؟" : "What It Covers", items: service.whatWeDeliver, bg: "from-white to-orange-50/70", border: "border-orange-200", iconBg: "from-orange-500 to-amber-500", dot: "bg-orange-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي تحلّها" : "Problems Solved", items: service.problemsSolved, bg: "from-white to-pink-50/70", border: "border-pink-200", iconBg: "from-pink-500 to-rose-500", dot: "bg-pink-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب الخدمة؟" : "Who It Fits", items: service.idealFor, bg: "from-white to-violet-50/70", border: "border-violet-200", iconBg: "from-violet-600 to-fuchsia-500", dot: "bg-violet-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة عملية" : "Examples", items: service.practicalExamples, bg: "from-white to-amber-50/70", border: "border-amber-200", iconBg: "from-amber-500 to-orange-500", dot: "bg-amber-500" },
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
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeader badge={lang === "ar" ? "منهجية التصميم" : "UX Workflow"} title={lang === "ar" ? "مراحل تصميم تجربة المستخدم" : "Our UX/UI Design Process"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-orange-500 to-amber-500", "from-pink-500 to-rose-500", "from-violet-600 to-fuchsia-500", "from-indigo-600 to-blue-500", "from-teal-500 to-emerald-500"];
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
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-orange-600">{step.duration[lang]}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
