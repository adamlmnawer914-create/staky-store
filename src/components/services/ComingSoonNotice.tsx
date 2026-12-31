"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import type { Service } from "@/types/store";
import { useApp } from "@/components/providers/AppProvider";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ComingSoonNotice({ service }: { service: Service }) {
  const { lang, store } = useApp();
  const availableServices = store.services.filter((s) => !s.isComingSoon);

  const defaultTitle = `${service.name.en} — Coming Soon`;
  const title = service.comingSoonMessage?.title?.[lang]?.trim() || defaultTitle;

  const customParagraphs =
    service.comingSoonMessage?.paragraphs?.filter((p) => (p[lang] || p.ar || p.en).trim().length > 0) || [];

  const paragraphs =
    customParagraphs.length > 0
      ? customParagraphs.map((p) => p[lang] || p.ar || p.en)
      : [
          lang === "ar"
            ? `نعتذر، خدمة ${service.name.ar} غير متاحة للطلب حالياً لدى STAKY STORE.`
            : `We apologize — ${service.name.en} is not currently available for ordering at STAKY STORE.`,
          lang === "ar"
            ? "سيتم الإعلان عن الإطلاق الرسمي لهذه الخدمة لاحقاً."
            : "The official launch date for this service will be announced later.",
          lang === "ar"
            ? "شكراً لاهتمامكم بـ STAKY STORE."
            : "Thank you for your interest in STAKY STORE.",
        ];

  return (
    <section id="coming-soon-notice" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-white border-2 border-amber-200 p-7 sm:p-12 text-center shadow-[0_24px_60px_-20px_rgba(249,115,22,0.2)]">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500" />
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-extrabold text-amber-800 border border-amber-300 mb-5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>Coming Soon</span>
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-staky-ink">
            {title}
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-staky-slate leading-relaxed max-w-2xl mx-auto">
            {paragraphs.map((text, idx) => (
              <p
                key={idx}
                className={idx === paragraphs.length - 1 ? "font-extrabold text-staky-ink pt-2" : undefined}
              >
                {text}
              </p>
            ))}
          </div>

          {availableServices.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-xs font-bold text-staky-muted mb-4">
                {lang === "ar"
                  ? "الخدمات المتاحة للطلب حالياً:"
                  : "Services currently available to order:"}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {availableServices.map((srv, idx) => (
                  <Link
                    key={srv.id}
                    href={`/services/${srv.slug}`}
                    className={
                      idx === 0
                        ? "inline-flex items-center gap-2 rounded-full staky-gradient-btn px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white"
                        : "inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-violet-700 transition"
                    }
                  >
                    <span>{srv.shortTitle[lang]}</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
