"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  FileText,
  ImagePlus,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import type { Lang } from "@/types/store";
import {
  formatFileSize,
  processClientUpload,
  type ClientUploadedFile,
  type UploadPreset,
} from "@/lib/client-upload";
import { cn } from "@/lib/utils";

export interface StudioStepMeta {
  index: number;
  shortAr: string;
  shortEn: string;
  titleAr: string;
  titleEn: string;
}

export function StudioStepProgress({
  steps,
  currentStep,
  maxReachedStep,
  onSelectStep,
  lang,
}: {
  steps: StudioStepMeta[];
  currentStep: number;
  maxReachedStep: number;
  onSelectStep: (idx: number) => void;
  lang: Lang;
}) {
  const progressPct = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="rounded-3xl bg-white/95 border border-slate-200/85 p-4 sm:p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between gap-3 text-xs font-extrabold">
        <span className="text-staky-ink">
          {lang === "ar"
            ? `المرحلة ${currentStep + 1} من ${steps.length}: ${steps[currentStep]?.titleAr}`
            : `Step ${currentStep + 1} of ${steps.length}: ${steps[currentStep]?.titleEn}`}
        </span>
        <span className="rounded-full bg-violet-50 px-3 py-1 text-violet-700 border border-violet-200/80" dir="ltr">
          {progressPct}%
        </span>
      </div>

      {/* Smooth Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          style={{ width: `${progressPct}%` }}
          className="h-full rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-pink-500 transition-all duration-300"
        />
      </div>

      {/* Clickable Step Pills */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {steps.map((st, idx) => {
          const isActive = idx === currentStep;
          const isCompleted = idx < currentStep;
          const isClickable = idx <= maxReachedStep;
          return (
            <button
              key={st.index}
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onSelectStep(idx)}
              className={cn(
                "flex flex-col items-center justify-center rounded-2xl px-1.5 py-2 sm:py-2.5 text-center transition border",
                isActive
                  ? "border-violet-500 bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/20"
                  : isCompleted
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-50"
                    : isClickable
                      ? "border-slate-200 bg-white text-slate-700 hover:border-violet-300"
                      : "border-slate-100 bg-slate-50/70 text-slate-400 cursor-not-allowed"
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black",
                  isActive
                    ? "bg-white/20 text-white"
                    : isCompleted
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-500"
                )}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : idx + 1}
              </span>
              <span className="mt-1 hidden sm:block text-[10px] font-extrabold leading-tight truncate w-full">
                {lang === "ar" ? st.shortAr : st.shortEn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StudioFieldLabel({
  label,
  required,
  hint,
  lang,
  htmlFor,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  lang: Lang;
  htmlFor?: string;
}) {
  return (
    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
      <label htmlFor={htmlFor} className="text-xs sm:text-sm font-extrabold text-staky-ink">
        {label}
      </label>
      <span
        className={cn(
          "rounded-full px-2.5 py-0.5 text-[10px] font-extrabold",
          required
            ? "bg-violet-50 text-violet-700 border border-violet-200/80"
            : "bg-slate-100 text-slate-500"
        )}
      >
        {required
          ? lang === "ar"
            ? "إجباري"
            : "Required"
          : lang === "ar"
            ? "اختياري"
            : "Optional"}
      </span>
      {hint && <p className="w-full text-[11px] font-medium text-slate-500 -mt-0.5">{hint}</p>}
    </div>
  );
}

export function StudioFieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-rose-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export function StudioSingleImageUploader({
  value,
  onChange,
  preset = "raster_image",
  lang,
  emptyTitle,
  emptySub,
  compact = false,
  error,
}: {
  value: ClientUploadedFile | null;
  onChange: (next: ClientUploadedFile | null) => void;
  preset?: UploadPreset;
  lang: Lang;
  emptyTitle: string;
  emptySub: string;
  compact?: boolean;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [localErr, setLocalErr] = useState<string | null>(null);

  const accept =
    preset === "logo"
      ? "image/png,image/jpeg,image/webp,image/svg+xml"
      : "image/png,image/jpeg,image/webp";

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setLocalErr(null);
    setBusy(true);
    const res = await processClientUpload(file, preset, lang);
    setBusy(false);
    if (res.error) {
      setLocalErr(res.error);
      return;
    }
    if (res.item) {
      onChange(res.item);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFile}
        className="hidden"
      />

      {value ? (
        <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-white to-violet-50/40 p-3.5 shadow-sm flex items-center gap-3.5">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200 flex items-center justify-center p-1">
            <img
              src={value.dataUrl}
              alt={value.name}
              className="h-full w-full object-contain rounded-lg"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs sm:text-sm font-extrabold text-staky-ink">{value.name}</p>
            <p className="text-[11px] font-semibold text-slate-500 mt-0.5" dir="ltr">
              {formatFileSize(value.size)}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-[11px] font-extrabold text-violet-700 border border-violet-200 hover:bg-violet-100 active:scale-95 transition"
              >
                <RefreshCw className="h-3 w-3" />
                <span>{lang === "ar" ? "استبدال" : "Replace"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLocalErr(null);
                  onChange(null);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-extrabold text-rose-700 border border-rose-200 hover:bg-rose-100 active:scale-95 transition"
              >
                <Trash2 className="h-3 w-3" />
                <span>{lang === "ar" ? "حذف" : "Remove"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "w-full rounded-2xl border-2 border-dashed transition flex flex-col items-center justify-center text-center",
            error || localErr
              ? "border-rose-300 bg-rose-50/40"
              : "border-slate-200 bg-slate-50/70 hover:border-violet-400 hover:bg-violet-50/40",
            compact ? "px-4 py-4" : "px-5 py-6"
          )}
        >
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm ring-1 ring-slate-200/80">
            <ImagePlus className="h-5 w-5" />
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-staky-ink">
            {busy ? (lang === "ar" ? "جارٍ تجهيز الصورة..." : "Processing image...") : emptyTitle}
          </span>
          <span className="mt-1 text-[11px] font-medium text-slate-500">{emptySub}</span>
        </button>
      )}

      <StudioFieldError message={localErr || error} />
    </div>
  );
}

export function StudioMultiFileUploader({
  values,
  onChange,
  preset = "raster_image",
  maxFiles = 6,
  lang,
  emptyTitle,
  emptySub,
  error,
}: {
  values: ClientUploadedFile[];
  onChange: (next: ClientUploadedFile[]) => void;
  preset?: UploadPreset;
  maxFiles?: number;
  lang: Lang;
  emptyTitle: string;
  emptySub: string;
  error?: string;
}) {
  const addInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const [replaceIdx, setReplaceIdx] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [localErr, setLocalErr] = useState<string | null>(null);

  const accept =
    preset === "reference_file"
      ? "image/png,image/jpeg,image/webp,application/pdf"
      : "image/png,image/jpeg,image/webp";

  const handleAddFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawList = Array.from(e.target.files || []);
    e.target.value = "";
    if (rawList.length === 0) return;

    const remaining = maxFiles - values.length;
    if (remaining <= 0) {
      setLocalErr(
        lang === "ar"
          ? `الحد الأقصى المسموح هو ${maxFiles} ملفات.`
          : `Maximum allowed is ${maxFiles} files.`
      );
      return;
    }

    setLocalErr(null);
    setBusy(true);
    const added: ClientUploadedFile[] = [];
    for (const f of rawList.slice(0, remaining)) {
      const res = await processClientUpload(f, preset, lang);
      if (res.error) {
        setLocalErr(res.error);
      } else if (res.item) {
        added.push(res.item);
      }
    }
    setBusy(false);
    if (added.length > 0) {
      onChange([...values, ...added]);
    }
  };

  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || replaceIdx === null) return;

    setLocalErr(null);
    setBusy(true);
    const res = await processClientUpload(file, preset, lang);
    setBusy(false);
    if (res.error) {
      setLocalErr(res.error);
      return;
    }
    if (res.item) {
      const next = [...values];
      next[replaceIdx] = res.item;
      onChange(next);
      setReplaceIdx(null);
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={addInputRef}
        type="file"
        multiple
        accept={accept}
        onChange={handleAddFiles}
        className="hidden"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept={accept}
        onChange={handleReplaceFile}
        className="hidden"
      />

      {values.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {values.map((item, idx) => {
            const isImage = item.mimeType.startsWith("image/");
            return (
              <div
                key={item.id}
                className="group relative rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm flex flex-col"
              >
                <div className="relative h-28 w-full overflow-hidden rounded-xl bg-slate-50 flex items-center justify-center">
                  {isImage ? (
                    <img
                      src={item.dataUrl}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-violet-700">
                      <FileText className="h-8 w-8" />
                      <span className="text-[10px] font-black">PDF</span>
                    </div>
                  )}
                  {idx === 0 && preset === "raster_image" && (
                    <span className="absolute top-2 start-2 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {lang === "ar" ? "الرئيسية" : "Main"}
                    </span>
                  )}
                </div>

                <div className="mt-2 min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-staky-ink">{item.name}</p>
                  <p className="text-[10px] font-semibold text-slate-400" dir="ltr">
                    {formatFileSize(item.size)}
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setReplaceIdx(idx);
                      replaceInputRef.current?.click();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-slate-100 px-2 py-1.5 text-[11px] font-extrabold text-slate-700 hover:bg-violet-50 hover:text-violet-700 active:scale-95 transition"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>{lang === "ar" ? "استبدال" : "Replace"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange(values.filter((_, i) => i !== idx))}
                    className="inline-flex items-center justify-center rounded-xl bg-rose-50 px-2.5 py-1.5 text-[11px] font-extrabold text-rose-700 hover:bg-rose-100 active:scale-95 transition"
                    aria-label="Delete file"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {values.length < maxFiles && (
        <button
          type="button"
          disabled={busy}
          onClick={() => addInputRef.current?.click()}
          className={cn(
            "w-full rounded-2xl border-2 border-dashed px-5 py-5 transition flex flex-col items-center justify-center text-center",
            error || localErr
              ? "border-rose-300 bg-rose-50/40"
              : "border-slate-200 bg-slate-50/70 hover:border-violet-400 hover:bg-violet-50/40"
          )}
        >
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm ring-1 ring-slate-200/80">
            <Upload className="h-5 w-5" />
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-staky-ink">
            {busy
              ? lang === "ar"
                ? "جارٍ تجهيز الملفات..."
                : "Processing files..."
              : values.length > 0
                ? lang === "ar"
                  ? `إضافة المزيد (${values.length}/${maxFiles})`
                  : `Add more (${values.length}/${maxFiles})`
                : emptyTitle}
          </span>
          <span className="mt-1 text-[11px] font-medium text-slate-500">{emptySub}</span>
        </button>
      )}

      <StudioFieldError message={localErr || error} />
    </div>
  );
}
