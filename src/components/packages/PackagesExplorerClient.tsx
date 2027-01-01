"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, ArrowUpLeft } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { PackageCard } from "@/components/ui/PackageCard";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function PackagesExplorerClient() {
  const { lang, store } = useApp();
  const [selectedService, setSelectedService] = useState<string>("all");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"order" | "price_asc" | "price_desc">("order");

  const comingSoonIds = useMemo(
    () => new Set(store.services.filter((s) => s.isComingSoon).map((s) => s.id)),
    [store.services]
  );

  const visiblePackages = useMemo(
    () => store.packages.filter((p) => p.isVisible && !comingSoonIds.has(p.serviceId)),
    [store.packages, comingSoonIds]
  );

  const activeService = store.services.find((s) => s.slug === selectedService && !s.isComingSoon);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = visiblePackages.filter((p) => {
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
  }, [visiblePackages, selectedService, selectedGroup, search, sortBy]);

  const shouldGroupByService = selectedService === "all" && sortBy === "order";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
      <SectionHeader
        badge={lang === "ar" ? "دليل الباقات الكامل" : "Complete Package Catalog"}
        title={
          lang === "ar" ? (
            <>
              تصفح وقارن جميع <span className="staky-gradient-text">{visiblePackages.length}</span> باقة متاحة
            </>
          ) : (
            <>
              Explore All <span className="staky-gradient-text">{visiblePackages.length}</span> Available Packages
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
              <option value="order">{lang === "ar" ? "الترتيب الافتراضي (حسب الخدمة)" : "Default Order (By Service)"}</option>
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
            {lang === "ar" ? `الكل (${visiblePackages.length})` : `All (${visiblePackages.length})`}
          </button>
          {store.services.filter((srv) => !srv.isComingSoon).map((srv) => {
            const count = visiblePackages.filter((p) => p.serviceId === srv.id).length;
            if (count === 0) return null;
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
            {activeService.groups.map((grp) => {
              const grpCount = visiblePackages.filter((p) => p.groupId === grp.id).length;
              if (grpCount === 0) return null;
              return (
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
                  {grp.label[lang]} ({grpCount})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="text-xs font-bold text-staky-muted mb-6">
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
      ) : shouldGroupByService ? (
        <div className="space-y-16">
          {store.services.filter((srv) => !srv.isComingSoon).map((srv, sIdx) => {
            const srvPackages = filtered.filter((p) => p.serviceId === srv.id);
            if (srvPackages.length === 0) return null;

            return (
              <section
                key={srv.id}
                id={`service-${srv.slug}`}
                className={cn("scroll-mt-24", sIdx > 0 && "cv-section")}
              >
                {/* Stylish Service Section Divider */}
                <div className="relative mb-8">
                  <div className="glass-card-strong rounded-3xl p-5 sm:p-6 overflow-hidden">
                    <div
                      className={cn(
                        "absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r",
                        srv.gradient
                      )}
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-4 min-w-0">
                        <div
                          className={cn(
                            "flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                            srv.gradient
                          )}
                        >
                          <DynamicIcon name={srv.icon} className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={cn(
                                "inline-flex items-center rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[11px] font-black text-white shadow-sm",
                                srv.gradient
                              )}
                            >
                              {srv.number}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                              {srvPackages.length}{" "}
                              {lang === "ar" ? "باقة" : "Packages"}
                              {srv.isMonthly ? (lang === "ar" ? " شهرية" : " /mo") : ""}
                            </span>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-black text-staky-ink truncate">
                            {srv.name[lang]}
                          </h2>
                          <p className="mt-1 text-xs sm:text-sm text-staky-slate line-clamp-2">
                            {srv.tagline[lang]}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/services/${srv.slug}`}
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-violet-700 transition"
                      >
                        <span>{lang === "ar" ? "شرح الخدمة بالكامل" : "Service Details"}</span>
                        <ArrowUpLeft className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Sub-groups inside a service (e.g. Landing Pages vs E-commerce) */}
                {srv.groups.length > 1 ? (
                  <div className="space-y-10">
                    {srv.groups.map((grp, gIdx) => {
                      const grpPackages = srvPackages.filter((p) => p.groupId === grp.id);
                      if (grpPackages.length === 0) return null;
                      const letter = String.fromCharCode(65 + gIdx); // A, B
                      return (
                        <div key={grp.id}>
                          <div className="flex items-center gap-3 mb-5">
                            <span
                              className={cn(
                                "inline-flex items-center rounded-full bg-gradient-to-r px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm",
                                srv.gradient
                              )}
                            >
                              {letter} · {grp.label[lang]}
                            </span>
                            <div className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
                            <span className="text-xs font-bold text-slate-500 shrink-0">
                              {grpPackages.length} {lang === "ar" ? "باقة" : "Packages"}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {grpPackages.map((pkg) => (
                              <PackageCard
                                key={pkg.id}
                                pkg={pkg}
                                serviceName={grp.shortLabel[lang]}
                                gradient={srv.gradient}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {srvPackages.map((pkg) => (
                      <PackageCard
                        key={pkg.id}
                        pkg={pkg}
                        serviceName={srv.shortTitle[lang]}
                        gradient={srv.gradient}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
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
