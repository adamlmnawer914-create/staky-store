"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Globe, ArrowUpLeft, ChevronDown } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { cn } from "@/lib/utils";

export function Header() {
  const { lang, toggleLang, store } = useApp();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/", label: lang === "ar" ? "الرئيسية" : "Home" },
    { href: "/packages", label: lang === "ar" ? "الباقات" : "Packages" },
    { href: "/#portfolio", label: lang === "ar" ? "أعمالنا" : "Portfolio" },
    { href: "/#why-staky", label: lang === "ar" ? "من نحن" : "About" },
    { href: "/order", label: lang === "ar" ? "اطلب مشروعك" : "Start Project" },
    { href: "/#contact", label: lang === "ar" ? "التواصل" : "Contact" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/88 backdrop-blur-xl border-b border-slate-200/70 shadow-sm"
          : "bg-white/65 backdrop-blur-md border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Original STAKY Logo — untouched */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group min-w-0">
          <div className="flex items-center rounded-2xl bg-white px-2 py-1 shadow-sm ring-1 ring-slate-100 transition-transform duration-200 group-hover:scale-[1.02]">
            <img
              src="/images/staky-logo-horizontal.jpg"
              alt="STAKY STORE — Make Ideas Move."
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </div>
          <span className="hidden sm:inline-flex items-center rounded-full bg-violet-50 px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold tracking-wider text-violet-700 border border-violet-200/70 whitespace-nowrap">
            STAKY STORE
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/80 p-1.5 ring-1 ring-slate-200/60 shadow-sm backdrop-blur-md">
          <Link
            href="/"
            className={cn(
              "rounded-full px-3.5 py-2 text-sm font-semibold transition-all",
              pathname === "/"
                ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm"
                : "text-staky-slate hover:text-staky-ink hover:bg-slate-100/80"
            )}
          >
            {lang === "ar" ? "الرئيسية" : "Home"}
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-all",
                pathname.startsWith("/services")
                  ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm"
                  : "text-staky-slate hover:text-staky-ink hover:bg-slate-100/80"
              )}
            >
              {lang === "ar" ? "الخدمات" : "Services"}
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", servicesOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full start-1/2 -translate-x-1/2 pt-3 w-[560px]"
                >
                  <div className="glass-card-strong rounded-3xl p-4 grid grid-cols-2 gap-2">
                    {store.services.map((srv) => (
                      <Link
                        key={srv.id}
                        href={`/services/${srv.slug}`}
                        className="flex items-start gap-3 rounded-2xl p-2.5 transition-all hover:bg-slate-50/90 group"
                      >
                        <div
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-105",
                            srv.gradient
                          )}
                        >
                          <DynamicIcon name={srv.icon} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-slate-400">{srv.number}</span>
                            <p className="text-sm font-bold text-staky-ink truncate">
                              {srv.shortTitle[lang]}
                            </p>
                            {srv.isComingSoon && (
                              <span className="shrink-0 rounded-full bg-amber-50 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-700 border border-amber-200">
                                Soon
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-staky-muted line-clamp-1 mt-0.5">
                            {srv.tagline[lang]}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navItems.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-semibold transition-all",
                pathname === item.href
                  ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm"
                  : "text-staky-slate hover:text-staky-ink hover:bg-slate-100/80"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-staky-ink ring-1 ring-slate-200/80 shadow-sm hover:bg-slate-50 transition"
          >
            <Globe className="h-3.5 w-3.5 text-violet-600" />
            <span>{lang === "ar" ? "EN" : "عربي"}</span>
          </button>

          <Link
            href="/order"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full staky-gradient-btn px-4 py-2 text-sm font-bold text-white"
          >
            <span>{lang === "ar" ? "ابدأ مشروعك" : "Start Project"}</span>
            <ArrowUpLeft className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-slate-200 shadow-sm"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-slate-200/70 bg-white/96 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-staky-ink hover:bg-violet-50 hover:text-violet-700 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 mb-2.5 px-1">
                  {lang === "ar" ? "الخدمات الثماني" : "Our 8 Services"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {store.services.map((srv) => (
                    <Link
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      className="flex items-center gap-3 rounded-2xl p-2.5 bg-white ring-1 ring-slate-100 shadow-sm"
                    >
                      <div
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white shrink-0",
                          srv.gradient
                        )}
                      >
                        <DynamicIcon name={srv.icon} className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-semibold text-staky-ink truncate">
                        {srv.number} — {srv.shortTitle[lang]}
                      </span>
                      {srv.isComingSoon && (
                        <span className="ms-auto shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-700 border border-amber-200">
                          Soon
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
