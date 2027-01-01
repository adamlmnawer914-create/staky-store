"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Send,
  Upload,
  X,
  MessageCircle,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  FileText,
  ArrowUpLeft,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import {
  buildWhatsAppUrl,
  calculatePriceForTiers,
  formatPackagePrice,
  getOrderWhatsAppMessage,
} from "@/lib/utils";
import {
  ProjectLanguageSelector,
  type SelectedProjectLanguage,
} from "@/components/packages/ProjectLanguageSelector";
import { MultiLanguageSelector } from "@/components/packages/MultiLanguageSelector";
import type { PricingTierId } from "@/types/store";

interface UploadedFileMeta {
  name: string;
  size: number;
  type: string;
}

interface OrderConfirmation {
  reference: string;
  fullName: string;
  serviceName: string;
  packageName: string;
  packagePrice: number;
  projectLanguageName?: string;
  projectLanguageNameEn?: string;
  projectLanguageVariant?: string;
  pricePendingReview?: boolean;
  isStartingFrom: boolean;
  isMonthly: boolean;
}

export function OrderFormClient() {
  const { lang, store } = useApp();
  const searchParams = useSearchParams();

  const comingSoonIds = new Set(store.services.filter((s) => s.isComingSoon).map((s) => s.id));
  const allVisiblePackages = store.packages.filter(
    (p) => p.isVisible && !comingSoonIds.has(p.serviceId)
  );
  const availableServices = store.services.filter(
    (s) => !s.isComingSoon && allVisiblePackages.some((p) => p.serviceId === s.id)
  );
  const rawInitialService = (searchParams.get("service") || "").trim();
  const rawInitialPackage = (searchParams.get("package") || "").trim();

  const matchedInitialPkg = rawInitialPackage
    ? allVisiblePackages.find(
        (p) => p.id === rawInitialPackage || p.slug === rawInitialPackage
      )
    : undefined;

  const isDirectBlocked = Boolean(
    (rawInitialPackage &&
      (!matchedInitialPkg ||
        (rawInitialService && matchedInitialPkg.serviceSlug !== rawInitialService))) ||
      (rawInitialService && !availableServices.some((s) => s.slug === rawInitialService))
  );

  const initialServiceSlug = matchedInitialPkg
    ? matchedInitialPkg.serviceSlug
    : availableServices.some((s) => s.slug === rawInitialService)
      ? rawInitialService
      : availableServices[0]?.slug || "";
  const initialPackageId = matchedInitialPkg ? matchedInitialPkg.id : "";
  const initialLangOptionId = searchParams.get("langOption") || "";
  const initialVariant = searchParams.get("variant") || "";
  const initialCustomLang = searchParams.get("customLang") || "";
  const initialLangMulti = searchParams.get("langMulti") || "";

  const buildInitialLangStates = (): SelectedProjectLanguage[] => {
    if (initialLangMulti) {
      try {
        const arr = JSON.parse(initialLangMulti) as {
          languageId?: string;
          variant?: string;
          customText?: string;
        }[];
        if (Array.isArray(arr) && arr.length > 0) {
          return arr.map((entry) => {
            if (entry.languageId) {
              const found = (store.projectLanguages || []).find(
                (l) => l.id === entry.languageId && l.isActive
              );
              if (found) {
                return {
                  mode: "catalog" as const,
                  languageId: found.id,
                  option: found,
                  variant:
                    entry.variant && found.variants?.includes(entry.variant)
                      ? entry.variant
                      : found.variants?.[0],
                };
              }
            }
            if (entry.customText?.trim()) {
              return { mode: "custom" as const, customText: entry.customText.trim() };
            }
            return { mode: "none" as const };
          });
        }
      } catch {
        // ignore malformed param
      }
    }
    if (initialLangOptionId) {
      const found = (store.projectLanguages || []).find(
        (l) => l.id === initialLangOptionId && l.isActive
      );
      if (found) {
        return [
          {
            mode: "catalog",
            languageId: found.id,
            option: found,
            variant:
              initialVariant && found.variants?.includes(initialVariant)
                ? initialVariant
                : found.variants?.[0],
          },
        ];
      }
    }
    if (initialCustomLang.trim()) {
      return [
        {
          mode: "custom",
          customText: initialCustomLang.trim(),
        },
      ];
    }
    return [{ mode: "none" }];
  };

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceSlug, setServiceSlug] = useState(initialServiceSlug);
  const [packageId, setPackageId] = useState(initialPackageId);
  const [selectedLangs, setSelectedLangs] = useState<SelectedProjectLanguage[]>(buildInitialLangStates);
  const [projectDescription, setProjectDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [referenceLinks, setReferenceLinks] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileMeta[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const servicePackages = allVisiblePackages.filter((p) => p.serviceSlug === serviceSlug);

  useEffect(() => {
    if (!servicePackages.some((p) => p.id === packageId)) {
      setPackageId(servicePackages[0]?.id || "");
    }
  }, [serviceSlug, servicePackages, packageId]);

  const selectedService = availableServices.find((s) => s.slug === serviceSlug);
  const selectedPackage = allVisiblePackages.find((p) => p.id === packageId);
  const requiredLangCount =
    selectedPackage?.includedLanguages && selectedPackage.includedLanguages > 1
      ? selectedPackage.includedLanguages
      : 1;
  const langSlots = Array.from(
    { length: requiredLangCount },
    (_, i) => selectedLangs[i] || { mode: "none" as const }
  );
  const filledLangSlots = langSlots.filter(
    (s) => (s.mode === "catalog" && Boolean(s.option)) || (s.mode === "custom" && Boolean(s.customText))
  );
  const isCustomLang = filledLangSlots.some((s) => s.mode === "custom");
  const isCatalogLang = !isCustomLang && filledLangSlots.length > 0;
  const isAllLangsFilled = filledLangSlots.length === requiredLangCount;
  const selectedTiers = filledLangSlots
    .map((s) => (s.mode === "catalog" ? s.option?.tier : undefined))
    .filter((t): t is PricingTierId => Boolean(t));
  const effectivePackagePrice =
    selectedPackage && isCatalogLang && selectedTiers.length > 0
      ? calculatePriceForTiers(selectedPackage.price, selectedTiers).finalPrice
      : selectedPackage?.price || 0;
  const priceInfo = selectedPackage
    ? formatPackagePrice({ ...selectedPackage, price: effectivePackagePrice }, lang)
    : null;
  const selectedLangSummary = filledLangSlots
    .map((s) =>
      s.mode === "catalog" && s.option
        ? `${s.option.nameAr}${s.variant ? ` (${s.variant})` : ""}`
        : s.customText || ""
    )
    .filter(Boolean)
    .join(" + ");

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const next = files.slice(0, 8 - uploadedFiles.length).map((f) => ({
      name: f.name,
      size: f.size,
      type: f.type || "application/octet-stream",
    }));
    setUploadedFiles((prev) => [...prev, ...next]);
  };

  const removeFile = (idx: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isAllLangsFilled) {
      setErrorMsg(
        requiredLangCount > 1
          ? lang === "ar"
            ? `يرجى اختيار ${requiredLangCount} لغات/لهجات مختلفة قبل إرسال الطلب.`
            : `Please select ${requiredLangCount} distinct languages/dialects before submitting.`
          : lang === "ar"
            ? "يرجى اختيار لغة أو لهجة تنفيذ المشروع قبل إرسال الطلب."
            : "Please select the project language or dialect before submitting."
      );
      return;
    }
    setSubmitting(true);

    const payloadLangs = langSlots.map((s) => ({
      languageId: s.mode === "catalog" ? s.languageId : undefined,
      variant: s.mode === "catalog" ? s.variant : undefined,
      customText: s.mode === "custom" ? s.customText : undefined,
    }));

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          companyName,
          email,
          serviceSlug,
          packageId,
          projectLanguagesSelected: payloadLangs,
          projectDescription,
          budget,
          referenceLinks,
          uploadedFiles,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || (lang === "ar" ? "يرجى مراجعة الحقول المطلوبة." : "Please check required fields."));
        setSubmitting(false);
        return;
      }
      setConfirmation(data.order);
    } catch {
      setErrorMsg(lang === "ar" ? "حدث خطأ في الاتصال بالخادم." : "Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isDirectBlocked) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div className="glass-card-strong rounded-[2.25rem] p-8 sm:p-12 text-center border border-rose-200/80 shadow-lg">
          <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
            <ShieldAlert className="h-8 w-8" />
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-staky-ink">
            {lang === "ar"
              ? "هذه الباقة غير متاحة للطلب حالياً"
              : "This Package Is Not Available for Ordering"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-staky-slate leading-relaxed max-w-lg mx-auto">
            {lang === "ar"
              ? "الباقة أو الخدمة المحددة في الرابط غير متاحة للطلب حالياً. يمكنك استعراض الباقات المتاحة واختيار الباقة المناسبة لمشروعك."
              : "The package or service specified in this link is not currently available for ordering. Please browse our available packages and choose an active option."}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/packages"
              className="inline-flex items-center justify-center gap-2 rounded-full staky-gradient-btn px-7 py-3.5 text-sm font-extrabold text-white"
            >
              <span>{lang === "ar" ? "تصفح الباقات المتاحة" : "Browse Available Packages"}</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/order"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-7 py-3.5 text-sm font-bold text-staky-ink hover:bg-slate-200 transition"
            >
              <span>{lang === "ar" ? "اختيار باقة متاحة أخرى" : "Select Another Available Package"}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (confirmation) {
    const confLangLabel = confirmation.projectLanguageName
      ? `${confirmation.projectLanguageName}${confirmation.projectLanguageNameEn ? ` (${confirmation.projectLanguageNameEn})` : ""}${confirmation.projectLanguageVariant ? ` - ${confirmation.projectLanguageVariant}` : ""}`
      : undefined;
    const waUrl = buildWhatsAppUrl(
      getOrderWhatsAppMessage(
        confirmation.reference,
        confirmation.fullName,
        confirmation.serviceName,
        confirmation.packageName,
        lang,
        confLangLabel
      ),
      store.settings.whatsappNumber
    );
    const confPrice = formatPackagePrice(
      {
        price: confirmation.packagePrice,
        isStartingFrom: confirmation.isStartingFrom,
        isMonthly: confirmation.isMonthly,
      },
      lang
    );

    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div className="glass-card-strong rounded-[2.25rem] p-8 sm:p-12 text-center">
          <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-xl shadow-emerald-500/30">
            <CheckCircle2 className="h-10 w-10" />
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-staky-ink">
            {lang === "ar" ? "تم استلام طلبك بنجاح!" : "Request Received!"}
          </h1>
          <p className="mt-3 text-base text-staky-slate leading-relaxed">
            {lang === "ar"
              ? "شكراً لتواصلك مع STAKY STORE. ستتم مراجعة تفاصيل مشروعك والتواصل معك قريباً قبل الاتفاق والدفع."
              : "Thank you for choosing STAKY STORE. Your project brief will be reviewed and we will reach out shortly before finalizing scope and payment."}
          </p>

          <div className="mt-8 rounded-3xl bg-slate-50 p-6 text-start space-y-2.5 ring-1 ring-slate-200/70">
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-staky-muted">{lang === "ar" ? "الرقم المرجعي:" : "Reference:"}</span>
              <span className="font-black text-violet-700" dir="ltr">#{confirmation.reference}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-staky-muted">{lang === "ar" ? "الخدمة:" : "Service:"}</span>
              <span className="font-bold text-staky-ink">{confirmation.serviceName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-staky-muted">{lang === "ar" ? "الباقة:" : "Package:"}</span>
              <span className="font-bold text-staky-ink">{confirmation.packageName}</span>
            </div>
            {confLangLabel && (
              <div className="flex justify-between text-sm gap-2">
                <span className="font-semibold text-staky-muted">{lang === "ar" ? "اللغة / اللهجة:" : "Language / Dialect:"}</span>
                <span className="font-bold text-staky-ink text-end">{confLangLabel}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-staky-muted">{lang === "ar" ? "السعر المرجعي:" : "Estimated Price:"}</span>
              {confirmation.pricePendingReview ? (
                <span className="font-extrabold text-amber-700">
                  {lang === "ar" ? "يُحدد بعد مراجعة اللغة" : "Pending language review"}
                </span>
              ) : (
                <span className="font-extrabold text-staky-ink" dir="ltr">
                  {confPrice.prefix ? `${confPrice.prefix} ` : ""}
                  {confPrice.main}
                  {confPrice.suffix ? ` ${confPrice.suffix}` : ""}
                </span>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-600 transition"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{lang === "ar" ? "تأكيد الطلب عبر WhatsApp" : "Confirm via WhatsApp"}</span>
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-7 py-3.5 text-sm font-bold text-staky-ink hover:bg-slate-200 transition"
            >
              <span>{lang === "ar" ? "العودة للرئيسية" : "Back Home"}</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-3xl mb-10">
        <span className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs font-extrabold text-violet-700 mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{lang === "ar" ? "نظام طلب المشاريع" : "Project Request System"}</span>
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-staky-ink leading-tight">
          {lang === "ar" ? "أرسل طلب مشروعك إلى STAKY STORE" : "Start Your Project With STAKY STORE"}
        </h1>
        <p className="mt-3 text-base text-staky-slate">
          {lang === "ar"
            ? "املأ البيانات التالية وسنراجع طلبك ونتواصل معك عبر WhatsApp أو الهاتف لمناقشة التفاصيل والمدة الزمنية."
            : "Complete the brief below. We will review everything and reach out via WhatsApp or phone to align on scope."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 glass-card-strong rounded-[2rem] p-6 sm:p-8 space-y-5"
        >
          {errorMsg && (
            <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 ring-1 ring-rose-200">
              {errorMsg}
            </div>
          )}

          {selectedPackage?.standaloneOrderUrl && (
            <div className="rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-blue-50/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm">
                <p className="font-black text-staky-ink">
                  {lang === "ar"
                    ? `تتوفر استمارة احترافية مستقلة ومخصصة لباقة ${selectedPackage.name}`
                    : `A dedicated agency brief studio is available for ${selectedPackage.name}`}
                </p>
                <p className="text-slate-600 font-medium mt-0.5">
                  {lang === "ar"
                    ? "تتضمن رفع الشعار وصور المنتج، اختيار أسلوب التصميم والألوان، واحتساب السعر تلقائياً."
                    : "Includes logo & multi-image upload, visual style artboards, and automatic tier pricing."}
                </p>
              </div>
              <Link
                href={selectedPackage.standaloneOrderUrl}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs hover:bg-violet-700 transition"
              >
                <span>
                  {selectedPackage.orderCtaLabel
                    ? selectedPackage.orderCtaLabel[lang]
                    : lang === "ar"
                      ? "فتح النموذج المستقل"
                      : "Open Dedicated Form"}
                </span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "1. الاسم الكامل *" : "1. Full Name *"}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={lang === "ar" ? "مثال: محمد العلمي" : "e.g., John Doe"}
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "2. رقم الهاتف و WhatsApp *" : "2. Phone & WhatsApp *"}
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+212 6XX-XXX-XXX"
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "3. اسم الشركة أو النشاط التجاري" : "3. Company / Brand Name"}
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder={lang === "ar" ? "اختياري" : "Optional"}
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "4. البريد الإلكتروني (اختياري)" : "4. Email (Optional)"}
              </label>
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "5. الخدمة المطلوبة *" : "5. Required Service *"}
              </label>
              <select
                required
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-bold text-staky-ink ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {availableServices.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.number} — {s.shortTitle[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "6. الباقة المختارة *" : "6. Selected Package *"}
              </label>
              <select
                required
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-bold text-staky-ink ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {servicePackages.map((p) => {
                  const pr = formatPackagePrice(p, lang);
                  return (
                    <option key={p.id} value={p.id}>
                      {p.name} — {pr.prefix ? `${pr.prefix} ` : ""}
                      {pr.main}
                      {pr.suffix ? ` ${pr.suffix}` : ""}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {requiredLangCount > 1 ? (
            <MultiLanguageSelector
              lang={lang}
              options={store.projectLanguages || []}
              count={requiredLangCount}
              values={langSlots}
              onChange={(next) => setSelectedLangs(next)}
              packageId={selectedPackage?.id}
              packageName={selectedPackage?.name}
              serviceSlug={serviceSlug}
              compact
            />
          ) : (
            <ProjectLanguageSelector
              lang={lang}
              options={store.projectLanguages || []}
              value={langSlots[0]}
              onChange={(next) => setSelectedLangs([next])}
              packageId={selectedPackage?.id}
              packageName={selectedPackage?.name}
              serviceSlug={serviceSlug}
              compact
            />
          )}

          <div>
            <label className="block text-xs font-extrabold text-staky-ink mb-2">
              {lang === "ar" ? "7. وصف المشروع والأهداف *" : "7. Project Description & Goals *"}
            </label>
            <textarea
              required
              rows={4}
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder={
                lang === "ar"
                  ? "اشرح لنا فكرتك، نوع نشاطك، المميزات الأساسية التي تريدها، وأي موعد إطلاق مستهدف..."
                  : "Tell us about your idea, business type, key features, and target launch timeline..."
              }
              className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "8. الميزانية المتوقعة (عند الحاجة)" : "8. Expected Budget (Optional)"}
              </label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={lang === "ar" ? "مثال: 3,500 - 7,000 DH" : "e.g., 3,500 - 7,000 DH"}
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-2">
                {lang === "ar" ? "روابط ومراجع (اختياري)" : "Reference Links (Optional)"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={referenceLinks}
                onChange={(e) => setReferenceLinks(e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-2xl bg-slate-50 px-4 py-3.5 text-sm font-medium ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          {/* File Attachments Metadata */}
          <div>
            <label className="block text-xs font-extrabold text-staky-ink mb-2">
              {lang === "ar" ? "9. الملفات والمراجع (اختياري)" : "9. Files & References (Optional)"}
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/40 px-4 py-6 text-center hover:bg-violet-50 transition">
              <Upload className="h-6 w-6 text-violet-600 mb-2" />
              <span className="text-xs font-bold text-staky-ink">
                {lang === "ar" ? "اضغط لإرفاق ملفات (شعار، PDF، صور، مراجع)" : "Click to attach files (logo, PDF, references)"}
              </span>
              <span className="text-[11px] text-staky-muted mt-1">
                {lang === "ar" ? "حتى 8 ملفات — يمكنك إرسال الملفات الكبيرة مباشرة عبر WhatsApp بعد الإرسال" : "Up to 8 files — large files can also be sent via WhatsApp"}
              </span>
              <input type="file" multiple className="hidden" onChange={handleFiles} />
            </label>

            {uploadedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {uploadedFiles.map((f, i) => (
                  <span
                    key={`${f.name}-${i}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-staky-ink ring-1 ring-slate-200"
                  >
                    <FileText className="h-3.5 w-3.5 text-violet-600" />
                    <span className="max-w-[160px] truncate">{f.name}</span>
                    <button type="button" onClick={() => removeFile(i)} className="text-slate-400 hover:text-rose-500">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl staky-gradient-btn px-6 py-4 text-base font-extrabold text-white disabled:opacity-60"
          >
            <Send className="h-5 w-5" />
            <span>
              {submitting
                ? lang === "ar"
                  ? "جارٍ إرسال الطلب..."
                  : "Submitting..."
                : lang === "ar"
                  ? "إرسال طلب المشروع الآن"
                  : "Submit Project Request"}
            </span>
          </button>
        </form>

        {/* Live Selected Package Summary */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          {selectedPackage && selectedService && priceInfo && (
            <div className="glass-card-strong rounded-[2rem] p-6 ring-2 ring-violet-500/20 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-violet-600">
                {lang === "ar" ? "ملخص الباقة المختارة" : "Selected Package"}
              </p>
              <div>
                <p className="text-xs font-bold text-staky-muted">{selectedService.shortTitle[lang]}</p>
                <h2 className="text-2xl font-black text-staky-ink mt-0.5">{selectedPackage.name}</h2>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-violet-50 via-blue-50/70 to-pink-50/60 p-4">
                {isCustomLang ? (
                  <p className="text-lg font-black text-amber-800">
                    {lang === "ar" ? "يُحدد بعد مراجعة اللغة" : "Pending review"}
                  </p>
                ) : (
                  <>
                    <p className="text-[11px] font-bold text-violet-700">
                      {isCatalogLang
                        ? lang === "ar"
                          ? "السعر النهائي حسب اللغة المختارة"
                          : "Final price for selected language"
                        : lang === "ar"
                          ? "السعر الأساسي (اختر اللغة لتحديد السعر النهائي)"
                          : "Base price (select language first)"}
                    </p>
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-3xl font-black text-staky-ink" dir="ltr">
                        {priceInfo.main}
                      </span>
                      {priceInfo.suffix && (
                        <span className="text-xs font-bold text-staky-muted">{priceInfo.suffix}</span>
                      )}
                    </div>
                  </>
                )}
                {selectedLangSummary && (
                  <p className="mt-1.5 text-xs font-bold text-violet-800">
                    {selectedLangSummary}
                  </p>
                )}
                <p className="mt-1.5 text-[11px] font-semibold text-staky-muted">
                  {selectedPackage.deliveryDays[lang]}
                </p>
              </div>
              <p className="text-xs text-staky-slate leading-relaxed">
                {selectedPackage.tagline[lang]}
              </p>
            </div>
          )}

          <div className="glass-card rounded-3xl p-5 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-staky-slate leading-relaxed">
              <p className="font-extrabold text-staky-ink mb-1">
                {lang === "ar" ? "بدون دفع إلكتروني حالياً" : "No Upfront Online Payment"}
              </p>
              <p>
                {lang === "ar"
                  ? "يتم حفظ طلبك ومراجعته أولاً، ثم نتفق معك على كل التفاصيل قبل الدفع."
                  : "Your request is saved securely and reviewed before any agreement or payment."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
