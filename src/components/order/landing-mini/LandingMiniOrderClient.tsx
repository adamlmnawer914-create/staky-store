"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Globe,
  Globe2,
  Layers,
  Loader2,
  MessageCircle,
  Package,
  Palette,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  Trash2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";
import { LANGUAGE_GROUPS } from "@/data/seed-languages";
import {
  StudioFieldError,
  StudioFieldLabel,
  StudioMultiFileUploader,
  StudioSingleImageUploader,
  StudioStepProgress,
  type StudioStepMeta,
} from "@/components/order/studio/StudioFieldPrimitives";
import type { ClientUploadedFile } from "@/lib/client-upload";
import {
  TIER_MULTIPLIERS,
  type LandingMiniDesignStyle,
  type PricingTierId,
  type ProjectLanguageOption,
} from "@/types/store";
import {
  buildWhatsAppUrl,
  calculatePriceByTier,
  cn,
  formatNumber,
  getLandingMiniWhatsAppMessage,
} from "@/lib/utils";

const STUDIO_STEPS: StudioStepMeta[] = [
  {
    index: 0,
    shortAr: "العلامة",
    shortEn: "Brand",
    titleAr: "معلومات الشركة والعلامة التجارية",
    titleEn: "Company & Brand Identity",
  },
  {
    index: 1,
    shortAr: "المنتج",
    shortEn: "Product",
    titleAr: "معلومات المنتج والعرض",
    titleEn: "Product & Offer Details",
  },
  {
    index: 2,
    shortAr: "التصميم",
    shortEn: "Design",
    titleAr: "التصميم والهوية البصرية",
    titleEn: "Design Style & Colors",
  },
  {
    index: 3,
    shortAr: "اللغة",
    shortEn: "Language",
    titleAr: "لغة الصفحة والتسعير",
    titleEn: "Page Language & Pricing",
  },
  {
    index: 4,
    shortAr: "التواصل",
    shortEn: "Contact",
    titleAr: "إعدادات التواصل وزر الطلب",
    titleEn: "WhatsApp & CTA Settings",
  },
  {
    index: 5,
    shortAr: "الدومين",
    shortEn: "Domain",
    titleAr: "الدومين والمواد الإضافية",
    titleEn: "Domain & Extra Assets",
  },
  {
    index: 6,
    shortAr: "المراجعة",
    shortEn: "Review",
    titleAr: "مراجعة الطلب النهائية",
    titleEn: "Final Order Review",
  },
];

const BUSINESS_TYPE_SUGGESTIONS: { ar: string; en: string }[] = [
  { ar: "مستحضرات التجميل والعناية", en: "Beauty & Skincare" },
  { ar: "الأزياء والملابس", en: "Fashion & Apparel" },
  { ar: "العطور والإكسسوارات", en: "Perfumes & Accessories" },
  { ar: "الإلكترونيات والأجهزة الذكية", en: "Electronics & Gadgets" },
  { ar: "المنزل والديكور", en: "Home & Decor" },
  { ar: "المنتجات الغذائية والطبيعية", en: "Natural & Gourmet Products" },
  { ar: "الخدمات المهنية والتجارية", en: "Commercial Services" },
];

const CURATED_PALETTES: {
  id: string;
  nameAr: string;
  nameEn: string;
  primary: string;
  accent: string;
}[] = [
  {
    id: "royal-violet",
    nameAr: "بنفسجي ستاكي الملكي",
    nameEn: "STAKY Royal Violet",
    primary: "#5B21B6",
    accent: "#2563EB",
  },
  {
    id: "obsidian-gold",
    nameAr: "أسود فاخر وذهبي دافئ",
    nameEn: "Obsidian & Warm Gold",
    primary: "#0F172A",
    accent: "#D97706",
  },
  {
    id: "emerald-ivory",
    nameAr: "زمردي طبيعي وأنيق",
    nameEn: "Botanical Emerald",
    primary: "#065F46",
    accent: "#10B981",
  },
  {
    id: "rose-velvet",
    nameAr: "وردي مخملي ناعم",
    nameEn: "Velvet Rose",
    primary: "#9D174D",
    accent: "#F43F5E",
  },
  {
    id: "cobalt-slate",
    nameAr: "أزرق كوبالت عصري",
    nameEn: "Modern Cobalt",
    primary: "#1E3A8A",
    accent: "#0EA5E9",
  },
  {
    id: "terracotta-sand",
    nameAr: "تراكوتا ورملي دافئ",
    nameEn: "Terracotta & Sand",
    primary: "#7C2D12",
    accent: "#EA580C",
  },
];

const DESIGN_STYLE_CARDS: {
  id: LandingMiniDesignStyle;
  titleEn: string;
  titleAr: string;
  badgeAr: string;
  badgeEn: string;
  descAr: string;
  descEn: string;
}[] = [
  {
    id: "minimal",
    titleEn: "Minimal",
    titleAr: "Minimal — بساطة راقية",
    badgeAr: "مساحات بيضاء نقية",
    badgeEn: "Clean Whitespace",
    descAr: "تركيز هادئ على صور المنتج والسعر مع خطوط واضحة وتباين مريح يبعث على الثقة.",
    descEn: "Calm editorial whitespace focusing purely on product imagery, clarity, and trust.",
  },
  {
    id: "luxury",
    titleEn: "Luxury",
    titleAr: "Luxury — فخامة عالية",
    badgeAr: "طابع الماركات الفاخرة",
    badgeEn: "Prestige Editorial",
    descAr: "لمسات داكنة أو عاجية فخمة مع تفاصيل معدنية متزنة تبرز القيمة العالية للمنتج.",
    descEn: "Refined contrast, prestigious framing, and elevated details built for premium goods.",
  },
  {
    id: "modern",
    titleEn: "Modern",
    titleAr: "Modern — عصري وتجاري",
    badgeAr: "تحويل مبيعات سريع",
    badgeEn: "High Conversion",
    descAr: "بطاقات واضحة الحواف، تدرجات لونية متناسقة، وترتيب ذكي يقود الزائر مباشرة لزر الطلب.",
    descEn: "Crisp cards, balanced gradients, and conversion-driven hierarchy built for fast action.",
  },
  {
    id: "creative",
    titleEn: "Creative",
    titleAr: "Creative — إبداعي جريء",
    badgeAr: "حضور بصري لافت",
    badgeEn: "Bold Statement",
    descAr: "تكوين بصري مبتكر وإبراز حيوي للعروض الترويجية يجذب الانتباه من النظرة الأولى.",
    descEn: "Dynamic composition and expressive accents crafted to make standout offers memorable.",
  },
];

const CTA_SUGGESTIONS: { ar: string; en: string }[] = [
  { ar: "اطلب الآن عبر WhatsApp", en: "Order Now via WhatsApp" },
  { ar: "احجز عرضك الآن عبر WhatsApp", en: "Claim Offer on WhatsApp" },
  { ar: "تواصل معنا لطلب المنتج", en: "Contact Us to Order" },
  { ar: "Commandez sur WhatsApp", en: "Commandez sur WhatsApp" },
];

const QUICK_LANGUAGE_IDS = [
  "lang-ma-darija",
  "lang-ar-msa",
  "lang-fr",
  "lang-en",
];

const TIER_META: Record<
  PricingTierId,
  {
    badgeAr: string;
    badgeEn: string;
    chipClass: string;
  }
