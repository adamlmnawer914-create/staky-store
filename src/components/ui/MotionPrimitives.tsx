"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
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
    <Reveal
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
    </Reveal>
  );
}
