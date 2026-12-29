"use client";

import type { PortfolioItem } from "@/types/store";
import { Sparkles, ShoppingBag, Smartphone, BarChart3, Palette, Layers } from "lucide-react";

/**
 * Clean minimalist colorful explainer mockups for Demo / Concept portfolio items.
 */
export function PortfolioVisual({ item }: { item: PortfolioItem }) {
  return (
    <div
      className={`relative h-52 w-full overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} p-5 flex items-center justify-center`}
    >
      {/* Decorative soft bubbles */}
      <div className="absolute -top-8 -end-8 h-28 w-28 rounded-full bg-white/20 blur-xl" />
      <div className="absolute -bottom-8 -start-8 h-28 w-28 rounded-full bg-white/20 blur-xl" />

      {/* Glass mockup frame */}
      <div className="relative z-10 w-full max-w-[260px] rounded-2xl bg-white/88 backdrop-blur-md p-3.5 shadow-xl ring-1 ring-white/80">
        {item.visualType === "ecommerce" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="h-2 w-16 rounded-full bg-pink-200" />
              <ShoppingBag className="h-4 w-4 text-pink-500" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-gradient-to-br from-pink-50 to-orange-50 p-2 h-16 flex flex-col justify-between">
                <div className="h-6 w-6 rounded-lg bg-pink-400/80" />
                <div className="h-1.5 w-12 rounded-full bg-pink-200" />
              </div>
              <div className="rounded-xl bg-gradient-to-br from-violet-50 to-pink-50 p-2 h-16 flex flex-col justify-between">
                <div className="h-6 w-6 rounded-lg bg-orange-400/80" />
                <div className="h-1.5 w-10 rounded-full bg-orange-200" />
              </div>
            </div>
            <div className="h-5 w-full rounded-lg bg-gradient-to-r from-pink-500 to-orange-400 opacity-90" />
          </div>
        )}

        {item.visualType === "landing" && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-xl bg-gradient-to-r from-violet-50 via-blue-50 to-cyan-50 p-3 space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-violet-400/80" />
              <div className="h-2 w-1/2 rounded-full bg-blue-300/70" />
              <div className="flex gap-2 pt-1">
                <div className="h-5 w-16 rounded-full bg-gradient-to-r from-violet-600 to-blue-500" />
                <div className="h-5 w-12 rounded-full bg-white ring-1 ring-slate-200" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-6 rounded-lg bg-slate-100" />
              <div className="h-6 rounded-lg bg-slate-100" />
              <div className="h-6 rounded-lg bg-slate-100" />
            </div>
          </div>
        )}

        {item.visualType === "mobile" && (
          <div className="mx-auto w-28 rounded-2xl bg-slate-900 p-1.5 shadow-lg">
            <div className="rounded-xl bg-white p-2 space-y-2">
              <div className="flex justify-between items-center">
                <span className="h-1.5 w-8 rounded-full bg-blue-200" />
                <Smartphone className="h-3 w-3 text-blue-500" />
              </div>
              <div className="h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400" />
              <div className="space-y-1">
                <div className="h-2 w-full rounded bg-slate-100" />
                <div className="h-2 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="h-4 w-full rounded-full bg-blue-600" />
            </div>
          </div>
        )}

        {item.visualType === "system" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="h-2 w-20 rounded-full bg-emerald-200" />
              <BarChart3 className="h-4 w-4 text-teal-600" />
            </div>
            <div className="flex items-end gap-1.5 h-16 px-1">
              {[42, 68, 52, 86, 60, 96].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-500 to-cyan-400"
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-4 rounded bg-emerald-50" />
              <div className="h-4 rounded bg-blue-50" />
            </div>
          </div>
        )}

        {item.visualType === "ai" && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="h-2 w-24 rounded-full bg-purple-200" />
            </div>
            <div className="rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-600 w-4/5">
              "How much is Store Business?"
            </div>
            <div className="ms-auto rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3 py-2 text-[10px] font-bold text-white w-5/6">
              3,500 DH — ready in 7–10 days ✨
            </div>
          </div>
        )}

        {(item.visualType === "branding" || item.visualType === "uiux" || item.visualType === "motion") && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="h-2 w-16 rounded-full bg-orange-200" />
              {item.visualType === "branding" ? (
                <Palette className="h-4 w-4 text-orange-500" />
              ) : (
                <Layers className="h-4 w-4 text-violet-500" />
              )}
            </div>
            <div className="flex gap-2">
              <span className="h-10 flex-1 rounded-xl bg-violet-600" />
              <span className="h-10 flex-1 rounded-xl bg-pink-500" />
              <span className="h-10 flex-1 rounded-xl bg-orange-400" />
              <span className="h-10 flex-1 rounded-xl bg-amber-300" />
            </div>
            <div className="h-2.5 w-2/3 rounded-full bg-slate-200" />
          </div>
        )}
      </div>

      {/* Explicit Demo / Concept badge */}
      <span className="absolute top-3 start-3 z-20 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-staky-ink shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
        {item.badge}
      </span>
    </div>
  );
}
