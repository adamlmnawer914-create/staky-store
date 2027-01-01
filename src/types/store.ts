export type Lang = "ar" | "en";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface ProcessStep {
  step: number;
  title: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
  icon: string;
}

export interface FAQItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  category?: "general" | "service";
  serviceSlug?: string;
}

export interface ServiceComparison {
  title: LocalizedText;
  subtitle: LocalizedText;
  columns: {
    label: LocalizedText;
    badge: LocalizedText;
    color: string;
    points: LocalizedText[];
  }[];
}

export interface Service {
  id: string;
  number: string; // "01" .. "08"
  slug: string;
  name: LocalizedText;
  shortTitle: LocalizedText;
  tagline: LocalizedText;
  intro: LocalizedText;
  icon: string;
  gradient: string;
  accentColor: string;
  softBg: string;
  isMonthly?: boolean;
  isComingSoon?: boolean;
  comingSoonMessage?: {
    title?: LocalizedText;
    paragraphs: LocalizedText[];
  };
  pricingEditableNote?: boolean;
  whatWeDeliver: LocalizedText[];
  problemsSolved: LocalizedText[];
  idealFor: LocalizedText[];
  practicalExamples: LocalizedText[];
  processSteps: ProcessStep[];
  toolsAndTech: string[];
  comparison: ServiceComparison;
  faqs: { question: LocalizedText; answer: LocalizedText }[];
  groups: PackageGroup[];
}

export interface PackageGroup {
  id: string;
  slug: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
  badge?: LocalizedText;
}

export interface PackageAddon {
  name: LocalizedText;
  price: number;
}

export interface PackageItem {
  id: string;
  slug: string;
  serviceId: string;
  serviceSlug: string;
  groupId: string;
  name: string;
  tierOrder: number;
  price: number; // Base price in DH
  isStartingFrom: boolean; // True when "+"
  isMonthly: boolean;
  isProposedPrice: boolean; // True for the last 6 services (editable before official launch)
  isPopular?: boolean;
  isVisible: boolean;
  deliveryDays: LocalizedText;
  revisions: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  included: LocalizedText[];
  scopeLimits: LocalizedText[];
  notIncluded: LocalizedText[];
  addons: PackageAddon[];
  bestFor: LocalizedText;
  demoUrl?: string;
  includedLanguages?: number;
  availableLanguagesNote?: LocalizedText;
  clientRequirements?: LocalizedText[];
  deliveryWorkflow?: {
    step: number;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  deliveryNote?: LocalizedText;
  orderCtaLabel?: LocalizedText;
  standaloneOrderPending?: boolean;
  standaloneOrderUrl?: string;
}

export interface PortfolioItem {
  id: string;
  title: LocalizedText;
  serviceSlug: string;
  serviceLabel: LocalizedText;
  category: string;
  badge: "Demo" | "Concept";
  description: LocalizedText;
  tags: string[];
  gradient: string;
  accent: string;
  previewUrl?: string;
  visualType: "landing" | "ecommerce" | "mobile" | "system" | "ai" | "branding" | "uiux" | "motion";
  isVisible: boolean;
}

export type OrderStatus = "new" | "contacted" | "in_review" | "quoted" | "archived";

export type PricingTierId = "tier1" | "tier2" | "tier3";

export const TIER_MULTIPLIERS: Record<PricingTierId, number> = {
  tier1: 1,
  tier2: 2,
  tier3: 4,
};

export type LanguageGroupId =
  | "moroccan"
  | "msa"
  | "maghreb"
  | "nile"
  | "levant"
  | "iraq"
  | "gulf"
  | "foreign";

export interface ProjectLanguageOption {
  id: string;
  nameAr: string;
  nameEn: string;
  groupId: LanguageGroupId | string;
  groupLabel: LocalizedText;
  tier: PricingTierId;
  variants?: string[];
  isActive: boolean;
  order: number;
}

export type LanguageSuggestionStatus = "pending" | "approved" | "dismissed";

export interface LanguageSuggestion {
  id: string;
  createdAt: string;
  requestedLanguage: string;
  packageId?: string;
  packageName?: string;
  serviceSlug?: string;
  customerName?: string;
  customerPhone?: string;
  status: LanguageSuggestionStatus;
  assignedTier?: PricingTierId;
  notes?: string;
}

export interface SelectedLanguageEntry {
  languageId?: string;
  nameAr: string;
  nameEn?: string;
  variant?: string;
  tier?: PricingTierId;
  customText?: string;
}

export interface OrderUploadedAsset {
  id: string;
  category: "logo" | "product" | "design_reference" | "additional";
  name: string;
  mimeType: string;
  size: number;
  url: string;
  previewDataUrl?: string;
}

export type LandingMiniDesignStyle = "minimal" | "luxury" | "modern" | "creative";

export interface LandingMiniBrief {
  // Stage 1: Brand & Company
  brandName: string;
  businessType: string;
  businessSummary: string;
  socialLinks?: string;
  // Stage 2: Product
  productName: string;
  productPrice: string;
  productDescription: string;
  productFeatures: string[];
  hasPromo: boolean;
  originalPrice?: string;
  promoPrice?: string;
  promoDetails?: string;
  // Stage 3: Design & Identity
  designStyle: LandingMiniDesignStyle;
  paletteName?: string;
  primaryColor: string;
  accentColor: string;
  designNotes?: string;
  // Stage 4: Language & Direction
  languageDirection: "rtl" | "ltr";
  // Stage 5: Contact Settings
  ordersWhatsappNumber: string;
  ctaButtonText: string;
  extraContactLinks?: string;
  // Stage 6: Domain & Extra Materials
  ownsDomain: boolean;
  domainName?: string;
  extraReferenceLinks?: string;
}

export interface ProjectOrder {
  id: string;
  reference: string;
  createdAt: string;
  status: OrderStatus;
  orderSource?: "standard" | "landing-mini";
  fullName: string;
  phone: string;
  companyName?: string;
  email?: string;
  serviceSlug: string;
  serviceName: string;
  packageId: string;
  packageName: string;
  packagePrice: number;
  basePackagePrice?: number;
  pricingTier?: PricingTierId;
  pricingMultiplier?: number;
  projectLanguageId?: string;
  projectLanguageName?: string;
  projectLanguageNameEn?: string;
  projectLanguageVariant?: string;
  projectLanguageCustom?: string;
  projectLanguagesSelected?: SelectedLanguageEntry[];
  pricePendingReview?: boolean;
  isStartingFrom: boolean;
  isMonthly: boolean;
  projectDescription: string;
  budget?: string;
  referenceLinks?: string;
  uploadedFiles: { name: string; size: number; type: string; url?: string }[];
  uploadedAssets?: OrderUploadedAsset[];
  landingMiniBrief?: LandingMiniBrief;
  notes?: string;
}

export interface SiteSettings {
  brandName: string;
  storeName: string;
  slogan: string;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  whatsappNumber: string;
  displayPhone: string;
  email: string;
  location: LocalizedText;
  socialLinks: {
    instagram: string;
    linkedin: string;
    behance: string;
    tiktok: string;
  };
  pricingDisclaimerVisible: boolean;
}

export interface StoreData {
  settings: SiteSettings;
  services: Service[];
  packages: PackageItem[];
  portfolio: PortfolioItem[];
  faqs: FAQItem[];
  orders: ProjectOrder[];
  projectLanguages: ProjectLanguageOption[];
  languageSuggestions: LanguageSuggestion[];
  updatedAt: string;
}
