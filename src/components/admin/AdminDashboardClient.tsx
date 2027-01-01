"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  ShieldCheck,
  LogOut,
  Package,
  Inbox,
  Briefcase,
  HelpCircle,
  Settings,
  Save,
  Eye,
  EyeOff,
  Trash2,
  Plus,
  CheckCircle2,
  Lock,
  Layers,
  Globe2,
} from "lucide-react";
import type {
  FAQItem,
  LanguageSuggestion,
  OrderStatus,
  PackageItem,
  PortfolioItem,
  PricingTierId,
  ProjectLanguageOption,
  Service,
  StoreData,
} from "@/types/store";
import { LANGUAGE_GROUPS } from "@/data/seed-languages";
import { cn, formatNumber } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";

type AdminTab = "orders" | "services" | "languages" | "packages" | "portfolio" | "faqs" | "settings";

const STATUS_LABELS: Record<OrderStatus, { ar: string; color: string }> = {
  new: { ar: "جديد", color: "bg-blue-50 text-blue-700 ring-blue-200" },
  contacted: { ar: "تم التواصل", color: "bg-cyan-50 text-cyan-700 ring-cyan-200" },
  in_review: { ar: "قيد المراجعة", color: "bg-amber-50 text-amber-700 ring-amber-200" },
  quoted: { ar: "تم التسعير", color: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  archived: { ar: "مؤرشف", color: "bg-slate-100 text-slate-600 ring-slate-200" },
};

export function AdminDashboardClient() {
  const { refreshStore } = useApp();
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [storeData, setStoreData] = useState<StoreData | null>(null);
  const [tab, setTab] = useState<AdminTab>("orders");

  // Login state
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Feedback toast
  const [toast, setToast] = useState<string | null>(null);
  const [pkgFilter, setPkgFilter] = useState<string>("all");
  const [pkgVisibilityFilter, setPkgVisibilityFilter] = useState<"all" | "visible" | "hidden">("all");

  // New FAQ state
  const [faqQAr, setFaqQAr] = useState("");
  const [faqAAr, setFaqAAr] = useState("");

  // New Portfolio state
  const [portTitleAr, setPortTitleAr] = useState("");
  const [portDescAr, setPortDescAr] = useState("");
  const [portBadge, setPortBadge] = useState<"Demo" | "Concept">("Concept");
  const [portServiceSlug, setPortServiceSlug] = useState("web-design-development");

  // New Language state
  const [newLangAr, setNewLangAr] = useState("");
  const [newLangEn, setNewLangEn] = useState("");
  const [newLangGroup, setNewLangGroup] = useState("foreign");
  const [newLangTier, setNewLangTier] = useState<PricingTierId>("tier3");
  const [newLangVariants, setNewLangVariants] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/data", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        setStoreData(null);
      } else if (res.ok) {
        const data = await res.json();
        setAuthenticated(true);
        setAdminEmail(data.session.email);
        setStoreData(data.store);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "بيانات الدخول غير صحيحة");
        setLoggingIn(false);
        return;
      }
      await loadAdminData();
    } catch {
      setLoginError("حدث خطأ في الاتصال.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setStoreData(null);
  };

  const handleAddLanguage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLangAr.trim() || !newLangEn.trim()) return;
    const variants = newLangVariants
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
    const res = await fetch("/api/admin/languages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameAr: newLangAr.trim(),
        nameEn: newLangEn.trim(),
        groupId: newLangGroup,
        tier: newLangTier,
        variants,
        isActive: true,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev
          ? { ...prev, projectLanguages: [...prev.projectLanguages, data.item as ProjectLanguageOption] }
          : prev
      );
      setNewLangAr("");
      setNewLangEn("");
      setNewLangVariants("");
      await refreshStore();
      showToast("تمت إضافة اللغة/اللهجة بنجاح");
    }
  };

  const handleSaveLanguage = async (id: string, patch: Partial<ProjectLanguageOption>) => {
    const res = await fetch(`/api/admin/languages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev
          ? {
              ...prev,
              projectLanguages: prev.projectLanguages.map((l) => (l.id === id ? data.item : l)),
            }
          : prev
      );
      await refreshStore();
      showToast("تم حفظ تعديلات اللغة/اللهجة");
    }
  };

  const handleSuggestionAction = async (
    id: string,
    status: LanguageSuggestion["status"],
    assignedTier?: PricingTierId,
    addToCatalog?: boolean,
    groupId?: string
  ) => {
    const res = await fetch("/api/admin/language-suggestions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, assignedTier, addToCatalog, groupId }),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev
          ? {
              ...prev,
              languageSuggestions: prev.languageSuggestions.map((s) =>
                s.id === id ? data.suggestion : s
              ),
              projectLanguages: data.createdLanguage
                ? [...prev.projectLanguages, data.createdLanguage]
                : prev.projectLanguages,
            }
          : prev
      );
      await refreshStore();
      showToast(status === "approved" ? "تم اعتماد الاقتراح" : "تم تحديث حالة الاقتراح");
    }
  };

  const saveServicePatch = async (
    id: string,
    patch: Partial<Pick<Service, "isComingSoon" | "comingSoonMessage">>
  ) => {
    const res = await fetch(`/api/admin/services/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev
          ? {
              ...prev,
              services: prev.services.map((s) => (s.id === id ? data.service : s)),
            }
          : prev
      );
      await refreshStore();
      showToast(
        patch.isComingSoon === false
          ? "تم تفعيل الخدمة وأصبحت متاحة للطلب"
          : patch.isComingSoon === true
            ? "تم تحويل الخدمة إلى Coming Soon بنجاح"
            : "تم حفظ إعدادات الخدمة بنجاح"
      );
    }
  };

  const savePackagePatch = async (id: string, patch: Partial<PackageItem>) => {
    const res = await fetch(`/api/admin/packages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev
          ? {
              ...prev,
              packages: prev.packages.map((p) => (p.id === id ? data.package : p)),
            }
          : prev
      );
      await refreshStore();
      showToast("تم حفظ تعديل الباقة بنجاح ✨");
    }
  };

  const handleOrderStatus = async (id: string, status: OrderStatus) => {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev
          ? { ...prev, orders: prev.orders.map((o) => (o.id === id ? data.order : o)) }
          : prev
      );
      showToast("تم تحديث حالة الطلب");
    }
  };

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQAr.trim() || !faqAAr.trim()) return;
    const res = await fetch("/api/admin/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: { ar: faqQAr.trim(), en: faqQAr.trim() },
        answer: { ar: faqAAr.trim(), en: faqAAr.trim() },
        category: "general",
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) => (prev ? { ...prev, faqs: [...prev.faqs, data.item as FAQItem] } : prev));
      setFaqQAr("");
      setFaqAAr("");
      await refreshStore();
      showToast("تمت إضافة السؤال الشائع");
    }
  };

  const handleDeleteFaq = async (id: string) => {
    const res = await fetch(`/api/admin/faqs?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setStoreData((prev) => (prev ? { ...prev, faqs: prev.faqs.filter((f) => f.id !== id) } : prev));
      await refreshStore();
      showToast("تم حذف السؤال");
    }
  };

  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!portTitleAr.trim() || !portDescAr.trim() || !storeData) return;
    const srv = storeData.services.find((s) => s.slug === portServiceSlug);
    const res = await fetch("/api/admin/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: { ar: portTitleAr.trim(), en: portTitleAr.trim() },
        description: { ar: portDescAr.trim(), en: portDescAr.trim() },
        serviceSlug: portServiceSlug,
        serviceLabel: srv?.shortTitle || { ar: "خدمة", en: "Service" },
        badge: portBadge,
        tags: [portBadge, srv?.shortTitle.en || "STAKY"],
        gradient: srv?.gradient || "from-violet-600 via-blue-500 to-pink-500",
        accent: srv?.accentColor || "#7C3AED",
        visualType: "landing",
        isVisible: true,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setStoreData((prev) =>
        prev ? { ...prev, portfolio: [data.item as PortfolioItem, ...prev.portfolio] } : prev
      );
      setPortTitleAr("");
      setPortDescAr("");
      await refreshStore();
      showToast("تمت إضافة نموذج العرض إلى المعرض");
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    const res = await fetch(`/api/admin/portfolio?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setStoreData((prev) =>
        prev ? { ...prev, portfolio: prev.portfolio.filter((p) => p.id !== id) } : prev
      );
      await refreshStore();
      showToast("تم حذف العنصر من المعرض");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeData) return;
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(storeData.settings),
    });
    if (res.ok) {
      await refreshStore();
      showToast("تم حفظ إعدادات المنصة");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center text-sm font-bold text-slate-500">
        جارٍ التحقق من صلاحية الدخول...
      </div>
    );
  }

  if (!authenticated || !storeData) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="glass-card-strong rounded-[2rem] p-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 text-white shadow-lg">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="text-center text-2xl font-black text-staky-ink">
            لوحة إدارة STAKY STORE
          </h1>
          <p className="mt-2 text-center text-xs text-staky-slate">
            منطقة محمية لإدارة الباقات والأسعار والطلبات والمحتوى.
          </p>

          {loginError && (
            <div className="mt-4 rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-1.5">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                required
                dir="ltr"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@staky.store"
                className="w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold text-staky-ink mb-1.5">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                dir="ltr"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-2xl staky-gradient-btn py-3.5 text-sm font-extrabold text-white disabled:opacity-60"
            >
              {loggingIn ? "جارٍ الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          <p className="mt-5 rounded-xl bg-slate-50 p-3 text-[11px] text-slate-500 leading-relaxed">
            <strong>ملاحظة الإعداد:</strong> يُفضّل تعيين <code>ADMIN_EMAIL</code> و{" "}
            <code>ADMIN_PASSWORD</code> و <code>ADMIN_SESSION_SECRET</code> في متغيرات بيئة Vercel قبل الإطلاق الرسمي.
          </p>
        </div>
      </div>
    );
  }

  const comingSoonServiceIds = new Set(
    storeData.services.filter((s) => s.isComingSoon).map((s) => s.id)
  );
  const publiclyVisiblePackagesCount = storeData.packages.filter(
    (p) => p.isVisible && !comingSoonServiceIds.has(p.serviceId)
  ).length;
  const hiddenPackagesCount = storeData.packages.length - publiclyVisiblePackagesCount;

  const filteredPackages = storeData.packages.filter((p) => {
    if (pkgFilter !== "all" && p.serviceSlug !== pkgFilter) return false;
    const isPubliclyVisible = p.isVisible && !comingSoonServiceIds.has(p.serviceId);
    if (pkgVisibilityFilter === "visible" && !isPubliclyVisible) return false;
    if (pkgVisibilityFilter === "hidden" && isPubliclyVisible) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 end-6 z-50 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="glass-card-strong rounded-3xl p-5 sm:p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 text-white shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-staky-ink">
              لوحة تحكم STAKY STORE
            </h1>
            <p className="text-xs font-semibold text-staky-muted" dir="ltr">
              {adminEmail}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-50 px-5 py-2.5 text-xs font-extrabold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100 transition"
        >
          <LogOut className="h-4 w-4" />
          <span>تسجيل الخروج</span>
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { lbl: "إجمالي الطلبات", val: storeData.orders.length, color: "from-violet-600 to-blue-500" },
          { lbl: "طلبات جديدة", val: storeData.orders.filter((o) => o.status === "new").length, color: "from-pink-500 to-rose-500" },
          { lbl: "الباقات المسجلة", val: storeData.packages.length, color: "from-cyan-500 to-blue-600" },
          { lbl: "عناصر المعرض", val: storeData.portfolio.length, color: "from-amber-400 to-orange-500" },
        ].map((k) => (
          <div key={k.lbl} className="glass-card rounded-2xl p-5">
            <p className="text-xs font-bold text-staky-muted">{k.lbl}</p>
            <p className={cn("mt-1 text-3xl font-black bg-gradient-to-r bg-clip-text text-transparent", k.color)}>
              {k.val}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: "orders" as AdminTab, label: "الطلبات الواردة", icon: Inbox },
          { id: "services" as AdminTab, label: `حالة الخدمات (${storeData.services.length})`, icon: Layers },
          { id: "languages" as AdminTab, label: `اللغات والتسعير (${(storeData.projectLanguages || []).length})`, icon: Globe2 },
          { id: "packages" as AdminTab, label: `الباقات والأسعار (${storeData.packages.length})`, icon: Package },
          { id: "portfolio" as AdminTab, label: "معرض الأعمال", icon: Briefcase },
          { id: "faqs" as AdminTab, label: "الأسئلة الشائعة", icon: HelpCircle },
          { id: "settings" as AdminTab, label: "الإعدادات", icon: Settings },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-extrabold transition",
                active
                  ? "staky-gradient-btn text-white"
                  : "bg-white text-staky-slate ring-1 ring-slate-200 hover:text-violet-700"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB: ORDERS ==================== */}
      {tab === "orders" && (
        <div className="glass-card-strong rounded-3xl p-5 sm:p-6">
          <h2 className="text-lg font-extrabold text-staky-ink mb-4">الطلبات الواردة</h2>
          {storeData.orders.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 p-10 text-center text-sm font-semibold text-staky-muted">
              لا توجد طلبات مسجلة بعد. عند إرسال أي زائر لنموذج الطلب سيظهر هنا فوراً.
            </p>
          ) : (
            <div className="space-y-4">
              {storeData.orders.map((ord) => (
                <div
                  key={ord.id}
                  className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-black text-violet-700 me-2" dir="ltr">
                        #{ord.reference}
                      </span>
                      <span className="text-base font-extrabold text-staky-ink">{ord.fullName}</span>
                      {ord.companyName && (
                        <span className="text-xs text-staky-muted ms-2">({ord.companyName})</span>
                      )}
                    </div>
                    <select
                      value={ord.status}
                      onChange={(e) => handleOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-bold ring-1 focus:outline-none",
                        STATUS_LABELS[ord.status].color
                      )}
                    >
                      {Object.entries(STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.ar}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-staky-slate">
                    <p>
                      <strong>الهاتف:</strong> <span dir="ltr">{ord.phone}</span>
                    </p>
                    <p>
                      <strong>الخدمة:</strong> {ord.serviceName}
                    </p>
                    <p>
                      <strong>الباقة:</strong> {ord.packageName}{" "}
                      {ord.pricePendingReview ? (
                        <span className="text-amber-700 font-bold">(بانتظار تسعير اللغة)</span>
                      ) : (
                        <>
                          ({formatNumber(ord.packagePrice)} DH{ord.isStartingFrom ? "+" : ""})
                        </>
                      )}
                    </p>
                    <p>
                      <strong>اللغة/اللهجة:</strong>{" "}
                      {ord.projectLanguagesSelected && ord.projectLanguagesSelected.length > 0
                        ? ord.projectLanguagesSelected
                            .map((l) => `${l.nameAr}${l.variant ? ` (${l.variant})` : ""}`)
                            .join(" + ")
                        : `${ord.projectLanguageName || "—"}${ord.projectLanguageVariant ? ` (${ord.projectLanguageVariant})` : ""}`}
                      {ord.pricingTier ? ` • ${ord.pricingTier.toUpperCase()} (×${ord.pricingMultiplier || 1})` : ""}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-staky-slate bg-slate-50 rounded-xl p-3">
                    {ord.projectDescription}
                  </p>

                  {ord.landingMiniBrief && (
                    <div className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50/40 via-white to-blue-50/30 p-4 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-violet-100 pb-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1 text-[11px] font-extrabold text-white">
                          ملف طلب Landing Mini المستقل
                        </span>
                        <span className="text-[11px] font-bold text-slate-500">
                          اتجاه الصفحة: {ord.landingMiniBrief.languageDirection.toUpperCase()} • الأسلوب:{" "}
                          {ord.landingMiniBrief.designStyle.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/70 space-y-1">
                          <p className="font-black text-violet-700">1. العلامة التجارية</p>
                          <p><strong>الاسم:</strong> {ord.landingMiniBrief.brandName}</p>
                          <p><strong>النشاط:</strong> {ord.landingMiniBrief.businessType}</p>
                          <p className="text-slate-600">{ord.landingMiniBrief.businessSummary}</p>
                          {ord.landingMiniBrief.socialLinks && (
                            <p className="text-[11px] text-blue-700 break-all" dir="ltr">
                              {ord.landingMiniBrief.socialLinks}
                            </p>
                          )}
                        </div>

                        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/70 space-y-1">
                          <p className="font-black text-violet-700">2. المنتج والعرض</p>
                          <p><strong>المنتج:</strong> {ord.landingMiniBrief.productName}</p>
                          <p><strong>السعر:</strong> {ord.landingMiniBrief.productPrice}</p>
                          {ord.landingMiniBrief.hasPromo && (
                            <p className="rounded-lg bg-amber-50 px-2 py-1 text-amber-900 font-bold">
                              عرض ترويجي: {ord.landingMiniBrief.promoPrice} بدلاً من{" "}
                              {ord.landingMiniBrief.originalPrice} ({ord.landingMiniBrief.promoDetails})
                            </p>
                          )}
                          <p className="text-slate-600">{ord.landingMiniBrief.productDescription}</p>
                          {ord.landingMiniBrief.productFeatures.length > 0 && (
                            <ul className="list-disc ps-4 text-slate-700 space-y-0.5 pt-1">
                              {ord.landingMiniBrief.productFeatures.map((f, idx) => (
                                <li key={idx}>{f}</li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200/70 space-y-1.5">
                          <p className="font-black text-violet-700">3. التصميم والتواصل والدومين</p>
                          <div className="flex items-center gap-2">
                            <span><strong>الألوان:</strong></span>
                            <span
                              className="inline-block h-4 w-4 rounded-full ring-1 ring-slate-300"
                              style={{ backgroundColor: ord.landingMiniBrief.primaryColor }}
                              title={ord.landingMiniBrief.primaryColor}
                            />
                            <code className="text-[10px]" dir="ltr">{ord.landingMiniBrief.primaryColor}</code>
                            <span
                              className="inline-block h-4 w-4 rounded-full ring-1 ring-slate-300"
                              style={{ backgroundColor: ord.landingMiniBrief.accentColor }}
                              title={ord.landingMiniBrief.accentColor}
                            />
                            <code className="text-[10px]" dir="ltr">{ord.landingMiniBrief.accentColor}</code>
                          </div>
                          <p>
                            <strong>WhatsApp الطلبات:</strong>{" "}
                            <span dir="ltr">{ord.landingMiniBrief.ordersWhatsappNumber}</span>
                          </p>
                          <p><strong>نص زر الطلب:</strong> {ord.landingMiniBrief.ctaButtonText}</p>
                          <p>
                            <strong>الدومين:</strong>{" "}
                            {ord.landingMiniBrief.ownsDomain && ord.landingMiniBrief.domainName
                              ? ord.landingMiniBrief.domainName
                              : "لا يملك دوميناً (سيشتريه العميل)"}
                          </p>
                          {ord.landingMiniBrief.designNotes && (
                            <p className="text-slate-600">
                              <strong>ملاحظات التصميم:</strong> {ord.landingMiniBrief.designNotes}
                            </p>
                          )}
                        </div>
                      </div>

                      {ord.uploadedAssets && ord.uploadedAssets.length > 0 && (
                        <div className="space-y-2 pt-1">
                          <p className="text-xs font-extrabold text-staky-ink">
                            الملفات والصور المرفوعة ({ord.uploadedAssets.length})
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {ord.uploadedAssets.map((asset) => {
                              const src = asset.previewDataUrl || asset.url;
                              const isImg = asset.mimeType.startsWith("image/");
                              const catLbl =
                                asset.category === "logo"
                                  ? "الشعار"
                                  : asset.category === "product"
                                    ? "صورة منتج"
                                    : asset.category === "design_reference"
                                      ? "مرجع تصميم"
                                      : "ملف إضافي";
                              return (
                                <a
                                  key={asset.id}
                                  href={asset.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group flex items-center gap-2.5 rounded-xl bg-white p-2 ring-1 ring-slate-200 hover:ring-violet-400 transition"
                                >
                                  {isImg ? (
                                    <img
                                      src={src}
                                      alt={asset.name}
                                      className="h-12 w-12 rounded-lg object-cover bg-slate-100"
                                    />
                                  ) : (
                                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-violet-50 text-[10px] font-black text-violet-700">
                                      PDF
                                    </span>
                                  )}
                                  <div className="max-w-[140px] text-start">
                                    <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-700">
                                      {catLbl}
                                    </span>
                                    <p className="truncate text-[11px] font-bold text-staky-ink mt-0.5">
                                      {asset.name}
                                    </p>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB: SERVICES STATUS ==================== */}
      {tab === "services" && (
        <div className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-staky-ink">
                التحكم في حالة الخدمات (Available / Coming Soon)
              </h2>
              <p className="text-xs text-staky-muted mt-1">
                يمكنك تحويل أي خدمة بين متاحة للطلب وقريباً (Coming Soon) فوراً دون حذف باقاتها أو تعديل الكود.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 ring-1 ring-emerald-200">
                متاحة: {storeData.services.filter((s) => !s.isComingSoon).length}
              </span>
              <span className="rounded-full bg-amber-50 text-amber-800 px-3 py-1 ring-1 ring-amber-200">
                Coming Soon: {storeData.services.filter((s) => s.isComingSoon).length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {storeData.services.map((srv) => {
              const pkgCount = storeData.packages.filter((p) => p.serviceId === srv.id).length;
              return (
                <AdminServiceRow
                  key={srv.id}
                  service={srv}
                  packageCount={pkgCount}
                  onSave={(patch) => saveServicePatch(srv.id, patch)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB: LANGUAGES & PRICING TIERS ==================== */}
      {tab === "languages" && (
        <div className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="text-lg font-extrabold text-staky-ink">
              إدارة اللغات واللهجات وأصناف التسعير
            </h2>
            <p className="text-xs text-staky-muted mt-1">
              الصنف الأول (×1) • الصنف الثاني (×2) • الصنف الثالث (×4) — تُحسب تلقائياً من السعر المغربي الأصلي لكل باقة.
            </p>
          </div>

          {/* Add new language form */}
          <form onSubmit={handleAddLanguage} className="rounded-2xl bg-slate-50 p-5 space-y-3 ring-1 ring-slate-200/70">
            <h3 className="text-sm font-extrabold text-staky-ink flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-violet-600" />
              إضافة لغة أو لهجة جديدة
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                required
                value={newLangAr}
                onChange={(e) => setNewLangAr(e.target.value)}
                placeholder="الاسم بالعربية (مثال: الهولندية)"
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              />
              <input
                type="text"
                required
                dir="ltr"
                value={newLangEn}
                onChange={(e) => setNewLangEn(e.target.value)}
                placeholder="English name (e.g., Dutch)"
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              />
              <select
                value={newLangGroup}
                onChange={(e) => setNewLangGroup(e.target.value)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              >
                {LANGUAGE_GROUPS.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label.ar}
                  </option>
                ))}
              </select>
              <select
                value={newLangTier}
                onChange={(e) => setNewLangTier(e.target.value as PricingTierId)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm font-bold ring-1 ring-slate-200"
              >
                <option value="tier1">الصنف الأول (×1)</option>
                <option value="tier2">الصنف الثاني (×2)</option>
                <option value="tier3">الصنف الثالث (×4)</option>
              </select>
              <input
                type="text"
                dir="ltr"
                value={newLangVariants}
                onChange={(e) => setNewLangVariants(e.target.value)}
                placeholder="Variants: US, UK, ..."
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              />
            </div>
            <button type="submit" className="rounded-xl staky-gradient-btn px-5 py-2.5 text-xs font-extrabold text-white">
              إضافة اللغة / اللهجة
            </button>
          </form>

          {/* Suggestions queue */}
          {(storeData.languageSuggestions || []).length > 0 && (
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-amber-900">
                اقتراحات اللغات الجديدة للمراجعة ({storeData.languageSuggestions.filter((s) => s.status === "pending").length} معلقة)
              </h3>
              <div className="space-y-2.5">
                {storeData.languageSuggestions.map((sug) => (
                  <div
                    key={sug.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-white p-3.5 ring-1 ring-amber-200/80"
                  >
                    <div>
                      <p className="text-sm font-extrabold text-staky-ink">{sug.requestedLanguage}</p>
                      <p className="text-[11px] text-staky-muted">
                        {sug.packageName ? `الباقة: ${sug.packageName} • ` : ""}
                        {sug.customerName ? `العميل: ${sug.customerName} • ` : ""}
                        الحالة: {sug.status === "pending" ? "قيد المراجعة" : sug.status === "approved" ? "معتمد" : "مرفوض"}
                      </p>
                    </div>
                    {sug.status === "pending" && (
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSuggestionAction(sug.id, "approved", "tier1", true, "moroccan")}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white"
                        >
                          اعتماد (×1)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSuggestionAction(sug.id, "approved", "tier2", true, "gulf")}
                          className="rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-bold text-white"
                        >
                          اعتماد (×2)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSuggestionAction(sug.id, "approved", "tier3", true, "foreign")}
                          className="rounded-lg bg-violet-600 px-3 py-1.5 text-[11px] font-bold text-white"
                        >
                          اعتماد (×4)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSuggestionAction(sug.id, "dismissed")}
                          className="rounded-lg bg-slate-200 px-3 py-1.5 text-[11px] font-bold text-slate-700"
                        >
                          تجاهل
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-extrabold text-slate-500">
                  <th className="py-3 px-3 text-start">الاسم بالعربية</th>
                  <th className="py-3 px-3 text-start">الاسم بالإنجليزية</th>
                  <th className="py-3 px-3 text-start">التنويعات الإقليمية</th>
                  <th className="py-3 px-3 text-center">الصنف السعري</th>
                  <th className="py-3 px-3 text-center">الطلبات</th>
                  <th className="py-3 px-3 text-center">الحالة</th>
                  <th className="py-3 px-3 text-end">حفظ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(storeData.projectLanguages || []).map((langOpt) => {
                  const orderCount = storeData.orders.filter(
                    (o) =>
                      o.projectLanguageId === langOpt.id ||
                      o.projectLanguagesSelected?.some((s) => s.languageId === langOpt.id)
                  ).length;
                  return (
                    <AdminLanguageRow
                      key={langOpt.id}
                      item={langOpt}
                      orderCount={orderCount}
                      onSave={(patch) => handleSaveLanguage(langOpt.id, patch)}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== TAB: PACKAGES & PRICING ==================== */}
      {tab === "packages" && (
        <div className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-staky-ink">
                إدارة الباقات والأسعار والإتاحة (ديناميكية وقابلة للتعديل)
              </h2>
              <p className="text-xs text-staky-muted">
                يمكنك إظهار أو إخفاء أي باقة بضغطة واحدة دون تعديل الكود، مع حفظ كامل بياناتها في قاعدة البيانات.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 text-emerald-700 px-3 py-1.5 text-xs font-extrabold ring-1 ring-emerald-200">
                الظاهرة للعملاء: {publiclyVisiblePackagesCount}
              </span>
              <span className="rounded-full bg-slate-100 text-slate-700 px-3 py-1.5 text-xs font-extrabold ring-1 ring-slate-200">
                المخفية: {hiddenPackagesCount}
              </span>
              <select
                value={pkgVisibilityFilter}
                onChange={(e) => setPkgVisibilityFilter(e.target.value as "all" | "visible" | "hidden")}
                className="rounded-2xl bg-slate-50 px-3.5 py-2 text-xs font-bold ring-1 ring-slate-200"
              >
                <option value="all">كل الحالات ({storeData.packages.length})</option>
                <option value="visible">الظاهرة للعملاء ({publiclyVisiblePackagesCount})</option>
                <option value="hidden">المخفية ({hiddenPackagesCount})</option>
              </select>
              <select
                value={pkgFilter}
                onChange={(e) => setPkgFilter(e.target.value)}
                className="rounded-2xl bg-slate-50 px-4 py-2 text-xs font-bold ring-1 ring-slate-200"
              >
                <option value="all">جميع الخدمات ({storeData.packages.length})</option>
                {storeData.services.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.number} — {s.shortTitle.ar}{s.isComingSoon ? " (Coming Soon)" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-extrabold text-slate-500">
                  <th className="py-3 px-3 text-start">الباقة</th>
                  <th className="py-3 px-3 text-start">السعر (DH)</th>
                  <th className="py-3 px-3 text-center">ابتداءً من (+)</th>
                  <th className="py-3 px-3 text-center">الأكثر طلباً</th>
                  <th className="py-3 px-3 text-center">الحالة</th>
                  <th className="py-3 px-3 text-end">حفظ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPackages.map((pkg) => (
                  <AdminPackageRow
                    key={pkg.id}
                    pkg={pkg}
                    serviceIsComingSoon={comingSoonServiceIds.has(pkg.serviceId)}
                    onSave={(patch) => savePackagePatch(pkg.id, patch)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== TAB: PORTFOLIO ==================== */}
      {tab === "portfolio" && (
        <div className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-6">
          <form onSubmit={handleAddPortfolio} className="rounded-2xl bg-slate-50 p-5 space-y-3 ring-1 ring-slate-200/70">
            <h3 className="text-sm font-extrabold text-staky-ink flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-violet-600" />
              إضافة نموذج Demo / Concept للمعرض
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={portTitleAr}
                onChange={(e) => setPortTitleAr(e.target.value)}
                placeholder="عنوان المشروع الاستعراضي"
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              />
              <select
                value={portServiceSlug}
                onChange={(e) => setPortServiceSlug(e.target.value)}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              >
                {storeData.services.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.shortTitle.ar}
                  </option>
                ))}
              </select>
              <select
                value={portBadge}
                onChange={(e) => setPortBadge(e.target.value as "Demo" | "Concept")}
                className="rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              >
                <option value="Concept">Concept</option>
                <option value="Demo">Demo</option>
              </select>
            </div>
            <textarea
              rows={2}
              required
              value={portDescAr}
              onChange={(e) => setPortDescAr(e.target.value)}
              placeholder="وصف مختصر للنموذج..."
              className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
            />
            <button type="submit" className="rounded-xl staky-gradient-btn px-5 py-2.5 text-xs font-extrabold text-white">
              إضافة للمعرض
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {storeData.portfolio.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-violet-50 px-2.5 py-0.5 text-[10px] font-bold text-violet-700 mb-1">
                    {item.badge}
                  </span>
                  <h4 className="font-extrabold text-staky-ink text-sm">{item.title.ar}</h4>
                  <p className="text-xs text-staky-slate mt-1">{item.description.ar}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeletePortfolio(item.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB: FAQs ==================== */}
      {tab === "faqs" && (
        <div className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-6">
          <form onSubmit={handleAddFaq} className="rounded-2xl bg-slate-50 p-5 space-y-3 ring-1 ring-slate-200/70">
            <h3 className="text-sm font-extrabold text-staky-ink">إضافة سؤال شائع جديد</h3>
            <input
              type="text"
              required
              value={faqQAr}
              onChange={(e) => setFaqQAr(e.target.value)}
              placeholder="السؤال..."
              className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
            />
            <textarea
              rows={2}
              required
              value={faqAAr}
              onChange={(e) => setFaqAAr(e.target.value)}
              placeholder="الإجابة..."
              className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
            />
            <button type="submit" className="rounded-xl staky-gradient-btn px-5 py-2.5 text-xs font-extrabold text-white">
              إضافة السؤال
            </button>
          </form>

          <div className="space-y-3">
            {storeData.faqs.map((faq) => (
              <div key={faq.id} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200 flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-extrabold text-sm text-staky-ink">{faq.question.ar}</h4>
                  <p className="text-xs text-staky-slate mt-1">{faq.answer.ar}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteFaq(faq.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB: SETTINGS ==================== */}
      {tab === "settings" && (
        <form onSubmit={handleSaveSettings} className="glass-card-strong rounded-3xl p-6 space-y-4 max-w-2xl">
          <h2 className="text-lg font-extrabold text-staky-ink">إعدادات المنصة والتواصل</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">رقم WhatsApp (أرقام فقط)</label>
              <input
                type="text"
                dir="ltr"
                value={storeData.settings.whatsappNumber}
                onChange={(e) =>
                  setStoreData({
                    ...storeData,
                    settings: { ...storeData.settings, whatsappNumber: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">البريد الرسمي</label>
              <input
                type="email"
                dir="ltr"
                value={storeData.settings.email}
                onChange={(e) =>
                  setStoreData({
                    ...storeData,
                    settings: { ...storeData.settings, email: e.target.value },
                  })
                }
                className="w-full rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm ring-1 ring-slate-200"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl staky-gradient-btn px-6 py-3 text-sm font-extrabold text-white"
          >
            <Save className="h-4 w-4" />
            <span>حفظ الإعدادات</span>
          </button>
        </form>
      )}
    </div>
  );
}

function AdminServiceRow({
  service,
  packageCount,
  onSave,
}: {
  service: Service;
  packageCount: number;
  onSave: (patch: Partial<Pick<Service, "isComingSoon" | "comingSoonMessage">>) => Promise<void>;
}) {
  const [isComingSoon, setIsComingSoon] = useState(Boolean(service.isComingSoon));
  const [editingMsg, setEditingMsg] = useState(false);
  const [msgTitleAr, setMsgTitleAr] = useState(
    service.comingSoonMessage?.title?.ar || `${service.name.en} — Coming Soon`
  );
  const [msgBodyAr, setMsgBodyAr] = useState(
    service.comingSoonMessage?.paragraphs?.map((p) => p.ar).join("\n") || ""
  );
  const [msgBodyEn, setMsgBodyEn] = useState(
    service.comingSoonMessage?.paragraphs?.map((p) => p.en).join("\n") || ""
  );
  const [saving, setSaving] = useState(false);

  const toggleStatus = async () => {
    const next = !isComingSoon;
    setIsComingSoon(next);
    setSaving(true);
    await onSave({ isComingSoon: next });
    setSaving(false);
  };

  const handleSaveMessage = async () => {
    setSaving(true);
    const arLines = msgBodyAr
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const enLines = msgBodyEn
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const maxLen = Math.max(arLines.length, enLines.length);
    const paragraphs = Array.from({ length: maxLen }, (_, idx) => ({
      ar: arLines[idx] || enLines[idx] || "",
      en: enLines[idx] || arLines[idx] || "",
    })).filter((p) => p.ar || p.en);

    await onSave({
      isComingSoon,
      comingSoonMessage: {
        title: { ar: msgTitleAr.trim() || `${service.name.en} — Coming Soon`, en: msgTitleAr.trim() || `${service.name.en} — Coming Soon` },
        paragraphs,
      },
    });
    setSaving(false);
    setEditingMsg(false);
  };

  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-4 sm:p-5 ring-1 transition space-y-4",
        isComingSoon ? "ring-amber-200 bg-amber-50/20" : "ring-emerald-200 bg-emerald-50/10"
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span
            className={cn(
              "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-black text-white shadow-sm",
              service.gradient
            )}
          >
            {service.number}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-staky-ink">
                {service.name.ar}
              </h3>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ring-1",
                  isComingSoon
                    ? "bg-amber-50 text-amber-800 ring-amber-300"
                    : "bg-emerald-50 text-emerald-700 ring-emerald-200"
                )}
              >
                {isComingSoon ? "Coming Soon" : "Available"}
              </span>
            </div>
            <p className="text-xs text-staky-muted mt-0.5" dir="ltr">
              {service.name.en} • {packageCount} باقة محفوظة في قاعدة البيانات
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setEditingMsg((v) => !v)}
            className="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 transition"
          >
            {editingMsg ? "إغلاق الرسالة" : "تعديل رسالة Coming Soon"}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={toggleStatus}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-extrabold text-white transition shadow-sm disabled:opacity-60",
              isComingSoon
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-amber-500 hover:bg-amber-600"
            )}
          >
            {saving
              ? "..."
              : isComingSoon
                ? "تحويل إلى Available"
                : "تحويل إلى Coming Soon"}
          </button>
        </div>
      </div>

      {editingMsg && (
        <div className="pt-4 border-t border-slate-200/80 space-y-3">
          <div>
            <label className="block text-xs font-bold text-staky-ink mb-1">
              عنوان الرسالة
            </label>
            <input
              type="text"
              value={msgTitleAr}
              onChange={(e) => setMsgTitleAr(e.target.value)}
              className="w-full rounded-xl bg-white px-3.5 py-2 text-sm ring-1 ring-slate-200"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-staky-ink mb-1">
                فقرات الرسالة بالعربية (فقرة في كل سطر)
              </label>
              <textarea
                rows={4}
                value={msgBodyAr}
                onChange={(e) => setMsgBodyAr(e.target.value)}
                className="w-full rounded-xl bg-white px-3.5 py-2 text-sm ring-1 ring-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-staky-ink mb-1">
                فقرات الرسالة بالإنجليزية (فقرة في كل سطر)
              </label>
              <textarea
                rows={4}
                dir="ltr"
                value={msgBodyEn}
                onChange={(e) => setMsgBodyEn(e.target.value)}
                className="w-full rounded-xl bg-white px-3.5 py-2 text-sm ring-1 ring-slate-200"
              />
            </div>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveMessage}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-extrabold text-white hover:bg-violet-700 transition disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            <span>حفظ الرسالة</span>
          </button>
        </div>
      )}
    </div>
  );
}

function AdminLanguageRow({
  item,
  orderCount,
  onSave,
}: {
  item: ProjectLanguageOption;
  orderCount: number;
  onSave: (patch: Partial<ProjectLanguageOption>) => Promise<void>;
}) {
  const [nameAr, setNameAr] = useState(item.nameAr);
  const [nameEn, setNameEn] = useState(item.nameEn);
  const [tier, setTier] = useState<PricingTierId>(item.tier);
  const [variantsText, setVariantsText] = useState((item.variants || []).join(", "));
  const [isActive, setIsActive] = useState(item.isActive);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const variants = variantsText
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
    await onSave({
      nameAr: nameAr.trim() || item.nameAr,
      nameEn: nameEn.trim() || item.nameEn,
      tier,
      variants,
      isActive,
    });
    setSaving(false);
  };

  return (
    <tr className="hover:bg-slate-50/70">
      <td className="py-2.5 px-3">
        <input
          type="text"
          value={nameAr}
          onChange={(e) => setNameAr(e.target.value)}
          className="w-40 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-bold ring-1 ring-slate-200"
        />
      </td>
      <td className="py-2.5 px-3">
        <input
          type="text"
          dir="ltr"
          value={nameEn}
          onChange={(e) => setNameEn(e.target.value)}
          className="w-40 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-semibold ring-1 ring-slate-200"
        />
      </td>
      <td className="py-2.5 px-3">
        <input
          type="text"
          dir="ltr"
          value={variantsText}
          onChange={(e) => setVariantsText(e.target.value)}
          placeholder="US, UK, ..."
          className="w-44 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs ring-1 ring-slate-200"
        />
      </td>
      <td className="py-2.5 px-3 text-center">
        <select
          value={tier}
          onChange={(e) => setTier(e.target.value as PricingTierId)}
          className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-bold ring-1 ring-slate-200"
        >
          <option value="tier1">×1 (أول)</option>
          <option value="tier2">×2 (ثانٍ)</option>
          <option value="tier3">×4 (ثالث)</option>
        </select>
      </td>
      <td className="py-2.5 px-3 text-center">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-violet-50 px-2 text-xs font-black text-violet-700">
          {orderCount}
        </span>
      </td>
      <td className="py-2.5 px-3 text-center">
        <button
          type="button"
          onClick={() => setIsActive((v) => !v)}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold",
            isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
          )}
        >
          {isActive ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>{isActive ? "مفعّلة" : "معطّلة"}</span>
        </button>
      </td>
      <td className="py-2.5 px-3 text-end">
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-700 transition disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? "..." : "حفظ"}</span>
        </button>
      </td>
    </tr>
  );
}

function AdminPackageRow({
  pkg,
  serviceIsComingSoon,
  onSave,
}: {
  pkg: PackageItem;
  serviceIsComingSoon: boolean;
  onSave: (patch: Partial<PackageItem>) => Promise<void>;
}) {
  const [price, setPrice] = useState(pkg.price);
  const [isStartingFrom, setIsStartingFrom] = useState(pkg.isStartingFrom);
  const [isPopular, setIsPopular] = useState(Boolean(pkg.isPopular));
  const [isVisible, setIsVisible] = useState(pkg.isVisible);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setPrice(pkg.price);
    setIsStartingFrom(pkg.isStartingFrom);
    setIsPopular(Boolean(pkg.isPopular));
    setIsVisible(pkg.isVisible);
  }, [pkg.price, pkg.isStartingFrom, pkg.isPopular, pkg.isVisible]);

  const handleToggleVisibility = async () => {
    const next = !isVisible;
    setIsVisible(next);
    setSaving(true);
    await onSave({ isVisible: next });
    setSaving(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave({ price: Number(price) || 0, isStartingFrom, isPopular, isVisible });
    setSaving(false);
  };

  return (
    <tr className="hover:bg-slate-50/70">
      <td className="py-3 px-3">
        <p className="font-extrabold text-staky-ink">{pkg.name}</p>
        <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
          <span className="text-[10px] font-mono text-slate-400" dir="ltr">{pkg.id}</span>
          {pkg.isProposedPrice && (
            <span className="text-[10px] font-bold text-amber-600">• سعر أولي مقترح</span>
          )}
          {serviceIsComingSoon && (
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
              خدمة Coming Soon
            </span>
          )}
        </div>
      </td>
      <td className="py-3 px-3">
        <input
          type="number"
          dir="ltr"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-28 rounded-xl bg-slate-50 px-3 py-1.5 text-sm font-bold ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </td>
      <td className="py-3 px-3 text-center">
        <input
          type="checkbox"
          checked={isStartingFrom}
          onChange={(e) => setIsStartingFrom(e.target.checked)}
          className="h-4 w-4 accent-violet-600"
        />
      </td>
      <td className="py-3 px-3 text-center">
        <input
          type="checkbox"
          checked={isPopular}
          onChange={(e) => setIsPopular(e.target.checked)}
          className="h-4 w-4 accent-pink-500"
        />
      </td>
      <td className="py-3 px-3 text-center">
        <button
          type="button"
          disabled={saving}
          onClick={handleToggleVisibility}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition disabled:opacity-50",
            isVisible && !serviceIsComingSoon
              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
              : isVisible && serviceIsComingSoon
                ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
          )}
        >
          {isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>{isVisible ? "متاحة" : "مخفية"}</span>
        </button>
      </td>
      <td className="py-3 px-3 text-end">
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-violet-700 transition disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? "..." : "حفظ"}</span>
        </button>
      </td>
    </tr>
  );
}
