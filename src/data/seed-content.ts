import type { FAQItem, PortfolioItem, SiteSettings } from "@/types/store";
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from "@/lib/utils";

export const SEED_SETTINGS: SiteSettings = {
  brandName: "STAKY STORE",
  storeName: "STAKY STORE",
  slogan: "Make Ideas Move.",
  heroTitle: {
    ar: "نحوّل أفكارك إلى تجارب رقمية استثنائية.",
    en: "We turn your ideas into extraordinary digital experiences.",
  },
  heroSubtitle: {
    ar: "From Ideas to Digital Excellence — منصة STAKY STORE الرسمية لاستعراض جميع خدماتنا الرقمية الثماني وباقاتها الشاملة الـ 69 بكل وضوح وشفافية.",
    en: "From Ideas to Digital Excellence — STAKY STORE's official platform showcasing our 8 core digital services and 69 transparent packages.",
  },
  whatsappNumber: WHATSAPP_NUMBER,
  displayPhone: DISPLAY_PHONE,
  email: "hello@staky.store",
  location: {
    ar: "المغرب — خدماتنا متاحة محلياً ودولياً",
    en: "Morocco — Serving clients locally & globally",
  },
  socialLinks: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    behance: "https://behance.net",
    tiktok: "https://tiktok.com",
  },
  pricingDisclaimerVisible: true,
};

// Strictly labeled Demo / Concept — zero fabricated client claims or testimonials
export const SEED_PORTFOLIO: PortfolioItem[] = [
  {
    id: "port-01",
    title: { ar: "نموذج Store Mini — متجر إلكتروني (1,200 DH)", en: "Store Mini — E-commerce Demo (1,200 DH)" },
    serviceSlug: "web-design-development",
    serviceLabel: { ar: "المتاجر الإلكترونية • Store Mini", en: "E-commerce • Store Mini" },
    category: "ecommerce",
    badge: "Demo",
    description: {
      ar: "نموذج حي رسمي من أعمال STAKY STORE لباقة Store Mini بسعر 1,200 DH — يوضح مستوى التصميم، سرعة التصفح، وسلة الشراء على الهاتف والحاسوب.",
      en: "Official live STAKY STORE demo for the Store Mini package (1,200 DH), showcasing storefront polish, mobile speed, and checkout flow.",
    },
    tags: ["Store Mini", "1,200 DH", "Live Demo"],
    gradient: "from-pink-500 via-rose-400 to-orange-400",
    accent: "#EC4899",
    previewUrl: "https://staky-store-mini.vercel.app/",
    visualType: "ecommerce",
    isVisible: true,
  },
  {
    id: "port-02",
    title: { ar: "نموذج Landing Mini — صفحة هبوط (350 DH)", en: "Landing Mini — Landing Page Demo (350 DH)" },
    serviceSlug: "web-design-development",
    serviceLabel: { ar: "صفحات الهبوط • Landing Mini", en: "Landing Pages • Landing Mini" },
    category: "landing",
    badge: "Demo",
    description: {
      ar: "نموذج حي رسمي من أعمال STAKY STORE لباقة Landing Mini بسعر 350 DH — يوضح جودة التصميم وسرعة الإطلاق وتوجيه الزائر مباشرة نحو الطلب.",
      en: "Official live STAKY STORE demo for the Landing Mini package (350 DH), demonstrating clean visual hierarchy and direct conversion flow.",
    },
    tags: ["Landing Mini", "350 DH", "Live Demo"],
    gradient: "from-violet-600 via-indigo-500 to-cyan-400",
    accent: "#6366F1",
    previewUrl: "https://staky-landing-mini.vercel.app/",
    visualType: "landing",
    isVisible: true,
  },
  {
    id: "port-03",
    title: { ar: "تطبيق QuickBook لحجز المواعيد", en: "QuickBook Booking App" },
    serviceSlug: "mobile-app-development",
    serviceLabel: { ar: "تطبيقات الهاتف", en: "Mobile Apps" },
    category: "mobile",
    badge: "Concept",
    description: {
      ar: "مفهوم تصميمي لتطبيق Android و iOS لحجز المواعيد الفوري مع إشعارات وتتبع الحالة.",
      en: "Mobile app concept for iOS & Android simplifying instant booking, reminders, and live status tracking.",
    },
    tags: ["Flutter", "iOS & Android", "UI/UX"],
    gradient: "from-blue-600 via-sky-500 to-cyan-400",
    accent: "#3B82F6",
    visualType: "mobile",
    isVisible: true,
  },
  {
    id: "port-04",
    title: { ar: "لوحة تحكم Flux لإدارة المخزون والطلبات", en: "Flux Inventory & Order Dashboard" },
    serviceSlug: "software-systems",
    serviceLabel: { ar: "البرمجيات والأنظمة", en: "Software & Systems" },
    category: "system",
    badge: "Demo",
    description: {
      ar: "نموذج استعراضي لنظام ERP/CRM خفيف يتابع المبيعات، المخزون، وصلاحيات الفريق في شاشة واحدة.",
      en: "Demo ERP/CRM interface unifying sales metrics, stock levels, and team permissions in one clean workspace.",
    },
    tags: ["Dashboard", "ERP/CRM", "Analytics"],
    gradient: "from-emerald-500 via-teal-500 to-blue-500",
    accent: "#14B8A6",
    visualType: "system",
    isVisible: true,
  },
  {
    id: "port-05",
    title: { ar: "مساعد STAKY STORE AI لخدمة العملاء", en: "STAKY STORE AI Support Assistant" },
    serviceSlug: "ai-automation",
    serviceLabel: { ar: "الذكاء الاصطناعي", en: "AI & Automation" },
    category: "ai",
    badge: "Concept",
    description: {
      ar: "نموذج لمساعد ذكي متعدد اللغات يجيب على استفسارات WhatsApp ويسجل الطلبات تلقائياً.",
      en: "Concept of a multilingual AI concierge answering WhatsApp inquiries and logging qualified leads automatically.",
    },
    tags: ["AI Agent", "n8n", "WhatsApp API"],
    gradient: "from-fuchsia-500 via-purple-600 to-indigo-600",
    accent: "#A855F7",
    visualType: "ai",
    isVisible: true,
  },
  {
    id: "port-06",
    title: { ar: "مفهوم هوية بصرية — Nova Studio", en: "Nova Studio Brand System" },
    serviceSlug: "branding-visual-identity",
    serviceLabel: { ar: "الهوية البصرية", en: "Branding" },
    category: "branding",
    badge: "Concept",
    description: {
      ar: "استعراض أسلوب بناء دليل العلامة التجارية، لوحة الألوان المتدرجة، والتطبيقات البصرية العصرية.",
      en: "Concept showcase illustrating brand guidelines, vibrant gradient palettes, and modern visual applications.",
    },
    tags: ["Brand Book", "Visual System", "Identity"],
    gradient: "from-amber-400 via-orange-500 to-pink-500",
    accent: "#F97316",
    visualType: "branding",
    isVisible: true,
  },
];

