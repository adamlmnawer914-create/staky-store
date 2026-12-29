"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PackageCard } from "@/components/ui/PackageCard";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function PackagesExplorerClient() {
  const { lang, store } = useApp();
  const [selectedService, setSelectedService] = useState<string>("all");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"order" | "price_asc" | "price_desc">("order");

  const activeService = store.services.find((s) => s.slug === selectedService);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = store.packages.filter((p) => {
      if (selectedService !== "all" && p.serviceSlug !== selectedService) return false;
      if (selectedGroup !== "all" && p.groupId !== selectedGroup) return false;
      if (q) {
        const hay = `${p.name} ${p.tagline.ar} ${p.tagline.en} ${p.features.map((f) => f.ar + " " + f.en).join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (sortBy === "price_asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [store.packages, selectedService, selectedGroup, search, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
      <SectionHeader
        badge={lang === "ar" ? "دليل الباقات الكامل" : "Complete Package Catalog"}
        title={
          lang === "ar" ? (
            <>
              تصفح وقارن جميع <span className="staky-gradient-text">الباقات الـ {store.packages.length}</span>
            </>
          ) : (
            <>
              Explore All <span className="staky-gradient-text">{store.packages.length} Packages</span>
            </>
          )
        }
        subtitle={
          lang === "ar"
            ? "صفِّ الباقات حسب الخدمة أو المجموعة أو السعر، وافتح أي باقة للاطلاع على التفاصيل الكاملة وطلبها مباشرة."
            : "Filter by service, group, search keyword, or price. Open any package for full details and direct ordering."
        }
      />

      {/* Filter Toolbar */}
      <div className="glass-card-strong rounded-3xl p-4 sm:p-5 mb-10 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 -translate-y-1/2 start-4 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === "ar"
                  ? "ابحث باسم الباقة أو الميزة (مثال: Store، AI، Landing...)"
                  : "Search by package name or feature (e.g., Store, AI, Landing...)"
              }
              className="w-full rounded-2xl bg-slate-50 py-3 ps-11 pe-4 text-sm font-medium text-staky-ink ring-1 ring-slate-200/70 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-violet-600 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-staky-ink ring-1 ring-slate-200/70 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              <option value="order">{lang === "ar" ? "الترتيب الافتراضي" : "Default Order"}</option>
              <option value="price_asc">{lang === "ar" ? "السعر: من الأقل إلى الأعلى" : "Price: Low to High"}</option>
              <option value="price_desc">{lang === "ar" ? "السعر: من الأعلى إلى الأقل" : "Price: High to Low"}</option>
            </select>
          </div>
        </div>

        {/* Service chips */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedService("all");
              setSelectedGroup("all");
            }}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-extrabold transition",
              selectedService === "all"
                ? "staky-gradient-btn text-white"
                : "bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-violet-700"
            )}
          >
            {lang === "ar" ? `الكل (${store.packages.length})` : `All (${store.packages.length})`}
          </button>
          {store.services.map((srv) => {
            const count = store.packages.filter((p) => p.serviceId === srv.id).length;
            const active = selectedService === srv.slug;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => {
                  setSelectedService(srv.slug);
                  setSelectedGroup("all");
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-extrabold transition",
                  active
                    ? "staky-gradient-btn text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                )}
              >
                {srv.number} · {srv.shortTitle[lang]} ({count})
              </button>
            );
          })}
        </div>

        {/* Sub-group filter when Web Design & Development is selected */}
        {activeService && activeService.groups.length > 1 && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setSelectedGroup("all")}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                selectedGroup === "all"
                  ? "bg-violet-600 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200"
              )}
            >
              {lang === "ar" ? "كل المجموعات" : "All Groups"}
            </button>
            {activeService.groups.map((grp) => (
              <button
                key={grp.id}
                type="button"
                onClick={() => setSelectedGroup(grp.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                  selectedGroup === grp.id
                    ? "bg-violet-600 text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200"
                )}
              >
                {grp.label[lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="text-xs font-bold text-staky-muted mb-5">
        {lang === "ar"
          ? `تم العثور على ${filtered.length} باقة`
          : `Showing ${filtered.length} packages`}
      </p>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <p className="text-lg font-extrabold text-staky-ink">
            {lang === "ar" ? "لا توجد باقات مطابقة للبحث" : "No matching packages found"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => {
            const srv = store.services.find((s) => s.id === pkg.serviceId);
            return (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                serviceName={srv?.shortTitle[lang]}
                gradient={srv?.gradient}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
