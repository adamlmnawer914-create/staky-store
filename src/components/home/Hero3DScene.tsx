"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Smartphone, Sparkles, Palette, Layers, TrendingUp } from "lucide-react";

/**
 * Silky 60fps 3D Glassmorphism orbital scene optimized for BOTH desktop and mobile phones.
 * Uses GPU-only transforms and disables expensive large blurs on small viewports.
 */
import { useApp } from "@/components/providers/AppProvider";

export function Hero3DScene() {
  const { store } = useApp();
  const serviceCount = store.services.length;
  const packageCount = store.packages.filter((p) => p.isVisible).length;
  const webPackageCount = store.packages.filter(
    (p) => p.isVisible && p.serviceSlug === "web-design-development"
  ).length;
  return (
    <div className="relative mx-auto flex h-[320px] sm:h-[440px] lg:h-[500px] w-full max-w-[520px] items-center justify-center select-none overflow-visible">
      {/* Ambient glows — desktop only to eliminate mobile GPU lag */}
      <div className="hidden md:block pointer-events-none absolute -top-6 end-4 h-52 w-52 rounded-full bg-violet-400/20 blur-3xl" />
      <div className="hidden md:block pointer-events-none absolute bottom-4 start-2 h-52 w-52 rounded-full bg-pink-400/18 blur-3xl" />
      <div className="hidden md:block pointer-events-none absolute bottom-12 end-10 h-40 w-40 rounded-full bg-amber-300/22 blur-3xl" />

      {/* Lightweight orbital rings (pure transform rotation) */}
      <div className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[360px] sm:w-[360px] rounded-full border border-dashed border-violet-300/60 md:animate-orbit-slow">
        <span className="absolute -top-2 left-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow-md" />
        <span className="absolute bottom-5 -end-1 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 shadow-md" />
      </div>

      <div className="pointer-events-none absolute h-[195px] w-[195px] sm:h-[280px] sm:w-[280px] rounded-full border border-blue-200/70">
        <span className="absolute top-1/2 -start-2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-md" />
      </div>

      {/* Center Core Card with Official STAKY Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[195px] sm:w-[265px] rounded-[1.8rem] sm:rounded-[2.2rem] bg-white p-4 sm:p-6 shadow-[0_24px_56px_-18px_rgba(109,40,217,0.22)] border border-violet-100"
      >
        <div className="overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem] bg-white p-2 sm:p-3 border border-slate-100">
          <img
            src="/images/staky-logo-stacked.jpg"
            alt="STAKY STORE Official Logo"
            className="mx-auto h-28 sm:h-44 w-auto object-contain"
          />
        </div>
        <div className="mt-3 flex items-center justify-between px-0.5">
          <div>
            <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-violet-700">
              STAKY STORE
            </p>
            <p className="text-[9px] sm:text-[11px] font-semibold text-slate-500">
              {serviceCount} Services • {packageCount} Packages
            </p>
          </div>
          <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-pink-500 to-orange-400 text-white shadow-sm">
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </span>
        </div>
      </motion.div>

      {/* Clean floating badges — compact on phones, airy on desktop */}
      <div className="absolute top-3 start-1 sm:top-8 sm:start-2 z-20 glass-card-strong rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2">
        <span className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shrink-0">
          <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <div>
          <p className="text-[10px] sm:text-xs font-extrabold text-staky-ink leading-tight">Web & Stores</p>
          <p className="text-[9px] sm:text-[10px] font-medium text-slate-500">{webPackageCount} Packages</p>
        </div>
      </div>

      <div className="absolute top-10 end-1 sm:top-14 sm:end-0 z-20 glass-card-strong rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2">
        <span className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white shrink-0">
          <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <div>
          <p className="text-[10px] sm:text-xs font-extrabold text-staky-ink leading-tight">AI & Auto</p>
          <p className="text-[9px] sm:text-[10px] font-medium text-slate-500">Smart Agents</p>
        </div>
      </div>

      <div className="absolute bottom-4 start-1 sm:bottom-8 sm:start-4 z-20 glass-card-strong rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2">
        <span className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-orange-400 text-white shrink-0">
          <Palette className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <div>
          <p className="text-[10px] sm:text-xs font-extrabold text-staky-ink leading-tight">Brand & 3D</p>
          <p className="text-[9px] sm:text-[10px] font-medium text-slate-500">Motion Craft</p>
        </div>
      </div>

      <div className="absolute bottom-5 end-1 sm:bottom-10 sm:end-3 z-20 glass-card-strong rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex items-center gap-2">
        <span className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shrink-0">
          <Smartphone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <div>
          <p className="text-[10px] sm:text-xs font-extrabold text-staky-ink leading-tight">Apps</p>
          <p className="text-[9px] sm:text-[10px] font-medium text-slate-500">iOS & Android</p>
        </div>
      </div>

      {/* Accent mini icons on desktop */}
      <div className="hidden md:flex absolute top-2 end-1/3 h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-md">
        <Layers className="h-5 w-5" />
      </div>
      <div className="hidden md:flex absolute bottom-2 start-1/3 h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-white shadow-md">
        <TrendingUp className="h-5 w-5" />
      </div>
    </div>
  );
}
