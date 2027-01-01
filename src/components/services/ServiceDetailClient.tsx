"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const WebDevShowcase = dynamic(() =>
  import("@/components/services/WebDevShowcase").then((m) => m.WebDevShowcase)
);
const MobileAppShowcase = dynamic(() =>
  import("@/components/services/MobileAppShowcase").then((m) => m.MobileAppShowcase)
);
const SoftwareShowcase = dynamic(() =>
  import("@/components/services/SoftwareShowcase").then((m) => m.SoftwareShowcase)
);
const AiAutomationShowcase = dynamic(() =>
  import("@/components/services/AiAutomationShowcase").then((m) => m.AiAutomationShowcase)
);
const BrandingShowcase = dynamic(() =>
  import("@/components/services/BrandingShowcase").then((m) => m.BrandingShowcase)
);
const UiUxShowcase = dynamic(() =>
  import("@/components/services/UiUxShowcase").then((m) => m.UiUxShowcase)
);
const MotionShowcase = dynamic(() =>
  import("@/components/services/MotionShowcase").then((m) => m.MotionShowcase)
);
const MarketingShowcase = dynamic(() =>
  import("@/components/services/MarketingShowcase").then((m) => m.MarketingShowcase)
);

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
                        "h-5 w-5 shrink-0 text-violet-600 transition-transform duration-150",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-5 pt-2 text-sm text-staky-slate leading-relaxed border-t border-slate-100">
                      {faq.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
