"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowRight,
  MessageCircle,
  Clapperboard,
  Play,
  Film,
  Sparkles,
  Volume2,
  Smartphone,
  Monitor,
  CheckCircle2,
  AlertCircle,
  Users,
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

export function MotionShowcase({ service, packages }: { service: Service; packages: PackageItem[] }) {
  const { lang, store } = useApp();
  const isComingSoon = Boolean(service.isComingSoon);
  const waUrl = buildWhatsAppUrl(getServiceWhatsAppMessage(service.name[lang], lang), store.settings.whatsappNumber);

  const formats = [
    { icon: Sparkles, label: "2D Motion", color: "from-amber-500 to-orange-500" },
    { icon: Film, label: "3D Motion", color: "from-orange-500 to-rose-500" },
    { icon: Play, label: "Explainer", color: "from-pink-500 to-fuchsia-500" },
    { icon: Smartphone, label: "Reels 9:16", color: "from-violet-600 to-indigo-500" },
    { icon: Monitor, label: "Web 16:9", color: "from-blue-600 to-cyan-500" },
    { icon: Volume2, label: "Sound FX", color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <div className="pb-16 overflow-hidden">
      {/* ==================== CINEMA TIMELINE HERO ==================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-br from-[#FFFBEB] via-[#FFF7ED] to-[#FDF2F8]">
        <div className="hidden md:block pointer-events-none absolute -top-20 end-10 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="hidden md:block pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-600 border border-slate-200/80 hover:text-amber-700 transition mb-8 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "جميع الخدمات الثماني" : "All 8 Services"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-center lg:text-start">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-amber-700 border border-amber-200 shadow-sm">
                  <Clapperboard className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "الخدمة 07 • الموشن والفيديو" : "Service 07 • Motion & Video"}</span>
                </span>
                {isComingSoon ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>Coming Soon</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm">
                    {packages.length} {lang === "ar" ? "باقات" : "Packages"}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.18] tracking-tight text-staky-ink">
                {lang === "ar" ? (
                  <>
                    فيديوهات <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-pink-600 bg-clip-text text-transparent">2D و 3D موشن</span> تخطف الانتباه فوراً
                  </>
                ) : (
                  <>
                    <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-pink-600 bg-clip-text text-transparent">2D & 3D Motion</span> Built to Stop the Scroll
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

            {/* Motion Studio Player & Keyframe Timeline */}
            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-slate-900 p-4 sm:p-5 shadow-[0_32px_68px_-18px_rgba(249,115,22,0.42)] border border-slate-700/80 text-white space-y-4">
                {/* Preview stage */}
                <div className="relative h-48 sm:h-56 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-pink-600 flex items-center justify-center overflow-hidden">
                  <div className="absolute top-3 start-3 rounded-full bg-black/35 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold">
                    4K • 60 FPS
                  </div>
                  <div className="absolute top-3 end-3 rounded-full bg-white/25 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold">
                    00:45
                  </div>
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-orange-600 shadow-2xl">
                    <Play className="h-7 w-7 fill-current ms-0.5" />
                  </span>
                </div>

                {/* Multi-track timeline bars */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-12 text-[10px] font-bold text-slate-400">3D</span>
                    <div className="flex-1 h-4 rounded-full bg-slate-800 p-0.5 flex gap-1">
                      <div className="w-2/5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
                      <div className="w-1/3 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-12 text-[10px] font-bold text-slate-400">TEXT</span>
                    <div className="flex-1 h-4 rounded-full bg-slate-800 p-0.5 flex gap-1">
                      <div className="w-1/4 rounded-full bg-slate-700" />
                      <div className="w-1/2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-12 text-[10px] font-bold text-slate-400">SFX</span>
                    <div className="flex-1 h-4 rounded-full bg-slate-800 p-0.5 flex gap-1">
                      <div className="w-5/6 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {formats.map((f) => {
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
            { icon: CheckCircle2, title: lang === "ar" ? "ماذا ننتج لك؟" : "What We Produce", items: service.whatWeDeliver, bg: "from-white to-amber-50/70", border: "border-amber-200", iconBg: "from-amber-500 to-orange-500", dot: "bg-amber-500" },
            { icon: AlertCircle, title: lang === "ar" ? "المشكلات التي نحلّها" : "Problems Solved", items: service.problemsSolved, bg: "from-white to-pink-50/70", border: "border-pink-200", iconBg: "from-pink-500 to-rose-500", dot: "bg-pink-500" },
            { icon: Users, title: lang === "ar" ? "لمن تناسب الخدمة؟" : "Who It Fits", items: service.idealFor, bg: "from-white to-orange-50/70", border: "border-orange-200", iconBg: "from-orange-500 to-rose-500", dot: "bg-orange-500" },
            { icon: Lightbulb, title: lang === "ar" ? "أمثلة فيديوهات" : "Practical Examples", items: service.practicalExamples, bg: "from-white to-violet-50/70", border: "border-violet-200", iconBg: "from-violet-600 to-fuchsia-500", dot: "bg-violet-500" },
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
        <SectionHeader badge={lang === "ar" ? "مراحل الإنتاج" : "Production"} title={lang === "ar" ? "من السيناريو إلى فيديو 4K جاهز للنشر" : "Our Motion Production Pipeline"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {service.processSteps.map((step, i) => {
            const grads = ["from-amber-500 to-orange-500", "from-orange-500 to-rose-500", "from-pink-500 to-fuchsia-500", "from-violet-600 to-blue-500", "from-emerald-500 to-teal-500"];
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
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-extrabold text-amber-600">{step.duration[lang]}</div>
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
              badge={lang === "ar" ? "باقات الموشن والفيديو" : "Motion Packages"}
              title={lang === "ar" ? "اجعل علامتك تتحرك وتخطف الأنظار" : "Make Your Brand Move & Command Attention"}
              subtitle={lang === "ar" ? `${packages.length} باقات متاحة للموشن جرافيك وإنتاج الفيديو` : `${packages.length} packages available for motion & video`}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} serviceName="Motion & Video" />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
