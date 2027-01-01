"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpLeft } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const { lang, store } = useApp();
  const { settings, services } = store;

  const waUrl = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً STAKY STORE 👋 أرغب في التواصل معكم بخصوص مشروع رقمي."
      : "Hello STAKY STORE 👋 I would like to discuss a digital project.",
    settings.whatsappNumber
  );

  return (
    <footer className="relative mt-24 border-t border-slate-200/70 bg-white/85 backdrop-blur-lg">
      {/* Soft top gradient accent */}
      <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-blue-500 via-pink-500 to-amber-400" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
              <img
                src="/images/staky-logo-horizontal.webp"
                alt="STAKY — Make Ideas Move."
                width={178}
                height={100}
                loading="lazy"
                decoding="async"
                className="h-11 w-[78px] object-contain"
              />
            </div>
            <p className="text-sm text-staky-slate leading-relaxed max-w-sm">
              {lang === "ar"
                ? "المنصة الرسمية الشاملة لمتجر ووكالة STAKY STORE الرقمية. نجمع الإبداع البصري والهندسة البرمجية والذكاء الاصطناعي لبناء تجارب رقمية تتحرك وتحقق النتائج."
                : "The official platform of STAKY STORE Digital Agency. Combining visual craft, modern engineering, and practical AI to build digital experiences that move."}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-500/25 hover:bg-emerald-600 transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/order"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-staky-ink hover:bg-violet-50 hover:text-violet-700 transition"
              >
                <span>{lang === "ar" ? "إرسال طلب مشروع" : "Request Project"}</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-extrabold text-staky-ink mb-4">
              {lang === "ar" ? "الخدمات الثماني" : "8 Core Services"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {services.map((srv) => (
                <Link
                  key={srv.id}
                  href={`/services/${srv.slug}`}
                  className="text-sm text-staky-slate hover:text-violet-700 transition flex items-center gap-2"
                >
                  <span className="text-[11px] font-bold text-slate-400">{srv.number}</span>
                  <span>{srv.shortTitle[lang]}</span>
                  {srv.isComingSoon && (
                    <span className="rounded-full bg-amber-50 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-700 border border-amber-200">
                      Soon
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-extrabold text-staky-ink">
              {lang === "ar" ? "التواصل الرسمي" : "Official Contact"}
            </h3>
            <ul className="space-y-3 text-sm text-staky-slate">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-emerald-600 transition"
                  dir="ltr"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-bold text-staky-ink">{settings.displayPhone}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Mail className="h-4 w-4" />
                </span>
                <span>{settings.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>{settings.location[lang]}</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-semibold text-staky-muted">
              <Link href="/packages" className="hover:text-violet-700 transition">
                {lang === "ar" ? "جميع الباقات" : "All Packages"}
              </Link>
              <span>•</span>
              <Link href="/#faq" className="hover:text-violet-700 transition">
                {lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-staky-muted">
          <p>
            © {new Date().getFullYear()} <strong className="text-staky-ink">{settings.storeName}</strong> —{" "}
            {settings.slogan}
          </p>
          <p>
            {lang === "ar"
              ? "الأسعار بالدرهم المغربي DH — الباقات ذات علامة (+) تُحسب ابتداءً من حسب نطاق المشروع."
              : "Prices in Moroccan Dirham (DH) — (+) tiers are starting estimates based on project scope."}
          </p>
        </div>
      </div>
    </footer>
  );
}