export const SEED_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: { ar: "كيف أختار الباقة المناسبة لمشروعي؟", en: "How do I choose the right package for my project?" },
    answer: {
      ar: "يمكنك تصفح صفحة كل خدمة لقراءة الفرق بين المستويات، أو استخدام جدول المقارنة داخل كل خدمة. وإذا كنت غير متأكد، اضغط على زر WhatsApp وسنرشدك للباقة الأنسب لميزانيتك وأهدافك مجاناً.",
      en: "Browse each service page to review tier differences and comparison tables. If you're unsure, message us on WhatsApp and we'll recommend the best fit for your goals and budget.",
    },
    category: "general",
  },
  {
    id: "faq-2",
    question: { ar: "ماذا تعني عبارة «ابتداءً من» بجانب بعض الأسعار؟", en: "What does 'Starting from' next to some prices mean?" },
    answer: {
      ar: "تشير عبارة «ابتداءً من» (وعلامة +) إلى أن السعر الموضح هو الحد الأدنى للانطلاق، بينما يعتمد السعر النهائي الدقيق على نطاق المشروع، عدد الشاشات أو الوحدات، والتكاملات المطلوبة.",
      en: "'Starting from' (and the + mark) indicates the entry baseline. Final pricing is confirmed after reviewing your exact scope, screen/module count, and required integrations.",
    },
    category: "general",
  },
  {
    id: "faq-3",
    question: { ar: "هل يوجد دفع إلكتروني مباشر عند إرسال الطلب؟", en: "Is online payment required when submitting a request?" },
    answer: {
      ar: "لا، في المرحلة الحالية نستقبل طلبك أولاً عبر المنصة أو WhatsApp، نراجع جميع التفاصيل ونؤكد النطاق والمدة الزمنية معك، ثم نبدأ الاتفاق والدفع بطريقة واضحة وآمنة.",
      en: "No. We review your project request first, align on exact deliverables and timeline together, and then finalize the agreement and payment safely.",
    },
    category: "general",
  },
  {
    id: "faq-4",
    question: { ar: "هل أسعار الخدمات الست الأخيرة ثابتة أم قابلة للتحديث؟", en: "Are prices for the last 6 services fixed?" },
    answer: {
      ar: "الأسعار المعروضة للخدمات الست الأخيرة (التطبيقات، البرمجيات، الذكاء الاصطناعي، الهوية البصرية، UI/UX، الموشن جرافيك، والتسويق الرقمي) هي أسعار أولية مقترحة ومخزّنة بشكل ديناميكي قابل للتعديل المباشر من لوحة الإدارة قبل الاعتماد النهائي.",
      en: "Prices for those services are dynamic proposed baselines editable directly from STAKY STORE's protected Admin Dashboard before final publication.",
    },
    category: "general",
  },
  {
    id: "faq-5",
    question: { ar: "هل تدعم مشاريعكم اللغة العربية RTL واللغات الأخرى؟", en: "Do your projects support Arabic RTL and other languages?" },
    answer: {
      ar: "نعم بالتأكيد. جميع مواقعنا وتطبيقاتنا ولوحات التحكم تُبنى بدعم احترافي كامل للغة العربية من اليمين إلى اليسار (RTL)، مع إمكانية إضافة الفرنسية أو الإنجليزية بسهولة.",
      en: "Yes. Every website, app, and dashboard is engineered with native Arabic RTL support, with effortless French and English localization options.",
    },
    category: "general",
  },
  {
    id: "faq-6",
    question: { ar: "كيف أتواصل مباشرة مع فريق STAKY STORE؟", en: "How can I reach the STAKY STORE team directly?" },
    answer: {
      ar: "يمكنك إرسال طلب مشروع من داخل أي صفحة باقة، أو التواصل معنا فوراً عبر WhatsApp على الرقم الرسمي +212 658-230-526 مع تضمين اسم الخدمة والباقة تلقائياً.",
      en: "Submit a project request from any package page, or reach us directly on WhatsApp at +212 658-230-526 with your chosen service and package pre-filled.",
    },
    category: "general",
  },
];