> = {
  tier1: {
    badgeAr: "الصنف اللغوي الأول (×1)",
    badgeEn: "Language Tier 1 (×1)",
    chipClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  tier2: {
    badgeAr: "الصنف اللغوي الثاني (×2)",
    badgeEn: "Language Tier 2 (×2)",
    chipClass: "bg-blue-50 text-blue-800 border-blue-200",
  },
  tier3: {
    badgeAr: "الصنف اللغوي الثالث (×4)",
    badgeEn: "Language Tier 3 (×4)",
    chipClass: "bg-violet-50 text-violet-800 border-violet-200",
  },
};

interface ConfirmedLandingMiniOrder {
  id: string;
  reference: string;
  createdAt: string;
  brandName: string;
  productName: string;
  designStyle: LandingMiniDesignStyle;
  packageName: string;
  basePackagePrice: number;
  packagePrice: number;
  pricingTier: PricingTierId;
  pricingMultiplier: number;
  projectLanguageName: string;
  projectLanguageNameEn: string;
  languageDirection: "rtl" | "ltr";
  ordersWhatsappNumber: string;
  ctaButtonText: string;
  ownsDomain: boolean;
  domainName?: string;
  assetsCount: number;
}

function DesignStyleArtboardPreview({
  styleId,
  primaryColor,
  accentColor,
}: {
  styleId: LandingMiniDesignStyle;
  primaryColor: string;
  accentColor: string;
}) {
  if (styleId === "minimal") {
    return (
      <div className="h-28 w-full rounded-2xl bg-[#FAF9F6] border border-slate-200/90 p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="h-2 w-12 rounded-full bg-slate-800" />
          <span
            style={{ backgroundColor: primaryColor }}
            className="h-4 w-12 rounded-full opacity-90"
          />
        </div>
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className="col-span-7 space-y-1.5">
            <div className="h-2.5 w-4/5 rounded-full bg-slate-900" />
            <div className="h-2 w-3/5 rounded-full bg-slate-400" />
            <div
              style={{ backgroundColor: primaryColor }}
              className="mt-2 h-4 w-16 rounded-full"
            />
          </div>
          <div className="col-span-5 h-14 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center">
            <div
              style={{ backgroundColor: accentColor }}
              className="h-7 w-7 rounded-lg opacity-25"
            />
          </div>
        </div>
      </div>
    );
  }

  if (styleId === "luxury") {
    return (
      <div className="h-28 w-full rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 border border-amber-400/40 p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-10 rounded-full bg-amber-300/90" />
          <span className="rounded-full border border-amber-300/40 px-2 py-0.5 text-[8px] font-black tracking-widest text-amber-200">
            EDITION
          </span>
        </div>
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className="col-span-7 space-y-1.5">
            <div className="h-2.5 w-11/12 rounded-full bg-white" />
            <div className="h-1.5 w-2/3 rounded-full bg-amber-200/70" />
            <div className="mt-1.5 h-4 w-16 rounded-full bg-gradient-to-r from-amber-300 to-yellow-500" />
          </div>
          <div className="col-span-5 h-14 rounded-xl bg-white/10 border border-amber-300/30 flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border border-amber-300/70 bg-amber-400/20" />
          </div>
        </div>
      </div>
    );
  }

  if (styleId === "modern") {
    return (
      <div className="h-28 w-full rounded-2xl bg-gradient-to-br from-white via-violet-50/60 to-blue-50/70 border border-violet-200/80 p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span
              style={{ backgroundColor: primaryColor }}
              className="h-3 w-3 rounded-md"
            />
            <span className="h-2 w-10 rounded-full bg-slate-700" />
          </div>
          <span className="h-3.5 w-10 rounded-full bg-emerald-500/90" />
        </div>
        <div className="grid grid-cols-12 gap-2 items-center">
          <div className="col-span-6 space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-slate-900" />
            <div className="h-2 w-4/5 rounded-full bg-slate-500" />
            <div
              style={{
                background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
              }}
              className="h-4 w-20 rounded-lg shadow-xs"
            />
          </div>
          <div className="col-span-6 grid grid-cols-2 gap-1.5">
            <div className="h-12 rounded-xl bg-white border border-slate-200/90 shadow-xs" />
            <div
              style={{ backgroundColor: accentColor }}
              className="h-12 rounded-xl opacity-20"
            />
          </div>
        </div>
      </div>
    );
  }

  // creative
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${primaryColor}14, ${accentColor}22)`,
      }}
      className="relative h-28 w-full rounded-2xl border border-pink-200/80 p-3 flex flex-col justify-between overflow-hidden"
    >
      <div
        style={{ backgroundColor: accentColor }}
        className="pointer-events-none absolute -top-5 -end-5 h-16 w-16 rounded-full opacity-20"
      />
      <div className="flex items-center justify-between relative">
        <span
          style={{ backgroundColor: primaryColor }}
          className="rounded-lg px-2 py-0.5 text-[8px] font-black text-white"
        >
          STUDIO
        </span>
        <span
          style={{ borderColor: accentColor, color: primaryColor }}
          className="rounded-full border px-1.5 py-0.5 text-[8px] font-black bg-white/90"
        >
          NEW
        </span>
      </div>
      <div className="relative flex items-end justify-between gap-2">
        <div className="space-y-1.5 flex-1">
          <div className="h-3 w-4/5 rounded-md bg-slate-900 -rotate-1" />
          <div
            style={{ backgroundColor: accentColor }}
            className="h-4 w-20 rounded-full opacity-90"
          />
        </div>
        <div className="h-12 w-14 rotate-3 rounded-2xl bg-white shadow-sm border border-slate-200 flex items-center justify-center">
          <Sparkles style={{ color: primaryColor }} className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}

export function LandingMiniOrderClient({
  initialLangOption = "",
  initialVariant = "",
}: {
  initialLangOption?: string;
  initialVariant?: string;
}) {
  const { lang, store, refreshStore } = useApp();
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const submitLockRef = useRef(false);

  // Locate Landing Mini package & active Admin-managed languages
  const landingMiniPkg = useMemo(
    () =>
      store.packages.find((p) => p.id === "pkg-landing-mini" && p.isVisible) ||
      null,
    [store.packages]
  );

  const activeLanguages = useMemo(
    () =>
      [...(store.projectLanguages || [])]
        .filter((l) => l.isActive)
        .sort((a, b) => a.order - b.order),
    [store.projectLanguages]
  );

  // Step navigation state
  const [currentStep, setCurrentStep] = useState(0);
  const [maxReachedStep, setMaxReachedStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Stage 1: Brand & Company
  const [brandName, setBrandName] = useState("");
  const [brandLogo, setBrandLogo] = useState<ClientUploadedFile | null>(null);
  const [businessType, setBusinessType] = useState("");
  const [businessSummary, setBusinessSummary] = useState("");
  const [socialLinks, setSocialLinks] = useState("");

  // Stage 2: Product
  const [productName, setProductName] = useState("");
  const [productImages, setProductImages] = useState<ClientUploadedFile[]>([]);
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productFeatures, setProductFeatures] = useState<string[]>([""]);
  const [hasPromo, setHasPromo] = useState<boolean>(false);
  const [originalPrice, setOriginalPrice] = useState("");
  const [promoPrice, setPromoPrice] = useState("");
  const [promoDetails, setPromoDetails] = useState("");

  // Stage 3: Design & Identity
  const [designStyle, setDesignStyle] =
    useState<LandingMiniDesignStyle>("luxury");
  const [paletteName, setPaletteName] = useState(CURATED_PALETTES[0].nameAr);
  const [primaryColor, setPrimaryColor] = useState(CURATED_PALETTES[0].primary);
  const [accentColor, setAccentColor] = useState(CURATED_PALETTES[0].accent);
  const [designReferenceImage, setDesignReferenceImage] =
    useState<ClientUploadedFile | null>(null);
  const [designNotes, setDesignNotes] = useState("");

  // Stage 4: Strictly Approved Catalog Language (1 language only)
  const [languageId, setLanguageId] = useState<string>(() =>
    initialLangOption && activeLanguages.some((l) => l.id === initialLangOption)
      ? initialLangOption
      : ""
  );
  const [languageVariant, setLanguageVariant] = useState<string>(() => initialVariant || "");
  const [languageSearch, setLanguageSearch] = useState<string>("");

  // Stage 5: Contact Settings
  const [ordersWhatsappNumber, setOrdersWhatsappNumber] = useState("");
  const [ctaButtonText, setCtaButtonText] = useState(
    "اطلب الآن عبر WhatsApp"
  );
  const [extraContactLinks, setExtraContactLinks] = useState("");

  // Stage 6: Domain & Additional Materials
  const [ownsDomain, setOwnsDomain] = useState<boolean>(false);
  const [domainName, setDomainName] = useState("");
  const [extraReferenceLinks, setExtraReferenceLinks] = useState("");
  const [additionalFiles, setAdditionalFiles] = useState<ClientUploadedFile[]>(
    []
  );

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] =
    useState<ConfirmedLandingMiniOrder | null>(null);

  // Pre-fill catalog language if passed from /packages/landing-mini?langOption=...
  useEffect(() => {
    if (initialLangOption && activeLanguages.some((l) => l.id === initialLangOption)) {
      setLanguageId((prev) => prev || initialLangOption);
      if (initialVariant) {
        setLanguageVariant((prev) => prev || initialVariant);
      }
    }
  }, [initialLangOption, initialVariant, activeLanguages]);

  const selectedLanguage: ProjectLanguageOption | null = useMemo(
    () => activeLanguages.find((l) => l.id === languageId) || null,
    [activeLanguages, languageId]
  );

  const basePrice = landingMiniPkg?.price ?? 350;
  const activeTier: PricingTierId = selectedLanguage?.tier ?? "tier1";
  const activeMultiplier = TIER_MULTIPLIERS[activeTier] ?? 1;
  const finalPrice = useMemo(
    () =>
      selectedLanguage
        ? calculatePriceByTier(basePrice, selectedLanguage.tier)
        : basePrice,
    [basePrice, selectedLanguage]
  );

  const automaticDirection: "rtl" | "ltr" = useMemo(
    () =>
      selectedLanguage?.groupId === "foreign" ? "ltr" : "rtl",
    [selectedLanguage]
  );

  const quickLanguages = useMemo(
    () =>
      QUICK_LANGUAGE_IDS.map((id) =>
        activeLanguages.find((l) => l.id === id)
      ).filter((x): x is ProjectLanguageOption => Boolean(x)),
    [activeLanguages]
  );

  const groupedLanguages = useMemo(() => {
    const q = languageSearch.trim().toLowerCase();
    const filtered = q
      ? activeLanguages.filter(
          (l) =>
            l.nameAr.toLowerCase().includes(q) ||
            l.nameEn.toLowerCase().includes(q) ||
            l.groupLabel.ar.toLowerCase().includes(q) ||
            l.groupLabel.en.toLowerCase().includes(q)
        )
      : activeLanguages;

    return LANGUAGE_GROUPS.map((grp) => ({
      ...grp,
      items: filtered.filter((l) => l.groupId === grp.id),
    })).filter((g) => g.items.length > 0);
  }, [activeLanguages, languageSearch]);

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateStage = (stepIdx: number): Record<string, string> => {
    const nextErr: Record<string, string> = {};

    if (stepIdx === 0) {
      if (brandName.trim().length < 2) {
        nextErr.brandName =
          lang === "ar"
            ? "يرجى إدخال اسم الشركة أو العلامة التجارية (حرفان على الأقل)."
            : "Please enter your company or brand name (at least 2 characters).";
      }
      if (businessType.trim().length < 2) {
        nextErr.businessType =
          lang === "ar"
            ? "يرجى تحديد نوع النشاط التجاري."
            : "Please specify your business category.";
      }
      if (businessSummary.trim().length < 6) {
        nextErr.businessSummary =
          lang === "ar"
            ? "يرجى كتابة وصف مختصر يوضّح نشاطك التجاري."
            : "Please add a short summary describing your business.";
      }
    } else if (stepIdx === 1) {
      if (productName.trim().length < 2) {
        nextErr.productName =
          lang === "ar"
            ? "يرجى إدخال اسم المنتج أو العرض الرئيسي."
            : "Please enter the main product or offer name.";
      }
      if (productImages.length === 0) {
        nextErr.productImages =
          lang === "ar"
            ? "يرجى رفع صورة واحدة للمنتج على الأقل."
            : "Please upload at least one product image.";
      }
      if (!productPrice.trim()) {
        nextErr.productPrice =
          lang === "ar"
            ? "يرجى إدخال سعر المنتج (مثال: 299 DH)."
            : "Please enter the product price (e.g. 299 DH).";
      }
      if (productDescription.trim().length < 10) {
        nextErr.productDescription =
          lang === "ar"
            ? "يرجى كتابة وصف واضح للمنتج (10 أحرف على الأقل)."
            : "Please provide a clear product description (at least 10 characters).";
      }
      const cleanFeatures = productFeatures
        .map((f) => f.trim())
        .filter((f) => f.length >= 2);
      if (cleanFeatures.length === 0) {
        nextErr.productFeatures =
          lang === "ar"
            ? "يرجى كتابة ميزة واحدة للمنتج على الأقل."
            : "Please add at least one product feature.";
      }
      if (hasPromo) {
        if (!originalPrice.trim()) {
          nextErr.originalPrice =
            lang === "ar"
              ? "يرجى إدخال السعر الأصلي قبل التخفيض."
              : "Please enter the original price before discount.";
        }
        if (!promoPrice.trim()) {
          nextErr.promoPrice =
            lang === "ar"
              ? "يرجى إدخال سعر العرض الترويجي."
              : "Please enter the promotional offer price.";
        }
        if (!promoDetails.trim()) {
          nextErr.promoDetails =
            lang === "ar"
              ? "يرجى توضيح تفاصيل العرض أو التخفيض."
              : "Please enter the promotion details.";
        }
      }
    } else if (stepIdx === 2) {
      const hexRegex = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;
      if (!designStyle) {
        nextErr.designStyle =
          lang === "ar"
            ? "يرجى اختيار أسلوب التصميم."
            : "Please choose a design style.";
      }
      if (!hexRegex.test(primaryColor.trim())) {
        nextErr.primaryColor =
          lang === "ar"
            ? "يرجى اختيار لون أساسي صالح بصيغة HEX (مثل #5B21B6)."
            : "Please enter a valid HEX primary color.";
      }
      if (!hexRegex.test(accentColor.trim())) {
        nextErr.accentColor =
          lang === "ar"
            ? "يرجى اختيار لون ثانوي صالح بصيغة HEX (مثل #2563EB)."
            : "Please enter a valid HEX accent color.";
      }
    } else if (stepIdx === 3) {
      if (!selectedLanguage) {
        nextErr.languageId =
          lang === "ar"
            ? "يرجى اختيار لغة تنفيذ الصفحة من قائمة اللغات المعتمدة."
            : "Please choose an approved execution language from the catalog.";
      }
    } else if (stepIdx === 4) {
      const digits = ordersWhatsappNumber.replace(/[^\d]/g, "");
      if (digits.length < 7) {
        nextErr.ordersWhatsappNumber =
          lang === "ar"
            ? "يرجى إدخال رقم WhatsApp صحيح لاستقبال طلبات الزبائن."
            : "Please enter a valid WhatsApp number to receive customer orders.";
      }
      if (ctaButtonText.trim().length < 2) {
        nextErr.ctaButtonText =
          lang === "ar"
            ? "يرجى كتابة نص زر الطلب الذي سيظهر في الصفحة."
            : "Please enter the CTA button label.";
      }
    } else if (stepIdx === 5) {
      if (ownsDomain) {
        const cleanDom = domainName
          .trim()
          .replace(/^https?:\/\//i, "")
          .replace(/\/.*$/, "");
        if (
          !cleanDom ||
          !/^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/.test(
            cleanDom
          )
        ) {
          nextErr.domainName =
            lang === "ar"
              ? "يرجى إدخال اسم دومين صحيح (مثال: mybrand.ma أو store.com)."
              : "Please enter a valid domain name (e.g. mybrand.ma or store.com).";
        }
      }
    }

    return nextErr;
  };

  const scrollToStudioTop = () => {
    if (typeof window !== "undefined") {
      topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const goToStep = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= STUDIO_STEPS.length) return;
    if (targetIdx > currentStep) {
      for (let s = currentStep; s < targetIdx; s++) {
        const stageErr = validateStage(s);
        if (Object.keys(stageErr).length > 0) {
          setCurrentStep(s);
          setErrors(stageErr);
          scrollToStudioTop();
          return;
        }
      }
    }
    setErrors({});
    setSubmitError(null);
    setCurrentStep(targetIdx);
    setMaxReachedStep((prev) => Math.max(prev, targetIdx));
    scrollToStudioTop();
  };

  const handleNextStep = () => {
    const stageErr = validateStage(currentStep);
    if (Object.keys(stageErr).length > 0) {
      setErrors(stageErr);
      return;
    }
    const nextIdx = Math.min(STUDIO_STEPS.length - 1, currentStep + 1);
    setErrors({});
    setSubmitError(null);
    setCurrentStep(nextIdx);
    setMaxReachedStep((prev) => Math.max(prev, nextIdx));
    scrollToStudioTop();
  };

  const handlePrevStep = () => {
    const prevIdx = Math.max(0, currentStep - 1);
    setErrors({});
    setSubmitError(null);
    setCurrentStep(prevIdx);
    scrollToStudioTop();
  };

  const handleFeatureChange = (idx: number, val: string) => {
    clearError("productFeatures");
    setProductFeatures((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  const handleAddFeature = () => {
    if (productFeatures.length >= 12) return;
    setProductFeatures((prev) => [...prev, ""]);
  };

  const handleRemoveFeature = (idx: number) => {
    setProductFeatures((prev) =>
      prev.length <= 1 ? [""] : prev.filter((_, i) => i !== idx)
    );
  };

  const handleSelectLanguage = (opt: ProjectLanguageOption) => {
    clearError("languageId");
    setLanguageId(opt.id);
    setLanguageVariant(opt.variants?.[0] || "");
  };

  const handleSubmitOrder = async () => {
    if (submitLockRef.current || submitting) return;

    // Validate all stages 0..5 before network submission
    for (let s = 0; s <= 5; s++) {
      const stageErr = validateStage(s);
      if (Object.keys(stageErr).length > 0) {
        setCurrentStep(s);
        setErrors(stageErr);
        scrollToStudioTop();
        return;
      }
    }

    submitLockRef.current = true;
    setSubmitting(true);
    setSubmitError(null);

    const cleanFeatures = productFeatures
      .map((f) => f.trim())
      .filter((f) => f.length >= 2);

    try {
      const response = await fetch("/api/orders/landing-mini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: brandName.trim(),
          brandLogo: brandLogo
            ? {
                name: brandLogo.name,
                mimeType: brandLogo.mimeType,
                size: brandLogo.size,
                dataUrl: brandLogo.dataUrl,
              }
            : null,
          businessType: businessType.trim(),
          businessSummary: businessSummary.trim(),
          socialLinks: socialLinks.trim(),
          productName: productName.trim(),
          productImages: productImages.map((img) => ({
            name: img.name,
            mimeType: img.mimeType,
            size: img.size,
            dataUrl: img.dataUrl,
          })),
          productPrice: productPrice.trim(),
          productDescription: productDescription.trim(),
          productFeatures: cleanFeatures,
          hasPromo,
          originalPrice: hasPromo ? originalPrice.trim() : "",
          promoPrice: hasPromo ? promoPrice.trim() : "",
          promoDetails: hasPromo ? promoDetails.trim() : "",
          designStyle,
          paletteName: paletteName.trim(),
          primaryColor: primaryColor.trim(),
          accentColor: accentColor.trim(),
          designReferenceImage: designReferenceImage
            ? {
                name: designReferenceImage.name,
                mimeType: designReferenceImage.mimeType,
                size: designReferenceImage.size,
                dataUrl: designReferenceImage.dataUrl,
              }
            : null,
          designNotes: designNotes.trim(),
          languageId,
          languageVariant,
          ordersWhatsappNumber: ordersWhatsappNumber.trim(),
          ctaButtonText: ctaButtonText.trim(),
          extraContactLinks: extraContactLinks.trim(),
          ownsDomain,
          domainName: ownsDomain ? domainName.trim() : "",
          extraReferenceLinks: extraReferenceLinks.trim(),
          additionalFiles: additionalFiles.map((f) => ({
            name: f.name,
            mimeType: f.mimeType,
            size: f.size,
            dataUrl: f.dataUrl,
          })),
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.success || !payload?.order?.reference) {
        setSubmitError(
          payload?.error ||
            (lang === "ar"
              ? "تعذر حفظ الطلب أو رفع الملفات. لم يتم إرسال الطلب بعد، يرجى التحقق والمحاولة مرة أخرى."
              : "Failed to save your order or upload files. Please verify your inputs and try again.")
        );
        submitLockRef.current = false;
        setSubmitting(false);
        return;
      }

      const savedOrder = payload.order as ConfirmedLandingMiniOrder;

      // Sync client store immediately so Admin view reflects the newly saved order right away
      await refreshStore().catch(() => undefined);

      setConfirmedOrder(savedOrder);
      scrollToStudioTop();

      // Automatically trigger WhatsApp confirmation ONLY after verified DB + file persistence
      const languageLabel =
        lang === "ar"
          ? savedOrder.projectLanguageName
          : savedOrder.projectLanguageNameEn;
      const autoWaUrl = buildWhatsAppUrl(
        getLandingMiniWhatsAppMessage({
          reference: savedOrder.reference,
          brandName: savedOrder.brandName,
          productName: savedOrder.productName,
          languageLabel,
          finalPrice: savedOrder.packagePrice,
          designStyle: savedOrder.designStyle,
          lang,
        }),
        store.settings.whatsappNumber
      );

      if (typeof window !== "undefined") {
        window.open(autoWaUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setSubmitError(
        lang === "ar"
          ? "حدث خطأ في الاتصال أثناء حفظ الطلب. بياناتك محفوظة، يرجى المحاولة مرة أخرى."
          : "Network error while saving your order. Your entries are preserved; please try again."
      );
      submitLockRef.current = false;
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
  };

  if (!landingMiniPkg) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
          <h1 className="text-2xl font-black text-staky-ink">
            {lang === "ar"
              ? "باقة Landing Mini غير متاحة للطلب حالياً"
              : "Landing Mini is currently unavailable"}
          </h1>
          <Link
            href="/packages"
            className="inline-flex items-center justify-center rounded-2xl bg-violet-600 px-6 py-3 text-sm font-extrabold text-white hover:bg-violet-700 transition"
          >
            {lang === "ar" ? "العودة إلى الباقات" : "Back to Packages"}
          </Link>
        </div>
      </div>
    );
  }

  // ==================== CONFIRMED SUCCESS STUDIO VIEW ====================
  if (confirmedOrder) {
    const confirmedLanguageLabel =
      lang === "ar"
        ? confirmedOrder.projectLanguageName
        : confirmedOrder.projectLanguageNameEn;
    const confirmedWaUrl = buildWhatsAppUrl(
      getLandingMiniWhatsAppMessage({
        reference: confirmedOrder.reference,
        brandName: confirmedOrder.brandName,
        productName: confirmedOrder.productName,
        languageLabel: confirmedLanguageLabel,
        finalPrice: confirmedOrder.packagePrice,
        designStyle: confirmedOrder.designStyle,
        lang,
      }),
      store.settings.whatsappNumber
    );

    return (
      <div ref={topAnchorRef} className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div
          data-testid="landing-mini-order-success"
          className="mx-auto max-w-3xl rounded-[2rem] border border-emerald-200/90 bg-gradient-to-b from-white via-emerald-50/25 to-white p-6 sm:p-10 shadow-xl shadow-emerald-900/5 space-y-7"
        >
          <div className="flex flex-col items-center text-center space-y-3">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
              <CheckCircle2 className="h-9 w-9" />
            </span>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
              {lang === "ar"
                ? "تم حفظ الطلب والملفات بنجاح في STAKY Store"
                : "Order & Assets Confirmed in STAKY Store"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-staky-ink">
              {lang === "ar"
                ? "شكراً لك! تم استلام ملف مشروع Landing Mini"
                : "Thank You! Your Landing Mini Brief Is Confirmed"}
            </h1>
            <p className="max-w-xl text-sm font-medium text-slate-600 leading-relaxed">
              {lang === "ar"
                ? "تم تسجيل طلبك وربط جميع الصور والملفات المرفوعة برقمك المرجعي، وظهر الطلب فوراً لدى فريق التنفيذ في لوحة تحكم STAKY Store."
                : "Your brief and uploaded files have been securely linked to your reference number and delivered directly to the STAKY Store team."}
            </p>
          </div>

          {/* Reference & Price Vault */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-[11px] font-bold text-slate-400">
                {lang === "ar" ? "رقم الطلب المرجعي الفريد" : "Unique Order Reference"}
              </p>
              <p
                data-testid="confirmed-order-reference"
                className="mt-1 text-xl sm:text-2xl font-black tracking-wider text-amber-300"
                dir="ltr"
              >
                #{confirmedOrder.reference}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold text-slate-300">
                {lang === "ar"
                  ? `عدد الملفات المرتبطة بالطلب: ${confirmedOrder.assetsCount}`
                  : `Linked uploaded files: ${confirmedOrder.assetsCount}`}
              </p>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
              <p className="text-[11px] font-extrabold text-violet-700">
                {lang === "ar" ? "السعر النهائي المعتمد" : "Confirmed Final Price"}
              </p>
              <p
                className="mt-1 text-2xl sm:text-3xl font-black text-staky-ink"
                dir="ltr"
              >
                {formatNumber(confirmedOrder.packagePrice)} DH
              </p>
              <p className="mt-1.5 text-[11px] font-bold text-slate-600">
                {confirmedLanguageLabel} (×{confirmedOrder.pricingMultiplier} •{" "}
                {confirmedOrder.languageDirection.toUpperCase()})
              </p>
            </div>
          </div>

          {/* Summary Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-[11px] font-bold text-slate-400">
                {lang === "ar" ? "العلامة التجارية" : "Brand"}
              </p>
              <p className="font-extrabold text-staky-ink mt-0.5">
                {confirmedOrder.brandName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400">
                {lang === "ar" ? "المنتج" : "Product"}
              </p>
              <p className="font-extrabold text-staky-ink mt-0.5">
                {confirmedOrder.productName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400">
                {lang === "ar" ? "أسلوب التصميم" : "Design Style"}
              </p>
              <p className="font-extrabold text-staky-ink mt-0.5 uppercase">
                {confirmedOrder.designStyle}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400">
                {lang === "ar" ? "مدة التنفيذ" : "Delivery Time"}
              </p>
              <p className="font-extrabold text-emerald-700 mt-0.5">
                {landingMiniPkg.deliveryDays[lang]}
              </p>
            </div>
          </div>

          {/* Primary WhatsApp Confirmation Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={confirmedWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-black text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition"
            >
              <MessageCircle className="h-5 w-5" />
              <span>
                {lang === "ar"
                  ? "تأكيد ومشاركة رقم الطلب عبر WhatsApp"
                  : "Send Order Confirmation via WhatsApp"}
              </span>
              <ExternalLink className="h-4 w-4 opacity-80" />
            </a>
            <Link
              href="/packages/landing-mini"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 text-xs sm:text-sm font-extrabold text-slate-700 hover:bg-slate-50 transition"
            >
              {lang === "ar" ? "العودة لصفحة الباقة" : "Back to Package"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const NextArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;
  const PrevArrowIcon = lang === "ar" ? ArrowRight : ArrowLeft;
  const cleanFeaturesList = productFeatures
    .map((f) => f.trim())
    .filter((f) => f.length >= 2);

  return (
    <div ref={topAnchorRef} className="pb-20">
      {/* ==================== LUXURY MINIMAL STUDIO HEADER ==================== */}
      <section className="relative border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-violet-50/30 pt-7 pb-9 sm:pt-10 sm:pb-12">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-600 via-blue-600 to-pink-500" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
            <Link href="/" className="hover:text-violet-700 transition">
              {lang === "ar" ? "الرئيسية" : "Home"}
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/packages" className="hover:text-violet-700 transition">
              {lang === "ar" ? "الباقات" : "Packages"}
            </Link>
            <span className="text-slate-300">/</span>
            <Link
              href="/packages/landing-mini"
              className="hover:text-violet-700 transition"
            >
              Landing Mini
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-extrabold text-violet-700">
              {lang === "ar" ? "استوديو إعداد الطلب" : "Order Brief Studio"}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1.5 text-[11px] font-extrabold text-white shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>
                  {lang === "ar"
                    ? "نموذج مخصص ومستقل • باقة Landing Mini"
                    : "Dedicated Agency Studio • Landing Mini"}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-staky-ink">
                {lang === "ar"
                  ? "إعداد مشروع صفحة الهبوط Landing Mini"
                  : "Configure Your Landing Mini Project"}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                {lang === "ar"
                  ? "جهّز مواصفات منتجك وهويتك البصرية ولغة صفحتك في 7 خطوات منظمة؛ تُحفظ اختياراتك تلقائياً أثناء التنقل بين المراحل قبل الاعتماد النهائي."
                  : "Craft your product brief, visual direction, and execution language in 7 structured steps with live pricing and instant previews."}
              </p>
            </div>

            {/* Quick Spec Strip */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 rounded-2xl bg-white border border-slate-200 px-3.5 py-2 text-slate-700 shadow-xs">
                <Clock className="h-3.5 w-3.5 text-violet-600" />
                <span>{landingMiniPkg.deliveryDays[lang]}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-2xl bg-white border border-slate-200 px-3.5 py-2 text-slate-700 shadow-xs">
                <Layers className="h-3.5 w-3.5 text-blue-600" />
                <span>
                  {lang === "ar" ? "صفحة واحدة • 3 أقسام" : "1 Page • 3 Sections"}
                </span>
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-2xl bg-violet-600 px-4 py-2 text-white shadow-sm"
                dir="ltr"
              >
                <span>{formatNumber(finalPrice)} DH</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MAIN STUDIO WORKSPACE ==================== */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Step Progress Indicator */}
        <StudioStepProgress
          steps={STUDIO_STEPS}
          currentStep={currentStep}
          maxReachedStep={maxReachedStep}
          onSelectStep={goToStep}
          lang={lang}
        />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* ==================== ACTIVE STAGE CARD (8 COLS) ==================== */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-[2rem] border border-slate-200/90 bg-white p-5 sm:p-8 shadow-sm">
              {/* Stage Header */}
              <div className="mb-6 pb-5 border-b border-slate-100 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-violet-600">
                    {lang === "ar"
                      ? `المرحلة ${currentStep + 1} من 7`
                      : `Stage ${currentStep + 1} of 7`}
                  </span>
                  <h2 className="mt-1 text-xl sm:text-2xl font-black text-staky-ink">
                    {lang === "ar"
                      ? STUDIO_STEPS[currentStep].titleAr
                      : STUDIO_STEPS[currentStep].titleEn}
                  </h2>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-700 border border-violet-200/70">
                  {currentStep === 0 && <Building2 className="h-5 w-5" />}
                  {currentStep === 1 && <Package className="h-5 w-5" />}
                  {currentStep === 2 && <Palette className="h-5 w-5" />}
                  {currentStep === 3 && <Globe2 className="h-5 w-5" />}
                  {currentStep === 4 && <MessageCircle className="h-5 w-5" />}
                  {currentStep === 5 && <Globe className="h-5 w-5" />}
                  {currentStep === 6 && <ShieldCheck className="h-5 w-5" />}
                </span>
              </div>

              {/* ==================== STAGE 1: COMPANY & BRAND ==================== */}
              {currentStep === 0 && (
                <div className="space-y-6" data-testid="studio-stage-0">
                  {/* Paired Brand Name + Instant Logo Upload Box right beside / directly underneath */}
                  <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50/80 via-white to-violet-50/30 p-4 sm:p-5">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                      <div className="md:col-span-7">
                        <StudioFieldLabel
                          htmlFor="lm-brandName"
                          label={
                            lang === "ar"
                              ? "اسم الشركة أو العلامة التجارية"
                              : "Company or Brand Name"
                          }
                          required
                          hint={
                            lang === "ar"
                              ? "الاسم الذي سيظهر في رأس صفحة الهبوط ورسالة الطلب."
                              : "Displayed in the landing page header and order message."
                          }
                          lang={lang}
                        />
                        <input
                          id="lm-brandName"
                          type="text"
                          value={brandName}
                          onChange={(e) => {
                            clearError("brandName");
                            setBrandName(e.target.value);
                          }}
                          placeholder={
                            lang === "ar"
                              ? "مثال: دار الأركان • Argana Maison"
                              : "e.g. Argana Maison"
                          }
                          className={cn(
                            "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-bold text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                            errors.brandName
                              ? "border-rose-400"
                              : "border-slate-200"
                          )}
                        />
                        <StudioFieldError message={errors.brandName} />
                      </div>

                      <div className="md:col-span-5">
                        <StudioFieldLabel
                          label={
                            lang === "ar"
                              ? "شعار العلامة التجارية (Logo)"
                              : "Brand Logo"
                          }
                          required={false}
                          lang={lang}
                        />
                        <StudioSingleImageUploader
                          value={brandLogo}
                          onChange={setBrandLogo}
                          preset="logo"
                          compact
                          lang={lang}
                          emptyTitle={
                            lang === "ar"
                              ? "ارفع الشعار هنا"
                              : "Upload Brand Logo"
                          }
                          emptySub="PNG, JPG, WebP, SVG (Max 5MB)"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Business Type + Quick Chips */}
                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-businessType"
                      label={
                        lang === "ar"
                          ? "نوع النشاط التجاري"
                          : "Business Category"
                      }
                      required
                      lang={lang}
                    />
                    <input
                      id="lm-businessType"
                      type="text"
                      value={businessType}
                      onChange={(e) => {
                        clearError("businessType");
                        setBusinessType(e.target.value);
                      }}
                      placeholder={
                        lang === "ar"
                          ? "مثال: متجر عطور ومستحضرات تجميل طبيعية"
                          : "e.g. Natural Cosmetics & Perfumery"
                      }
                      className={cn(
                        "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-bold text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                        errors.businessType
                          ? "border-rose-400"
                          : "border-slate-200"
                      )}
                    />
                    <StudioFieldError message={errors.businessType} />

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {BUSINESS_TYPE_SUGGESTIONS.map((item) => {
                        const label = lang === "ar" ? item.ar : item.en;
                        const active = businessType.trim() === label;
                        return (
                          <button
                            key={item.en}
                            type="button"
                            onClick={() => {
                              clearError("businessType");
                              setBusinessType(label);
                            }}
                            className={cn(
                              "rounded-full px-3 py-1 text-[11px] font-bold border transition",
                              active
                                ? "border-violet-600 bg-violet-600 text-white"
                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-violet-300 hover:text-violet-700"
                            )}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Business Summary */}
                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-businessSummary"
                      label={
                        lang === "ar"
                          ? "وصف مختصر للنشاط التجاري"
                          : "Short Business Description"
                      }
                      required
                      hint={
                        lang === "ar"
                          ? "عرّفنا بنشاطك وما يميّز علامتك التجارية أمام عملائك."
                          : "Briefly describe what your brand offers and its core value."
                      }
                      lang={lang}
                    />
                    <textarea
                      id="lm-businessSummary"
                      rows={3}
                      value={businessSummary}
                      onChange={(e) => {
                        clearError("businessSummary");
                        setBusinessSummary(e.target.value);
                      }}
                      placeholder={
                        lang === "ar"
                          ? "مثال: نقدم منتجات عناية مغربية أصلية مستخلصة من زيت الأركان الطبيعي بتغليف عصري وتوصيل لجميع المدن..."
                          : "e.g. Authentic Moroccan skincare crafted with pure organic oils and fast nationwide delivery..."
                      }
                      className={cn(
                        "w-full rounded-2xl border bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                        errors.businessSummary
                          ? "border-rose-400"
                          : "border-slate-200"
                      )}
                    />
                    <StudioFieldError message={errors.businessSummary} />
                  </div>

                  {/* Social Links (Optional) */}
                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-socialLinks"
                      label={
                        lang === "ar"
                          ? "روابط الحسابات الاجتماعية إن وجدت"
                          : "Social Media Links (If Any)"
                      }
                      required={false}
                      hint={
                        lang === "ar"
                          ? "مثل حساب Instagram أو TikTok أو Facebook لإضافتها في أسفل الصفحة."
                          : "e.g. Instagram, TikTok, or Facebook page links."
                      }
                      lang={lang}
                    />
                    <input
                      id="lm-socialLinks"
                      type="text"
                      dir="ltr"
                      value={socialLinks}
                      onChange={(e) => setSocialLinks(e.target.value)}
                      placeholder="https://instagram.com/yourbrand"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                    />
                  </div>
                </div>
              )}

              {/* ==================== STAGE 2: PRODUCT & PROMO ==================== */}
              {currentStep === 1 && (
                <div className="space-y-6" data-testid="studio-stage-1">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-8">
                      <StudioFieldLabel
                        htmlFor="lm-productName"
                        label={
                          lang === "ar"
                            ? "اسم المنتج أو العرض الرئيسي"
                            : "Product or Main Offer Name"
                        }
                        required
                        lang={lang}
                      />
                      <input
                        id="lm-productName"
                        type="text"
                        value={productName}
                        onChange={(e) => {
                          clearError("productName");
                          setProductName(e.target.value);
                        }}
                        placeholder={
                          lang === "ar"
                            ? "مثال: مجموعة العناية الملكية بزيت الأركان"
                            : "e.g. Royal Organic Argan Care Set"
                        }
                        className={cn(
                          "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-bold text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                          errors.productName
                            ? "border-rose-400"
                            : "border-slate-200"
                        )}
                      />
                      <StudioFieldError message={errors.productName} />
                    </div>

                    <div className="sm:col-span-4">
                      <StudioFieldLabel
                        htmlFor="lm-productPrice"
                        label={lang === "ar" ? "سعر المنتج" : "Product Price"}
                        required
                        lang={lang}
                      />
                      <input
                        id="lm-productPrice"
                        type="text"
                        dir="ltr"
                        value={productPrice}
                        onChange={(e) => {
                          clearError("productPrice");
                          setProductPrice(e.target.value);
                        }}
                        placeholder="299 DH"
                        className={cn(
                          "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-black text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                          errors.productPrice
                            ? "border-rose-400"
                            : "border-slate-200"
                        )}
                      />
                      <StudioFieldError message={errors.productPrice} />
                    </div>
                  </div>

                  {/* Multi-Image Product Uploader */}
                  <div>
                    <StudioFieldLabel
                      label={
                        lang === "ar"
                          ? "صور المنتج (إمكانية رفع عدة صور مع المعاينة والاستبدال)"
                          : "Product Images (Upload up to 6 photos)"
                      }
                      required
                      hint={
                        lang === "ar"
                          ? "ارفع من صورة واحدة حتى 6 صور عالية الوضوح؛ تُعتمد الصورة الأولى كصورة رئيسية في Hero Section."
                          : "Upload 1 to 6 crisp product photos. The first photo will be featured in the Hero section."
                      }
                      lang={lang}
                    />
                    <StudioMultiFileUploader
                      values={productImages}
                      onChange={(next) => {
                        clearError("productImages");
                        setProductImages(next);
                      }}
                      preset="raster_image"
                      maxFiles={6}
                      lang={lang}
                      emptyTitle={
                        lang === "ar"
                          ? "اضغط لرفع صور المنتج (صورة واحدة أو عدة صور)"
                          : "Click to upload product photos (1–6 images)"
                      }
                      emptySub="PNG, JPG, WebP (Max 5MB per image)"
                      error={errors.productImages}
                    />
                  </div>

                  {/* Product Description */}
                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-productDescription"
                      label={lang === "ar" ? "وصف المنتج" : "Product Description"}
                      required
                      hint={
                        lang === "ar"
                          ? "اشرح فوائد المنتج، مكوناته أو مواصفاته، ولماذا يحتاج الزبون لاقتنائه."
                          : "Describe the product benefits, specifications, and why customers love it."
                      }
                      lang={lang}
                    />
                    <textarea
                      id="lm-productDescription"
                      rows={3}
                      value={productDescription}
                      onChange={(e) => {
                        clearError("productDescription");
                        setProductDescription(e.target.value);
                      }}
                      placeholder={
                        lang === "ar"
                          ? "اكتب وصفاً جذاباً يوضح قيمة المنتج للزبون..."
                          : "Write a clear, persuasive description of your product..."
                      }
                      className={cn(
                        "w-full rounded-2xl border bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                        errors.productDescription
                          ? "border-rose-400"
                          : "border-slate-200"
                      )}
                    />
                    <StudioFieldError message={errors.productDescription} />
                  </div>

                  {/* Interactive Product Features List */}
                  <div>
                    <StudioFieldLabel
                      label={lang === "ar" ? "مميزات المنتج" : "Product Features"}
                      required
                      hint={
                        lang === "ar"
                          ? "أضف النقاط البارزة التي ستُعرض كنقاط قوة سريعة القراءة في صفحة الهبوط."
                          : "Add key selling points displayed as scannable highlights on the page."
                      }
                      lang={lang}
                    />
                    <div className="space-y-2.5">
                      {productFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xs font-black text-violet-700 border border-violet-200/70">
                            {idx + 1}
                          </span>
                          <input
                            type="text"
                            data-testid={`product-feature-${idx}`}
                            value={feat}
                            onChange={(e) =>
                              handleFeatureChange(idx, e.target.value)
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleAddFeature();
                              }
                            }}
                            placeholder={
                              lang === "ar"
                                ? `الميزة ${idx + 1} (مثال: توصيل سريع والدفع عند الاستلام)`
                                : `Feature #${idx + 1}`
                            }
                            className="flex-1 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                          />
                          {productFeatures.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveFeature(idx)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition"
                              aria-label="Remove feature"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    {productFeatures.length < 12 && (
                      <button
                        type="button"
                        onClick={handleAddFeature}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1.5 text-xs font-extrabold text-violet-700 border border-violet-200 hover:bg-violet-100 transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>
                          {lang === "ar" ? "إضافة ميزة أخرى" : "Add Another Feature"}
                        </span>
                      </button>
                    )}
                    <StudioFieldError message={errors.productFeatures} />
                  </div>

                  {/* Dynamic Promotional Offer Toggle */}
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                          <Tag className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-black text-staky-ink">
                            {lang === "ar"
                              ? "هل يوجد عرض ترويجي أو تخفيض؟"
                              : "Is there a promotional offer or discount?"}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            {lang === "ar"
                              ? "عند التفعيل سنبرز السعر قبل وبعد التخفيض وتفاصيل العرض لتحفيز الشراء."
                              : "Highlights before/after pricing and offer details on the landing page."}
                          </p>
                        </div>
                      </div>

                      <div className="inline-grid grid-cols-2 gap-1.5 rounded-2xl bg-white p-1 border border-slate-200">
                        <button
                          type="button"
                          data-testid="promo-yes-btn"
                          onClick={() => setHasPromo(true)}
                          className={cn(
                            "rounded-xl px-4 py-2 text-xs font-extrabold transition",
                            hasPromo
                              ? "bg-violet-600 text-white shadow-xs"
                              : "text-slate-600 hover:bg-slate-50"
                          )}
                        >
                          {lang === "ar" ? "نعم، يوجد عرض" : "Yes"}
                        </button>
                        <button
                          type="button"
                          data-testid="promo-no-btn"
                          onClick={() => {
                            setHasPromo(false);
                            clearError("originalPrice");
                            clearError("promoPrice");
                            clearError("promoDetails");
                          }}
                          className={cn(
                            "rounded-xl px-4 py-2 text-xs font-extrabold transition",
                            !hasPromo
                              ? "bg-slate-900 text-white shadow-xs"
                              : "text-slate-600 hover:bg-slate-50"
                          )}
                        >
                          {lang === "ar" ? "لا" : "No"}
                        </button>
                      </div>
                    </div>

                    {hasPromo && (
                      <div
                        data-testid="promo-conditional-fields"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200/80"
                      >
                        <div>
                          <StudioFieldLabel
                            htmlFor="lm-originalPrice"
                            label={
                              lang === "ar"
                                ? "السعر الأصلي (قبل التخفيض)"
                                : "Original Price"
                            }
                            required
                            lang={lang}
                          />
                          <input
                            id="lm-originalPrice"
                            type="text"
                            dir="ltr"
                            value={originalPrice}
                            onChange={(e) => {
                              clearError("originalPrice");
                              setOriginalPrice(e.target.value);
                            }}
                            placeholder="450 DH"
                            className={cn(
                              "w-full rounded-2xl border bg-white px-4 py-3 text-sm font-bold text-staky-ink outline-none focus:border-violet-500",
                              errors.originalPrice
                                ? "border-rose-400"
                                : "border-slate-200"
                            )}
                          />
                          <StudioFieldError message={errors.originalPrice} />
                        </div>

                        <div>
                          <StudioFieldLabel
                            htmlFor="lm-promoPrice"
                            label={
                              lang === "ar"
                                ? "سعر العرض الحالي"
                                : "Promotional Price"
                            }
                            required
                            lang={lang}
                          />
                          <input
                            id="lm-promoPrice"
                            type="text"
                            dir="ltr"
                            value={promoPrice}
                            onChange={(e) => {
                              clearError("promoPrice");
                              setPromoPrice(e.target.value);
                            }}
                            placeholder="299 DH"
                            className={cn(
                              "w-full rounded-2xl border bg-white px-4 py-3 text-sm font-black text-emerald-700 outline-none focus:border-violet-500",
                              errors.promoPrice
                                ? "border-rose-400"
                                : "border-slate-200"
                            )}
                          />
                          <StudioFieldError message={errors.promoPrice} />
                        </div>

                        <div className="sm:col-span-2">
                          <StudioFieldLabel
                            htmlFor="lm-promoDetails"
                            label={
                              lang === "ar"
                                ? "تفاصيل التخفيض أو العرض الترويجي"
                                : "Discount / Offer Details"
                            }
                            required
                            lang={lang}
                          />
                          <input
                            id="lm-promoDetails"
                            type="text"
                            value={promoDetails}
                            onChange={(e) => {
                              clearError("promoDetails");
                              setPromoDetails(e.target.value);
                            }}
                            placeholder={
                              lang === "ar"
                                ? "مثال: تخفيض 33% + توصيل مجاني عند الطلب اليوم"
                                : "e.g. Save 33% + Free Express Shipping this week"
                            }
                            className={cn(
                              "w-full rounded-2xl border bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none focus:border-violet-500",
                              errors.promoDetails
                                ? "border-rose-400"
                                : "border-slate-200"
                            )}
                          />
                          <StudioFieldError message={errors.promoDetails} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ==================== STAGE 3: DESIGN & VISUAL IDENTITY ==================== */}
              {currentStep === 2 && (
                <div className="space-y-7" data-testid="studio-stage-2">
                  {/* Visual Artboard Cards for Design Style */}
                  <div>
                    <StudioFieldLabel
                      label={
                        lang === "ar"
                          ? "اختر أسلوب التصميم المفضل لصفحتك"
                          : "Choose Your Preferred Design Aesthetic"
                      }
                      required
                      hint={
                        lang === "ar"
                          ? "تتغير المعاينة المصغّرة تلقائياً حسب الألوان التي تختارها."
                          : "Live mini artboards previewing each visual direction."
                      }
                      lang={lang}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {DESIGN_STYLE_CARDS.map((card) => {
                        const selected = designStyle === card.id;
                        return (
                          <button
                            key={card.id}
                            type="button"
                            data-testid={`design-style-${card.id}`}
                            onClick={() => {
                              clearError("designStyle");
                              setDesignStyle(card.id);
                            }}
                            className={cn(
                              "group text-start rounded-3xl border-2 p-4 transition flex flex-col gap-3",
                              selected
                                ? "border-violet-600 bg-violet-50/35 shadow-md shadow-violet-600/10"
                                : "border-slate-200 bg-white hover:border-violet-300"
                            )}
                          >
                            <DesignStyleArtboardPreview
                              styleId={card.id}
                              primaryColor={primaryColor}
                              accentColor={accentColor}
                            />

                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm sm:text-base font-black text-staky-ink">
                                {lang === "ar" ? card.titleAr : card.titleEn}
                              </span>
                              <span
                                className={cn(
                                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                                  selected
                                    ? "border-violet-600 bg-violet-600 text-white"
                                    : "border-slate-300 bg-white text-transparent"
                                )}
                              >
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </span>
                            </div>

                            <span className="self-start rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700">
                              {lang === "ar" ? card.badgeAr : card.badgeEn}
                            </span>

                            <p className="text-xs font-medium text-slate-600 leading-relaxed">
                              {lang === "ar" ? card.descAr : card.descEn}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                    <StudioFieldError message={errors.designStyle} />
                  </div>

                  {/* Curated Palettes + Custom Color Pickers */}
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 space-y-5">
                    <StudioFieldLabel
                      label={
                        lang === "ar"
                          ? "الألوان المفضلة وتخصيص الهوية اللونية"
                          : "Preferred Palette & Custom Brand Colors"
                      }
                      required
                      hint={
                        lang === "ar"
                          ? "اختر تناغماً لونياً جاهزاً أو حدّد ألوان علامتك المخصصة بدقة."
                          : "Pick a curated harmony or fine-tune exact custom HEX colors."
                      }
                      lang={lang}
                    />

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {CURATED_PALETTES.map((pal) => {
                        const isMatch =
                          primaryColor.toLowerCase() ===
                            pal.primary.toLowerCase() &&
                          accentColor.toLowerCase() ===
                            pal.accent.toLowerCase();
                        return (
                          <button
                            key={pal.id}
                            type="button"
                            onClick={() => {
                              clearError("primaryColor");
                              clearError("accentColor");
                              setPaletteName(
                                lang === "ar" ? pal.nameAr : pal.nameEn
                              );
                              setPrimaryColor(pal.primary);
                              setAccentColor(pal.accent);
                            }}
                            className={cn(
                              "flex items-center gap-2.5 rounded-2xl border p-2.5 text-start transition bg-white",
                              isMatch
                                ? "border-violet-600 ring-2 ring-violet-500/20"
                                : "border-slate-200 hover:border-violet-300"
                            )}
                          >
                            <span className="flex shrink-0 -space-x-1.5 rtl:space-x-reverse">
                              <span
                                style={{ backgroundColor: pal.primary }}
                                className="h-6 w-6 rounded-full ring-2 ring-white shadow-xs"
                              />
                              <span
                                style={{ backgroundColor: pal.accent }}
                                className="h-6 w-6 rounded-full ring-2 ring-white shadow-xs"
                              />
                            </span>
                            <span className="truncate text-[11px] font-extrabold text-staky-ink">
                              {lang === "ar" ? pal.nameAr : pal.nameEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Custom HEX Color Pickers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                        <label
                          htmlFor="lm-primaryColor"
                          className="block text-xs font-extrabold text-slate-700 mb-2"
                        >
                          {lang === "ar"
                            ? "اللون الأساسي المخصص (Primary)"
                            : "Custom Primary Color"}
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            aria-label="Primary color picker"
                            value={
                              /^#[0-9a-fA-F]{6}$/.test(primaryColor)
                                ? primaryColor
                                : "#5B21B6"
                            }
                            onChange={(e) => {
                              clearError("primaryColor");
                              setPaletteName(
                                lang === "ar" ? "ألوان مخصصة" : "Custom Palette"
                              );
                              setPrimaryColor(e.target.value.toUpperCase());
                            }}
                            className="h-10 w-12 cursor-pointer rounded-xl border border-slate-200 bg-transparent p-0.5"
                          />
                          <input
                            id="lm-primaryColor"
                            type="text"
                            dir="ltr"
                            value={primaryColor}
                            onChange={(e) => {
                              clearError("primaryColor");
                              setPaletteName(
                                lang === "ar" ? "ألوان مخصصة" : "Custom Palette"
                              );
                              setPrimaryColor(e.target.value);
                            }}
                            className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-black uppercase text-staky-ink outline-none focus:border-violet-500"
                          />
                        </div>
                        <StudioFieldError message={errors.primaryColor} />
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                        <label
                          htmlFor="lm-accentColor"
                          className="block text-xs font-extrabold text-slate-700 mb-2"
                        >
                          {lang === "ar"
                            ? "اللون الثانوي / التكميلي (Accent)"
                            : "Custom Accent Color"}
                        </label>
                        <div className="flex items-center gap-3">
                          <input
                            type="color"
                            aria-label="Accent color picker"
                            value={
                              /^#[0-9a-fA-F]{6}$/.test(accentColor)
                                ? accentColor
                                : "#2563EB"
                            }
                            onChange={(e) => {
                              clearError("accentColor");
                              setPaletteName(
                                lang === "ar" ? "ألوان مخصصة" : "Custom Palette"
                              );
                              setAccentColor(e.target.value.toUpperCase());
                            }}
                            className="h-10 w-12 cursor-pointer rounded-xl border border-slate-200 bg-transparent p-0.5"
                          />
                          <input
                            id="lm-accentColor"
                            type="text"
                            dir="ltr"
                            value={accentColor}
                            onChange={(e) => {
                              clearError("accentColor");
                              setPaletteName(
                                lang === "ar" ? "ألوان مخصصة" : "Custom Palette"
                              );
                              setAccentColor(e.target.value);
                            }}
                            className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-black uppercase text-staky-ink outline-none focus:border-violet-500"
                          />
                        </div>
                        <StudioFieldError message={errors.accentColor} />
                      </div>
                    </div>
                  </div>

                  {/* Reference Design Image Upload + Notes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <StudioFieldLabel
                        label={
                          lang === "ar"
                            ? "صورة مرجعية لتصميم أعجبك"
                            : "Reference Design Screenshot"
                        }
                        required={false}
                        hint={
                          lang === "ar"
                            ? "ارفع لقطة شاشة لصفحة أو تنسيق يعجبك لنستلهم منه الروح البصرية."
                            : "Optional screenshot of a layout or mood you admire."
                        }
                        lang={lang}
                      />
                      <StudioSingleImageUploader
                        value={designReferenceImage}
                        onChange={setDesignReferenceImage}
                        preset="raster_image"
                        compact
                        lang={lang}
                        emptyTitle={
                          lang === "ar"
                            ? "رفع صورة مرجعية للتصميم"
                            : "Upload Design Reference"
                        }
                        emptySub="PNG, JPG, WebP (Max 5MB)"
                      />
                    </div>

                    <div>
                      <StudioFieldLabel
                        htmlFor="lm-designNotes"
                        label={
                          lang === "ar"
                            ? "ملاحظاتك حول الشكل الذي تتخيله للصفحة"
                            : "Visual Notes & Preferences"
                        }
                        required={false}
                        hint={
                          lang === "ar"
                            ? "أي تفاصيل جمالية تفضلها (خلفية فاتحة/داكنة، إبراز ضمان معين...)."
                            : "Any layout preferences, light/dark mood, or key visual callouts."
                        }
                        lang={lang}
                      />
                      <textarea
                        id="lm-designNotes"
                        rows={4}
                        value={designNotes}
                        onChange={(e) => setDesignNotes(e.target.value)}
                        placeholder={
                          lang === "ar"
                            ? "مثال: أفضل خلفية عاجية فاتحة مع إبراز صور المنتج بحجم كبير وواضح على الهاتف..."
                            : "e.g. Prefer a clean light ivory background with large mobile-friendly product photos..."
                        }
                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== STAGE 4: CATALOG LANGUAGE & AUTO PRICING ==================== */}
              {currentStep === 3 && (
                <div className="space-y-6" data-testid="studio-stage-3">
                  {/* Live Tier Pricing & Automatic Direction Banner */}
                  <div className="rounded-3xl bg-slate-950 p-5 sm:p-6 text-white space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-extrabold text-amber-300">
                          <Globe2 className="h-3.5 w-3.5" />
                          <span>
                            {lang === "ar"
                              ? "باقة Landing Mini • لغة واحدة معتمدة فقط"
                              : "Landing Mini • Single Approved Language"}
                          </span>
                        </span>
                        <h3 className="text-lg font-black">
                          {selectedLanguage
                            ? lang === "ar"
                              ? `${selectedLanguage.nameAr}${languageVariant ? ` (${languageVariant})` : ""}`
                              : `${selectedLanguage.nameEn}${languageVariant ? ` (${languageVariant})` : ""}`
                            : lang === "ar"
                              ? "اختر لغة أو لهجة الصفحة من القائمة المعتمدة أدناه"
                              : "Select your page language from the approved catalog below"}
                        </h3>
                        <p className="text-xs text-slate-300">
                          {selectedLanguage
                            ? lang === "ar"
                              ? `${TIER_META[selectedLanguage.tier].badgeAr} • اتجاه الكتابة التلقائي: ${
                                  automaticDirection === "rtl"
                                    ? "RTL (من اليمين إلى اليسار)"
                                    : "LTR (من اليسار إلى اليمين)"
                                }`
                              : `${TIER_META[selectedLanguage.tier].badgeEn} • Auto Direction: ${automaticDirection.toUpperCase()}`
                            : lang === "ar"
                              ? "القائمة مرتبطة مباشرةً باللغات واللهجات المفعّلة في إدارة STAKY Store."
                              : "Synced directly with active STAKY Store languages."}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/10 border border-white/15 px-5 py-3.5 text-center shrink-0">
                        <p className="text-[11px] font-bold text-slate-300">
                          {lang === "ar" ? "السعر النهائي للباقة" : "Final Package Price"}
                        </p>
                        <p
                          data-testid="stage4-final-price"
                          className="mt-0.5 text-2xl sm:text-3xl font-black text-amber-300"
                          dir="ltr"
                        >
                          {formatNumber(finalPrice)} DH
                        </p>
                        <p className="text-[10px] font-bold text-slate-300" dir="ltr">
                          {formatNumber(basePrice)} DH × {activeMultiplier}
                        </p>
                      </div>
                    </div>

                    {/* Tier Explanation Pills */}
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-[11px] font-extrabold">
                      <div className="rounded-xl bg-white/5 px-3 py-2 text-center">
                        <span className="block text-emerald-300">×1</span>
                        <span className="text-white" dir="ltr">
                          {formatNumber(basePrice)} DH
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/5 px-3 py-2 text-center">
                        <span className="block text-sky-300">×2</span>
                        <span className="text-white" dir="ltr">
                          {formatNumber(basePrice * 2)} DH
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/5 px-3 py-2 text-center">
                        <span className="block text-violet-300">×4</span>
                        <span className="text-white" dir="ltr">
                          {formatNumber(basePrice * 4)} DH
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quick-Pick Most Requested Approved Languages */}
                  {quickLanguages.length > 0 && (
                    <div>
                      <p className="mb-2.5 text-xs font-extrabold text-slate-600">
                        {lang === "ar"
                          ? "وصول سريع لأكثر اللغات المعتمدة طلباً:"
                          : "Quick access to top approved languages:"}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {quickLanguages.map((opt) => {
                          const isSelected = languageId === opt.id;
                          const optPrice = calculatePriceByTier(basePrice, opt.tier);
                          const dirLabel = opt.groupId === "foreign" ? "LTR" : "RTL";
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              data-testid={`quick-lang-${opt.id}`}
                              onClick={() => handleSelectLanguage(opt)}
                              className={cn(
                                "rounded-2xl border-2 p-3 text-start transition flex flex-col justify-between gap-1.5",
                                isSelected
                                  ? "border-violet-600 bg-violet-50/70 shadow-sm"
                                  : "border-slate-200 bg-white hover:border-violet-300"
                              )}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-xs sm:text-sm font-black text-staky-ink">
                                  {lang === "ar" ? opt.nameAr : opt.nameEn}
                                </span>
                                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-600">
                                  {dirLabel}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-[11px] font-extrabold">
                                <span className="text-violet-700">
                                  ×{TIER_MULTIPLIERS[opt.tier]}
                                </span>
                                <span className="text-slate-900" dir="ltr">
                                  {formatNumber(optPrice)} DH
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Variant Selector when the chosen approved language has variants */}
                  {selectedLanguage?.variants &&
                    selectedLanguage.variants.length > 0 && (
                      <div className="rounded-2xl border border-violet-200 bg-violet-50/50 p-4">
                        <p className="text-xs font-extrabold text-violet-900 mb-2">
                          {lang === "ar"
                            ? `اختر النسخة اللغوية المعتمدة لـ ${selectedLanguage.nameAr}:`
                            : `Select approved variant for ${selectedLanguage.nameEn}:`}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedLanguage.variants.map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setLanguageVariant(v)}
                              className={cn(
                                "rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition",
                                languageVariant === v
                                  ? "border-violet-600 bg-violet-600 text-white"
                                  : "border-violet-200 bg-white text-violet-800 hover:bg-violet-100"
                              )}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Filter within Approved Catalog Only (NO free-text custom language submission) */}
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={languageSearch}
                        onChange={(e) => setLanguageSearch(e.target.value)}
                        placeholder={
                          lang === "ar"
                            ? "ابحث داخل اللغات واللهجات المعتمدة في STAKY Store..."
                            : "Filter approved STAKY Store languages & dialects..."
                        }
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 ps-10 pe-4 py-3 text-xs sm:text-sm font-bold text-staky-ink outline-none transition focus:border-violet-500 focus:bg-white"
                      />
                    </div>

                    {groupedLanguages.length === 0 ? (
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center text-xs font-bold text-slate-500">
                        {lang === "ar"
                          ? "لا توجد لغة مطابقة للبحث ضمن القائمة المعتمدة. يرجى اختيار إحدى اللغات المدعومة فقط."
                          : "No matching language in the approved catalog. Please select one of the supported options."}
                      </div>
                    ) : (
                      <div className="max-h-[380px] overflow-y-auto pe-1 space-y-4">
                        {groupedLanguages.map((group) => (
                          <div
                            key={group.id}
                            className="rounded-2xl border border-slate-200/90 bg-slate-50/40 p-3.5"
                          >
                            <p className="mb-2.5 text-xs font-black text-slate-600">
                              {group.label[lang]}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {group.items.map((opt) => {
                                const isSelected = languageId === opt.id;
                                const priceForOpt = calculatePriceByTier(
                                  basePrice,
                                  opt.tier
                                );
                                const optDir =
                                  opt.groupId === "foreign" ? "LTR" : "RTL";
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    data-testid={`catalog-lang-${opt.id}`}
                                    onClick={() => handleSelectLanguage(opt)}
                                    className={cn(
                                      "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start transition",
                                      isSelected
                                        ? "border-violet-600 bg-violet-600 text-white shadow-xs"
                                        : "border-slate-200 bg-white text-staky-ink hover:border-violet-300"
                                    )}
                                  >
                                    <div className="min-w-0">
                                      <p className="truncate text-xs sm:text-sm font-extrabold">
                                        {lang === "ar" ? opt.nameAr : opt.nameEn}
                                      </p>
                                      <p
                                        className={cn(
                                          "text-[10px] font-bold",
                                          isSelected
                                            ? "text-violet-100"
                                            : "text-slate-400"
                                        )}
                                      >
                                        {optDir} • ×{TIER_MULTIPLIERS[opt.tier]}
                                      </p>
                                    </div>
                                    <span
                                      className={cn(
                                        "shrink-0 rounded-lg px-2.5 py-1 text-xs font-black",
                                        isSelected
                                          ? "bg-white/20 text-white"
                                          : TIER_META[opt.tier].chipClass
                                      )}
                                      dir="ltr"
                                    >
                                      {formatNumber(priceForOpt)} DH
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    <StudioFieldError message={errors.languageId} />
                  </div>
                </div>
              )}

              {/* ==================== STAGE 5: CONTACT & WHATSAPP CTA ==================== */}
              {currentStep === 4 && (
                <div className="space-y-6" data-testid="studio-stage-4">
                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-ordersWhatsapp"
                      label={
                        lang === "ar"
                          ? "رقم WhatsApp الذي سيستقبل طلبات زبائنك"
                          : "WhatsApp Number Receiving Your Customers' Orders"
                      }
                      required
                      hint={
                        lang === "ar"
                          ? "عندما يضغط زائر صفحتك على زر الطلب، ستفتح محادثة مباشرة مع هذا الرقم."
                          : "Customer clicks on your landing page CTA will open a direct chat with this number."
                      }
                      lang={lang}
                    />
                    <input
                      id="lm-ordersWhatsapp"
                      type="tel"
                      dir="ltr"
                      value={ordersWhatsappNumber}
                      onChange={(e) => {
                        clearError("ordersWhatsappNumber");
                        setOrdersWhatsappNumber(e.target.value);
                      }}
                      placeholder="+212 6XX-XXXXXX"
                      className={cn(
                        "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-black text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                        errors.ordersWhatsappNumber
                          ? "border-rose-400"
                          : "border-slate-200"
                      )}
                    />
                    <StudioFieldError message={errors.ordersWhatsappNumber} />
                  </div>

                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-ctaButtonText"
                      label={
                        lang === "ar"
                          ? "نص زر الطلب الذي سيظهر في صفحة الهبوط"
                          : "Order CTA Button Text on the Landing Page"
                      }
                      required
                      lang={lang}
                    />
                    <input
                      id="lm-ctaButtonText"
                      type="text"
                      dir={automaticDirection}
                      value={ctaButtonText}
                      onChange={(e) => {
                        clearError("ctaButtonText");
                        setCtaButtonText(e.target.value);
                      }}
                      placeholder={
                        lang === "ar"
                          ? "مثال: اطلب الآن عبر WhatsApp"
                          : "e.g. Order Now via WhatsApp"
                      }
                      className={cn(
                        "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-bold text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                        errors.ctaButtonText
                          ? "border-rose-400"
                          : "border-slate-200"
                      )}
                    />
                    <StudioFieldError message={errors.ctaButtonText} />

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {CTA_SUGGESTIONS.map((item) => {
                        const text = lang === "ar" ? item.ar : item.en;
                        return (
                          <button
                            key={text}
                            type="button"
                            onClick={() => {
                              clearError("ctaButtonText");
                              setCtaButtonText(text);
                            }}
                            className={cn(
                              "rounded-full px-3 py-1 text-[11px] font-bold border transition",
                              ctaButtonText === text
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-400"
                            )}
                          >
                            {text}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Interactive Button Preview */}
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold text-slate-700">
                        {lang === "ar"
                          ? "معاينة حية لزر الطلب في صفحتك:"
                          : "Live preview of your landing page button:"}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5" dir="ltr">
                        {ordersWhatsappNumber.trim() || "+212 6XX-XXXXXX"}
                      </p>
                    </div>
                    <div
                      dir={automaticDirection}
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-black text-white shadow-md"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>
                        {ctaButtonText.trim() ||
                          (lang === "ar"
                            ? "اطلب الآن عبر WhatsApp"
                            : "Order via WhatsApp")}
                      </span>
                    </div>
                  </div>

                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-extraContactLinks"
                      label={
                        lang === "ar"
                          ? "روابط التواصل الإضافية عند الحاجة"
                          : "Additional Contact Links (If Needed)"
                      }
                      required={false}
                      hint={
                        lang === "ar"
                          ? "مثل رقم هاتف ثانٍ، رابط موقع المحل على Google Maps، أو البريد الإلكتروني."
                          : "e.g. secondary phone number, Google Maps pin, or support email."
                      }
                      lang={lang}
                    />
                    <textarea
                      id="lm-extraContactLinks"
                      rows={2}
                      value={extraContactLinks}
                      onChange={(e) => setExtraContactLinks(e.target.value)}
                      placeholder={
                        lang === "ar"
                          ? "اختياري: رقم هاتف إضافي أو رابط خرائط Google..."
                          : "Optional: extra phone number or Google Maps link..."
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                    />
                  </div>
                </div>
              )}

              {/* ==================== STAGE 6: DOMAIN & EXTRA MATERIALS ==================== */}
              {currentStep === 5 && (
                <div className="space-y-6" data-testid="studio-stage-5">
                  <div className="space-y-3">
                    <StudioFieldLabel
                      label={
                        lang === "ar"
                          ? "هل تملك دوميناً (اسم نطاق) خاصاً بك حالياً؟"
                          : "Do you currently own a custom domain?"
                      }
                      required
                      lang={lang}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        data-testid="domain-yes-btn"
                        onClick={() => setOwnsDomain(true)}
                        className={cn(
                          "rounded-2xl border-2 p-4 text-start transition",
                          ownsDomain
                            ? "border-violet-600 bg-violet-50/50 shadow-xs"
                            : "border-slate-200 bg-white hover:border-violet-300"
                        )}
                      >
                        <p className="text-sm font-black text-staky-ink">
                          {lang === "ar"
                            ? "نعم، أملك دوميناً جاهزاً"
                            : "Yes, I already own a domain"}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {lang === "ar"
                            ? "سأدخل اسم الدومين ليقوم فريق STAKY بربطه عند التسليم النهائي."
                            : "Enter your domain so STAKY connects it on Vercel at final handover."}
                        </p>
                      </button>

                      <button
                        type="button"
                        data-testid="domain-no-btn"
                        onClick={() => {
                          setOwnsDomain(false);
                          clearError("domainName");
                        }}
                        className={cn(
                          "rounded-2xl border-2 p-4 text-start transition",
                          !ownsDomain
                            ? "border-violet-600 bg-violet-50/50 shadow-xs"
                            : "border-slate-200 bg-white hover:border-violet-300"
                        )}
                      >
                        <p className="text-sm font-black text-staky-ink">
                          {lang === "ar"
                            ? "لا، لا أملك دوميناً بعد"
                            : "No, I haven't bought a domain yet"}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {lang === "ar"
                            ? "سأعاين الصفحة على رابط Vercel أولاً ثم أشتري الدومين لاحقاً."
                            : "Preview on a temporary Vercel URL first, then purchase my domain."}
                        </p>
                      </button>
                    </div>
                  </div>

                  {ownsDomain ? (
                    <div data-testid="domain-input-box">
                      <StudioFieldLabel
                        htmlFor="lm-domainName"
                        label={
                          lang === "ar"
                            ? "أدخل اسم الدومين الخاص بك"
                            : "Enter Your Domain Name"
                        }
                        required
                        lang={lang}
                      />
                      <input
                        id="lm-domainName"
                        type="text"
                        dir="ltr"
                        value={domainName}
                        onChange={(e) => {
                          clearError("domainName");
                          setDomainName(e.target.value);
                        }}
                        placeholder="mybrand.ma"
                        className={cn(
                          "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm font-black text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10",
                          errors.domainName
                            ? "border-rose-400"
                            : "border-slate-200"
                        )}
                      />
                      <StudioFieldError message={errors.domainName} />
                    </div>
                  ) : (
                    <div
                      data-testid="domain-responsibility-notice"
                      className="rounded-3xl border border-amber-200 bg-amber-50/75 p-4 sm:p-5 flex items-start gap-3.5"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
                      <div className="space-y-1 text-xs sm:text-sm text-amber-950">
                        <p className="font-black">
                          {lang === "ar"
                            ? "توضيح مهم بخصوص شراء الدومين"
                            : "Important Note Regarding Domain Purchase"}
                        </p>
                        <p className="font-medium leading-relaxed text-amber-900">
                          {lang === "ar"
                            ? "أنت مسؤول عن شراء الدومين الخاص بك وتحمّل تكلفته (تكلفة الدومين غير مشمولة في سعر باقة Landing Mini). سنقوم بنشر الصفحة وإرسال رابط معاينة مؤقت على Vercel لمراجعتها أولاً، وعند شرائك للدومين تتولى STAKY ربطه بمشروع Vercel واختباره بالكامل قبل التسليم النهائي."
                            : "You are responsible for purchasing your own domain and covering its registration fee (not included in the Landing Mini price). We will publish your temporary preview on Vercel first, then connect and test your domain upon final delivery."}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Extra Reference Links */}
                  <div>
                    <StudioFieldLabel
                      htmlFor="lm-extraReferenceLinks"
                      label={
                        lang === "ar"
                          ? "روابط مرجعية إضافية"
                          : "Additional Reference Links"
                      }
                      required={false}
                      hint={
                        lang === "ar"
                          ? "مثل رابط فيديو للمنتج، مجلد Google Drive، أو صفحة استلهام."
                          : "e.g. Google Drive folder, product video link, or inspiration URL."
                      }
                      lang={lang}
                    />
                    <input
                      id="lm-extraReferenceLinks"
                      type="text"
                      dir="ltr"
                      value={extraReferenceLinks}
                      onChange={(e) => setExtraReferenceLinks(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-staky-ink outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                    />
                  </div>

                  {/* Additional Reference Files (Images or PDFs) */}
                  <div>
                    <StudioFieldLabel
                      label={
                        lang === "ar"
                          ? "ملفات مرجعية إضافية (صور أو ملف PDF)"
                          : "Additional Reference Files (Images or PDF)"
                      }
                      required={false}
                      hint={
                        lang === "ar"
                          ? "كتالوج المنتج، شهادة جودة، أو صور إضافية مساندة (حتى 4 ملفات)."
                          : "Optional product brochure, spec sheet PDF, or extra assets (up to 4 files)."
                      }
                      lang={lang}
                    />
                    <StudioMultiFileUploader
                      values={additionalFiles}
                      onChange={setAdditionalFiles}
                      preset="reference_file"
                      maxFiles={4}
                      lang={lang}
                      emptyTitle={
                        lang === "ar"
                          ? "رفع ملفات أو مستندات مرجعية إضافية"
                          : "Upload extra reference images or PDF"
                      }
                      emptySub="PNG, JPG, WebP, PDF (Max 8MB)"
                    />
                  </div>
                </div>
              )}

              {/* ==================== STAGE 7: COMPREHENSIVE REVIEW ==================== */}
              {currentStep === 6 && (
                <div className="space-y-5" data-testid="studio-stage-6">
                  {/* 1. Company & Logo Review */}
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-black text-staky-ink">
                        {lang === "ar"
                          ? "1. بيانات الشركة والشعار"
                          : "1. Company & Brand Identity"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => goToStep(0)}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-violet-700 border border-violet-200 hover:bg-violet-50 transition"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>{lang === "ar" ? "تعديل" : "Edit"}</span>
                      </button>
                    </div>
                    <div className="flex items-start gap-4">
                      {brandLogo && (
                        <div className="h-16 w-16 shrink-0 rounded-2xl border border-slate-200 bg-white p-1.5 flex items-center justify-center">
                          <img
                            src={brandLogo.dataUrl}
                            alt={brandLogo.name}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="space-y-1 text-xs sm:text-sm min-w-0">
                        <p className="font-black text-staky-ink">
                          {brandName || "—"}
                          <span className="ms-2 font-bold text-violet-700">
                            ({businessType || "—"})
                          </span>
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                          {businessSummary}
                        </p>
                        {socialLinks && (
                          <p className="text-xs text-slate-500 truncate" dir="ltr">
                            {socialLinks}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 2. Product & Uploaded Images Review */}
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-black text-staky-ink">
                        {lang === "ar"
                          ? "2. معلومات المنتج والصور المرفوعة"
                          : "2. Product Details & Uploaded Photos"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-violet-700 border border-violet-200 hover:bg-violet-50 transition"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>{lang === "ar" ? "تعديل" : "Edit"}</span>
                      </button>
                    </div>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-black text-staky-ink">
                          {productName}
                        </span>
                        <span
                          className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-black text-emerald-800"
                          dir="ltr"
                        >
                          {hasPromo
                            ? `${promoPrice} (بدل ${originalPrice})`
                            : productPrice}
                        </span>
                      </div>
                      {hasPromo && promoDetails && (
                        <p className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                          {promoDetails}
                        </p>
                      )}
                      <p className="text-slate-600 leading-relaxed">
                        {productDescription}
                      </p>
                      {cleanFeaturesList.length > 0 && (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                          {cleanFeaturesList.map((f, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
                            >
                              <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {productImages.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {productImages.map((img) => (
                          <div
                            key={img.id}
                            className="h-16 w-16 overflow-hidden rounded-xl border border-slate-200 bg-white"
                          >
                            <img
                              src={img.dataUrl}
                              alt={img.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 3. Design & Colors Review */}
                  <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-black text-staky-ink">
                        {lang === "ar"
                          ? "3. أسلوب التصميم والألوان"
                          : "3. Design Style & Brand Colors"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-violet-700 border border-violet-200 hover:bg-violet-50 transition"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>{lang === "ar" ? "تعديل" : "Edit"}</span>
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                      <span className="rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-black uppercase text-white">
                        {designStyle}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-bold">
                        <span
                          style={{ backgroundColor: primaryColor }}
                          className="h-4 w-4 rounded-full border border-slate-200"
                        />
                        <span dir="ltr">{primaryColor}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-bold">
                        <span
                          style={{ backgroundColor: accentColor }}
                          className="h-4 w-4 rounded-full border border-slate-200"
                        />
                        <span dir="ltr">{accentColor}</span>
                      </span>
                      {designReferenceImage && (
                        <div className="h-12 w-12 overflow-hidden rounded-xl border border-slate-200 bg-white">
                          <img
                            src={designReferenceImage.dataUrl}
                            alt={designReferenceImage.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    {designNotes && (
                      <p className="text-xs font-medium text-slate-600">
                        {designNotes}
                      </p>
                    )}
                  </div>

                  {/* 4. Language, Contact & Domain Review */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs sm:text-sm font-black text-staky-ink">
                          {lang === "ar" ? "4. اللغة المختارة" : "4. Language"}
                        </h3>
                        <button
                          type="button"
                          onClick={() => goToStep(3)}
                          className="text-xs font-extrabold text-violet-700 hover:underline"
                        >
                          {lang === "ar" ? "تعديل" : "Edit"}
                        </button>
                      </div>
                      <p className="text-sm font-black text-violet-800">
                        {selectedLanguage
                          ? `${lang === "ar" ? selectedLanguage.nameAr : selectedLanguage.nameEn}${
                              languageVariant ? ` (${languageVariant})` : ""
                            }`
                          : "—"}
                      </p>
                      <p className="text-xs font-bold text-slate-600">
                        {TIER_META[activeTier][lang === "ar" ? "badgeAr" : "badgeEn"]} •{" "}
                        {automaticDirection.toUpperCase()}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs sm:text-sm font-black text-staky-ink">
                          {lang === "ar"
                            ? "5. التواصل والدومين"
                            : "5. Contact & Domain"}
                        </h3>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => goToStep(4)}
                            className="text-xs font-extrabold text-violet-700 hover:underline"
                          >
                            {lang === "ar" ? "التواصل" : "Contact"}
                          </button>
                          <span className="text-slate-300">•</span>
                          <button
                            type="button"
                            onClick={() => goToStep(5)}
                            className="text-xs font-extrabold text-violet-700 hover:underline"
                          >
                            {lang === "ar" ? "الدومين" : "Domain"}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs font-black text-staky-ink" dir="ltr">
                        WhatsApp: {ordersWhatsappNumber}
                      </p>
                      <p className="text-xs font-bold text-slate-600">
                        {lang === "ar" ? "زر الطلب:" : "CTA:"} «{ctaButtonText}»
                      </p>
                      <p className="text-xs font-bold text-slate-600">
                        {ownsDomain
                          ? `${lang === "ar" ? "الدومين:" : "Domain:"} ${domainName}`
                          : lang === "ar"
                            ? "الدومين: يشتريه العميل لاحقاً وتربطه STAKY عند التسليم"
                            : "Domain: Client purchases domain; STAKY connects at handover"}
                      </p>
                    </div>
                  </div>

                  {/* 5. Approved Landing Mini Package Specs Summary */}
                  <div className="rounded-3xl border border-violet-200/90 bg-gradient-to-br from-violet-50/60 via-white to-blue-50/40 p-5 space-y-3">
                    <h3 className="text-sm font-black text-staky-ink">
                      {lang === "ar"
                        ? "مواصفات باقة Landing Mini المعتمدة"
                        : "Approved Landing Mini Package Scope"}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-slate-700">
                      {landingMiniPkg.scopeLimits.map((lim, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-violet-600 shrink-0" />
                          <span>{lim[lang]}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Final Price Box before Submit */}
                  <div className="rounded-3xl bg-slate-950 p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-slate-300">
                        {lang === "ar"
                          ? "السعر النهائي الإجمالي لطلب Landing Mini"
                          : "Final Total Price for Landing Mini"}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {lang === "ar"
                          ? `السعر الأساسي ${formatNumber(basePrice)} DH × معامل اللغة (${activeMultiplier}) • الدومين غير مشمول`
                          : `Base ${formatNumber(basePrice)} DH × Tier (${activeMultiplier}) • Domain excluded`}
                      </p>
                    </div>
                    <p
                      data-testid="review-final-price"
                      className="text-3xl font-black text-amber-300"
                      dir="ltr"
                    >
                      {formatNumber(finalPrice)} DH
                    </p>
                  </div>

                  {submitError && (
                    <div
                      data-testid="submit-error-banner"
                      className="rounded-2xl border border-rose-300 bg-rose-50 p-4 flex items-start gap-3 text-xs sm:text-sm font-bold text-rose-800"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}
                </div>
              )}

              {/* ==================== STEP FOOTER NAVIGATION ==================== */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {currentStep > 0 ? (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handlePrevStep}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-xs sm:text-sm font-extrabold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition"
                  >
                    <PrevArrowIcon className="h-4 w-4" />
                    <span>
                      {lang === "ar" ? "المرحلة السابقة" : "Previous Step"}
                    </span>
                  </button>
                ) : (
                  <Link
                    href="/packages/landing-mini"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-extrabold text-slate-600 hover:bg-slate-50 transition"
                  >
                    <PrevArrowIcon className="h-4 w-4" />
                    <span>
                      {lang === "ar" ? "تفاصيل الباقة" : "Package Details"}
                    </span>
                  </Link>
                )}

                {currentStep < STUDIO_STEPS.length - 1 ? (
                  <button
                    type="button"
                    data-testid="studio-next-btn"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3.5 text-xs sm:text-sm font-black text-white shadow-md shadow-violet-600/20 hover:brightness-105 transition"
                  >
                    <span>
                      {lang === "ar"
                        ? "متابعة للمرحلة التالية"
                        : "Continue to Next Step"}
                    </span>
                    <NextArrowIcon className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    data-testid="studio-submit-btn"
                    disabled={submitting}
                    onClick={handleSubmitOrder}
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-7 py-4 text-sm font-black text-white shadow-lg shadow-emerald-600/25 hover:brightness-105 disabled:opacity-60 disabled:cursor-not-allowed transition"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>
                          {lang === "ar"
                            ? "جارٍ حفظ الطلب ورفع الملفات..."
                            : "Saving Order & Uploading Assets..."}
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        <span>
                          {lang === "ar"
                            ? `تأكيد وإرسال طلب Landing Mini (${formatNumber(finalPrice)} DH)`
                            : `Confirm & Submit Order (${formatNumber(finalPrice)} DH)`}
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ==================== LIVE STICKY SUMMARY SIDEBAR (4 COLS) ==================== */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-[2rem] border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-[11px] font-extrabold text-violet-600">
                    {lang === "ar" ? "ملخص حي لمشروعك" : "Live Project Brief"}
                  </p>
                  <h3 className="text-lg font-black text-staky-ink">
                    Landing Mini
                  </h3>
                </div>
                {brandLogo ? (
                  <div className="h-11 w-11 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1">
                    <img
                      src={brandLogo.dataUrl}
                      alt={brandLogo.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <span
                    style={{
                      background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-white font-black text-sm shadow-xs"
                  >
                    LM
                  </span>
                )}
              </div>

              {/* Price Vault */}
              <div className="rounded-2xl bg-slate-950 p-4 text-white">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-300">
                    {lang === "ar" ? "السعر النهائي" : "Final Price"}
                  </span>
                  <span className="text-[11px] font-extrabold text-amber-300" dir="ltr">
                    {formatNumber(basePrice)} DH × {activeMultiplier}
                  </span>
                </div>
                <p
                  data-testid="sidebar-final-price"
                  className="mt-1 text-2xl font-black tracking-tight text-white"
                  dir="ltr"
                >
                  {formatNumber(finalPrice)} DH
                </p>
                <p className="mt-1 text-[11px] font-semibold text-slate-300">
                  {selectedLanguage
                    ? `${lang === "ar" ? selectedLanguage.nameAr : selectedLanguage.nameEn} (${automaticDirection.toUpperCase()})`
                    : lang === "ar"
                      ? "السعر الأساسي قبل اختيار اللغة: 350 DH"
                      : "Base price: 350 DH"}
                </p>
              </div>

              {/* Live Choices Digest */}
              <dl className="space-y-3 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-bold text-slate-400">
                    {lang === "ar" ? "العلامة:" : "Brand:"}
                  </dt>
                  <dd className="font-extrabold text-staky-ink text-end truncate max-w-[180px]">
                    {brandName.trim() || "—"}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-bold text-slate-400">
                    {lang === "ar" ? "المنتج:" : "Product:"}
                  </dt>
                  <dd className="font-extrabold text-staky-ink text-end truncate max-w-[180px]">
                    {productName.trim() || "—"}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-bold text-slate-400">
                    {lang === "ar" ? "الصور المرفوعة:" : "Photos:"}
                  </dt>
                  <dd className="font-extrabold text-staky-ink">
                    {productImages.length}/6
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-bold text-slate-400">
                    {lang === "ar" ? "التصميم:" : "Style:"}
                  </dt>
                  <dd className="inline-flex items-center gap-1.5 font-extrabold text-staky-ink uppercase">
                    <span
                      style={{ backgroundColor: primaryColor }}
                      className="h-3 w-3 rounded-full border border-slate-200"
                    />
                    <span
                      style={{ backgroundColor: accentColor }}
                      className="h-3 w-3 rounded-full border border-slate-200"
                    />
                    <span>{designStyle}</span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="font-bold text-slate-400">
                    {lang === "ar" ? "مدة التنفيذ:" : "Delivery:"}
                  </dt>
                  <dd className="font-extrabold text-emerald-700">
                    {landingMiniPkg.deliveryDays[lang]}
                  </dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-slate-100 text-[11px] font-medium text-slate-500 leading-relaxed">
                {lang === "ar"
                  ? "• النشر عبر GitHub + Vercel مع رابط معاينة مؤقت للمراجعة وتعديل واحد مشمول قبل ربط دومينك النهائي."
                  : "• Deployed via GitHub + Vercel with temporary preview link, 1 included revision, and custom domain connection."}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
