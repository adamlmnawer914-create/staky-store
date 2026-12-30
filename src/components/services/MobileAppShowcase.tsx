"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Users,
  Lightbulb,
  Wrench,
  Smartphone,
  Bell,
  MapPin,
  ShieldCheck,
  Zap,
  Layers,
  Info,
  Star,
} from "lucide-react";
import type { Service, PackageItem } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn, getServiceWhatsAppMessage } from "@/lib/utils";

export function MobileAppShowcase({
  service,
  packages,
}: {
  service: Service;
  packages: PackageItem[];
}) {
  const { lang, store } = useApp();
  const waUrl = buildWhatsAppUrl(
    getServiceWhatsAppMessage(service.name[lang], lang),
    store.settings.whatsappNumber
  );

  const highlights = [
    { icon: Smartphone, label: lang === "ar" ? "Android & iOS" : "Android & iOS", color: "from-blue-600 to-cyan-500" },
    { icon: Bell, label: lang === "ar" ? "إشعارات فورية" : "Push Alerts", color: "from-violet-600 to-fuchsia-500" },
    { icon: MapPin, label: lang === "ar" ? "تتبع وخرائط" : "Maps & Tracking", color: "from-emerald-500 to-teal-500" },
    { icon: ShieldCheck, label: lang === "ar" ? "حماية وأمان" : "Secure Auth", color: "from-indigo-600 to-blue-500" },
    { icon: Zap, label: lang === "ar" ? "أداء فائق 60fps" : "60fps Smooth", color: "from-amber-500 to-orange-500" },
    { icon: Layers, label: lang === "ar" ? "لوحة تحكم كاملة" : "Admin Backend", color: "from-pink-500 to-rose-500" },
  ];

  return (
    <div className="pb-20 overflow-hidden">
      {/* ==================== FLAGSHIP MOBILE HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#F0F7FF] via-[#F6F3FF] to-[#FFF4FA]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-blue-700 transition mb-8 shadow-sm"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-blue-700 border border-blue-200 shadow-sm">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 02 • Android & iOS" : "Service 02 • Android & iOS"}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                  <span>{packages.length} {lang === "ar" ? "باقة" : "Packages"}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    نطوّر تطبيقك على{" "}
                    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                      Android و iOS
                    </span>{" "}
                    بأداء عالمي
                  </>
                ) : (
                  <>
                    Build Your{" "}
                    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                      Android & iOS
                    </span>{" "}
                    App to Scale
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
                  <span className="relative z-10">
                    {lang === "ar" ? `تصفح الباقات (${packages.length})` : `Explore ${packages.length} Packages`}
                  </span>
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

              {service.pricingEditableNote && (
                <div className="mt-6 inline-flex items-start gap-2 rounded-2xl bg-amber-50/90 px-4 py-2.5 text-[11px] font-semibold text-amber-800 border border-amber-200/80 text-start">
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    {lang === "ar"
                      ? "أسعار باقات التطبيقات أولية مقترحة وقابلة للتعديل المباشر من لوحة الإدارة قبل الاعتماد النهائي."
                      : "Mobile app prices are proposed baselines editable directly from the admin panel."}
                  </span>
                </div>
              )}
            </div>

            {/* Dual 3D Phone Mockup Showcase */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[450px]">
              {/* Soft ring backdrop */}
              <div className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] rounded-full border border-dashed border-indigo-300/70" />
              <div className="pointer-events-none absolute h-[220px] w-[220px] sm:h-[290px] sm:w-[290px] rounded-full bg-gradient-to-br from-blue-500/15 via-violet-500/15 to-pink-500/15" />

              {/* Back Secondary Phone */}
              <motion.div
                initial={{ opacity: 0, x: -20, rotate: -10 }}
                animate={{ opacity: 1, x: 0, rotate: -8 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="hidden sm:block absolute start-4 lg:start-6 top-10 w-[195px] rounded-[2.2rem] bg-slate-900 p-2 shadow-[0_26px_60px_-16px_rgba(37,99,235,0.45)] ring-1 ring-white/20"
              >
                <div className="rounded-[1.7rem] bg-gradient-to-b from-slate-50 to-white p-3.5 space-y-3 h-[340px] overflow-hidden">
                  <div className="mx-auto h-1.5 w-12 rounded-full bg-slate-300" />
                  <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-3 text-white">
                    <p className="text-[10px] font-bold opacity-85">{lang === "ar" ? "الطلبات اليوم" : "Orders Today"}</p>
                    <p className="text-xl font-black mt-0.5">+128</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 rounded-xl bg-blue-50 p-2">
                      <span className="h-7 w-7 rounded-lg bg-blue-500 text-white flex items-center justify-center">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 w-16 rounded bg-blue-200" />
                        <div className="h-1.5 w-10 rounded bg-blue-100" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-violet-50 p-2">
                      <span className="h-7 w-7 rounded-lg bg-violet-500 text-white flex items-center justify-center">
                        <Bell className="h-3.5 w-3.5" />
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 w-14 rounded bg-violet-200" />
                        <div className="h-1.5 w-12 rounded bg-violet-100" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-pink-50 p-2">
                      <span className="h-7 w-7 rounded-lg bg-pink-500 text-white flex items-center justify-center">
                        <Star className="h-3.5 w-3.5" />
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 w-16 rounded bg-pink-200" />
                        <div className="h-1.5 w-8 rounded bg-pink-100" />
                      </div>
                    </div>
                  </div>
                  <div className="h-9 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 opacity-90" />
                </div>
              </motion.div>

              {/* Main Hero Phone */}
              <motion.div
                initial={{ opacity: 0, y: 24, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 4 }}
                transition={{ duration: 0.65 }}
                className="relative z-10 w-[235px] sm:w-[255px] rounded-[2.6rem] bg-gradient-to-b from-slate-900 via-slate-950 to-indigo-950 p-2.5 shadow-[0_32px_70px_-16px_rgba(79,70,229,0.52)] ring-2 ring-white/25"
              >
                {/* Dynamic notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 h-4 w-20 rounded-full bg-slate-950 z-20" />

                <div className="rounded-[2.05rem] bg-white p-4 pt-9 space-y-3.5 h-[410px] sm:h-[430px] overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400">STAKY STORE</p>
                      <p className="text-sm font-black text-slate-900">{lang === "ar" ? "تطبيقك الجاهز" : "Your Live App"}</p>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-sm">
                      <Smartphone className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Gradient Hero Banner inside phone */}
                  <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-fuchsia-500 p-4 text-white shadow-md">
                    <p className="text-[10px] font-bold opacity-85">Flutter • React Native</p>
                    <p className="text-base font-black mt-1 leading-snug">
                      {lang === "ar" ? "تجربة سلسة على iOS & Android" : "Seamless iOS & Android UX"}
                    </p>
                    <div className="mt-3 flex gap-1.5">
                      <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[9px] font-bold">Fast API</span>
                      <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[9px] font-bold">RTL/LTR</span>
                    </div>
                  </div>

                  {/* Mini KPI bar */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl bg-blue-50 p-3 border border-blue-100">
                      <p className="text-[10px] font-bold text-blue-600">{lang === "ar" ? "السرعة" : "Speed"}</p>
                      <p className="text-base font-black text-slate-900 mt-0.5">60 fps</p>
                    </div>
                    <div className="rounded-2xl bg-violet-50 p-3 border border-violet-100">
                      <p className="text-[10px] font-bold text-violet-600">{lang === "ar" ? "الأنظمة" : "Platforms"}</p>
                      <p className="text-base font-black text-slate-900 mt-0.5">2 in 1</p>
                    </div>
                  </div>

                  {/* Bar chart preview */}
                  <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100">
                    <div className="flex items-end gap-1.5 h-12">
                      {[40, 62, 48, 78, 65, 92, 85].map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${h}%` }}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600 to-cyan-400"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="h-10 w-full rounded-2xl bg-gradient-to-r from-violet-600 via-blue-600 to-pink-500 flex items-center justify-center text-[11px] font-extrabold text-white shadow-md">
                    {lang === "ar" ? "جاهز للنشر على المتاجر" : "App Store & Play Ready"}
                  </div>
                </div>
              </motion.div>

              {/* Floating Notification Pill */}
              <div className="absolute bottom-4 end-0 sm:end-4 z-20 glass-card-strong rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl border border-emerald-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-staky-ink">
                    {lang === "ar" ? "تم نشر التحديث" : "Build Published"}
                  </p>
                  <p className="text-[10px] font-semibold text-emerald-700">Google Play • App Store</p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Ribbon */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.label}
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm flex items-center gap-2.5 hover:shadow-md transition"
                >
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", h.color)}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold text-staky-ink leading-tight">{h.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== BENTO CAPABILITIES GRID ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: CheckCircle2,
              title: lang === "ar" ? "ماذا نقدم في تطوير التطبيقات؟" : "What We Deliver",
              items: service.whatWeDeliver,
              bg: "from-white to-blue-50/70",
              border: "border-blue-200/80",
              iconBg: "from-blue-600 to-cyan-500",
              dot: "bg-blue-500",
            },
            {
              icon: AlertCircle,
              title: lang === "ar" ? "المشكلات التي يحلّها تطبيقك" : "Problems We Solve",
              items: service.problemsSolved,
              bg: "from-white to-rose-50/70",
              border: "border-rose-200/80",
              iconBg: "from-rose-500 to-orange-400",
              dot: "bg-rose-500",
            },
            {
              icon: Users,
              title: lang === "ar" ? "لمن تناسب هذه الخدمة؟" : "Who Is This For?",
              items: service.idealFor,
              bg: "from-white to-violet-50/70",
              border: "border-violet-200/80",
              iconBg: "from-violet-600 to-fuchsia-500",
              dot: "bg-violet-500",
            },
            {
              icon: Lightbulb,
              title: lang === "ar" ? "أمثلة تطبيقات ننفذها" : "Practical Examples",
              items: service.practicalExamples,
              bg: "from-white to-amber-50/70",
              border: "border-amber-200/80",
              iconBg: "from-amber-500 to-orange-500",
              dot: "bg-amber-500",
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={idx} delay={idx * 0.05}>
                <div className={cn("h-full rounded-3xl bg-gradient-to-br border p-6 sm:p-7 shadow-sm hover:shadow-md transition", card.bg, card.border)}>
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

      {/* ==================== 5-STEP PROCESS TIMELINE ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "من الفكرة إلى المتجر" : "Idea to App Store"}
          title={lang === "ar" ? "مراحل تطوير التطبيق في STAKY STORE" : "Our Mobile App Workflow"}
          subtitle={
            lang === "ar"
              ? "خمس مراحل واضحة تبدأ بتخطيط الشاشات وتنتهي بنشر التطبيق على Google Play و App Store."
              : "Five transparent stages from product discovery to live store publication."
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const stepGrads = [
              "from-blue-600 to-cyan-500",
              "from-violet-600 to-purple-500",
              "from-fuchsia-600 to-pink-500",
              "from-emerald-500 to-teal-500",
              "from-amber-500 to-orange-500",
            ];
            return (
              <Reveal key={step.step} delay={i * 0.06}>
                <div className="relative h-full rounded-3xl bg-white border border-slate-200/80 p-5 flex flex-col shadow-sm hover:shadow-lg transition hover:-translate-y-1 overflow-hidden">
                  <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", stepGrads[i % stepGrads.length])} />
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", stepGrads[i % stepGrads.length])}>
                      <DynamicIcon name={step.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-black text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      0{step.step}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-staky-ink leading-snug">{step.title[lang]}</h3>
                  <p className="mt-2 text-xs text-staky-slate leading-relaxed flex-1">{step.description[lang]}</p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-indigo-600">
                    {step.duration[lang]}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Tools Strip */}
        <div className="mt-8 rounded-3xl bg-white border border-slate-200/80 p-5 flex flex-wrap items-center justify-center gap-2.5 shadow-sm">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-staky-ink me-2">
            <Wrench className="h-4 w-4 text-blue-600" />
            <span>{lang === "ar" ? "التقنيات المعتمدة:" : "Tech Stack:"}</span>
          </span>
          {service.toolsAndTech.map((tool) => (
            <span
              key={tool}
              className="rounded-full bg-gradient-to-r from-blue-50 to-violet-50 px-3.5 py-1.5 text-xs font-bold text-indigo-800 border border-indigo-100"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* ==================== TIER COMPARISON ==================== */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "اختر المستوى المناسب" : "Compare App Tiers"}
          title={service.comparison.title[lang]}
          subtitle={service.comparison.subtitle[lang]}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.comparison.columns.map((col, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden h-full flex flex-col shadow-md hover:shadow-xl transition hover:-translate-y-1">
                <div className={cn("p-6 bg-gradient-to-br text-white", col.color)}>
                  <span className="inline-block rounded-full bg-white/25 backdrop-blur-sm px-3 py-1 text-[11px] font-extrabold mb-3">
                    {col.badge[lang]}
                  </span>
                  <h3 className="text-xl font-black leading-snug">{col.label[lang]}</h3>
                </div>
                <div className="p-6 flex-1">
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

      {/* ==================== 11 PACKAGES ==================== */}
      <section id="packages" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          badge={lang === "ar" ? "باقات تطوير التطبيقات" : "Mobile App Packages"}
          title={
            lang === "ar"
              ? `11 باقة مرنة من الفكرة حتى المنظومة المؤسساتية`
              : `11 Flexible Tiers From MVP to Enterprise`
          }
          subtitle={
            lang === "ar"
              ? "كل باقة تحمل لوناً مميزاً وتفاصيل كاملة — اضغط على أي باقة للاطلاع على حدود العمل والإضافات والطلب المباشر."
              : "Every package has a distinct visual identity and full breakdown — open any tier to review scope and request it."
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} serviceName="Mobile Apps" />
          ))}
        </div>
      </section>
    </div>
  );
}
