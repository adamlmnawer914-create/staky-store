"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Globe,
  ShoppingBag,
  Zap,
  Search,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Users,
  Lightbulb,
  Wrench,
  Gauge,
} from "lucide-react";
import type { Service, PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

export function WebDevShowcase({
  service,
  packages,
}: {
  service: Service;
  packages: PackageItem[];
}) {
  const { lang, store } = useApp();
  const [heroTab, setHeroTab] = useState<"landing" | "ecommerce">("landing");
  const [activeGroupId, setActiveGroupId] = useState<string>(service.groups[0]?.id ?? "");

  const activeGroup = service.groups.find((g) => g.id === activeGroupId) || service.groups[0];
  const visiblePackages = activeGroup
    ? packages.filter((p) => p.groupId === activeGroup.id)
    : packages;

  const waUrl = buildWhatsAppUrl(
    getServiceWhatsAppMessage(service.name[lang], lang),
    store.settings.whatsappNumber
  );

  const highlights = [
    { icon: Globe, label: lang === "ar" ? "صفحات هبوط" : "Landing Pages", color: "from-violet-600 to-blue-500" },
    { icon: ShoppingBag, label: lang === "ar" ? "متاجر إلكترونية" : "E-commerce", color: "from-pink-500 to-orange-400" },
    { icon: Zap, label: lang === "ar" ? "سرعة عالية" : "Ultra Fast", color: "from-amber-500 to-orange-500" },
    { icon: Search, label: lang === "ar" ? "جاهز لـ SEO" : "SEO Ready", color: "from-emerald-500 to-teal-500" },
    { icon: Smartphone, label: lang === "ar" ? "Mobile-First" : "Mobile-First", color: "from-cyan-500 to-blue-600" },
    { icon: ShieldCheck, label: lang === "ar" ? "حماية وأمان" : "Secure Forms", color: "from-indigo-600 to-violet-600" },
  ];

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== WEB & E-COMMERCE HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#F4F2FF] via-[#F0F7FF] to-[#ECFEFF]">
        <div className="hidden md:block pointer-events-none absolute -top-24 end-0 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-violet-700 transition mb-8 shadow-sm"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Copy */}
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-violet-700 border border-violet-200 shadow-sm">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 01 • الويب والمتاجر" : "Service 01 • Web & Stores"}</span>
                </span>
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                  {packages.length} {lang === "ar" ? "باقة (مجموعتان)" : "Packages (2 Groups)"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.15rem] font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    مواقع و<span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">متاجر إلكترونية</span> تحوّل الزائر إلى عميل
                  </>
                ) : (
                  <>
                    Websites & <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">Online Stores</span> Built to Convert
                  </>
                )}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-staky-slate leading-relaxed max-w-xl mx-auto lg:mx-0">
                {service.intro[lang]}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#packages"
                  className="btn-staky-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white"
                >
                  <span className="relative z-10">{lang === "ar" ? `تصفح الباقات (${packages.length})` : `Explore ${packages.length} Packages`}</span>
                  <ArrowUpLeft className="relative z-10 h-5 w-5" />
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-3d w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold text-white"
                >
                  <MessageCircle className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">{lang === "ar" ? "استشارة عبر WhatsApp" : "Ask on WhatsApp"}</span>
                </a>
              </div>
            </div>

            {/* Interactive Browser Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-[2rem] bg-white border border-violet-200/80 shadow-[0_28px_64px_-20px_rgba(79,70,229,0.28)] overflow-hidden">
                {/* Browser Chrome Bar */}
                <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-3 border-b border-slate-200/80">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-white p-1 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setHeroTab("landing")}
                      className={cn(
                        "rounded-full px-3 py-1 text-[10px] font-extrabold transition",
                        heroTab === "landing"
                          ? "bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      )}
                    >
                      Landing Page
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroTab("ecommerce")}
                      className={cn(
                        "rounded-full px-3 py-1 text-[10px] font-extrabold transition",
                        heroTab === "ecommerce"
                          ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      )}
                    >
                      E-commerce
                    </button>
                  </div>
                </div>

                {/* Browser Viewport */}
                <motion.div
                  key={heroTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="p-5 sm:p-6 bg-gradient-to-br from-white via-slate-50/50 to-violet-50/40"
                >
                  {heroTab === "landing" ? (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 p-5 text-white shadow-md">
                        <span className="inline-block rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-bold mb-2">
                          {lang === "ar" ? "عرض منتج واحد • تحويل سريع" : "Single Offer • High Conversion"}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black">
                          {lang === "ar" ? "صفحة هبوط مخصصة لحملاتك الإعلانية" : "Landing Page Built for Paid Ads"}
                        </h3>
                        <div className="mt-3 flex items-center gap-2">
                          <span className="rounded-full bg-white px-4 py-1.5 text-[11px] font-extrabold text-violet-700">
                            {lang === "ar" ? "اطلب الآن" : "Order Now"}
                          </span>
                          <span className="rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-bold">
                            WhatsApp CTA
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { k: "Hero", v: lang === "ar" ? "مقنع" : "Clear" },
                          { k: "Speed", v: "99/100" },
                          { k: "Pixel", v: "Meta / GA4" },
                        ].map((b) => (
                          <div key={b.k} className="rounded-xl bg-white p-3 border border-slate-200/80 text-center">
                            <p className="text-[10px] font-bold text-slate-400">{b.k}</p>
                            <p className="text-xs font-black text-staky-ink mt-0.5">{b.v}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-black text-staky-ink">
                          {lang === "ar" ? "متجر متكامل بكتالوج وسلة شراء" : "Full Store With Catalog & Cart"}
                        </p>
                        <span className="rounded-full bg-pink-50 px-2.5 py-1 text-[10px] font-extrabold text-pink-600 border border-pink-200">
                          {lang === "ar" ? "سلة ذكية" : "Smart Cart"}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {[
                          { bg: "from-pink-400 to-rose-500", lbl: "249 DH" },
                          { bg: "from-violet-500 to-indigo-500", lbl: "390 DH" },
                          { bg: "from-amber-400 to-orange-500", lbl: "180 DH" },
                        ].map((p, i) => (
                          <div key={i} className="rounded-2xl bg-white p-2.5 border border-slate-200/80 shadow-sm">
                            <div className={cn("h-16 rounded-xl bg-gradient-to-br mb-2", p.bg)} />
                            <div className="h-2 w-12 rounded bg-slate-200 mb-1" />
                            <p className="text-[11px] font-black text-slate-900" dir="ltr">{p.lbl}</p>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl bg-gradient-to-r from-pink-500 to-orange-400 px-4 py-2.5 text-center text-xs font-extrabold text-white shadow-sm">
                        {lang === "ar" ? "تأكيد الطلب • الدفع عند الاستلام أو أونلاين" : "Checkout • COD or Online Payment"}
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Performance floating pill */}
              <div className="hidden sm:flex absolute -bottom-4 -start-4 items-center gap-2 rounded-2xl bg-white px-4 py-2.5 border border-emerald-200 shadow-lg">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <Gauge className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-black text-slate-900">99 / 100</p>
                  <p className="text-[10px] font-bold text-emerald-700">Core Web Vitals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.label} className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", h.color)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-staky-ink">{h.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== BENTO CAPABILITIES ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا نقدم في تطوير الويب؟" : "What We Deliver", items: service.whatWeDeliver, bg: "from-white to-violet-50/70", border: "border-violet-200/80", iconBg: "from-violet-600 to-blue-500", dot: "bg-violet-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي نحلّها" : "Problems We Solve", items: service.problemsSolved, bg: "from-white to-pink-50/70", border: "border-pink-200/80", iconBg: "from-pink-500 to-rose-500", dot: "bg-pink-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب هذه الخدمة؟" : "Who Is This For?", items: service.idealFor, bg: "from-white to-cyan-50/70", border: "border-cyan-200/80", iconBg: "from-cyan-500 to-blue-600", dot: "bg-cyan-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة عملية ننفذها" : "Practical Examples", items: service.practicalExamples, bg: "from-white to-amber-50/70", border: "border-amber-200/80", iconBg: "from-amber-500 to-orange-500", dot: "bg-amber-500" },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={idx} delay={idx * 0.05}>
                <div className={cn("h-full rounded-3xl bg-gradient-to-br border p-6 sm:p-7 shadow-sm", card.bg, card.border)}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", card.iconBg)}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl font-black text-staky-ink">{card.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-700 leading-relaxed">
                        <span className={cn("mt-2 h-2 w-2 rounded-full shrink-0", card.dot)} />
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

      {/* ==================== 5-STEP PROCESS ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "مراحل العمل" : "How We Build"}
          title={lang === "ar" ? "رحلة بناء موقعك أو متجرك الإلكتروني" : "Web & E-commerce Build Pipeline"}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-violet-600 to-blue-500", "from-blue-600 to-cyan-500", "from-pink-500 to-rose-500", "from-emerald-500 to-teal-500", "from-orange-500 to-amber-500"];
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
                  <h3 className="text-base font-extrabold text-staky-ink leading-snug">{step.title[lang]}</h3>
                  <p className="mt-2 text-xs text-staky-slate leading-relaxed flex-1">{step.description[lang]}</p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-violet-600">{step.duration[lang]}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8 rounded-3xl bg-white border border-slate-200/80 p-5 flex flex-wrap items-center justify-center gap-2.5 shadow-sm">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-staky-ink me-2">
            <Wrench className="h-4 w-4 text-violet-600" />
            <span>{lang === "ar" ? "الأدوات والتقنيات:" : "Stack:"}</span>
          </span>
          {service.toolsAndTech.map((t) => (
            <span key={t} className="rounded-full bg-violet-50 px-3.5 py-1.5 text-xs font-bold text-violet-800 border border-violet-100">{t}</span>
          ))}
        </div>
      </section>

      {/* ==================== LANDING VS E-COMMERCE COMPARISON ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "مقارنة سريعة" : "Quick Comparison"}
          title={service.comparison.title[lang]}
          subtitle={service.comparison.subtitle[lang]}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.comparison.columns.map((col, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden h-full shadow-md">
                <div className={cn("p-6 bg-gradient-to-br text-white", col.color)}>
                  <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-[11px] font-extrabold mb-3">{col.badge[lang]}</span>
                  <h3 className="text-2xl font-black">{col.label[lang]}</h3>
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

      {/* ==================== PACKAGES (2 GROUPS) ==================== */}
      <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "الباقات والأسعار" : "Packages & Pricing"}
          title={lang === "ar" ? "واجهة رقمية تبيع عنك" : "Digital Storefronts Built to Sell"}
          subtitle={lang === "ar" ? "22 باقة متاحة عبر صفحات الهبوط والمتاجر الإلكترونية" : "22 packages across Landing Pages & E-commerce Stores"}
        />
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {service.groups.map((grp) => {
            const active = grp.id === activeGroup?.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => setActiveGroupId(grp.id)}
                className={cn(
                  "rounded-full px-6 py-3.5 text-sm font-extrabold transition",
                  active ? "btn-staky-3d text-white" : "bg-white text-slate-700 border border-slate-200 hover:border-violet-300"
                )}
              >
                <span className="relative z-10">{grp.label[lang]} {grp.badge ? `(${grp.badge[lang]})` : ""}</span>
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} serviceName={activeGroup?.shortLabel[lang]} />
          ))}
        </div>
      </section>
    </div>
  );
}
