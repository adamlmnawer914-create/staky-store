"use client";

import React, { useState } from "react";
import { Globe2, Check, Sparkles, Info } from "lucide-react";
import type { Lang, ProjectLanguageOption } from "@/types/store";
import {
  ProjectLanguageSelector,
  type SelectedProjectLanguage,
} from "@/components/packages/ProjectLanguageSelector";
import { cn } from "@/lib/utils";

interface MultiProps {
  lang: Lang;
  options: ProjectLanguageOption[];
  count: number; // 2 or 3
  values: SelectedProjectLanguage[];
  onChange: (next: SelectedProjectLanguage[]) => void;
  packageId?: string;
  packageName?: string;
  serviceSlug?: string;
  accentColor?: string;
  compact?: boolean;
}

const SLOT_LABELS_AR = ["اللغة الأولى", "اللغة الثانية", "اللغة الثالثة"];
const SLOT_LABELS_EN = ["First Language", "Second Language", "Third Language"];

export function MultiLanguageSelector({
  lang,
  options,
  count,
  values,
  onChange,
  packageId,
  packageName,
  serviceSlug,
  accentColor = "#7C3AED",
  compact = false,
}: MultiProps) {
  const [activeSlot, setActiveSlot] = useState(0);

  const slots = Array.from({ length: count }, (_, idx) => values[idx] || { mode: "none" as const });

  const isMobileApp = serviceSlug === "mobile-app-development";
  const heading =
    count === 2
      ? isMobileApp
        ? lang === "ar"
          ? "ما اللغتان اللتان تريد أن يدعمهما تطبيقك؟"
          : "Which two languages should your app support?"
        : lang === "ar"
          ? "ما اللغتان اللتان تريد أن يدعمهما مشروعك؟"
          : "Which two languages should your project support?"
      : lang === "ar"
        ? `ما اللغات الـ ${count} التي تريد أن يدعمها مشروعك؟`
        : `Which ${count} languages should your project support?`;

  const subtitle =
    lang === "ar"
      ? `اختر ${count === 2 ? "لغتين مختلفتين" : `${count} لغات مختلفة`} من قائمة STAKY المعتمدة مع دعم اتجاه الكتابة المناسب لكل لغة (RTL / LTR). يُحتسب السعر تلقائياً حسب أعلى صنف سعري بين اللغات المختارة دون جمع الأسعار.`
      : `Choose ${count} distinct languages from STAKY's approved list with full RTL/LTR support. Pricing is automatically calculated from the highest tier among your selections (never summed).`;

  const disabledIdsForActive = slots
    .map((s, idx) => (idx !== activeSlot && s.mode === "catalog" ? s.languageId : undefined))
    .filter((id): id is string => Boolean(id));

  const handleSlotChange = (idx: number, next: SelectedProjectLanguage) => {
    const updated = [...slots];
    updated[idx] = next;
    onChange(updated);

    // Auto-advance to the next empty slot smoothly after picking a language
    if (next.mode === "catalog") {
      const nextEmpty = updated.findIndex((s, i) => i !== idx && s.mode === "none");
      if (nextEmpty !== -1) {
        setActiveSlot(nextEmpty);
      }
    }
  };

  return (
    <div
      id="project-language-selector"
      className={cn(
        "relative overflow-hidden rounded-[2rem] bg-white border border-slate-200/80 shadow-[0_20px_50px_-24px_rgba(79,70,229,0.18)] scroll-mt-24",
        compact ? "p-4 sm:p-5" : "p-5 sm:p-8"
      )}
    >
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{
          background: `linear-gradient(90deg, ${accentColor}, #3B82F6, #EC4899)`,
        }}
      />

      <div className="relative flex items-start gap-3.5 mb-5 pt-1">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, #3B82F6)`,
          }}
        >
          <Globe2 className="h-6 w-6" />
        </span>
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-0.5 text-[10px] font-extrabold text-violet-700 border border-violet-200/70 mb-1.5">
            <Sparkles className="h-3 w-3" />
            <span>
              {count === 2
                ? lang === "ar"
                  ? "دعم لغتين مستقلتين (RTL / LTR)"
                  : "Bilingual Support (RTL / LTR)"
                : lang === "ar"
                  ? `دعم ${count} لغات (RTL / LTR)`
                  : `${count}-Language Support (RTL / LTR)`}
            </span>
          </div>
          <h2 className={cn("font-black text-staky-ink leading-snug", compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl")}>
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-staky-muted mt-1 leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Independent Slot Switcher Cards */}
      <div className={cn("grid gap-3 mb-5", count === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-3")}>
        {slots.map((slot, idx) => {
          const isActive = activeSlot === idx;
          const filled =
            (slot.mode === "catalog" && Boolean(slot.option)) ||
            (slot.mode === "custom" && Boolean(slot.customText));
          const label = lang === "ar" ? SLOT_LABELS_AR[idx] : SLOT_LABELS_EN[idx];
          const chosenText =
            slot.mode === "catalog" && slot.option
              ? `${lang === "ar" ? slot.option.nameAr : slot.option.nameEn}${slot.variant ? ` • ${slot.variant}` : ""}`
              : slot.mode === "custom" && slot.customText
                ? slot.customText
                : lang === "ar"
                  ? "اضغط للاختيار..."
                  : "Tap to select...";

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlot(idx)}
              className={cn(
                "flex items-center justify-between gap-3 rounded-2xl p-4 text-start transition-all border-2",
                isActive
                  ? "border-violet-500 bg-gradient-to-br from-violet-50 via-blue-50/60 to-white shadow-md shadow-violet-500/10"
                  : filled
                    ? "border-emerald-200 bg-emerald-50/40 hover:border-emerald-300"
                    : "border-slate-200 bg-slate-50/60 hover:border-violet-300"
              )}
            >
              <div className="min-w-0">
                <p className={cn("text-[11px] font-extrabold", isActive ? "text-violet-700" : filled ? "text-emerald-700" : "text-slate-500")}>
                  {label}
                </p>
                <p className={cn("text-sm font-black truncate mt-0.5", filled ? "text-staky-ink" : "text-slate-400")}>
                  {chosenText}
                </p>
              </div>
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black",
                  filled
                    ? "bg-emerald-500 text-white"
                    : isActive
                      ? "bg-violet-600 text-white"
                      : "bg-slate-200 text-slate-600"
                )}
              >
                {filled ? <Check className="h-4 w-4 stroke-[3]" /> : idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Slot Searchable Picker */}
      <div className="rounded-2xl bg-slate-50/50 border border-slate-200/70 p-3.5 sm:p-5">
        <p className="text-xs font-extrabold text-violet-700 mb-3">
          {lang === "ar"
            ? `اختيار ${SLOT_LABELS_AR[activeSlot]}:`
            : `Selecting ${SLOT_LABELS_EN[activeSlot]}:`}
        </p>
        <ProjectLanguageSelector
          key={`slot-${activeSlot}`}
          lang={lang}
          options={options}
          value={slots[activeSlot]}
          onChange={(next) => handleSlotChange(activeSlot, next)}
          disabledIds={disabledIdsForActive}
          packageId={packageId}
          packageName={packageName}
          serviceSlug={serviceSlug}
          accentColor={accentColor}
          hideHeader
        />
      </div>

      {count === 2 && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-blue-50/60 border border-blue-200/70 px-4 py-3 text-xs font-semibold text-blue-900">
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-blue-600" />
          <span>
            {lang === "ar"
              ? "تشمل هذه الباقة لغتين فقط. يمكن إضافة لغة ثالثة لاحقاً كإضافة مستقلة بعد مراجعة السعر مع STAKY STORE."
              : "This package includes 2 languages only. A third language can be added later as a separate add-on upon request."}
          </span>
        </div>
      )}
    </div>
  );
}
