"use client";

import Link from "next/link";
import { ShieldAlert, ArrowUpLeft } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export default function PackageNotFound() {
  const { lang } = useApp();

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:py-28 text-center">
      <div className="glass-card-strong rounded-[2.25rem] p-8 sm:p-12 border border-slate-200/80 shadow-lg">
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
          <ShieldAlert className="h-8 w-8" />
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-staky-ink">
          {lang === "ar" ? "هذه الباقة غير متاحة حالياً" : "This Package Is Currently Unavailable"}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-staky-slate leading-relaxed max-w-xl mx-auto">
          {lang === "ar"
            ? "الباقة المطلوبة غير متوفرة للعرض أو الطلب حالياً. يمكنك استعراض الباقات المعتمدة المتاحة في STAKY STORE."
            : "The requested package is not currently available for viewing or ordering. You can browse all available packages in STAKY STORE."}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full staky-gradient-btn px-7 py-3.5 text-sm font-extrabold text-white"
          >
            <span>{lang === "ar" ? "تصفح الباقات المتاحة" : "Browse Available Packages"}</span>
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-7 py-3.5 text-sm font-bold text-staky-ink hover:bg-slate-200 transition"
          >
            <span>{lang === "ar" ? "العودة للرئيسية" : "Back Home"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
