"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Globe2,
  Check,
  ChevronDown,
  HelpCircle,
  Send,
  CheckCircle2,
  X,
} from "lucide-react";
import type { Lang, ProjectLanguageOption } from "@/types/store";
import { LANGUAGE_GROUPS } from "@/data/seed-languages";
import { cn } from "@/lib/utils";

export interface SelectedProjectLanguage {
  mode: "none" | "catalog" | "custom";
  languageId?: string;
  option?: ProjectLanguageOption;
  variant?: string;
  customText?: string;
}

interface Props {
  lang: Lang;
  options: ProjectLanguageOption[];
  value: SelectedProjectLanguage;
  onChange: (next: SelectedProjectLanguage) => void;
  packageId?: string;
  packageName?: string;
  serviceSlug?: string;
  accentColor?: string;
  compact?: boolean;
}

export function ProjectLanguageSelector({
  lang,
  options,
  value,
  onChange,
  packageId,
  packageName,
  serviceSlug,
  accentColor = "#7C3AED",
  compact = false,
}: Props) {
  const [open, setOpen] = useState(!compact);
  const [search, setSearch] = useState("");
  const [customOpen, setCustomOpen] = useState(value.mode === "custom");
  const [customInput, setCustomInput] = useState(value.customText || "");
  const [suggestStatus, setSuggestStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const activeOptions = useMemo(
    () => options.filter((o) => o.isActive).sort((a, b) => a.order - b.order),
    [options]
  );

  const grouped = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = activeOptions.filter((opt) => {
      if (!q) return true;
      const hay = `${opt.nameAr} ${opt.nameEn} ${opt.groupLabel.ar} ${opt.groupLabel.en} ${(opt.variants || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    const map = new Map<string, { id: string; label: { ar: string; en: string }; order: number; items: ProjectLanguageOption[] }>();

    for (const opt of filtered) {
      const meta = LANGUAGE_GROUPS.find((g) => g.id === opt.groupId);
      const existing = map.get(opt.groupId);
      if (existing) {
        existing.items.push(opt);
      } else {
        map.set(opt.groupId, {
          id: opt.groupId,
          label: meta?.label || opt.groupLabel,
          order: meta?.order ?? 99,
          items: [opt],
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [activeOptions, search]);

  const handleSelectOption = (opt: ProjectLanguageOption) => {
    setCustomOpen(false);
    setSuggestStatus("idle");
    onChange({
      mode: "catalog",
      languageId: opt.id,
      option: opt,
      variant: opt.variants && opt.variants.length > 0 ? opt.variants[0] : undefined,
      customText: undefined,
    });
    if (compact) setOpen(false);
  };

  const handleSelectVariant = (variant: string) => {
    if (value.mode !== "catalog" || !value.option) return;
    onChange({
      ...value,
      variant,
    });
  };

  const handleUseCustom = (text: string) => {
    setCustomInput(text);
    const trimmed = text.trim();
    if (trimmed.length > 0) {
      onChange({
        mode: "custom",
        languageId: undefined,
        option: undefined,
        variant: undefined,
        customText: trimmed,
      });
    } else {
      onChange({ mode: "none" });
    }
  };

  const handleSendSuggestion = async () => {
    const trimmed = customInput.trim();
    if (trimmed.length < 2) return;
    setSuggestStatus("sending");
    try {
      const res = await fetch("/api/language-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestedLanguage: trimmed,
          packageId,
          packageName,
          serviceSlug,
        }),
      });
      if (res.ok) {
        setSuggestStatus("sent");
        onChange({
          mode: "custom",
          languageId: undefined,
          option: undefined,
          variant: undefined,
          customText: trimmed,
        });
      } else {
        setSuggestStatus("error");
      }
    } catch {
      setSuggestStatus("error");
    }
  };

  const displaySelected =
    value.mode === "catalog" && value.option
      ? `${value.option.nameAr} (${value.option.nameEn})${value.variant ? ` — ${value.variant}` : ""}`
      : value.mode === "custom" && value.customText
        ? value.customText
        : null;

  return (
    <div
      id="project-language-selector"
      className={cn(
        "rounded-[2rem] bg-white border border-slate-200/80 shadow-sm",
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      )}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-start gap-3">
          <span
            style={{ backgroundColor: `${accentColor}18`, color: accentColor }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
          >
            <Globe2 className="h-5 w-5" />
          </span>
          <div>
            <h2 className={cn("font-black text-staky-ink", compact ? "text-base" : "text-xl sm:text-2xl")}>
              {lang === "ar"
                ? "ما اللغة أو اللهجة التي تريد تنفيذ مشروعك بها؟"
                : "Which language or dialect would you like your project built in?"}
            </h2>
            <p className="text-xs sm:text-sm text-staky-muted mt-1">
              {lang === "ar"
                ? "اختر لغة أو لهجة واحدة لتنفيذ المشروع، وسيتحدث السعر تلقائياً حسب اختيارك."
                : "Select one language or dialect for your project and pricing will update automatically."}
            </p>
          </div>
        </div>

        {compact && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-200 transition self-start sm:self-center"
          >
            <span>{open ? (lang === "ar" ? "إخفاء القائمة" : "Hide list") : (lang === "ar" ? "تغيير اللغة" : "Change")}</span>
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
          </button>
        )}
      </div>

      {/* Selected Summary Pill */}
      {displaySelected && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-violet-50 via-blue-50/70 to-pink-50/50 border border-violet-200/80 px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
              <Check className="h-4 w-4 stroke-[3]" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-violet-700">
                {value.mode === "custom"
                  ? lang === "ar"
                    ? "لغة/لهجة مقترحة (قيد المراجعة)"
                    : "Custom language (Pending review)"
                  : lang === "ar"
                    ? "اللغة / اللهجة المختارة:"
                    : "Selected language / dialect:"}
              </p>
              <p className="text-sm font-black text-staky-ink truncate">{displaySelected}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onChange({ mode: "none" });
              setCustomInput("");
              setSuggestStatus("idle");
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:text-rose-600 transition"
          >
            <X className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "مسح" : "Clear"}</span>
          </button>
        </div>
      )}

      {/* Regional Variants Picker (when selected language supports variants) */}
      {value.mode === "catalog" && value.option?.variants && value.option.variants.length > 0 && (
        <div className="mb-5 rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
          <p className="text-xs font-extrabold text-staky-ink mb-2.5">
            {lang === "ar"
              ? `اختر التنويع الإقليمي لـ ${value.option.nameAr} (${value.option.nameEn}):`
              : `Select regional variant for ${value.option.nameEn}:`}
          </p>
          <div className="flex flex-wrap gap-2">
            {value.option.variants.map((variant) => {
              const active = value.variant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  onClick={() => handleSelectVariant(variant)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-extrabold transition",
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-violet-50 hover:text-violet-700"
                  )}
                >
                  {variant}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Searchable Grouped List */}
      {open && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute top-1/2 -translate-y-1/2 start-4 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "ar"
                  ? "ابحث عن اللغة أو اللهجة (مثال: الدارجة، المصرية، السعودية، English، French...)"
                  : "Search language or dialect (e.g., Darija, Egyptian, Saudi, English, French...)"
              }
              className="w-full rounded-2xl bg-slate-50 py-3 ps-11 pe-4 text-sm font-medium text-staky-ink ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="max-h-[420px] overflow-y-auto pe-1 space-y-5">
            {grouped.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 p-6 text-center text-sm text-staky-muted">
                {lang === "ar"
                  ? "لا توجد لغة مطابقة للبحث. يمكنك اقتراحها بالأسفل."
                  : "No matching language found. You can suggest it below."}
              </div>
            ) : (
              grouped.map((group) => (
                <div key={group.id}>
                  <div className="flex items-center gap-2 mb-2.5">
                    <h3 className="text-xs font-black text-slate-500 uppercase tracking-wide">
                      {group.label[lang]}
                    </h3>
                    <div className="h-px flex-1 bg-slate-100" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {group.items.map((opt) => {
                      const selected =
                        value.mode === "catalog" && value.languageId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(opt)}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-start transition border",
                            selected
                              ? "border-violet-500 bg-violet-50/80 ring-2 ring-violet-500/20 shadow-sm"
                              : "border-slate-200/80 bg-white hover:border-violet-300 hover:bg-slate-50"
                          )}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-extrabold text-staky-ink truncate">
                              {lang === "ar" ? opt.nameAr : opt.nameEn}
                            </p>
                            <p className="text-[11px] font-semibold text-staky-muted truncate" dir="ltr">
                              {lang === "ar" ? opt.nameEn : opt.nameAr}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition",
                              selected
                                ? "bg-violet-600 border-violet-600 text-white"
                                : "border-slate-300 bg-white"
                            )}
                          >
                            {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Unlisted / Custom Language Option */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <button
          type="button"
          onClick={() => {
            setCustomOpen((v) => !v);
            if (!customOpen && customInput.trim()) {
              handleUseCustom(customInput);
            }
          }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-violet-700 hover:text-violet-900 transition"
        >
          <HelpCircle className="h-4 w-4" />
          <span>
            {lang === "ar"
              ? "لم تجد اللغة أو اللهجة التي تبحث عنها؟"
              : "Didn't find the language or dialect you're looking for?"}
          </span>
        </button>

        {customOpen && (
          <div className="mt-3 rounded-2xl bg-amber-50/70 border border-amber-200 p-4 space-y-3">
            <p className="text-xs text-amber-900 leading-relaxed font-semibold">
              {lang === "ar"
                ? "اكتب اسم اللغة أو اللهجة المطلوبة، وسيتم تسجيلها كمقترح لمراجعة الإدارة وتحديد السعر المناسب لها (لا يتم عرض سعر تلقائي قبل الموافقة)."
                : "Type the language or dialect you need. It will be recorded for admin review before pricing is confirmed (no automatic price is displayed)."}
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={customInput}
                onChange={(e) => {
                  setSuggestStatus("idle");
                  handleUseCustom(e.target.value);
                }}
                placeholder={
                  lang === "ar"
                    ? "مثال: الصومالية، العفرية، القمرية، الهولندية..."
                    : "e.g., Somali, Afar, Comorian, Dutch..."
                }
                className="flex-1 rounded-xl bg-white px-4 py-2.5 text-sm font-medium ring-1 ring-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              {!compact && (
                <button
                  type="button"
                  disabled={suggestStatus === "sending" || customInput.trim().length < 2}
                  onClick={handleSendSuggestion}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-amber-700 transition disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {suggestStatus === "sending"
                      ? lang === "ar"
                        ? "جارٍ الإرسال..."
                        : "Sending..."
                      : lang === "ar"
                        ? "إرسال كمقترح"
                        : "Submit Suggestion"}
                  </span>
                </button>
              )}
            </div>
            {suggestStatus === "sent" && (
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {lang === "ar"
                    ? "تم استلام مقترحك للمراجعة! سيتم تأكيد السعر بعد موافقة الإدارة."
                    : "Your suggestion has been received for review. Pricing will be confirmed after approval."}
                </span>
              </p>
            )}
            {suggestStatus === "error" && (
              <p className="text-xs font-bold text-rose-700">
                {lang === "ar" ? "تعذر إرسال المقترح حالياً، حاول مرة أخرى." : "Could not send suggestion right now."}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
