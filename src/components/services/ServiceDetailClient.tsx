"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpLeft,
  CheckCircle2,
  AlertCircle,
  Users,
  Lightbulb,
  Wrench,
  MessageCircle,
  ChevronDown,
  ArrowRight,
  Info,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { MobileAppShowcase } from "@/components/services/MobileAppShowcase";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { lang, store } = useApp();
  const service = store.services.find((s) => s.slug === slug);
  const [activeGroupId, setActiveGroupId] = useState<string>(service?.groups[0]?.id ?? "");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-staky-ink">
          {lang === "ar" ? "الخدمة غير موجودة" : "Service not found"}
        </h1>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full staky-gradient-btn px-6 py-3 text-sm font-bold text-white"
        >
          {lang === "ar" ? "العودة للرئيسية" : "Back Home"}
        </Link>
      </div>
    );
  }

  const servicePackages = store.packages.filter((p) => p.serviceId === service.id);
  const activeGroup = service.groups.find((g) => g.id === activeGroupId) || service.groups[0];
  const visiblePackages = activeGroup
    ? servicePackages.filter((p) => p.groupId === activeGroup.id)
    : servicePackages;

  const waUrl = buildWhatsAppUrl(
    getServiceWhatsAppMessage(service.name[lang], lang),
    store.settings.whatsappNumber
  );

  return (
    <div className="pb-16">
      {service.slug === "mobile-app-development" ? (
        <MobileAppShowcase service={service} packages={servicePackages} />
      ) : (
        <>
          {/* ==================== HERO ==================== */}
      <section className={cn("relative overflow-hidden bg-gradient-to-br py-14 sm:py-20", service.softBg)}>
        <div className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -start-24 h-72 w-72 rounded-full bg-white/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1.5 text-xs font-bold text-staky-slate ring-1 ring-slate-200/70 hover:text-violet-700 transition mb-6"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={cn(
                    "inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
                    service.gradient
                  )}
                >
                  <DynamicIcon name={service.icon} className="h-7 w-7" />
                </span>
                <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-extrabold text-violet-700 ring-1 ring-violet-100">
                  {lang === "ar" ? `الخدمة ${service.number}` : `Service ${service.number}`}
                </span>
                {service.isComingSoon && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1 text-xs font-extrabold text-amber-800 border border-amber-300 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>Coming Soon</span>
                  </span>
                )}
                {service.isMonthly && !service.isComingSoon && (
                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700 ring-1 ring-cyan-200">
                    {lang === "ar" ? "باقات شهرية" : "Monthly Plans"}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-staky-ink">
                {service.name[lang]}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-staky-slate leading-relaxed max-w-3xl">
                {service.intro[lang]}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {service.isComingSoon ? (
                  <a
                    href="#coming-soon-notice"
                    className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-amber-600 transition"
                  >
                    <span>Coming Soon</span>
                    <Info className="h-4 w-4" />
                  </a>
                ) : (
                  <>
                    <a
                      href="#packages"
                      className="inline-flex items-center gap-2 rounded-full staky-gradient-btn px-7 py-3.5 text-sm font-extrabold text-white"
                    >
                      <span>
                        {lang === "ar"
                          ? `تصفح الباقات (${servicePackages.length})`
                          : `View Packages (${servicePackages.length})`}
                      </span>
                      <ArrowUpLeft className="h-4 w-4" />
                    </a>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-600 transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{lang === "ar" ? "استشارة عبر WhatsApp" : "Ask on WhatsApp"}</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="glass-card-strong rounded-3xl p-6 space-y-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-violet-600">
                  {lang === "ar" ? "حالة الخدمة" : "Service Status"}
                </p>
                {service.isComingSoon ? (
                  <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold text-white">
                      Coming Soon
                    </span>
                    <p className="text-xs font-semibold text-amber-900 leading-relaxed">
                      {lang === "ar"
                        ? "غير متاحة حالياً كخدمة مستقلة للشراء أو الطلب — متاحة ضمن مشاريع المواقع والمتاجر والتطبيقات."
                        : "Currently unavailable as a standalone service — included within Web, E-commerce & Mobile App projects."}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-slate-50 p-3.5 text-center">
                        <p className="text-2xl font-black text-staky-ink">{servicePackages.length}</p>
                        <p className="text-[11px] font-bold text-staky-muted">
                          {lang === "ar" ? "باقة متاحة" : "Packages"}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-3.5 text-center">
                        <p className="text-2xl font-black text-staky-ink">{service.processSteps.length}</p>
                        <p className="text-[11px] font-bold text-staky-muted">
                          {lang === "ar" ? "مراحل عمل" : "Workflow Steps"}
                        </p>
                      </div>
                    </div>
                    {service.pricingEditableNote && (
                      <div className="flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200/70">
                        <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                        <span>
                          {lang === "ar"
                            ? "أسعار هذه الخدمة أولية مقترحة وقابلة للتعديل المباشر من لوحة الإدارة قبل الاعتماد النهائي."
                            : "Prices shown are proposed baselines editable from the STAKY STORE Admin Dashboard."}
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHAT / PROBLEMS / WHO / EXAMPLES ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="glass-card rounded-3xl p-6 sm:p-7 h-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold text-staky-ink">
                  {lang === "ar" ? "ماذا نقدم في هذه الخدمة؟" : "What We Deliver"}
                </h2>
              </div>
              <ul className="space-y-3">
                {service.whatWeDeliver.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-staky-slate leading-relaxed">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="glass-card rounded-3xl p-6 sm:p-7 h-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                  <AlertCircle className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold text-staky-ink">
                  {lang === "ar" ? "ما المشكلات التي تحلها؟" : "Problems We Solve"}
                </h2>
              </div>
              <ul className="space-y-3">
                {service.problemsSolved.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-staky-slate leading-relaxed">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-rose-400 shrink-0" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass-card rounded-3xl p-6 sm:p-7 h-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Users className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold text-staky-ink">
                  {lang === "ar" ? "لمن تناسب هذه الخدمة؟" : "Who Is This For?"}
                </h2>
              </div>
              <ul className="space-y-3">
                {service.idealFor.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-staky-slate leading-relaxed">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.11}>
            <div className="glass-card rounded-3xl p-6 sm:p-7 h-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-extrabold text-staky-ink">
                  {lang === "ar" ? "أمثلة عملية لما يمكن تنفيذه" : "Practical Examples"}
                </h2>
              </div>
              <ul className="space-y-3">
                {service.practicalExamples.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-staky-slate leading-relaxed">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== UNIQUE PROCESS STEPS ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "كيف تعمل هذه الخدمة؟" : "How This Service Works"}
          title={
            lang === "ar"
              ? `مراحل العمل في ${service.shortTitle.ar}`
              : `Step-by-Step ${service.shortTitle.en} Workflow`
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.06}>
              <div className="glass-card-strong rounded-3xl p-5 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                      service.gradient
                    )}
                  >
                    <DynamicIcon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-black text-violet-500 bg-violet-50 px-2.5 py-1 rounded-full">
                    0{step.step}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-staky-ink leading-snug">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 text-xs text-staky-slate leading-relaxed flex-1">
                  {step.description[lang]}
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-blue-600">
                  {step.duration[lang]}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tools & Tech */}
        <div className="mt-10 glass-card rounded-3xl p-5 sm:p-6 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-staky-ink me-2">
            <Wrench className="h-4 w-4 text-violet-600" />
            <span>{lang === "ar" ? "الأدوات والتقنيات:" : "Tools & Tech:"}</span>
          </span>
          {service.toolsAndTech.map((tool) => (
            <span
              key={tool}
              className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200/80 shadow-sm"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* ==================== COMPARISON COLUMNS ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "مقارنة المستويات" : "Tier Comparison"}
          title={service.comparison.title[lang]}
          subtitle={service.comparison.subtitle[lang]}
        />

        <div
          className={cn(
            "grid grid-cols-1 gap-6",
            service.comparison.columns.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          )}
        >
          {service.comparison.columns.map((col, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="glass-card-strong rounded-3xl overflow-hidden h-full flex flex-col">
                <div className={cn("h-2 w-full bg-gradient-to-r", col.color)} />
                <div className="p-6 flex-1">
                  <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 mb-3">
                    {col.badge[lang]}
                  </span>
                  <h3 className="text-xl font-extrabold text-staky-ink mb-4">
                    {col.label[lang]}
                  </h3>
                  <ul className="space-y-3">
                    {col.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-staky-slate">
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-500 mt-0.5" />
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

      {/* ==================== PACKAGES OR COMING SOON NOTICE ==================== */}
      {service.isComingSoon ? (
        <section id="coming-soon-notice" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-white border-2 border-amber-200 p-8 sm:p-12 text-center shadow-[0_24px_60px_-20px_rgba(249,115,22,0.18)]">
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500" />
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 mb-5">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span>Coming Soon</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-staky-ink">
                UI/UX Design — Coming Soon
              </h2>

              <div className="mt-6 space-y-4 text-sm sm:text-base text-staky-slate leading-relaxed max-w-2xl mx-auto">
                <p>
                  {lang === "ar"
                    ? "نعتذر، خدمة تصميم واجهات المستخدم وتجربة الاستخدام غير متاحة حالياً كخدمة مستقلة لدى STAKY STORE."
                    : "We apologize — UI/UX Design is not currently available as a standalone service at STAKY STORE."}
                </p>
                <p>
                  {lang === "ar"
                    ? "يمكنكم الاستفادة من تصميم الواجهات وتجربة المستخدم ضمن مشاريع تطوير المواقع والمتاجر الإلكترونية وتطبيقات الهواتف."
                    : "You can still benefit from UI/UX design as part of our Website, E-commerce Store, and Mobile App Development projects."}
                </p>
                <p>
                  {lang === "ar"
                    ? "سيتم الإعلان عن الإطلاق الرسمي للخدمة المستقلة لاحقاً."
                    : "The official launch date for the standalone service will be announced later."}
                </p>
                <p className="font-extrabold text-staky-ink pt-2">
                  {lang === "ar" ? "شكراً لاهتمامكم بـ STAKY STORE." : "Thank you for your interest in STAKY STORE."}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/services/web-design-development"
                  className="inline-flex items-center gap-2 rounded-full staky-gradient-btn px-6 py-3 text-sm font-extrabold text-white"
                >
                  <span>{lang === "ar" ? "تطوير المواقع والمتاجر" : "Web & E-commerce"}</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/services/mobile-app-development"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold text-white hover:bg-violet-700 transition"
                >
                  <span>{lang === "ar" ? "تطوير تطبيقات الهاتف" : "Mobile Apps"}</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      ) : (
        <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <SectionHeader
            badge={lang === "ar" ? "الباقات والأسعار" : "Packages & Pricing"}
            title={
              lang === "ar"
                ? `اختر الباقة المناسبة في ${service.shortTitle.ar}`
                : `Choose Your ${service.shortTitle.en} Package`
            }
            subtitle={
              lang === "ar"
                ? "اضغط على أي باقة لعرض جميع تفاصيلها، حدود العمل، الإضافات المتاحة، وطلبها مباشرة."
                : "Open any package to review full deliverables, scope limits, add-ons, and request it directly."
            }
          />

          {service.groups.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {service.groups.map((grp) => {
                const active = grp.id === activeGroup?.id;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setActiveGroupId(grp.id)}
                    className={cn(
                      "rounded-full px-6 py-3 text-sm font-extrabold transition-all",
                      active
                        ? "staky-gradient-btn text-white"
                        : "bg-white text-staky-slate ring-1 ring-slate-200 hover:text-violet-700"
                    )}
                  >
                    {grp.label[lang]}
                    {grp.badge && (
                      <span className={cn("ms-2 text-[11px] opacity-85")}>
                        ({grp.badge[lang]})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                serviceName={activeGroup?.shortLabel[lang]}
                gradient={service.gradient}
              />
            ))}
          </div>
        </section>
      )}
        </>
      )}

      {/* ==================== SERVICE FAQs ==================== */}
      {service.faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeader
            badge={lang === "ar" ? "أسئلة شائعة حول الخدمة" : "Service FAQ"}
            title={lang === "ar" ? "استفسارات متكررة" : "Frequently Asked Questions"}
          />
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="glass-card-strong rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-staky-ink">
                      {faq.question[lang]}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-violet-600 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 pt-2 text-sm text-staky-slate leading-relaxed border-t border-slate-100">
                          {faq.answer[lang]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
