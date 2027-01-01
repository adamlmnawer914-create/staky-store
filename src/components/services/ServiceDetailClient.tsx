"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";
import { WebDevShowcase } from "@/components/services/WebDevShowcase";
import { MobileAppShowcase } from "@/components/services/MobileAppShowcase";
import { SoftwareShowcase } from "@/components/services/SoftwareShowcase";
import { AiAutomationShowcase } from "@/components/services/AiAutomationShowcase";
import { BrandingShowcase } from "@/components/services/BrandingShowcase";
import { UiUxShowcase } from "@/components/services/UiUxShowcase";
import { MotionShowcase } from "@/components/services/MotionShowcase";
import { MarketingShowcase } from "@/components/services/MarketingShowcase";

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { lang, store } = useApp();
  const service = store.services.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-staky-ink">
          {lang === "ar" ? "الخدمة غير موجودة" : "Service not found"}
        </h1>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full staky-gradient-btn px-6 py-3 text-sm font-bold text-white"
        >
          {lang === "ar" ? "العودة للرئيسية" : "Back Home"}
        </Link>
      </div>
    );
  }

  const servicePackages = service.isComingSoon
    ? []
    : store.packages.filter((p) => p.serviceId === service.id && p.isVisible);

  const renderShowcase = () => {
    switch (service.slug) {
      case "web-design-development":
        return <WebDevShowcase service={service} packages={servicePackages} />;
      case "mobile-app-development":
        return <MobileAppShowcase service={service} packages={servicePackages} />;
      case "software-systems":
        return <SoftwareShowcase service={service} packages={servicePackages} />;
      case "ai-automation":
        return <AiAutomationShowcase service={service} packages={servicePackages} />;
      case "branding-visual-identity":
        return <BrandingShowcase service={service} packages={servicePackages} />;
      case "ui-ux-product-design":
        return <UiUxShowcase service={service} packages={servicePackages} />;
      case "motion-graphics-video":
        return <MotionShowcase service={service} packages={servicePackages} />;
      case "digital-marketing":
        return <MarketingShowcase service={service} packages={servicePackages} />;
      default:
        return <WebDevShowcase service={service} packages={servicePackages} />;
    }
  };

  return (
    <div className="pb-16">
      {renderShowcase()}

      {/* ==================== SERVICE FAQs ==================== */}
      {service.faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <SectionHeader
            badge={lang === "ar" ? "أسئلة شائعة حول الخدمة" : "Service FAQ"}
            title={lang === "ar" ? "استفسارات متكررة" : "Frequently Asked Questions"}
          />
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="glass-card-strong rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-staky-ink">
                      {faq.question[lang]}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-violet-600 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 pt-2 text-sm text-staky-slate leading-relaxed border-t border-slate-100">
                          {faq.answer[lang]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
