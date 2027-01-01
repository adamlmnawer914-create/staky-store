"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Bot,
  Workflow,
  Zap,
  Globe2,
  Database,
  CheckCircle2,
  AlertCircle,
  Users,
  Lightbulb,
  ArrowDown,
  Info,
} from "lucide-react";
import type { Service, PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { ComingSoonNotice } from "@/components/services/ComingSoonNotice";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

export function AiAutomationShowcase({ service, packages }: { service: Service; packages: PackageItem[] }) {
  const { lang, store } = useApp();
  const isComingSoon = Boolean(service.isComingSoon);
  const waUrl = buildWhatsAppUrl(getServiceWhatsAppMessage(service.name[lang], lang), store.settings.whatsappNumber);

  const features = [
    { icon: Bot, label: "AI Chatbots", color: "from-fuchsia-600 to-purple-600" },
    { icon: Workflow, label: "n8n / Make", color: "from-violet-600 to-indigo-600" },
    { icon: Globe2, label: lang === "ar" ? "عربي/دارجة/FR" : "AR/Darija/FR", color: "from-indigo-600 to-blue-500" },
    { icon: Database, label: "RAG Knowledge", color: "from-pink-600 to-rose-500" },
    { icon: Zap, label: lang === "ar" ? "رد فوري 24/7" : "24/7 Instant", color: "from-amber-500 to-orange-500" },
    { icon: Sparkles, label: "CRM Sync", color: "from-cyan-500 to-blue-600" },
  ];

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== NEURAL WORKFLOW HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#FDF4FF] via-[#F5F3FF] to-[#EEF2FF]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-fuchsia-700 transition mb-8 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-fuchsia-700 border border-fuchsia-200 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 04 • الذكاء الاصطناعي والأتمتة" : "Service 04 • AI & Automation"}</span>
                </span>
                {isComingSoon ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>Coming Soon</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                    {packages.length} {lang === "ar" ? "باقات" : "Packages"}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    اجعل <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">الذكاء الاصطناعي</span> يعمل لأجلك 24/7
                  </>
                ) : (
                  <>
                    Put <span className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">Practical AI</span> to Work 24/7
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

            {/* Interactive Automation Pipeline Visual */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-white border border-purple-200 p-5 sm:p-6 shadow-[0_28px_64px_-20px_rgba(168,85,247,0.3)] space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-black text-purple-700 flex items-center gap-2">
                    <Workflow className="h-4 w-4" />
                    {lang === "ar" ? "مسار أتمتة ذكي (مثال حي)" : "Live AI Workflow Example"}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">Active</span>
                </div>

                {[
                  { icon: MessageCircle, title: lang === "ar" ? "1. رسالة جديدة على WhatsApp أو الموقع" : "1. New WhatsApp / Web Inquiry", sub: lang === "ar" ? "“كم سعر باقة Store Business؟”" : "“How much is Store Business?”", grad: "from-emerald-500 to-teal-500" },
                  { icon: Bot, title: lang === "ar" ? "2. وكيل AI يفهم اللهجة واللغة" : "2. Multilingual AI Agent Replies", sub: lang === "ar" ? "يجيب فوراً بالعربية/الدارجة/FR من قاعدة بياناتك" : "Instant grounded reply from your catalog", grad: "from-fuchsia-600 to-purple-600" },
                  { icon: Database, title: lang === "ar" ? "3. تسجيل العميل تلقائياً في CRM" : "3. Auto-Logs Lead to CRM / Sheets", sub: lang === "ar" ? "مع إشعار فوري لفريق المبيعات" : "With instant team notification", grad: "from-indigo-600 to-blue-500" },
                ].map((node, i) => {
                  const Icon = node.icon;
                  return (
                    <React.Fragment key={i}>
                      <div className="flex items-center gap-3.5 rounded-2xl bg-gradient-to-r from-slate-50 to-purple-50/40 p-3.5 border border-purple-100">
                        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", node.grad)}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-staky-ink truncate">{node.title}</p>
                          <p className="text-xs text-staky-slate truncate">{node.sub}</p>
                        </div>
                      </div>
                      {i < 2 && (
                        <div className="flex justify-center">
                          <ArrowDown className="h-4 w-4 text-purple-400" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.label} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", f.color)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-staky-ink">{f.label}</span>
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
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا نقدم في AI والأتمتة؟" : "What We Deliver", items: service.whatWeDeliver, bg: "from-white to-fuchsia-50/70", border: "border-fuchsia-200", iconBg: "from-fuchsia-600 to-purple-600", dot: "bg-fuchsia-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي نحلّها" : "Problems We Solve", items: service.problemsSolved, bg: "from-white to-rose-50/60", border: "border-rose-200", iconBg: "from-rose-500 to-pink-500", dot: "bg-rose-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب الخدمة؟" : "Who Is This For?", items: service.idealFor, bg: "from-white to-indigo-50/70", border: "border-indigo-200", iconBg: "from-indigo-600 to-blue-500", dot: "bg-indigo-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة أتمتة حقيقية" : "Practical Examples", items: service.practicalExamples, bg: "from-white to-purple-50/70", border: "border-purple-200", iconBg: "from-purple-600 to-violet-500", dot: "bg-purple-500" },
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
        <SectionHeader badge={lang === "ar" ? "خطوات البناء" : "AI Pipeline"} title={lang === "ar" ? "كيف نبني نظام الذكاء الاصطناعي لشركتك" : "From Audit to Live AI Agent"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-fuchsia-600 to-pink-500", "from-purple-600 to-violet-500", "from-indigo-600 to-blue-500", "from-cyan-500 to-teal-500", "from-amber-500 to-orange-500"];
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
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-purple-600">{step.duration[lang]}</div>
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
              badge={lang === "ar" ? "باقات الذكاء الاصطناعي" : "AI Packages"}
              title={lang === "ar" ? "ذكاء اصطناعي يعمل بينما تنام" : "Smart AI That Works While You Sleep"}
              subtitle={lang === "ar" ? `${packages.length} باقات متاحة للأتمتة والمساعدين الأذكياء` : `${packages.length} packages available for automation & AI agents`}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} serviceName="AI & Automation" />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
