"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpLeft,
  Sparkles,
  MessageCircle,
  Compass,
  PenTool,
  Code2,
  Rocket,
  ShieldCheck,
  Zap,
  Layers,
  Headphones,
  ChevronDown,
  Phone,
  CheckCircle2,
  SlidersHorizontal,
  ExternalLink,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { Hero3DScene } from "@/components/home/Hero3DScene";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { PackageCard } from "@/components/ui/PackageCard";
import { PortfolioVisual } from "@/components/ui/PortfolioVisual";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function HomeClient() {
  const { lang, store } = useApp();
  const { settings, services, portfolio, faqs } = store;
  const comingSoonIds = new Set(services.filter((s) => s.isComingSoon).map((s) => s.id));
  const packages = store.packages.filter((p) => p.isVisible && !comingSoonIds.has(p.serviceId));
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0]?.id ?? null);

  const popularPackages = packages.filter((p) => p.isPopular).slice(0, 6);
  const waUrl = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً STAKY STORE 👋 أرغب في استشارة لاختيار الخدمة والباقة الأنسب لمشروعي."
      : "Hello STAKY STORE 👋 I would like advice choosing the right service and package.",
    settings.whatsappNumber
  );

  const processSteps = [
    {
      num: "01",
      icon: Compass,
      color: "from-violet-600 to-blue-500",
      title: { ar: "اكتشاف الفكرة وتحديد الباقة", en: "Discovery & Scope" },
      desc: {
        ar: "نفهم هدفك، جمهورك، ونرشح لك الخدمة والباقة الأنسب بدون أي تعقيد أو تكاليف مخفية.",
        en: "We clarify your goal and audience, then match you with the exact right package transparently.",
      },
    },
    {
      num: "02",
      icon: PenTool,
      color: "from-pink-500 to-rose-500",
      title: { ar: "التصميم البصري والنماذج التفاعلية", en: "Design & Prototyping" },
      desc: {
        ar: "نصمم واجهات عصرية ملونة ومتناسقة مع هويتك لتراها وتوافق عليها قبل بدء التنفيذ.",
        en: "We craft colorful, modern interfaces aligned to your brand for review before engineering.",
      },
    },
    {
      num: "03",
      icon: Code2,
      color: "from-cyan-500 to-blue-600",
      title: { ar: "التطوير والأتمتة والاختبار", en: "Build, Automate & QA" },
      desc: {
        ar: "نحوّل التصميم إلى منتج سريع ومتجاوب مع ربط النماذج، الأنظمة، واختباره على جميع الأجهزة.",
        en: "We engineer a fast, responsive product, wire integrations, and test across every screen.",
      },
    },
    {
      num: "04",
      icon: Rocket,
      color: "from-orange-500 to-amber-400",
      title: { ar: "الإطلاق والتسليم والدعم", en: "Launch & Handover" },
      desc: {
        ar: "ننشر مشروعك رسمياً، ندربك على إدارته، ونبقى بجانبك عبر WhatsApp للدعم والتطوير.",
        en: "We launch live, train your team, and stay reachable on WhatsApp for ongoing growth.",
      },
    },
  ];

  const whyItems = [
    {
      icon: Layers,
      gradient: "from-violet-600 to-indigo-500",
      title: { ar: "8 خدمات متكاملة تحت سقف واحد", en: "8 Services Under One Roof" },
      desc: {
        ar: "من الهوية البصرية والمواقع إلى التطبيقات والذكاء الاصطناعي والتسويق — دون تشتيت بين عدة فرق.",
        en: "From branding & web to mobile apps, AI & marketing — one unified partner.",
      },
    },
    {
      icon: SlidersHorizontal,
      gradient: "from-pink-500 to-orange-400",
      title: { ar: `${packages.length} باقة واضحة وشفافة`, en: `${packages.length} Transparent Packages` },
      desc: {
        ar: "باقات متدرجة تناسب المشاريع الناشئة والشركات الكبرى مع شرح دقيق لما يشمله كل مستوى.",
        en: "Clear tiered packages for startups and enterprises with exact deliverables listed.",
      },
    },
    {
      icon: Zap,
      gradient: "from-cyan-500 to-blue-600",
      title: { ar: "تصميم حديث وأداء فائق السرعة", en: "Modern Craft & Peak Speed" },
      desc: {
        ar: "واجهات Glassmorphism و 3D سلسة ومهيأة للسرعة وتجربة الهاتف و SEO.",
        en: "Smooth Glassmorphism & 3D motion engineered for mobile speed and SEO.",
      },
    },
    {
      icon: ShieldCheck,
      gradient: "from-emerald-500 to-teal-500",
      title: { ar: "طلب منظم بدون دفع مسبق إجباري", en: "Review-First Ordering" },
      desc: {
        ar: "ترسل طلبك أولاً، نراجع التفاصيل معك بدقة ونتفق على النطاق قبل الدفع والبدء.",
        en: "Submit your request first, align on scope together, then confirm and kick off.",
      },
    },
    {
      icon: Headphones,
      gradient: "from-amber-400 to-orange-500",
      title: { ar: "تواصل سريع ومباشر عبر WhatsApp", en: "Direct WhatsApp Support" },
      desc: {
        ar: "دعم مباشر ورسائل مهيأة باسم الخدمة والباقة لتسريع الاستشارة والإجابة عن أسئلتك.",
        en: "Instant direct contact with pre-filled service & package messages.",
      },
    },
    {
      icon: Sparkles,
      gradient: "from-fuchsia-500 to-violet-600",
      title: { ar: "دعم عربي RTL كامل وتعدد لغات", en: "Native Arabic RTL + EN" },
      desc: {
        ar: "تجربة عربية أصيلة ومتقنة مع جاهزية كاملة لإضافة الإنجليزية أو الفرنسية.",
        en: "Authentic Arabic RTL typography paired seamlessly with English or French.",
      },
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pt-16">
        {/* Soft background mesh */}
        <div className="pointer-events-none absolute inset-0 bg-soft-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-center lg:text-start">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs font-extrabold text-violet-700 mb-6"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400" />
                <span>STAKY STORE — Make Ideas Move.</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-4xl sm:text-5xl lg:text-[3.55rem] font-black leading-[1.18] tracking-tight text-staky-ink"
              >
                {lang === "ar" ? (
                  <>
                    نحوّل أفكارك إلى{" "}
                    <span className="staky-gradient-text">تجارب رقمية</span>{" "}
                    استثنائية.
                  </>
                ) : (
                  <>
                    We turn your ideas into{" "}
                    <span className="staky-gradient-text">extraordinary digital</span>{" "}
                    experiences.
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-4 text-lg sm:text-xl font-bold tracking-wide text-violet-600/90"
                dir="ltr"
              >
                From Ideas to Digital Excellence.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="mt-4 mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg text-staky-slate leading-relaxed"
              >
                {lang === "ar"
                  ? `المنصة الرسمية لـ STAKY STORE لاستعراض ${services.length} خدمات رقمية و ${packages.length} باقة واضحة متاحة حالياً — من صفحات الهبوط والمتاجر الإلكترونية حتى تطبيقات الهاتف والهوية البصرية والتسويق الرقمي.`
                  : `Explore STAKY STORE's official platform featuring ${services.length} digital services and ${packages.length} transparent packages currently available—from landing pages & e-commerce to mobile apps, branding & digital marketing.`}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
              >
                <a
                  href="#services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full staky-gradient-btn px-7 py-4 text-sm sm:text-base font-extrabold text-white"
                >
                  <span>{lang === "ar" ? "استكشف الخدمات الثماني" : "Explore 8 Services"}</span>
                  <ArrowUpLeft className="h-5 w-5" />
                </a>
                <Link
                  href="/packages"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm sm:text-base font-extrabold text-staky-ink shadow-glass ring-1 ring-slate-200/80 hover:bg-violet-50 hover:text-violet-700 hover:ring-violet-200 transition"
                >
                  <span>{lang === "ar" ? `تصفح جميع الباقات (${packages.length})` : `Browse All ${packages.length} Packages`}</span>
                </Link>
              </motion.div>

              {/* Quick Trust Stats (Honest platform metrics only!) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36 }}
                className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0"
              >
                {[
                  { val: "08", lbl: lang === "ar" ? "خدمات رقمية" : "Core Services" },
                  { val: `${packages.length}`, lbl: lang === "ar" ? "باقة واضحة" : "Total Packages" },
                  { val: "09", lbl: lang === "ar" ? "مجموعات متخصصة" : "Package Groups" },
                ].map((stat) => (
                  <div key={stat.val} className="glass-card rounded-2xl p-3 sm:p-4 text-center">
                    <p className="text-2xl sm:text-3xl font-black staky-gradient-text">{stat.val}</p>
                    <p className="text-[11px] sm:text-xs font-bold text-staky-slate mt-0.5">{stat.lbl}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Hero 3D Glassmorphism Scene */}
            <div className="lg:col-span-5">
              <Hero3DScene />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8 SERVICES SECTION ==================== */}
      <section id="services" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={lang === "ar" ? "خدمات STAKY STORE" : "STAKY STORE Services"}
            title={
              lang === "ar" ? (
                <>
                  8 خدمات رقمية متكاملة{" "}
                  <span className="staky-gradient-text">تحرّك فكرتك</span>
                </>
              ) : (
                <>
                  8 Digital Services Built to{" "}
                  <span className="staky-gradient-text">Move Ideas</span>
                </>
              )
            }
            subtitle={
              lang === "ar"
                ? "لكل خدمة صفحة مستقلة تشرح لك ماذا نقدم، لمن تناسب، مراحل العمل خطوة بخطوة، الفروقات بين مستويات الباقات، وجميع الأسعار."
                : "Each service has a dedicated guide detailing deliverables, who it fits, step-by-step workflow, tier comparisons, and pricing."
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((srv, idx) => {
              const count = packages.filter((p) => p.serviceId === srv.id).length;
              return (
                <Reveal key={srv.id} delay={idx * 0.05}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className={cn(
                      "group relative flex h-full flex-col rounded-3xl p-6 glass-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glass-hover overflow-hidden"
                    )}
                  >
                    {/* Soft corner gradient wash */}
                    <div
                      className={cn(
                        "pointer-events-none absolute -top-12 -end-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-15 blur-2xl transition-opacity group-hover:opacity-30",
                        srv.gradient
                      )}
                    />

                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={cn(
                          "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3",
                          srv.gradient
                        )}
                      >
                        <DynamicIcon name={srv.icon} className="h-6 w-6" />
                      </div>
                      <span className="text-2xl font-black text-slate-200 group-hover:text-violet-300 transition-colors">
                        {srv.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-staky-ink group-hover:text-violet-700 transition-colors">
                      {srv.shortTitle[lang]}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-staky-slate leading-relaxed flex-1">
                      {srv.tagline[lang]}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      {srv.isComingSoon ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-extrabold text-amber-700 border border-amber-200/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          <span>Coming Soon</span>
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100/90 px-3 py-1 text-[11px] font-bold text-slate-700">
                          {count} {lang === "ar" ? "باقة" : "Packages"}
                          {srv.isMonthly ? (lang === "ar" ? " شهرية" : " /mo") : ""}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-violet-600 group-hover:gap-2 transition-all">
                        <span>{srv.isComingSoon ? (lang === "ar" ? "التفاصيل" : "Details") : (lang === "ar" ? "اكتشف" : "Explore")}</span>
                        <ArrowUpLeft className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== MOST POPULAR PACKAGES ==================== */}
      <section className="relative py-20 sm:py-24 bg-gradient-to-b from-transparent via-violet-50/45 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={lang === "ar" ? "الأكثر طلباً" : "Most Popular"}
            title={
              lang === "ar" ? (
                <>
                  باقات <span className="staky-gradient-text">متوازنة</span> لبداية قوية
                </>
              ) : (
                <>
                  Featured <span className="staky-gradient-text">Packages</span> to Start Strong
                </>
              )
            }
            subtitle={
              lang === "ar"
                ? `مختارات من أبرز الباقات عبر خدماتنا المتاحة — ويمكنك تصفح جميع الـ ${packages.length} باقة ومقارنتها بالكامل.`
                : `Highlights across our available services — browse all ${packages.length} packages for the complete catalog.`
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPackages.map((pkg, idx) => {
              const srv = services.find((s) => s.id === pkg.serviceId);
              return (
                <Reveal key={pkg.id} delay={idx * 0.06}>
                  <PackageCard
                    pkg={pkg}
                    serviceName={srv?.shortTitle[lang]}
                    gradient={srv?.gradient}
                  />
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full staky-gradient-btn px-8 py-4 text-sm sm:text-base font-extrabold text-white"
            >
              <span>{lang === "ar" ? `عرض ومقارنة جميع الباقات الـ ${packages.length}` : `View & Compare All ${packages.length} Packages`}</span>
              <ArrowUpLeft className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== HOW WE WORK ==================== */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={lang === "ar" ? "كيف نعمل في STAKY STORE؟" : "Our Process at STAKY STORE"}
            title={
              lang === "ar"
                ? "رحلة واضحة من الفكرة إلى الإطلاق"
                : "A Clear Journey From Idea to Launch"
            }
            subtitle={
              lang === "ar"
                ? "أربع خطوات منظمة تضمن لك جودة تصميم عالية، وضوحاً في المواعيد، ونتيجة تعبّر عن علامتك."
                : "Four structured phases delivering design quality, timeline clarity, and measurable impact."
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processSteps.map((st, i) => {
              const Icon = st.icon;
              return (
                <Reveal key={st.num} delay={i * 0.08}>
                  <div className="glass-card-strong h-full rounded-3xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-all">
                    <span className="absolute -bottom-3 end-4 text-7xl font-black text-slate-100 select-none pointer-events-none group-hover:text-violet-50 transition-colors">
                      {st.num}
                    </span>
                    <div
                      className={cn(
                        "relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg mb-5",
                        st.color
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="relative z-10 text-lg font-extrabold text-staky-ink">
                      {st.title[lang]}
                    </h3>
                    <p className="relative z-10 mt-2.5 text-sm text-staky-slate leading-relaxed">
                      {st.desc[lang]}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== PORTFOLIO SHOWCASE (Concept / Demo) ==================== */}
      <section id="portfolio" className="relative py-20 sm:py-24 bg-gradient-to-b from-transparent via-pink-50/35 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={lang === "ar" ? "معرض النماذج الاستعراضية" : "Concept & Demo Showcase"}
            title={
              lang === "ar" ? (
                <>
                  أعمال ونماذج <span className="staky-gradient-text">Concept & Demo</span>
                </>
              ) : (
                <>
                  Interactive <span className="staky-gradient-text">Concept & Demo</span> Works
                </>
              )
            }
            subtitle={
              lang === "ar"
                ? "نلتزم بالشفافية الكاملة: النماذج التالية هي تصورات استعراضية وتجريبية (Demo / Concept) توضح مستوى الجودة والأسلوب البصري الذي نبنيه لمشروعك."
                : "Transparency first: every item below is clearly labeled as a Demo or Concept showcasing the visual craft and UX standard we deliver."
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="glass-card h-full rounded-3xl p-4 flex flex-col hover:shadow-glass-hover transition-all hover:-translate-y-1">
                  <PortfolioVisual item={item} />
                  <div className="p-2.5 pt-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold text-violet-600">
                        {item.serviceLabel[lang]}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-600">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-staky-ink">{item.title[lang]}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-staky-slate leading-relaxed flex-1">
                      {item.description[lang]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                      <Link
                        href={`/services/${item.serviceSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-violet-700 hover:gap-2 transition-all"
                      >
                        <span>{lang === "ar" ? "استكشف الخدمة" : "Explore service"}</span>
                        <ArrowUpLeft className="h-3.5 w-3.5" />
                      </Link>
                      {item.previewUrl && (
                        <a
                          href={item.previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-1.5 text-[11px] font-extrabold text-white shadow-sm hover:opacity-95 transition"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>{lang === "ar" ? "معاينة حية" : "Live Demo"}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE STAKY ==================== */}
      <section id="why-staky" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={lang === "ar" ? "لماذا تختار STAKY STORE؟" : "Why STAKY STORE"}
            title={
              lang === "ar"
                ? "شريك رقمي يجمع الإبداع والوضوح والأداء"
                : "A Digital Partner Built on Craft, Clarity & Speed"
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyItems.map((w, i) => {
              const Icon = w.icon;
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="glass-card rounded-3xl p-6 h-full hover:shadow-glass-hover transition-all">
                    <div
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md mb-4",
                        w.gradient
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-staky-ink">
                      {w.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-staky-slate leading-relaxed">
                      {w.desc[lang]}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== FAQ SECTION ==================== */}
      <section id="faq" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}
            title={
              lang === "ar" ? "إجابات واضحة قبل أن نبدأ" : "Clear Answers Before We Start"
            }
          />

          <div className="space-y-3">
            {faqs.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="glass-card-strong rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-start"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-staky-ink">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-violet-600 transition-transform duration-200",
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
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-sm text-staky-slate leading-relaxed border-t border-slate-100/80 pt-3">
                          {item.answer[lang]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT CTA ==================== */}
      <section id="contact" className="relative pt-10 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-white border border-violet-100 p-7 sm:p-12 lg:p-16 shadow-[0_24px_60px_-20px_rgba(109,40,217,0.16)]">
              {/* Top luxury STAKY accent bar */}
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#6D28D9] via-[#2563EB] via-[#EC4899] to-[#F97316]" />
              {/* Subtle bright pastel corners (desktop only for 60fps mobile) */}
              <div className="hidden sm:block pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-violet-100/70 blur-3xl" />
              <div className="hidden sm:block pointer-events-none absolute -bottom-24 -start-24 h-64 w-64 rounded-full bg-pink-100/65 blur-3xl" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 text-center lg:text-start">
                  <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-1.5 text-xs font-extrabold text-violet-700 mb-5 border border-violet-200/70">
                    <Sparkles className="h-3.5 w-3.5 text-pink-500" />
                    <span>STAKY STORE — Make Ideas Move.</span>
                  </span>
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight text-staky-ink">
                    {lang === "ar"
                      ? "جاهز لتحويل فكرتك إلى مشروع رقمي حقيقي؟"
                      : "Ready to turn your idea into a standout digital product?"}
                  </h2>
                  <p className="mt-4 text-sm sm:text-lg text-staky-slate max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                    {lang === "ar"
                      ? "اختر الباقة المناسبة وأرسل طلبك الآن، أو تواصل معنا مباشرة عبر WhatsApp وسنرشدك في دقائق."
                      : "Pick a package and submit your request, or message us directly on WhatsApp for fast guidance."}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm font-bold text-staky-ink">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 border border-emerald-200/70">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      {lang === "ar" ? "بدون دفع مسبق" : "No upfront payment"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 text-staky-ink border border-slate-200/80">
                      <Phone className="h-4 w-4 text-violet-600" />
                      <span dir="ltr">{settings.displayPhone}</span>
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-4 w-full max-w-md mx-auto lg:max-w-none">
                  <Link
                    href="/order"
                    className="group btn-staky-3d inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-sm sm:text-base font-extrabold text-white tracking-wide"
                  >
                    <span className="relative z-10">{lang === "ar" ? "اطلب مشروعك الآن" : "Start Your Project"}</span>
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/25 ring-1 ring-white/40 transition-transform duration-200 group-hover:-translate-x-1 group-hover:-translate-y-0.5">
                      <ArrowUpLeft className="h-4 w-4" />
                    </span>
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group btn-whatsapp-3d inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-sm sm:text-base font-extrabold text-white tracking-wide"
                  >
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-white/25 ring-1 ring-white/40 transition-transform duration-200 group-hover:scale-110">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <span className="relative z-10">{lang === "ar" ? "تواصل عبر WhatsApp" : "Chat on WhatsApp"}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
