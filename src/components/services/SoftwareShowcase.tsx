"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Database,
  BarChart3,
  Lock,
  Users,
  Boxes,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Info,
} from "lucide-react";
import type { Service, PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { ComingSoonNotice } from "@/components/services/ComingSoonNotice";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

export function SoftwareShowcase({ service, packages }: { service: Service; packages: PackageItem[] }) {
  const { lang, store } = useApp();
  const isComingSoon = Boolean(service.isComingSoon);
  const waUrl = buildWhatsAppUrl(getServiceWhatsAppMessage(service.name[lang], lang), store.settings.whatsappNumber);

  const modules = [
    { icon: Users, label: "CRM", color: "from-emerald-600 to-teal-500" },
    { icon: Database, label: "ERP", color: "from-teal-600 to-cyan-500" },
    { icon: Boxes, label: lang === "ar" ? "إدارة المخزون" : "Inventory", color: "from-cyan-600 to-blue-500" },
    { icon: BarChart3, label: lang === "ar" ? "لوحات تحكم" : "Dashboards", color: "from-blue-600 to-indigo-500" },
    { icon: FileSpreadsheet, label: lang === "ar" ? "فواتير وتقارير" : "Invoicing", color: "from-indigo-600 to-violet-500" },
    { icon: Lock, label: lang === "ar" ? "صلاحيات RBAC" : "RBAC Auth", color: "from-slate-800 to-teal-700" },
  ];

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== COMMAND CENTER HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#ECFDF5] via-[#F0FDFA] to-[#EFF6FF]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-emerald-700 transition mb-8 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-teal-700 border border-teal-200 shadow-sm">
                  <Database className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 03 • البرمجيات والأنظمة" : "Service 03 • Software & Systems"}</span>
                </span>
                {isComingSoon ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>Coming Soon</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                    {packages.length} {lang === "ar" ? "باقات" : "Packages"}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    أنظمة <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">CRM و ERP</span> مخصصة لإدارة شركتك بذكاء
                  </>
                ) : (
                  <>
                    Custom <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">CRM & ERP</span> Systems Built for Clarity
                  </>
                )}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-staky-slate leading-relaxed max-w-xl mx-auto lg:mx-0">
                {service.intro[lang]}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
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

            {/* Live ERP Dashboard Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-slate-900 p-4 sm:p-5 shadow-[0_32px_68px_-18px_rgba(15,118,110,0.45)] border border-slate-700/80 text-white">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="text-xs font-extrabold tracking-wide text-slate-200">STAKY OPS COMMAND</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                    RBAC Active
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 my-4">
                  {[
                    { lbl: lang === "ar" ? "الطلبات" : "Orders", val: "1,284", accent: "text-emerald-400" },
                    { lbl: lang === "ar" ? "العملاء" : "Clients", val: "462", accent: "text-cyan-400" },
                    { lbl: lang === "ar" ? "المخزون" : "Stock", val: "98%", accent: "text-amber-300" },
                  ].map((k) => (
                    <div key={k.lbl} className="rounded-2xl bg-slate-800/80 p-3 border border-slate-700/60">
                      <p className="text-[10px] font-bold text-slate-400">{k.lbl}</p>
                      <p className={cn("text-lg sm:text-xl font-black mt-0.5", k.accent)} dir="ltr">{k.val}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-slate-800/60 p-4 border border-slate-700/60">
                  <div className="flex items-end gap-2 h-24">
                    {[38, 56, 44, 72, 61, 88, 76, 94].map((h, i) => (
                      <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t-lg bg-gradient-to-t from-emerald-600 via-teal-400 to-cyan-300" />
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-[11px] font-bold">
                  <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-2 text-emerald-300">
                    ✓ {lang === "ar" ? "نسخ احتياطي تلقائي" : "Automated Backups"}
                  </div>
                  <div className="rounded-xl bg-blue-500/15 border border-blue-500/30 px-3 py-2 text-blue-300">
                    ✓ {lang === "ar" ? "تعدد الفروع والأدوار" : "Multi-Branch Roles"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {modules.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", m.color)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-staky-ink">{m.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== COMING SOON NOTICE ==================== */}
      {isComingSoon && <ComingSoonNotice service={service} />}

      {/* ==================== BENTO ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا نبني لك؟" : "What We Deliver", items: service.whatWeDeliver, bg: "from-white to-emerald-50/70", border: "border-emerald-200", iconBg: "from-emerald-600 to-teal-500", dot: "bg-emerald-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي نحلّها" : "Problems We Solve", items: service.problemsSolved, bg: "from-white to-rose-50/60", border: "border-rose-200", iconBg: "from-rose-500 to-orange-400", dot: "bg-rose-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب هذه الخدمة؟" : "Who Is This For?", items: service.idealFor, bg: "from-white to-blue-50/70", border: "border-blue-200", iconBg: "from-blue-600 to-cyan-500", dot: "bg-blue-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة أنظمة ننفذها" : "Practical Examples", items: service.practicalExamples, bg: "from-white to-teal-50/70", border: "border-teal-200", iconBg: "from-teal-600 to-emerald-500", dot: "bg-teal-500" },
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
        <SectionHeader badge={lang === "ar" ? "منهجية التنفيذ" : "Workflow"} title={lang === "ar" ? "مراحل بناء الأنظمة والبرمجيات" : "Software Engineering Pipeline"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-emerald-600 to-teal-500", "from-teal-600 to-cyan-500", "from-blue-600 to-indigo-500", "from-slate-800 to-emerald-700", "from-violet-600 to-blue-600"];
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
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-teal-600">{step.duration[lang]}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ==================== COMPARISON & PACKAGES (WHEN ACTIVE) ==================== */}
      {!isComingSoon && (
        <>
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
            <SectionHeader badge={lang === "ar" ? "مقارنة المستويات" : "Tier Guide"} title={service.comparison.title[lang]} subtitle={service.comparison.subtitle[lang]} />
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

          <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
            <SectionHeader
              badge={lang === "ar" ? "باقات الأنظمة" : "Software Packages"}
              title={lang === "ar" ? "أدر أعمالك بذكاء وسيطرة كاملة" : "Run Your Operations With Total Clarity"}
              subtitle={lang === "ar" ? `${packages.length} باقات متاحة للأنظمة المخصصة ولوحات التحكم` : `${packages.length} packages available for custom systems & dashboards`}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} serviceName="Systems" />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
