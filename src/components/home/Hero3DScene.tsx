"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Smartphone, Sparkles, Palette, Layers, TrendingUp } from "lucide-react";

/**
 * Lightweight, buttery-smooth 3D Glassmorphism orbital scene inspired by the STAKY brand palette.
 * Pure CSS 3D depth + GPU-composited Framer Motion transforms (zero heavy WebGL blocking!).
 */
export function Hero3DScene() {
  return (
    <div className="relative mx-auto flex h-[380px] sm:h-[460px] lg:h-[520px] w-full max-w-[540px] items-center justify-center select-none">
      {/* Soft luminous ambient glow orbs */}
      <div className="pointer-events-none absolute -top-6 end-4 h-56 w-56 rounded-full bg-violet-400/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute bottom-4 start-2 h-60 w-60 rounded-full bg-pink-400/22 blur-3xl animate-float-medium" />
      <div className="pointer-events-none absolute top-1/3 start-1/4 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 end-10 h-44 w-44 rounded-full bg-amber-300/28 blur-3xl" />

      {/* Outer tilted orbital rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-[310px] w-[310px] sm:h-[380px] sm:w-[380px] rounded-full border border-dashed border-violet-300/60"
      >
        <span className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-400/50" />
        <span className="absolute bottom-6 -end-1 h-4 w-4 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 shadow-lg shadow-pink-400/50" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute h-[240px] w-[240px] sm:h-[295px] sm:w-[295px] rounded-full border border-blue-200/70"
      >
        <span className="absolute top-1/2 -start-2 h-4 w-4 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-lg shadow-orange-400/40" />
      </motion.div>

      {/* Center 3D Glass Core Card showcasing the official STAKY stacked logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ rotateY: 6, rotateX: -4, scale: 1.02 }}
        style={{ transformPerspective: 1000 }}
        className="relative z-10 w-[235px] sm:w-[275px] rounded-[2.2rem] bg-white/88 backdrop-blur-2xl p-6 shadow-[0_32px_70px_-18px_rgba(124,58,237,0.28),0_12px_30px_-10px_rgba(236,72,153,0.16)] ring-1 ring-white/95 border border-violet-100/80"
      >
        <div className="relative overflow-hidden rounded-[1.5rem] bg-white p-3 ring-1 ring-slate-100 shadow-inner">
          <img
            src="/images/staky-logo-stacked.jpg"
            alt="STAKY Official Logo"
            className="mx-auto h-40 sm:h-48 w-auto object-contain"
          />
        </div>
        <div className="mt-4 flex items-center justify-between px-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-violet-600">
              STAKY STORE
            </p>
            <p className="text-xs font-semibold text-slate-500">
              8 Services • 69 Packages
            </p>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-pink-500 to-orange-400 text-white shadow-md">
            <Sparkles className="h-4 w-4" />
          </span>
        </div>
      </motion.div>

      {/* Floating 3D Glass Badges around the center */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.25 },
          y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-6 start-1 sm:start-3 z-20 glass-card-strong rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-white shadow-sm">
          <Globe className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-extrabold text-staky-ink">Web & Stores</p>
          <p className="text-[10px] font-medium text-slate-500">22 Packages</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.35 },
          y: { duration: 6.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-14 end-1 sm:end-0 z-20 glass-card-strong rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white shadow-sm">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-extrabold text-staky-ink">AI & Automation</p>
          <p className="text-[10px] font-medium text-slate-500">Smart Agents</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.45 },
          y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 start-2 sm:start-6 z-20 glass-card-strong rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-orange-400 text-white shadow-sm">
          <Palette className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-extrabold text-staky-ink">Branding & 3D</p>
          <p className="text-[10px] font-medium text-slate-500">Motion Craft</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, 9, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.55 },
          y: { duration: 6.6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-10 end-2 sm:end-4 z-20 glass-card-strong rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-sm">
          <Smartphone className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-extrabold text-staky-ink">iOS & Android</p>
          <p className="text-[10px] font-medium text-slate-500">Apps & Systems</p>
        </div>
      </motion.div>

      {/* Subtle mini floating icon pills */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute top-2 end-1/3 h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-lg"
      >
        <Layers className="h-5 w-5" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute bottom-2 start-1/3 h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-white shadow-lg"
      >
        <TrendingUp className="h-5 w-5" />
      </motion.div>
    </div>
  );
}
