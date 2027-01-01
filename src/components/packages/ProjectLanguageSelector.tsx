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
  Sparkles,
  MapPin,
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

const SHORT_GROUP_LABELS: Record<string, { ar: string; en: string }> = {
  moroccan: { ar: "المغرب", en: "Morocco" },
  msa: { ar: "الفصحى", en: "MSA" },
  maghreb: { ar: "المغرب العربي", en: "Maghreb" },
  nile: { ar: "وادي النيل", en: "Nile Valley" },
  levant: { ar: "بلاد الشام", en: "Levant" },
  iraq: { ar: "العراق", en: "Iraq" },
  gulf: { ar: "الخليج", en: "Gulf" },
  foreign: { ar: "لغات دولية", en: "International" },
};

const GROUP_DOT_COLORS: Record<string, string> = {
  moroccan: "bg-emerald-500",
  msa: "bg-violet-500",
  maghreb: "bg-blue-500",
  nile: "bg-cyan-500",
  levant: "bg-pink-500",
  iraq: "bg-amber-500",
  gulf: "bg-indigo-500",
  foreign: "bg-fuchsia-500",
};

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
  disabledIds?: string[];
  hideHeader?: boolean;
  allowCustomLanguage?: boolean;
  defaultOpen?: boolean;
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
  disabledIds = [],
  hideHeader = false,
  allowCustomLanguage = true,
  defaultOpen,
}: Props) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [customOpen, setCustomOpen] = useState(value.mode === "custom");
  const [customInput, setCustomInput] = useState(value.customText || "");
  const [suggestStatus, setSuggestStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const activeOptions = useMemo(
    () => options.filter((o) => o.isActive).sort((a, b) => a.order - b.order),
    [options]
  );

  const quickOptions = useMemo(() => {
    const preferredIds = ["lang-ma-darija", "lang-ar-msa", "lang-fr", "lang-en"];
    const matched = preferredIds
      .map((id) => activeOptions.find((o) => o.id === id))
      .filter((o): o is ProjectLanguageOption => Boolean(o));
    return matched.length >= 2 ? matched : activeOptions.slice(0, 4);
  }, [activeOptions]);

  const availableGroups = useMemo(() => {
    const present = new Set(activeOptions.map((o) => o.groupId));
    return LANGUAGE_GROUPS.filter((g) => present.has(g.id));
  }, [activeOptions]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeOptions.filter((opt) => {
      if (activeGroup !== "all" && !q && opt.groupId !== activeGroup) return false;
      if (!q) return true;
      const hay = `${opt.nameAr} ${opt.nameEn} ${opt.groupLabel.ar} ${opt.groupLabel.en} ${(opt.variants || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeOptions, activeGroup, search]);

  const grouped = useMemo(() => {
    const map = new Map<
      string,
      { id: string; label: { ar: string; en: string }; order: number; items: ProjectLanguageOption[] }
    >();
    for (const opt of filteredItems) {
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
  }, [filteredItems]);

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
    onChange({ ...value, variant });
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

  const hasSelection =
    (value.mode === "catalog" && Boolean(value.option)) ||
    (value.mode === "custom" && Boolean(value.customText));

  const displaySelected =
    value.mode === "catalog" && value.option
      ? lang === "ar"
        ? value.option.nameAr
        : value.option.nameEn
      : value.mode === "custom" && value.customText
        ? value.customText
        : null;

  const displaySub =
    value.mode === "catalog" && value.option
      ? `${lang === "ar" ? value.option.nameEn : value.option.nameAr}${value.variant ? ` • ${value.variant}` : ""}`
      : value.mode === "custom"
        ? lang === "ar"
          ? "قيد المراجعة لتحديد السعر"
          : "Pending review for pricing"
        : null;

  return (
    <div
      id={hideHeader ? undefined : "project-language-selector"}
      className={cn(
        hideHeader
          ? "relative"
          : "relative overflow-hidden rounded-[2rem] bg-white border border-slate-200/80 shadow-[0_20px_50px_-24px_rgba(79,70,229,0.18)] scroll-mt-24",
        hideHeader ? "" : compact ? "p-4 sm:p-5" : "p-5 sm:p-8"
      )}
    >
      {/* Top gradient accent ribbon */}
      {!hideHeader && (
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{
            background: `linear-gradient(90deg, ${accentColor}, #3B82F6, #EC4899)`,
          }}
        />
      )}

      {/* Subtle ambient background corner glow */}
      {!hideHeader && (
        <div
          className="pointer-events-none absolute -top-20 -end-20 h-52 w-52 rounded-full blur-3xl opacity-15"
          style={{ background: accentColor }}
        />
      )}

      {/* Header */}
      {!hideHeader && (
      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pt-1">
        <div className="flex items-start gap-3.5">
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
              <span>{lang === "ar" ? "تخصيص لغة المشروع" : "Project Localization"}</span>
            </div>
            <h2
              className={cn(
                "font-black text-staky-ink leading-snug",
                compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
              )}
            >
              {lang === "ar"
                ? "ما اللغة أو اللهجة التي تريد تنفيذ مشروعك بها؟"
                : "Which language or dialect would you like your project built in?"}
            </h2>
            <p className="text-xs sm:text-sm text-staky-muted mt-1">
              {lang === "ar"
                ? "اختر لغة أو لهجة واحدة وسيتحدث السعر تلقائياً وبشفافية تامة."
                : "Pick one language or dialect and pricing updates automatically."}
            </p>
          </div>
        </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-violet-700 active:scale-95 transition self-start sm:self-center shrink-0"
          >
            <span>
              {open
                ? lang === "ar"
                  ? "طي القائمة الكاملة"
                  : "Collapse full list"
                : lang === "ar"
                  ? `عرض كل اللغات (${activeOptions.length})`
                  : `All Languages (${activeOptions.length})`}
            </span>
            <ChevronDown className={cn("h-4 w-4 transition-transform duration-150", open && "rotate-180")} />
          </button>
      </div>
      )}

      {/* Quick-Select Popular Approved Languages (Instant 1-click without expanding 30 cards) */}
      {!open && quickOptions.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {quickOptions.map((opt) => {
            const selected = value.mode === "catalog" && value.languageId === opt.id;
            const isDisabled = !selected && disabledIds.includes(opt.id);
            const mult = opt.tier === "tier1" ? "×1" : opt.tier === "tier2" ? "×2" : "×4";
            return (
              <button
                key={opt.id}
                type="button"
                disabled={isDisabled}
                onClick={() => handleSelectOption(opt)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-extrabold border transition active:scale-95",
                  selected
                    ? "border-transparent bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50/90 text-staky-ink hover:border-violet-300 hover:bg-violet-50/60"
                )}
              >
                <span>{lang === "ar" ? opt.nameAr : opt.nameEn}</span>
                <span
                  dir="ltr"
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-black",
                    selected ? "bg-white/20 text-white" : "bg-white text-violet-700 ring-1 ring-slate-200"
                  )}
                >
                  {mult}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3.5 py-2 text-xs font-extrabold text-violet-700 border border-violet-200 hover:bg-violet-100 active:scale-95 transition"
          >
            <span>
              {lang === "ar"
                ? `+ كل اللغات واللهجات (${activeOptions.length})`
                : `+ Browse all (${activeOptions.length})`}
            </span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Selected Summary Banner */}
      {hasSelection && displaySelected && (
        <div
          className={cn(
            "relative mb-5 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border",
            value.mode === "custom"
              ? "bg-gradient-to-r from-amber-50 to-orange-50/60 border-amber-200"
              : "bg-gradient-to-r from-violet-50 via-blue-50/70 to-fuchsia-50/50 border-violet-200/80"
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm",
                value.mode === "custom"
                  ? "bg-gradient-to-br from-amber-500 to-orange-500"
                  : "bg-gradient-to-br from-violet-600 to-blue-600"
              )}
            >
              <Check className="h-4.5 w-4.5 stroke-[3]" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-500">
                {value.mode === "custom"
                  ? lang === "ar"
                    ? "لغة / لهجة مقترحة"
                    : "Custom language"
                  : lang === "ar"
                    ? "اختيارك الحالي"
                    : "Selected"}
              </p>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-sm sm:text-base font-black text-staky-ink">
                  {displaySelected}
                </span>
                {displaySub && (
                  <span className="text-xs font-semibold text-violet-700" dir="ltr">
                    {displaySub}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onChange({ mode: "none" });
              setCustomInput("");
              setSuggestStatus("idle");
            }}
            className="self-start sm:self-center inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:ring-rose-200 transition"
          >
            <X className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "إزالة" : "Clear"}</span>
          </button>
        </div>
      )}

      {/* Regional Variants Segmented Picker */}
      {value.mode === "catalog" && value.option?.variants && value.option.variants.length > 0 && (
        <div className="mb-5">
          <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-staky-ink">
              <MapPin className="h-4 w-4 text-violet-600 shrink-0" />
              <span>
                {lang === "ar"
                  ? `التنويع الإقليمي لـ ${value.option.nameAr}:`
                  : `Regional variant for ${value.option.nameEn}:`}
              </span>
            </div>
            <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-white p-1 ring-1 ring-slate-200/80 shadow-sm">
              {value.option.variants.map((variant) => {
                const active = value.variant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => handleSelectVariant(variant)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-extrabold transition",
                      active
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100 hover:text-staky-ink"
                    )}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Search + Group Tabs + Clean Cards Grid */}
      {open && (
        <div className="space-y-4">
            {/* Sleek Search Bar */}
            <div className="relative">
              <Search className="absolute top-1/2 -translate-y-1/2 start-4 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "ابحث بالاسم العربي أو الإنجليزي (مثال: الدارجة، السعودية، English، French...)"
                    : "Search in Arabic or English (e.g., Darija, Saudi, English, French...)"
                }
                className="w-full rounded-2xl bg-slate-50/90 py-3.5 ps-11 pe-10 text-sm font-medium text-staky-ink ring-1 ring-slate-200/90 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 -translate-y-1/2 end-3 flex h-7 w-7 items-center justify-center rounded-full bg-slate-200/80 text-slate-600 hover:bg-slate-300 transition"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Region / Group Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveGroup("all")}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition",
                  activeGroup === "all"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                )}
              >
                {lang === "ar" ? `الكل (${activeOptions.length})` : `All (${activeOptions.length})`}
              </button>
              {availableGroups.map((g) => {
                const count = activeOptions.filter((o) => o.groupId === g.id).length;
                const active = activeGroup === g.id;
                const shortLbl = SHORT_GROUP_LABELS[g.id]?.[lang] || g.label[lang];
                const dotColor = GROUP_DOT_COLORS[g.id] || "bg-slate-400";
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGroup(g.id)}
                    className={cn(
                      "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition",
                      active
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        active ? "bg-white" : dotColor
                      )}
                    />
                    <span>{shortLbl}</span>
                    <span className={cn("text-[10px]", active ? "text-white/80" : "text-slate-400")}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Clean Grouped Cards */}
            <div className="space-y-5 max-h-[380px] overflow-y-auto pe-1">
              {grouped.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-200 p-8 text-center">
                  <p className="text-sm font-bold text-slate-600">
                    {lang === "ar"
                      ? "لم نجد لغة مطابقة لبحثك."
                      : "No languages matched your search."}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {lang === "ar"
                      ? "يمكنك كتابتها بالأسفل عبر خيار «لم تجد اللغة؟»"
                      : "You can suggest it below."}
                  </p>
                </div>
              ) : (
                grouped.map((group) => {
                  const dotColor = GROUP_DOT_COLORS[group.id] || "bg-violet-500";
                  return (
                    <div key={group.id}>
                      {activeGroup === "all" && (
                        <div className="flex items-center gap-2 mb-2.5 px-1">
                          <span className={cn("h-2 w-2 rounded-full", dotColor)} />
                          <h3 className="text-xs font-black text-slate-600">
                            {group.label[lang]}
                          </h3>
                          <div className="h-px flex-1 bg-slate-100" />
                        </div>
                      )}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                        {group.items.map((opt) => {
                          const selected =
                            value.mode === "catalog" && value.languageId === opt.id;
                          const isDisabled = !selected && disabledIds.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={isDisabled}
                              onClick={() => handleSelectOption(opt)}
                              className={cn(
                                "group relative flex flex-col items-start justify-between rounded-2xl p-3.5 text-start transition-all duration-200 border",
                                selected
                                  ? "border-transparent bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-violet-500/25 -translate-y-0.5"
                                  : isDisabled
                                    ? "border-slate-100 bg-slate-50/70 text-slate-400 opacity-55 cursor-not-allowed"
                                    : "border-slate-200/80 bg-white text-staky-ink hover:border-violet-300 hover:bg-violet-50/40 hover:-translate-y-0.5 hover:shadow-sm"
                              )}
                            >
                              <div className="flex w-full items-center justify-between gap-2">
                                <span
                                  className={cn(
                                    "text-xs sm:text-sm font-extrabold leading-tight",
                                    selected ? "text-white" : "text-staky-ink"
                                  )}
                                >
                                  {lang === "ar" ? opt.nameAr : opt.nameEn}
                                </span>
                                <span
                                  className={cn(
                                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition",
                                    selected
                                      ? "bg-white text-violet-700"
                                      : "bg-slate-100 text-transparent group-hover:bg-violet-100"
                                  )}
                                >
                                  <Check className="h-3 w-3 stroke-[3]" />
                                </span>
                              </div>
                              <div className="mt-1.5 flex w-full items-center justify-between gap-1.5">
                                <span
                                  className={cn(
                                    "text-[10px] font-semibold truncate",
                                    selected ? "text-white/85" : "text-slate-400"
                                  )}
                                  dir="ltr"
                                >
                                  {lang === "ar" ? opt.nameEn : opt.nameAr}
                                </span>
                                {isDisabled ? (
                                  <span className="shrink-0 rounded-md bg-slate-200/80 px-1.5 py-0.5 text-[9px] font-bold text-slate-500">
                                    {lang === "ar" ? "مختارة" : "Picked"}
                                  </span>
                                ) : opt.variants && opt.variants.length > 0 ? (
                                  <span
                                    className={cn(
                                      "shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold",
                                      selected
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                    )}
                                  >
                                    {opt.variants.length}
                                  </span>
                                ) : null}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
        </div>
      )}

      {/* Unlisted / Custom Language Footer (hidden when package strictly allows catalog languages only) */}
      {allowCustomLanguage && (
      <div className="mt-5 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => {
            setCustomOpen((v) => !v);
            if (!customOpen && customInput.trim()) {
              handleUseCustom(customInput);
            }
          }}
          className={cn(
            "w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition border border-dashed",
            customOpen
              ? "border-amber-300 bg-amber-50 text-amber-800"
              : "border-slate-300 bg-slate-50/70 text-slate-600 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
          )}
        >
          <HelpCircle className="h-4 w-4" />
          <span>
            {lang === "ar"
              ? "لم تجد اللغة أو اللهجة التي تبحث عنها؟"
              : "Didn't find the language or dialect you're looking for?"}
          </span>
        </button>

        {customOpen && (
          <div className="mt-3 rounded-2xl bg-gradient-to-br from-amber-50/90 to-orange-50/50 border border-amber-200 p-4 space-y-3">
            <p className="text-xs text-amber-900 leading-relaxed font-semibold">
              {lang === "ar"
                ? "اكتب اسم اللغة أو اللهجة المطلوبة وسنراجعها ونحدد لك السعر المناسب قبل البدء (لا يظهر سعر تلقائي قبل موافقة الإدارة)."
                : "Type your preferred language or dialect. It will be reviewed and pricing will be confirmed before we start."}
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
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:from-amber-600 hover:to-orange-600 transition disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {suggestStatus === "sending"
                      ? lang === "ar"
                        ? "جارٍ الإرسال..."
                        : "Sending..."
                      : lang === "ar"
                        ? "إرسال كمقترح"
                        : "Submit"}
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
                    : "Your suggestion has been received for review."}
                </span>
              </p>
            )}
            {suggestStatus === "error" && (
              <p className="text-xs font-bold text-rose-700">
                {lang === "ar"
                  ? "تعذر إرسال المقترح حالياً، حاول مرة أخرى."
                  : "Could not send suggestion right now."}
              </p>
            )}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
