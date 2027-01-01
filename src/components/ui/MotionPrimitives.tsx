"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Zero-CLS, zero-hydration-blocking container.
 * Renders visible content immediately in SSR HTML for optimal LCP and instant first-click hit targets.
 */
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
}: {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl mb-12",
        align === "center" ? "mx-auto text-center" : "text-start",
        className
      )}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs font-bold tracking-wide text-violet-700 mb-4">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-orange-400" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.2] tracking-tight text-staky-ink">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-staky-slate leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
