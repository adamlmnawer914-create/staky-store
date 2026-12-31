import type { Service } from "@/types/store";

export const SEED_SERVICES: Service[] = [
  {
    id: "srv-web",
    number: "01",
    slug: "web-design-development",
    name: {
      ar: "تصميم وتطوير المواقع والمتاجر الإلكترونية",
      en: "Web Design & Development",
    },
    shortTitle: { ar: "المواقع والمتاجر", en: "Web & E-commerce" },
    tagline: {
      ar: "من صفحات الهبوط عالية التحويل إلى المتاجر الإلكترونية المتكاملة القابلة للتوسع.",
      en: "From high-converting landing pages to scalable, full-featured e-commerce stores.",
    },
    intro: {
      ar: "موقعك الإلكتروني هو واجهة علامتك التجارية الأولى ومدير مبيعاتك الذي يعمل 24/7. في STAKY نصمم ونطور صفحات هبوط مركزة على التحويل ومتاجر إلكترونية سريعة تمنح عملاءك تجربة شراء سلسة على الهاتف والحاسوب.",
      en: "Your website is your brand's first impression and 24/7 sales engine. At STAKY, we craft conversion-focused landing pages and fast e-commerce stores with seamless shopping experiences across all devices.",
    },
    icon: "Globe",
    gradient: "from-violet-600 via-blue-500 to-cyan-400",
    accentColor: "#6366F1",
    softBg: "from-violet-50/90 via-blue-50/70 to-cyan-50/60",
    whatWeDeliver: [
      { ar: "صفحات هبوط (Landing Pages) مصممة لتحويل الزوار إلى عملاء وطلبات.", en: "Conversion-engineered landing pages built to turn visitors into leads." },
      { ar: "متاجر إلكترونية متكاملة مع سلة شراء، تصنيفات، وإدارة طلبات سهلة.", en: "Full e-commerce stores with cart, categories, and order management." },
      { ar: "تجربة استخدام سريعة ومتجاوبة بالكامل مع الهواتف والأجهزة اللوحية.", en: "Lightning-fast, fully responsive UX on mobile, tablet, and desktop." },
      { ar: "تهيئة أساسية لمحركات البحث (SEO) وربط أدوات التحليل والـ Pixel.", en: "Technical SEO setup plus analytics and ad pixel integration." },
    ],
    problemsSolved: [
      { ar: "انخفاض معدل التحويل رغم إنفاق ميزانية على الإعلانات.", en: "Low conversion rates despite spending on paid advertising." },
      { ar: "بطء الموقع أو صعوبة تصفحه وطلب المنتجات من الهاتف.", en: "Slow load times or clunky mobile browsing and checkout." },
      { ar: "ضياع الطلبات بين رسائل WhatsApp وعدم وجود نظام منظم.", en: "Lost orders scattered across DMs without an organized catalog." },
      { ar: "تصميم تقليدي لا يعكس قيمة العلامة التجارية ومصداقيتها.", en: "Dated design that fails to convey brand credibility and value." },
    ],
    idealFor: [
      { ar: "أصحاب المشاريع التجارية والعلامات المحلية الراغبة في البيع أونلاين.", en: "Local businesses and DTC brands launching online sales." },
      { ar: "مطلقو الحملات الإعلانية الذين يحتاجون صفحة هبوط قوية.", en: "Marketers running paid campaigns needing high-converting landing pages." },
      { ar: "الشركات والمؤسسات التي تبحث عن حضور رقمي بمستوى عالمي.", en: "Companies seeking a world-class digital storefront or corporate site." },
    ],
    practicalExamples: [
      { ar: "صفحة هبوط لمنتج واحد مع نموذج طلب مباشر وربط WhatsApp.", en: "Single-product landing page with direct order form & WhatsApp checkout." },
      { ar: "متجر أزياء أو مستحضرات تجميل بتصنيفات متعددة وخيارات مقاس/لون.", en: "Fashion or beauty store with variants, filters, and smooth cart." },
      { ar: "موقع تعريفي لشركة خدمات مع صفحات خدمات ونماذج طلب عروض أسعار.", en: "Agency/corporate website with service pages and quote request flows." },
      { ar: "متجر متعدد اللغات (عربي/فرنسي/إنجليزي) بربط شركات الشحن والدفع.", en: "Multi-language e-commerce platform with shipping & payment integrations." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "تحديد الهدف والمنتجات والتصنيفات", en: "Goal, Products & Taxonomy Mapping" },
        description: { ar: "نحلل نوع نشاطك، نحدد هل الأنسب Landing Page أم متجر إلكتروني، ونرتب الأقسام والمنتجات والرسالة التسويقية.", en: "We analyze your business model, pick Landing Page vs E-commerce, and structure categories, products, and messaging." },
        duration: { ar: "1 - 3 أيام", en: "1 - 3 days" },
        icon: "Target",
      },
      {
        step: 2,
        title: { ar: "تصميم الواجهة وتجربة الشراء", en: "UI Design & Conversion Flow" },
        description: { ar: "نصمم واجهة بصرية متناسقة مع هويتك، مع تركيز خاص على سهولة التصفح ووضوح أزرار الطلب وسلة الشراء.", en: "We craft a bespoke UI aligned with your brand, prioritizing effortless navigation, clear CTAs, and frictionless checkout." },
        duration: { ar: "2 - 6 أيام", en: "2 - 6 days" },
        icon: "Palette",
      },
      {
        step: 3,
        title: { ar: "التطوير، السلة، ونظام الطلبات", en: "Development, Cart & Order System" },
        description: { ar: "نحوّل التصميم إلى موقع سريع ومتجاوب، مع بناء سلة الشراء، صفحات المنتجات، ونماذج الطلب أو بوابات الدفع والتوصيل.", en: "We build the responsive site, shopping cart, product pages, order workflows, and shipping/payment integrations." },
        duration: { ar: "3 - 14 يوماً", en: "3 - 14 days" },
        icon: "Code2",
      },
      {
        step: 4,
        title: { ar: "الاختبار، SEO، والتحقق من السرعة", en: "QA Testing, SEO & Performance" },
        description: { ar: "نجري اختبارات شاملة على الهاتف والحاسوب، نختبر دورة الطلب كاملة، ونضبط السرعة وبيانات SEO وربط الـ Pixel.", en: "We run cross-device QA, test complete order flows, tune Core Web Vitals, SEO tags, and tracking pixels." },
        duration: { ar: "1 - 3 أيام", en: "1 - 3 days" },
        icon: "Gauge",
      },
      {
        step: 5,
        title: { ar: "الإطلاق والتسليم والتدريب", en: "Launch, Handover & Training" },
        description: { ar: "ننشر موقعك على الدومين الرسمي ونشرح لك كيفية إضافة المنتجات وإدارة الطلبات بكل سهولة مع دعم ما بعد الإطلاق.", en: "We deploy to your live domain, walk you through managing products and orders, and provide post-launch support." },
        duration: { ar: "1 يوم", en: "1 day" },
        icon: "Rocket",
      },
    ],
    toolsAndTech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Shopify / Custom API", "PostgreSQL / Supabase", "Vercel"],
    comparison: {
      title: { ar: "الفرق بين Landing Page والمتجر الإلكتروني", en: "Landing Page vs E-commerce Store" },
      subtitle: { ar: "اختر النوع الأنسب لهدفك الحالي وعدد منتجاتك وطريقة بيعك.", en: "Choose the right foundation based on your goals, catalog size, and sales flow." },
      columns: [
        {
          label: { ar: "Landing Page (صفحة هبوط)", en: "Landing Page" },
          badge: { ar: "مثالية للإعلانات والخدمات", en: "Best for Campaigns" },
          color: "from-violet-500 to-blue-500",
          points: [
            { ar: "تركز على منتج واحد أو عرض واحد أو خدمة محددة.", en: "Focused on a single product, offer, or core service." },
            { ar: "مسار مباشر وسريع نحو نموذج الطلب أو زر WhatsApp.", en: "Direct, distraction-free path to order form or WhatsApp." },
            { ar: "تكلفة أقل ومدة تنفيذ سريعة جداً لإطلاق الحملات.", en: "Lower investment and rapid launch timeline for ads." },
            { ar: "أقسام مقنعة: المشكلة، الحل، المميزات، الأسئلة، والطلب.", en: "Persuasive sections: hook, value, features, FAQ, CTA." },
          ],
        },
        {
          label: { ar: "E-commerce Store (متجر إلكتروني)", en: "E-commerce Store" },
          badge: { ar: "مثالي لعدة منتجات ونمو دائم", en: "Best for Multi-Product Brands" },
          color: "from-pink-500 to-orange-400",
          points: [
            { ar: "يعرض عشرات أو مئات المنتجات داخل تصنيفات وفلاتر منظمة.", en: "Hosts dozens to thousands of products with categories & filters." },
            { ar: "سلة شراء متكاملة مع خيارات الألوان، المقاسات، والكوبونات.", en: "Complete cart with variants, coupons, and checkout." },
            { ar: "لوحة تحكم لإدارة المخزون والطلبات وتتبع المبيعات.", en: "Admin panel to manage inventory, orders, and revenue." },
            { ar: "قابل للتوسع مع الدفع الإلكتروني، الشحن، وتعدد اللغات.", en: "Scales with payment gateways, shipping APIs, and multi-language." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل الموقع يشمل التوافق مع الهواتف؟", en: "Are all websites mobile-responsive?" },
        answer: { ar: "نعم بالتأكيد. جميع صفحات الهبوط والمتاجر تُصمَّم وفق منهجية Mobile-First لضمان سرعة وتجربة ممتازة على الهاتف أولاً.", en: "Yes. Every landing page and store is designed mobile-first for peak speed and usability on smartphones." },
      },
      {
        question: { ar: "هل أستطيع تعديل المنتجات والأسعار بنفسي بعد التسليم؟", en: "Can I update products and prices myself?" },
        answer: { ar: "في المتاجر الإلكترونية والباقات المتقدمة من صفحات الهبوط تحصل على لوحة إدارة سهلة أو شرح واضح للتعديل في دقائق.", en: "In e-commerce stores and advanced landing tiers, you get an intuitive dashboard and handover guide." },
      },
      {
        question: { ar: "هل الاستضافة والدومين مشمولان في السعر؟", en: "Are hosting and domain included?" },
        answer: { ar: "نساعدك في اختيار وربط الدومين والاستضافة الأنسب، وتوضح كل باقة بدقة ما هو مشمول وما يُدفع كمصاريف خارجية.", en: "We handle setup and configuration; each package page clearly specifies what is included vs external renewals." },
      },
    ],
    groups: [
      {
        id: "grp-landing",
        slug: "landing-page",
        label: { ar: "تطوير صفحات الهبوط", en: "Landing Page Development" },
        shortLabel: { ar: "Landing Pages", en: "Landing Pages" },
        description: {
          ar: "صفحات هبوط مركزة على الإقناع والتحويل السريع للمنتجات والخدمات والحملات الإعلانية.",
          en: "High-converting landing pages tailored for products, services, and paid ad campaigns.",
        },
        badge: { ar: "11 باقة", en: "11 Packages" },
      },
      {
        id: "grp-ecommerce",
        slug: "ecommerce",
        label: { ar: "تطوير المتاجر الإلكترونية", en: "E-commerce Development" },
        shortLabel: { ar: "E-commerce", en: "E-commerce" },
        description: {
          ar: "متاجر إلكترونية متكاملة مع سلة شراء وتصنيفات ونظام طلبات قابل للتوسع.",
          en: "Complete online stores with shopping carts, categories, and scalable order management.",
        },
        badge: { ar: "11 باقة", en: "11 Packages" },
      },
    ],
  },
  {
    id: "srv-mobile",
    number: "02",
    slug: "mobile-app-development",
    name: {
      ar: "تطوير تطبيقات الهاتف",
      en: "Mobile App Development",
    },
    shortTitle: { ar: "تطبيقات الهاتف", en: "Mobile Apps" },
    tagline: {
      ar: "تطبيقات Android و iOS سريعة وأنيقة من التطبيقات البسيطة حتى المنظومات المؤسساتية.",
      en: "Fast, polished Android & iOS apps from focused MVPs to enterprise ecosystems.",
    },
    intro: {
      ar: "نحوّل فكرتك إلى تطبيق جوال حقيقي يعيش في جيوب عملائك على Android و iOS. نركز على الأداء السلس، التصميم العصري، والبنية البرمجية القابلة للنمو مع آلاف المستخدمين.",
      en: "We turn your idea into a real mobile product on Android and iOS—built for smooth performance, modern UX, and scalable architecture ready for thousands of users.",
    },
    icon: "Smartphone",
    gradient: "from-blue-600 via-indigo-500 to-purple-500",
    accentColor: "#3B82F6",
    softBg: "from-blue-50/90 via-indigo-50/70 to-purple-50/60",
    whatWeDeliver: [
      { ar: "تطبيقات Android و iOS عبر Flutter أو React Native أو Native.", en: "Cross-platform (Flutter / React Native) or native Android & iOS apps." },
      { ar: "واجهات مستخدم تفاعلية وسريعة مع إشعارات فورية Push Notifications.", en: "Interactive UI flows with real-time push notifications." },
      { ar: "لوحة تحكم إدارية وربط كامل مع APIs وقواعد البيانات.", en: "Admin backend dashboard with full API & database integration." },
      { ar: "تجهيز ونشر التطبيق على Google Play و App Store.", en: "Store preparation and publishing support for Google Play & App Store." },
    ],
    problemsSolved: [
      { ar: "صعوبة الوصول للعملاء وإبقائهم متفاعلين عبر المتصفح فقط.", en: "Low customer retention when relying solely on mobile web." },
      { ar: "تطبيقات بطيئة أو معقدة تدفع المستخدمين لحذفها فوراً.", en: "Sluggish, confusing apps that drive high uninstall rates." },
      { ar: "الاحتياج إلى ربط الطلبات أو الحجوزات أو التتبع في تطبيق واحد.", en: "Needing bookings, orders, or live tracking unified in one app." },
    ],
    idealFor: [
      { ar: "الشركات الناشئة التي تريد إطلاق MVP سريع ومقنع للمستثمرين.", en: "Startups launching a crisp MVP to validate or pitch investors." },
      { ar: "خدمات التوصيل، الحجوزات، المتاجر، والتعليم الإلكتروني.", en: "Delivery, booking, retail, and e-learning platforms." },
      { ar: "المؤسسات التي تحتاج تطبيقاً داخلياً أو منظومة متعددة الأطراف.", en: "Enterprises requiring internal tools or multi-role ecosystems." },
    ],
    practicalExamples: [
      { ar: "تطبيق حجز مواعيد لعيادة أو صالون أو مركز تدريب.", en: "Appointment booking app for clinics, salons, or training centers." },
      { ar: "تطبيق متجر إلكتروني مع إشعارات العروض وتتبع الطلبات.", en: "Mobile commerce app with promo alerts and order tracking." },
      { ar: "منصة توصيل متعددة الأطراف (عميل + سائق + تاجر + إدارة).", en: "Multi-app delivery ecosystem (customer, driver, vendor, admin)." },
      { ar: "تطبيق تعليمي أو اشتراكات بمحتوى صوتي ومرئي وتقدم المستخدم.", en: "Subscription/learning app with video courses and progress tracking." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "تحديد الوظائف ومسار المستخدم", en: "Feature Scope & User Flows" },
        description: { ar: "نحصر الشاشات، الأدوار (مستخدم/إدارة/مندوب)، والوظائف الأساسية لكل إصدار لبناء خارطة طريق واضحة.", en: "We map every screen, user role, and core feature into a prioritized product roadmap." },
        duration: { ar: "3 - 7 أيام", en: "3 - 7 days" },
        icon: "Map",
      },
      {
        step: 2,
        title: { ar: "تصميم الشاشات والنماذج التفاعلية", en: "Screen Design & Interactive Prototype" },
        description: { ar: "نصمم واجهات التطبيق على Figma ونبني Prototype تفاعلياً لتجربة التنقل قبل كتابة أي سطر برمجي.", en: "We design all app screens in Figma and deliver an interactive prototype to validate UX before coding." },
        duration: { ar: "5 - 14 يوماً", en: "5 - 14 days" },
        icon: "Layers",
      },
      {
        step: 3,
        title: { ar: "تطوير التطبيق والربط بالخادم والأنظمة", en: "App Engineering & API Integration" },
        description: { ar: "نطوّر واجهات التطبيق ونربطها بقاعدة البيانات، الإشعارات، الخرائط، الدفع، ولوحة الإدارة.", en: "We build the mobile client and integrate databases, auth, push notifications, maps, payments, and admin APIs." },
        duration: { ar: "2 - 12 أسبوعاً", en: "2 - 12 weeks" },
        icon: "Cpu",
      },
      {
        step: 4,
        title: { ar: "الاختبار على الأجهزة الحقيقية والأداء", en: "Device Testing & Performance QA" },
        description: { ar: "نختبر التطبيق على أجهزة Android و iOS متعددة للتحقق من السرعة، الاستقرار، والأمان وتجربة الاستخدام.", en: "We test across real Android & iOS devices to verify speed, stability, security, and edge cases." },
        duration: { ar: "4 - 10 أيام", en: "4 - 10 days" },
        icon: "ShieldCheck",
      },
      {
        step: 5,
        title: { ar: "النشر على المتاجر والدعم المستمر", en: "Store Release & Ongoing Support" },
        description: { ar: "نجهز ملفات النشر لـ Google Play و App Store ونساعدك في الإطلاق الأول والتحديثات المستقبلية.", en: "We package store builds for Google Play & App Store and assist with launch and future updates." },
        duration: { ar: "2 - 5 أيام", en: "2 - 5 days" },
        icon: "UploadCloud",
      },
    ],
    toolsAndTech: ["Flutter", "React Native", "Swift / Kotlin", "Firebase", "Supabase / Node.js", "REST / GraphQL", "Figma", "App Store & Play Console"],
    comparison: {
      title: { ar: "الفرق بين مستويات تطبيقات الهاتف", en: "Simple Apps vs Advanced vs Enterprise" },
      subtitle: { ar: "مسار واضح ينمو مع حجم مشروعك وعدد المستخدمين.", en: "A clear architecture path tailored to your product complexity." },
      columns: [
        {
          label: { ar: "تطبيقات بسيطة (Nano - Basic)", en: "Simple Apps (Nano - Basic)" },
          badge: { ar: "انطلاقة سريعة", en: "Fast MVP" },
          color: "from-cyan-500 to-blue-500",
          points: [
            { ar: "تطبيق تعريفي أو حجز أو متجر خفيف بعدد شاشات محدود.", en: "Focused catalog, booking, or showcase app with core screens." },
            { ar: "دور مستخدم واحد + لوحة إدارة بسيطة.", en: "Single user role + lightweight management panel." },
            { ar: "مناسب لإطلاق فكرة جديدة واختبار السوق.", en: "Ideal for validating a new concept quickly." },
          ],
        },
        {
          label: { ar: "تطبيقات متقدمة (Starter - Pro)", en: "Advanced Apps (Starter - Pro)" },
          badge: { ar: "الأكثر طلباً", en: "Most Popular" },
          color: "from-violet-500 to-fuchsia-500",
          points: [
            { ar: "حسابات مستخدمين، إشعارات، دفع إلكتروني، وتتبع مباشر.", en: "Auth, push alerts, payments, and live status tracking." },
            { ar: "ربط APIs خارجية (خرائط، شحن، رسائل، تحليلات).", en: "External APIs (maps, shipping, SMS, analytics)." },
            { ar: "لوحة تحكم شاملة لإدارة المحتوى والعمليات.", en: "Comprehensive admin dashboard for operations." },
          ],
        },
        {
          label: { ar: "منظومات مؤسساتية (Signature - Infinity)", en: "Enterprise Ecosystems" },
          badge: { ar: "قابلية توسع عالية", en: "High Scale" },
          color: "from-orange-500 to-pink-500",
          points: [
            { ar: "تطبيقات متعددة الأدوار (عميل، مزود خدمة، سائق، إدارة).", en: "Multi-app ecosystem (customer, vendor, driver, admin)." },
            { ar: "بنية سحابية موزعة تتحمل آلاف الطلبات المتزامنة.", en: "Scalable cloud backend built for high concurrency." },
            { ar: "تكامل عميق مع ERP/CRM وتقارير مالية وتحليلية متقدمة.", en: "Deep ERP/CRM integration and executive analytics." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل يعمل التطبيق على Android و iOS معاً؟", en: "Will my app run on both Android and iOS?" },
        answer: { ar: "نعم، نستخدم تقنيات حديثة مثل Flutter و React Native لتقديم تطبيق عالي الأداء على النظامين بتكلفة ووقت أقل.", en: "Yes, using Flutter or React Native delivers near-native performance across both platforms efficiently." },
      },
      {
        question: { ar: "هل أسعار باقات التطبيقات نهائية؟", en: "Are mobile app package prices final?" },
        answer: { ar: "الباقات المتوسطة فما فوق تحمل علامة «ابتداءً من» لأن السعر الدقيق يعتمد على عدد الشاشات والربط البرمجي المطلوب.", en: "Enterprise and custom tiers show 'Starting from' because final pricing depends on screens and integrations." },
      },
    ],
    groups: [
      {
        id: "grp-mobile",
        slug: "mobile-apps",
        label: { ar: "باقات تطوير التطبيقات", en: "Mobile App Packages" },
        shortLabel: { ar: "Mobile Apps", en: "Mobile Apps" },
        description: {
          ar: "11 مستوى من التطبيقات الخفيفة حتى المنظومات المؤسساتية المتكاملة.",
          en: "11 tiers spanning focused MVPs to full enterprise mobile ecosystems.",
        },
        badge: { ar: "11 باقة", en: "11 Packages" },
      },
    ],
  },
  {
    id: "srv-software",
    number: "03",
    slug: "software-systems",
    name: {
      ar: "تطوير البرمجيات والأنظمة",
      en: "Software & Systems",
    },
    shortTitle: { ar: "البرمجيات والأنظمة", en: "Software & Systems" },
    tagline: {
      ar: "أنظمة CRM و ERP ولوحات تحكم مخصصة لإدارة شركتك بكفاءة ووضوح كامل.",
      en: "Custom CRM, ERP, inventory, and executive dashboards engineered for operational clarity.",
    },
    intro: {
      ar: "عندما تتجاوز شركتك ملفات Excel المتناثرة، حان وقت نظام مخصص يوحّد البيانات، يقلل الأخطاء البشرية، ويمنحك رؤية فورية لكل قسم من أقسام عملك.",
      en: "When spreadsheets hold your business back, a tailored software system unifies data, eliminates manual errors, and gives leaders real-time visibility.",
    },
    icon: "Database",
    gradient: "from-emerald-500 via-teal-500 to-blue-600",
    accentColor: "#0EA5E9",
    softBg: "from-emerald-50/80 via-teal-50/70 to-sky-50/70",
    isComingSoon: true,
    comingSoonMessage: {
      title: {
        ar: "Software & Systems — Coming Soon",
        en: "Software & Systems — Coming Soon",
      },
      paragraphs: [
        {
          ar: "نعتذر، خدمة تطوير البرمجيات والأنظمة غير متاحة للطلب حالياً في STAKY STORE.",
          en: "We apologize — Software & Systems development is not currently available for ordering at STAKY STORE.",
        },
        {
          ar: "نعمل حالياً على تجهيز هذه الخدمة لتعود إليكم بجودة أعلى وباقات أكثر وضوحاً وتنظيماً.",
          en: "We are currently preparing this service to return with higher quality and clearer, more structured packages.",
        },
        {
          ar: "سيتم الإعلان عن موعد الإطلاق الرسمي لهذه الخدمة لاحقاً.",
          en: "The official launch date for this service will be announced later.",
        },
        {
          ar: "شكراً لتفهمكم واهتمامكم بـ STAKY STORE.",
          en: "Thank you for your understanding and interest in STAKY STORE.",
        },
      ],
    },
    pricingEditableNote: true,
    whatWeDeliver: [
      { ar: "أنظمة CRM لإدارة العملاء والمبيعات ومتابعة الصفقات.", en: "CRM platforms for pipeline, leads, and customer lifecycle." },
      { ar: "أنظمة ERP وإدارة موارد الشركة والفواتير والمخزون.", en: "ERP modules for operations, billing, HR, and inventory." },
      { ar: "لوحات تحكم وتقارير تفاعلية لمراقبة الأداء والمؤشرات.", en: "Real-time KPI dashboards and automated reporting." },
      { ar: "أنظمة إدارة الطلبات والصلاحيات وتعدد الفروع.", en: "Multi-branch order systems with granular role permissions." },
    ],
    problemsSolved: [
      { ar: "تشتت البيانات بين ملفات متعددة وصعوبة استخراج التقارير.", en: "Data silos across spreadsheets making reporting painful." },
      { ar: "أخطاء متكررة في المخزون أو الفواتير أو متابعة الطلبات.", en: "Costly manual mistakes in inventory, invoicing, or fulfillment." },
      { ar: "برامج جاهزة مكلفة لا تناسب طريقة عمل شركتك الفعلية.", en: "Rigid off-the-shelf SaaS that doesn't match your workflow." },
    ],
    idealFor: [
      { ar: "الشركات التجارية والموزعين وأصحاب المخازن والمصانع.", en: "Distributors, wholesalers, warehouses, and manufacturers." },
      { ar: "العيادات، المدارس، الوكالات، ومراكز الخدمات متعددة الفروع.", en: "Clinics, academies, agencies, and multi-branch operators." },
      { ar: "المؤسسات التي تحتاج نظاماً داخلياً آمناً بصلاحيات دقيقة.", en: "Organizations needing secure, role-based internal software." },
    ],
    practicalExamples: [
      { ar: "نظام إدارة مخزون وموردين مع تنبيهات نفاد الكمية.", en: "Inventory & supplier system with automated low-stock alerts." },
      { ar: "منصة CRM لفرق المبيعات مع تتبع المكالمات والعمولات.", en: "Sales CRM tracking leads, follow-ups, deals, and commissions." },
      { ar: "نظام إدارة طلبات وفواتير لشركة توصيل أو خدمات.", en: "Order, dispatch, and invoicing platform for service companies." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "تحليل العمليات وبنية البيانات", en: "Workflow Audit & Data Architecture" },
        description: { ar: "نجلس مع فريقك لفهم دورة العمل الحالية، نقاط الاختناق، والصلاحيات المطلوبة لكل موظف.", en: "We audit your real-world workflows, bottlenecks, and permission hierarchy." },
        duration: { ar: "4 - 10 أيام", en: "4 - 10 days" },
        icon: "SearchCheck",
      },
      {
        step: 2,
        title: { ar: "تصميم قاعدة البيانات والوحدات", en: "Database & Module Blueprint" },
        description: { ar: "نرسم مخطط النظام، قواعد البيانات، والواجهات الداخلية لضمان سهولة الاستخدام وسرعة الإدخال.", en: "We design normalized schemas, module contracts, and fast operator-friendly interfaces." },
        duration: { ar: "5 - 10 أيام", en: "5 - 10 days" },
        icon: "Network",
      },
      {
        step: 3,
        title: { ar: "التطوير التدريجي (Agile Sprints)", en: "Iterative System Development" },
        description: { ar: "نبني الوحدات خطوة بخطوة (المستخدمون، العملاء، المخزون، التقارير) مع عروض دورية لتجربتها مبكراً.", en: "We ship modules in sprints so your team can review and validate progress early." },
        duration: { ar: "3 - 12 أسبوعاً", en: "3 - 12 weeks" },
        icon: "Blocks",
      },
      {
        step: 4,
        title: { ar: "الأمان، النسخ الاحتياطي، وترحيل البيانات", en: "Security, Backups & Migration" },
        description: { ar: "نؤمّن الصلاحيات والنسخ الاحتياطي التلقائي ونستورد بياناتك القديمة من Excel أو أنظمة أخرى بأمان.", en: "We enforce access controls, automated backups, and safely migrate legacy data." },
        duration: { ar: "3 - 7 أيام", en: "3 - 7 days" },
        icon: "Lock",
      },
      {
        step: 5,
        title: { ar: "التدريب والتشغيل والمرافقة", en: "Team Onboarding & Support" },
        description: { ar: "ندرب فريقك على استخدام النظام ونوفر فترة ضمان ودعم فني بعد التشغيل الفعلي.", en: "We train your operators and provide dedicated post-deployment support." },
        duration: { ar: "مستمر", en: "Ongoing" },
        icon: "GraduationCap",
      },
    ],
    toolsAndTech: ["Next.js", "Node.js / Python", "PostgreSQL", "Prisma", "Redis", "Docker", "RBAC Auth", "REST APIs"],
    comparison: {
      title: { ar: "كيف تتدرج أنظمة الأعمال في STAKY؟", en: "How Our Software Tiers Scale" },
      subtitle: { ar: "من لوحة تحكم خفيفة حتى نظام ERP مؤسساتي متكامل.", en: "From a focused internal tool to an enterprise ERP backbone." },
      columns: [
        {
          label: { ar: "Mini - Basic (أدوات مركزة)", en: "Mini - Basic (Focused Tools)" },
          badge: { ar: "للشركات الصغيرة", en: "Small Teams" },
          color: "from-teal-500 to-cyan-500",
          points: [
            { ar: "وحدة أو وحدتان أساسيتان (مثل إدارة الطلبات أو العملاء).", en: "1–2 core modules (e.g., orders or lightweight CRM)." },
            { ar: "تقارير أساسية وصلاحيات مستخدمين محدودة.", en: "Essential reports and simple role access." },
          ],
        },
        {
          label: { ar: "Starter - Business (أنظمة تشغيل)", en: "Starter - Business (Operations)" },
          badge: { ar: "للشركات النامية", en: "Growing Companies" },
          color: "from-blue-500 to-indigo-500",
          points: [
            { ar: "ربط المخزون، المبيعات، الفواتير، وفريق العمل في نظام واحد.", en: "Unified inventory, sales, billing, and team workflows." },
            { ar: "تعدد الصلاحيات وتقارير مالية وتحليلية متقدمة.", en: "Granular RBAC and actionable management dashboards." },
          ],
        },
        {
          label: { ar: "Pro - Enterprise (منظومة متكاملة)", en: "Pro - Enterprise (Full Suite)" },
          badge: { ar: "للمؤسسات", en: "Enterprise" },
          color: "from-violet-600 to-purple-500",
          points: [
            { ar: "تعدد الفروع، APIs مخصصة، وأتمتة متقدمة للعمليات.", en: "Multi-branch architecture, custom APIs, and automation." },
            { ar: "تكامل مع المحاسبة، الدفع، والشحن مع أداء عالٍ.", en: "ERP/accounting/logistics integration with high reliability." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل يمكن استيراد بياناتي الحالية من Excel؟", en: "Can you migrate my existing Excel data?" },
        answer: { ar: "نعم، ننظف البيانات وننقلها إلى قاعدة البيانات الجديدة بسلاسة دون فقدان سجلاتك.", en: "Yes, we sanitize and import existing spreadsheets cleanly into your new database." },
      },
      {
        question: { ar: "هل أسعار هذه الخدمة قابلة للتعديل؟", en: "Are these proposed prices adjustable?" },
        answer: { ar: "نعم، هذه الأسعار هي أسعار أولية مقترحة ويمكن لإدارة STAKY تعديلها وتحديثها مباشرة من لوحة الإدارة.", en: "Yes, these are proposed baseline prices editable directly from the admin panel." },
      },
    ],
    groups: [
      {
        id: "grp-software",
        slug: "software-systems",
        label: { ar: "باقات البرمجيات والأنظمة", en: "Software & Systems Packages" },
        shortLabel: { ar: "Systems", en: "Systems" },
        description: {
          ar: "أنظمة مخصصة لإدارة الشركات والمخزون والعملاء ولوحات التحكم.",
          en: "Custom-built CRM, ERP, inventory, and operations systems.",
        },
        badge: { ar: "6 باقات", en: "6 Packages" },
      },
    ],
  },
  {
    id: "srv-ai",
    number: "04",
    slug: "ai-automation",
    name: {
      ar: "الذكاء الاصطناعي وأتمتة الأعمال",
      en: "AI & Automation",
    },
    shortTitle: { ar: "الذكاء الاصطناعي", en: "AI & Automation" },
    tagline: {
      ar: "مساعدون أذكياء وروبوتات محادثة وأتمتة عمليات توفر عشرات الساعات أسبوعياً.",
      en: "Smart AI assistants, chatbots, and workflow automations saving dozens of hours weekly.",
    },
    intro: {
      ar: "نجعل الذكاء الاصطناعي يعمل فعلياً داخل شركتك: من الرد الفوري على عملاء WhatsApp والموقع، إلى أتمتة إدخال البيانات وربط أدواتك المختلفة لتعمل بتناغم تلقائي.",
      en: "We put practical AI to work inside your business—from instant WhatsApp & web support assistants to automating repetitive ops and connecting your tool stack.",
    },
    icon: "Sparkles",
    gradient: "from-fuchsia-500 via-purple-600 to-indigo-600",
    accentColor: "#A855F7",
    softBg: "from-fuchsia-50/85 via-purple-50/75 to-indigo-50/70",
    isComingSoon: true,
    comingSoonMessage: {
      title: {
        ar: "AI & Automation — Coming Soon",
        en: "AI & Automation — Coming Soon",
      },
      paragraphs: [
        {
          ar: "نعتذر، خدمة الذكاء الاصطناعي وأتمتة الأعمال غير متاحة للطلب حالياً في STAKY STORE.",
          en: "We apologize — AI & Automation is not currently available for ordering at STAKY STORE.",
        },
        {
          ar: "نعمل حالياً على تطوير حلول ذكية ومسارات أتمتة عملية تلائم احتياجات الشركات والمتاجر بشكل أفضل.",
          en: "We are currently refining practical AI solutions and automation workflows tailored to businesses and stores.",
        },
        {
          ar: "سيتم الإعلان عن موعد الإطلاق الرسمي لهذه الخدمة لاحقاً.",
          en: "The official launch date for this service will be announced later.",
        },
        {
          ar: "شكراً لتفهمكم واهتمامكم بـ STAKY STORE.",
          en: "Thank you for your understanding and interest in STAKY STORE.",
        },
      ],
    },
    pricingEditableNote: true,
    whatWeDeliver: [
      { ar: "AI Chatbots ذكية لخدمة العملاء والمبيعات على WhatsApp والموقع.", en: "AI chatbots for support & lead qualification on WhatsApp and web." },
      { ar: "أتمتة العمليات المتكررة عبر n8n و Make و Zapier و APIs مخصصة.", en: "Automated workflows via n8n, Make, Zapier, and custom APIs." },
      { ar: "ربط الأنظمة (CRM، المتجر، البريد، Google Sheets، الفواتير).", en: "Seamless syncing across CRM, stores, email, Sheets, and billing." },
      { ar: "أدوات ذكاء اصطناعي داخلية مخصصة مدربة على بيانات شركتك.", en: "Custom internal AI copilots grounded in your company knowledge." },
    ],
    problemsSolved: [
      { ar: "تأخر الرد على رسائل العملاء وخسارة مبيعات يومياً.", en: "Slow response times costing you qualified leads every day." },
      { ar: "ساعات ضائعة في النسخ واللصق وإرسال الإيميلات والتقارير يدوياً.", en: "Hours wasted on manual copy-pasting, emails, and reporting." },
      { ar: "انقطاع التواصل بين التطبيقات التي يستخدمها فريقك يومياً.", en: "Disconnected tools forcing duplicate data entry." },
    ],
    idealFor: [
      { ar: "المتاجر الإلكترونية التي تتلقى مئات الرسائل والطلبات يومياً.", en: "E-commerce stores handling high message and order volumes." },
      { ar: "العيادات، العقارات، الوكالات، ومقدمي الخدمات.", en: "Clinics, real estate teams, agencies, and service providers." },
      { ar: "الشركات الراغبة في رفع إنتاجية فريقها باستخدام AI عملي.", en: "Businesses eager to boost team productivity with real AI." },
    ],
    practicalExamples: [
      { ar: "مساعد WhatsApp ذكي يجيب عن الأسعار ويسجل الطلب في Google Sheets أو CRM.", en: "WhatsApp AI assistant answering FAQs and logging orders to CRM." },
      { ar: "أتمتة إرسال الفواتير والتنبيهات ومتابعة العملاء غير المكتمل طلبهم.", en: "Automated invoicing, alerts, and abandoned-cart follow-ups." },
      { ar: "محلل مستندات ذكي يستخرج البيانات من الفواتير والملفات تلقائياً.", en: "AI document extractor parsing invoices and PDFs automatically." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "اكتشاف المهام القابلة للأتمتة", en: "Automation Discovery Audit" },
        description: { ar: "نرسم خريطة المهام اليومية المتكررة ونحسب أسرع الفرص التي توفر الوقت وتزيد المبيعات.", en: "We audit repetitive daily tasks to pinpoint the highest-ROI automation opportunities." },
        duration: { ar: "1 - 3 أيام", en: "1 - 3 days" },
        icon: "Radar",
      },
      {
        step: 2,
        title: { ar: "تصميم منطق الأتمتة وقاعدة المعرفة", en: "Workflow & Knowledge Design" },
        description: { ar: "نجهز سيناريوهات المحادثة، البيانات المعتمدة، وقواعد القرار التي سيتبعها المساعد الذكي.", en: "We craft conversation flows, RAG knowledge bases, and decision guardrails." },
        duration: { ar: "2 - 5 أيام", en: "2 - 5 days" },
        icon: "Workflow",
      },
      {
        step: 3,
        title: { ar: "البناء والربط مع أدواتك وقنواتك", en: "Build & Tool Integration" },
        description: { ar: "نبني الـ AI Agent أو مسار الأتمتة ونربطه بـ WhatsApp أو الموقع أو الـ CRM أو قواعد بياناتك.", en: "We connect models, webhooks, WhatsApp, web widgets, CRMs, and databases." },
        duration: { ar: "3 - 14 يوماً", en: "3 - 14 days" },
        icon: "Bot",
      },
      {
        step: 4,
        title: { ar: "اختبار الدقة ومنع الهلوسة", en: "Accuracy & Guardrail Testing" },
        description: { ar: "نختبر عشرات الأسئلة والسيناريوهات الواقعية للتأكد من دقة الإجابات وتحويل الحالات الحساسة لفريقك.", en: "We stress-test real prompts, edge cases, and human handoff triggers." },
        duration: { ar: "2 - 4 أيام", en: "2 - 4 days" },
        icon: "CheckCircle2",
      },
      {
        step: 5,
        title: { ar: "التشغيل والمراقبة والتحسين", en: "Deployment & Optimization" },
        description: { ar: "نراقب الأداء الفعلي بعد الإطلاق ونحدّث الردود وسيناريوهات العمل مع نمو نشاطك.", en: "We monitor live interactions and refine prompts and automations over time." },
        duration: { ar: "مستمر", en: "Ongoing" },
        icon: "TrendingUp",
      },
    ],
    toolsAndTech: ["OpenAI / Gemini APIs", "n8n", "Make", "LangChain / RAG", "WhatsApp Cloud API", "Python / Node.js", "Vector DBs", "Webhooks"],
    comparison: {
      title: { ar: "من أتمتة بسيطة إلى منظومة ذكاء اصطناعي", en: "From Simple Flows to Enterprise AI" },
      subtitle: { ar: "ابدأ بالمسار الأسرع أثراً وتوسع تدريجياً.", en: "Start with quick wins and expand across departments." },
      columns: [
        {
          label: { ar: "Mini - Basic (أتمتة ومساعد أول)", en: "Mini - Basic (First Assistant)" },
          badge: { ar: "توفير فوري للوقت", en: "Quick Win" },
          color: "from-fuchsia-500 to-pink-500",
          points: [
            { ar: "مساعد محادثة ذكي أو ربط 2-3 أدوات لتسريع العمل.", en: "Smart FAQ chatbot or 2–3 connected automation workflows." },
            { ar: "جمع بيانات العملاء تلقائياً وإرسالها لفريقك.", en: "Automatic lead capture and instant team notifications." },
          ],
        },
        {
          label: { ar: "Starter - Business (أتمتة متقدمة)", en: "Starter - Business (Ops Automation)" },
          badge: { ar: "الأكثر طلباً", en: "High Impact" },
          color: "from-violet-500 to-indigo-500",
          points: [
            { ar: "مساعدون مدربون على ملفاتك ومنتجاتك (RAG).", en: "Knowledge-grounded AI agents trained on your catalog/docs." },
            { ar: "ربط WhatsApp والموقع مع CRM والمخزون والفواتير.", en: "Integrated WhatsApp, web, CRM, and billing pipelines." },
          ],
        },
        {
          label: { ar: "Pro - Enterprise (AI مخصص)", en: "Pro - Enterprise (Custom AI)" },
          badge: { ar: "تحول رقمي شامل", en: "Full Transformation" },
          color: "from-blue-600 to-cyan-500",
          points: [
            { ar: "عدة وكلاء ذكاء اصطناعي (AI Agents) لأقسام مختلفة.", en: "Multi-agent orchestration across sales, ops, and support." },
            { ar: "لوحات تحكم خاصة وأمان متقدم لبيانات المؤسسة.", en: "Dedicated dashboards and enterprise data privacy controls." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل يفهم المساعد الذكي الدارجة المغربية والعربية والفرنسية؟", en: "Does the AI support Arabic, Moroccan Darija, French, and English?" },
        answer: { ar: "نعم، نضبط النماذج والتعليمات لفهم اللهجة المغربية والعربية والفرنسية والإنجليزية والرد بلغة العميل تلقائياً.", en: "Yes, we tune prompts to understand and reply seamlessly in Arabic, Darija, French, and English." },
      },
    ],
    groups: [
      {
        id: "grp-ai",
        slug: "ai-automation",
        label: { ar: "باقات الذكاء الاصطناعي والأتمتة", en: "AI & Automation Packages" },
        shortLabel: { ar: "AI & Automation", en: "AI & Automation" },
        description: {
          ar: "Chatbots ذكية، أتمتة عمليات، وربط الأنظمة بأحدث تقنيات الذكاء الاصطناعي.",
          en: "AI chatbots, workflow automations, and custom intelligent tools.",
        },
        badge: { ar: "6 باقات", en: "6 Packages" },
      },
    ],
  },
  {
    id: "srv-branding",
    number: "05",
    slug: "branding-visual-identity",
    name: {
      ar: "الهوية البصرية والعلامات التجارية",
      en: "Branding & Visual Identity",
    },
    shortTitle: { ar: "الهوية البصرية", en: "Branding" },
    tagline: {
      ar: "شعارات وأنظمة بصرية متكاملة تصنع علامة تجارية تُميَّز وتُتذكَّر من النظرة الأولى.",
      en: "Memorable logos and cohesive visual systems crafted to stand out at first glance.",
    },
    intro: {
      ar: "الهوية البصرية ليست مجرد شعار؛ إنها الشخصية الكاملة لعلامتك التجارية عبر الموقع، التطبيق، التغليف، ومنصات التواصل. نبني هويات جريئة، متناسقة، وقابلة للاستخدام في كل مكان.",
      en: "Branding is more than a logo—it is your company's visual personality across web, apps, packaging, and social media. We craft bold, versatile brand systems.",
    },
    icon: "Palette",
    gradient: "from-pink-500 via-rose-500 to-orange-400",
    accentColor: "#EC4899",
    softBg: "from-pink-50/90 via-rose-50/70 to-orange-50/60",
    pricingEditableNote: true,
    whatWeDeliver: [
      { ar: "تصميم شعارات أصلية مع نسخ أفقية، عمودية، وأيقونات.", en: "Original logo marks with horizontal, stacked, and icon lockups." },
      { ar: "لوحة ألوان، خطوط عربية ولاتينية، وعناصر جرافيك مميزة.", en: "Color palette, Arabic/Latin typography, and signature graphic assets." },
      { ar: "دليل علامة تجارية (Brand Guidelines) يضمن تناسق الاستخدام.", en: "Comprehensive Brand Guidelines book for consistent usage." },
      { ar: "تصميم التغليف، البطاقات، والمواد التسويقية والسوشيال ميديا.", en: "Packaging, stationery, pitch decks, and social media templates." },
    ],
    problemsSolved: [
      { ar: "شعار تقليدي أو غير واضح يفقد العلامة مصداقيتها.", en: "Generic or dated logo undermining brand trust." },
      { ar: "عدم تناسق الألوان والخطوط بين الموقع وحسابات التواصل.", en: "Inconsistent visuals across website, print, and social channels." },
      { ar: "تشابه علامتك مع المنافسين وصعوبة تذكرها من طرف العملاء.", en: "Blending into competitors with no distinct visual hook." },
    ],
    idealFor: [
      { ar: "العلامات التجارية الجديدة والمشاريع الناشئة قبل الإطلاق.", en: "New brands and startups preparing to launch." },
      { ar: "الشركات القائمة التي تحتاج إعادة بناء هوية (Rebranding).", en: "Established businesses ready for a modern rebrand." },
      { ar: "متاجر المنتجات التي تهتم بالتغليف والتجربة الفاخرة.", en: "Product brands investing in standout packaging and unboxing." },
    ],
    practicalExamples: [
      { ar: "هوية كاملة لعلامة عطور أو مستحضرات تجميل مع تصميم العلب.", en: "Complete beauty/fragrance brand identity and packaging." },
      { ar: "تطوير هوية بصرية عصرية لوكالة تقنية أو منصة تعليمية.", en: "Modern tech identity system for a SaaS or agency." },
      { ar: "دليل علامة تجارية وقوالب منشورات قابلة للتعديل لفريق التسويق.", en: "Brand book plus editable social media template kit." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "اكتشاف العلامة ودراسة المنافسين", en: "Brand Discovery & Positioning" },
        description: { ar: "نفهم رؤيتك، جمهورك المستهدف، نبرة علامتك، وكيف تتميز عن المنافسين في السوق.", en: "We uncover your audience, values, tone, and competitive differentiation." },
        duration: { ar: "2 - 3 أيام", en: "2 - 3 days" },
        icon: "Compass",
      },
      {
        step: 2,
        title: { ar: "الاتجاه الإبداعي ولوحات الإلهام", en: "Creative Direction & Moodboards" },
        description: { ar: "نقدم اتجاهات بصرية (أمزجة ألوان، خطوط، أساليب) لاختيار المسار الأقرب لشخصية مشروعك.", en: "We present curated moodboards exploring palettes, type, and visual tone." },
        duration: { ar: "2 - 4 أيام", en: "2 - 4 days" },
        icon: "Sparkle",
      },
      {
        step: 3,
        title: { ar: "تصميم الشعار والمفاهيم الأولية", en: "Logo Concepts & Refinement" },
        description: { ar: "نبتكر مفاهيم شعار أصلية ونستعرضها على نماذج واقعية (Mockups) ثم نطوّر الخيار المعتمد بدقة.", en: "We craft original concepts shown in realistic mockups, then polish your chosen direction." },
        duration: { ar: "4 - 10 أيام", en: "4 - 10 days" },
        icon: "PenTool",
      },
      {
        step: 4,
        title: { ar: "توسيع الهوية والتطبيقات", en: "Identity System & Collateral" },
        description: { ar: "نبني منظومة الألوان، الخطوط، الأنماط، البطاقات، التغليف، وقوالب التواصل الاجتماعي.", en: "We expand the mark into patterns, stationery, packaging, and social assets." },
        duration: { ar: "4 - 10 أيام", en: "4 - 10 days" },
        icon: "LayoutGrid",
      },
      {
        step: 5,
        title: { ar: "دليل العلامة وتسليم الملفات المصدرية", en: "Brand Book & Master Files" },
        description: { ar: "نسلمك جميع الملفات بدقة عالية (SVG, PDF, PNG, AI/Figma) مع دليل استخدام واضح.", en: "We deliver vector masters (SVG, PDF, PNG, source files) plus the Brand Book." },
        duration: { ar: "1 - 2 يوم", en: "1 - 2 days" },
        icon: "FolderCheck",
      },
    ],
    toolsAndTech: ["Adobe Illustrator", "Photoshop", "Figma", "After Effects", "Brand Book Systems", "Print-Ready CMYK", "Digital RGB"],
    comparison: {
      title: { ar: "الفرق بين باقات الهوية البصرية", en: "Logo vs Full Brand System" },
      subtitle: { ar: "من شعار متقن للبداية إلى منظومة علامة تجارية متكاملة.", en: "From a crisp starter mark to an enterprise brand universe." },
      columns: [
        {
          label: { ar: "Mini - Basic (شعار وأساسيات)", en: "Mini - Basic (Core Mark)" },
          badge: { ar: "انطلاقة أنيقة", en: "Clean Launch" },
          color: "from-pink-500 to-rose-500",
          points: [
            { ar: "شعار احترافي، ألوان مقترحة، وخطوط أساسية.", en: "Primary logo, color palette, and recommended fonts." },
            { ar: "تسليم الملفات للاستخدام الرقمي والطباعي.", en: "Ready-to-use digital and print exports." },
          ],
        },
        {
          label: { ar: "Starter - Business (هوية كاملة)", en: "Starter - Business (Full Identity)" },
          badge: { ar: "الأكثر طلباً", en: "Most Popular" },
          color: "from-orange-500 to-amber-500",
          points: [
            { ar: "عدة مقترحات شعار + نسخ مختلفة + دليل استخدام مختصر.", en: "Multiple concepts, lockups, and concise brand guide." },
            { ar: "مطبوعات الأعمال أو قوالب السوشيال ميديا.", en: "Business stationery and social media launch kit." },
          ],
        },
        {
          label: { ar: "Signature - Enterprise (عالم العلامة)", en: "Signature - Enterprise (Brand World)" },
          badge: { ar: "علامة رائدة", en: "Flagship Brand" },
          color: "from-violet-600 to-pink-500",
          points: [
            { ar: "دليل علامة شامل + تغليف + مواد تسويقية متكاملة.", en: "Extensive Brand Book, packaging, and campaign assets." },
            { ar: "أيقونات ورسوم مخصصة ونظام بصري لجميع القنوات.", en: "Custom iconography, patterns, and multi-channel rollout." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل أحصل على الملفات المصدرية المفتوحة للشعار؟", en: "Do I receive vector source files?" },
        answer: { ar: "نعم، جميع الباقات تتضمن صيغاً عالية الجودة ونسخاً متجهية (SVG/PDF/PNG) حسب مستوى الباقة.", en: "Yes, vector and high-resolution master exports (SVG, PDF, PNG) are delivered for print and digital use." },
      },
    ],
    groups: [
      {
        id: "grp-branding",
        slug: "branding-visual-identity",
        label: { ar: "باقات الهوية البصرية", en: "Branding Packages" },
        shortLabel: { ar: "Branding", en: "Branding" },
        description: {
          ar: "من تصميم الشعار الاحترافي حتى بناء دليل العلامة التجارية والتغليف.",
          en: "From logo design to full brand guidelines and packaging.",
        },
        badge: { ar: "6 باقات", en: "6 Packages" },
      },
    ],
  },
  {
    id: "srv-uiux",
    number: "06",
    slug: "ui-ux-product-design",
    name: {
      ar: "تصميم واجهات وتجربة المستخدم",
      en: "UI/UX & Product Design",
    },
    shortTitle: { ar: "UI/UX Design", en: "UI/UX Design" },
    tagline: {
      ar: "واجهات رقمية جميلة وسهلة الاستخدام ومدروسة لرفع التفاعل وتقليل تعقيد المنتج.",
      en: "Beautiful, intuitive product interfaces engineered to delight users and lift conversion.",
    },
    intro: {
      ar: "نجمع بين جماليات التصميم الحديث وعلم تجربة المستخدم لنبني Wireframes، Prototypes تفاعلية، و Design Systems كاملة تجعل فريق التطوير يعمل بسرعة وتناسق فائق.",
      en: "We blend modern aesthetics with UX research to deliver wireframes, interactive prototypes, and scalable Figma design systems ready for engineering handoff.",
    },
    icon: "Layers",
    gradient: "from-orange-400 via-pink-500 to-violet-500",
    accentColor: "#F97316",
    softBg: "from-orange-50/85 via-pink-50/70 to-violet-50/65",
    isComingSoon: true,
    comingSoonMessage: {
      title: {
        ar: "UI/UX Design — Coming Soon",
        en: "UI/UX Design — Coming Soon",
      },
      paragraphs: [
        {
          ar: "نعتذر، خدمة تصميم واجهات المستخدم وتجربة الاستخدام غير متاحة حالياً كخدمة مستقلة لدى STAKY STORE.",
          en: "We apologize — UI/UX Design is not currently available as a standalone service at STAKY STORE.",
        },
        {
          ar: "يمكنكم الاستفادة من تصميم الواجهات وتجربة المستخدم ضمن مشاريع تطوير المواقع والمتاجر الإلكترونية وتطبيقات الهواتف.",
          en: "You can still benefit from UI/UX design as part of our Website, E-commerce Store, and Mobile App Development projects.",
        },
        {
          ar: "سيتم الإعلان عن الإطلاق الرسمي للخدمة المستقلة لاحقاً.",
          en: "The official launch date for the standalone service will be announced later.",
        },
        {
          ar: "شكراً لاهتمامكم بـ STAKY STORE.",
          en: "Thank you for your interest in STAKY STORE.",
        },
      ],
    },
    pricingEditableNote: true,
    whatWeDeliver: [
      { ar: "دراسة رحلة المستخدم وبناء Wireframes وهيكلة المعلومات.", en: "User journeys, information architecture, and low-fi wireframes." },
      { ar: "تصميم واجهات High-Fidelity للمواقع والتطبيقات على Figma.", en: "High-fidelity UI design for web, mobile apps, and SaaS dashboards." },
      { ar: "نماذج تفاعلية (Interactive Prototypes) قابلة للتجربة والاختبار.", en: "Clickable interactive prototypes for validation and investor demos." },
      { ar: "Design Systems متكاملة بالمكونات والمتغيرات والألوان.", en: "Scalable Figma Design Systems with components and design tokens." },
    ],
    problemsSolved: [
      { ar: "مستخدمون يغادرون المنتج لأنهم لا يفهمون كيف يستخدمونه.", en: "Users dropping off due to confusing navigation and flows." },
      { ar: "تفاوت تصميم الشاشات وغياب نظام تصميم موحد للمطورين.", en: "Inconsistent screens slowing down engineering handoff." },
      { ar: "تكلفة برمجة عالية نتيجة التعديلات المتكررة أثناء التطوير.", en: "Expensive dev rework caused by skipping proper UX prototyping." },
    ],
    idealFor: [
      { ar: "الشركات الناشئة التي تجهز منتج SaaS أو تطبيقاً جديداً.", en: "Startups designing a new SaaS platform or mobile app." },
      { ar: "فرق التطوير التي تحتاج تصميماً احترافياً جاهزاً للتنفيذ.", en: "Engineering teams needing crisp, dev-ready Figma files." },
      { ar: "المنتجات القائمة التي تحتاج تحسين التحويل وإعادة التصميم.", en: "Existing products seeking a UX audit and visual refresh." },
    ],
    practicalExamples: [
      { ar: "إعادة تصميم لوحة تحكم SaaS لتصبح أوضح وأسرع.", en: "SaaS dashboard redesign improving clarity and task completion." },
      { ar: "Prototype تفاعلي لتطبيق لتقديمه للمستثمرين قبل البرمجة.", en: "Investor-ready clickable mobile prototype prior to development." },
      { ar: "Design System كامل يغطي الموقع والتطبيق مع Dark/Light tokens.", en: "Unified design system with components, states, and tokens." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "البحث وفهم المستخدمين والأهداف", en: "UX Research & Audit" },
        description: { ar: "نحلل جمهورك، المهام الرئيسية، وأهم نقاط الاحتكاك لتحديد أولويات التجربة.", en: "We map user goals, core tasks, and friction points across the product." },
        duration: { ar: "2 - 4 أيام", en: "2 - 4 days" },
        icon: "Users",
      },
      {
        step: 2,
        title: { ar: "رسم التدفقات والـ Wireframes", en: "User Flows & Wireframing" },
        description: { ar: "نبني الهيكل الوظيفي لكل شاشة ونختبر ترتيب المعلومات قبل الدخول في الألوان والتفاصيل.", en: "We structure layouts and user paths cleanly before visual styling." },
        duration: { ar: "3 - 7 أيام", en: "3 - 7 days" },
        icon: "GitBranch",
      },
      {
        step: 3,
        title: { ar: "التصميم البصري ونظام المكونات", en: "Visual UI & Design System" },
        description: { ar: "نصمم الشاشات بدقة عالية مع الألوان، الخطوط، الحالات المختلفة، والمكونات القابلة لإعادة الاستخدام.", en: "We craft pixel-sharp screens, micro-states, and reusable Figma components." },
        duration: { ar: "5 - 14 يوماً", en: "5 - 14 days" },
        icon: "Component",
      },
      {
        step: 4,
        title: { ar: "الـ Prototype التفاعلي والاختبار", en: "Interactive Prototyping" },
        description: { ar: "نربط الشاشات داخل Figma لتجربة المنتج وكأنه يعمل فعلياً وجمع الملاحظات وتحسينه.", en: "We link interactive flows for stakeholder review and usability testing." },
        duration: { ar: "2 - 4 أيام", en: "2 - 4 days" },
        icon: "MousePointerClick",
      },
      {
        step: 5,
        title: { ar: "التسليم للمطورين (Dev Handoff)", en: "Engineering Handoff" },
        description: { ar: "نرتب ملف Figma بمقاسات واضحة وأيقونات وTokens جاهزة للبرمجة مباشرة بدون تخمين.", en: "We organize specs, tokens, assets, and notes for effortless development." },
        duration: { ar: "1 - 2 يوم", en: "1 - 2 days" },
        icon: "FileCode",
      },
    ],
    toolsAndTech: ["Figma", "Auto Layout", "Variables & Tokens", "Interactive Prototypes", "Framer", "UX Audits", "RTL/LTR Design"],
    comparison: {
      title: { ar: "مستويات تصميم UI/UX", en: "UI/UX Package Scope Comparison" },
      subtitle: { ar: "من شاشات محددة إلى Design System كامل لمنتج رقمي.", en: "From targeted landing screens to full product design systems." },
      columns: [
        {
          label: { ar: "Mini - Basic", en: "Mini - Basic" },
          badge: { ar: "تصميم مركز", en: "Focused Scope" },
          color: "from-amber-400 to-orange-500",
          points: [
            { ar: "تصميم صفحة أو عدد محدود من شاشات الموقع/التطبيق.", en: "Core landing page or small set of app screens." },
            { ar: "ملفات Figma منظمة وجاهزة للتطوير.", en: "Clean, organized Figma files ready for dev." },
          ],
        },
        {
          label: { ar: "Starter - Business", en: "Starter - Business" },
          badge: { ar: "منتج متكامل", en: "Full Product UX" },
          color: "from-pink-500 to-rose-500",
          points: [
            { ar: "Wireframes + UI عالية الدقة + Prototype تفاعلي.", en: "Wireframes, high-fi UI, and clickable prototypes." },
            { ar: "مكتبة مكونات أساسية لتسريع البرمجة.", en: "Starter component library for consistent scaling." },
          ],
        },
        {
          label: { ar: "Pro - Enterprise", en: "Pro - Enterprise" },
          badge: { ar: "نظام تصميم كامل", en: "Enterprise System" },
          color: "from-violet-600 to-blue-500",
          points: [
            { ar: "تصميم شامل متعدد المنصات (ويب + تطبيق + لوحة تحكم).", en: "Cross-platform product suite (web, mobile, admin)." },
            { ar: "Design System كامل وتوثيق ومرافقة فريق التطوير.", en: "Full Design System, tokens, docs, and dev QA support." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل تشمل الخدمة البرمجة أم التصميم فقط؟", en: "Does UI/UX include development?" },
        answer: { ar: "الخدمة تشمل تصميم واجهات المستخدم وتجربة الاستخدام فقط، ولا تشمل البرمجة أو التطوير.", en: "This service covers UI/UX design only and does not include coding or development." },
      },
    ],
    groups: [
      {
        id: "grp-uiux",
        slug: "ui-ux-product-design",
        label: { ar: "باقات تصميم UI/UX", en: "UI/UX Packages" },
        shortLabel: { ar: "UI/UX", en: "UI/UX" },
        description: {
          ar: "Wireframes، واجهات، Prototypes، و Design Systems على Figma.",
          en: "Wireframes, interfaces, interactive prototypes, and design systems.",
        },
        badge: { ar: "6 باقات", en: "6 Packages" },
      },
    ],
  },
  {
    id: "srv-motion",
    number: "07",
    slug: "motion-graphics-video",
    name: {
      ar: "إنتاج الفيديو والموشن جرافيك",
      en: "Motion Graphics & Video Production",
    },
    shortTitle: { ar: "الموشن والفيديو", en: "Motion & Video" },
    tagline: {
      ar: "فيديوهات 2D و 3D و Explainer Videos تشرح فكرتك وتخطف الانتباه من أول 3 ثوانٍ.",
      en: "2D, 3D, and explainer motion graphics engineered to hook attention in the first 3 seconds.",
    },
    intro: {
      ar: "الفيديو المتحرك هو أقوى أداة لشرح الخدمات المعقدة وتحويل المشاهدين إلى عملاء. ننتج فيديوهات إعلانية، شروحات 2D/3D، وتحريك شعارات بمستوى بصري عصري وجذاب.",
      en: "Motion graphics make complex ideas instantly clear and unforgettable. We craft product promos, 2D/3D explainers, and dynamic logo animations.",
    },
    icon: "Clapperboard",
    gradient: "from-yellow-400 via-orange-500 to-pink-500",
    accentColor: "#F59E0B",
    softBg: "from-amber-50/90 via-orange-50/70 to-pink-50/60",
    isComingSoon: true,
    comingSoonMessage: {
      title: {
        ar: "Motion Graphics & Video Production — Coming Soon",
        en: "Motion Graphics & Video Production — Coming Soon",
      },
      paragraphs: [
        {
          ar: "نعتذر، خدمة إنتاج الفيديو والموشن جرافيك غير متاحة للطلب حالياً في STAKY STORE.",
          en: "We apologize — Motion Graphics & Video Production is not currently available for ordering at STAKY STORE.",
        },
        {
          ar: "نعمل حالياً على تجهيز هذه الخدمة لتعود إليكم بجودة إنتاج أعلى وخيارات أكثر مرونة.",
          en: "We are currently preparing this service to return with higher production quality and more flexible options.",
        },
        {
          ar: "سيتم الإعلان عن موعد الإطلاق الرسمي لهذه الخدمة لاحقاً.",
          en: "The official launch date for this service will be announced later.",
        },
        {
          ar: "شكراً لتفهمكم واهتمامكم بـ STAKY STORE.",
          en: "Thank you for your understanding and interest in STAKY STORE.",
        },
      ],
    },
    pricingEditableNote: true,
    whatWeDeliver: [
      { ar: "فيديوهات Explainer Videos تشرح خدمتك أو تطبيقك بأسلوب بسيط.", en: "Explainer videos clarifying your product or service effortlessly." },
      { ar: "2D Motion Graphics و 3D Motion Graphics وإعلانات المنتجات.", en: "2D & 3D motion graphics and high-impact product ads." },
      { ar: "تحريك الشعارات (Logo Intro/Outro) وكتابة السيناريو والتعليق الصوتي.", en: "Logo stings, scriptwriting, storyboards, and sound design." },
      { ar: "مقاسات جاهزة لـ Reels و TikTok و YouTube والموقع.", en: "Optimized cuts for Reels, TikTok, YouTube, and web heroes." },
    ],
    problemsSolved: [
      { ar: "صعوبة شرح فكرة التطبيق أو الخدمة بنصوص طويلة يملّها الزائر.", en: "Hard-to-explain products losing visitors to long text." },
      { ar: "إعلانات فيديو ثابتة لا تتوقف عندها عين المستخدم في السوشيال ميديا.", en: "Weak ad creatives failing to stop the scroll." },
      { ar: "تقديم علامتك بصورة غير احترافية مقارنة بالمنافسين.", en: "Video assets lacking polish and brand consistency." },
    ],
    idealFor: [
      { ar: "المتاجر الإلكترونية ومطلقو المنتجات الجديدة.", en: "E-commerce stores launching hero products and ads." },
      { ar: "الشركات الناشئة التي تريد فيديو توضيحياً لصفحتها الرئيسية.", en: "Startups needing an engaging homepage explainer video." },
      { ar: "المؤسسات والعلامات الراغبة في محتوى بصري مبهر.", en: "Brands investing in elevated social & campaign visuals." },
    ],
    practicalExamples: [
      { ar: "فيديو موشن 45 ثانية يشرح كيف يعمل تطبيقك خطوة بخطوة.", en: "45-second explainer walking viewers through your app." },
      { ar: "إعلان منتج 3D ملون مخصص لحملات Instagram و TikTok.", en: "Colorful 3D product commercial sized for Reels & TikTok." },
      { ar: "تحريك شعار احترافي لافتتاح الفيديوهات والعروض التقديمية.", en: "Signature animated logo intro for brand videos & decks." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "كتابة الفكرة والسيناريو (Script)", en: "Concept & Scriptwriting" },
        description: { ar: "نصوغ رسالة واضحة وخطافاً جذاباً في أول 3 ثوانٍ متوافقاً مع هدف الفيديو وجمهوره.", en: "We craft a crisp script with a strong 3-second hook aligned to your goal." },
        duration: { ar: "1 - 3 أيام", en: "1 - 3 days" },
        icon: "FileText",
      },
      {
        step: 2,
        title: { ar: "لوحة المشاهد والتصميم (Storyboard)", en: "Storyboard & Styleframes" },
        description: { ar: "نرسم المشاهد الأساسية والألوان والشخصيات أو العناصر لتعطي موافقتك قبل التحريك.", en: "We illustrate key styleframes and transitions for approval before animating." },
        duration: { ar: "2 - 5 أيام", en: "2 - 5 days" },
        icon: "Frame",
      },
      {
        step: 3,
        title: { ar: "التحريك (2D / 3D Animation)", en: "2D / 3D Animation Production" },
        description: { ar: "نحرك المشاهد بانسيابية عالية وتوقيت مدروس مع إضافة انتقالات عصرية متناغمة مع الهوية.", en: "We animate scenes with smooth easing, dynamic camera moves, and brand polish." },
        duration: { ar: "3 - 14 يوماً", en: "3 - 14 days" },
        icon: "Film",
      },
      {
        step: 4,
        title: { ar: "التعليق الصوتي والمؤثرات الصوتية", en: "Voiceover & Sound Design" },
        description: { ar: "نضيف الموسيقى المناسبة، المؤثرات الصوتية الدقيقة، والتعليق الصوتي الاحترافي عند الطلب.", en: "We layer crisp SFX, music beds, and optional studio voiceover." },
        duration: { ar: "1 - 3 أيام", en: "1 - 3 days" },
        icon: "Volume2",
      },
      {
        step: 5,
        title: { ar: "التصدير والمقاسات المتعددة", en: "Final Export & Cutdowns" },
        description: { ar: "نسلمك الفيديو بجودة عالية Full HD / 4K وبالأبعاد المناسبة للنشر والإعلانات.", en: "We deliver Full HD/4K masters plus vertical and square platform cutdowns." },
        duration: { ar: "1 يوم", en: "1 day" },
        icon: "Download",
      },
    ],
    toolsAndTech: ["After Effects", "Cinema 4D / Blender", "Illustrator", "Premiere Pro", "Sound Design", "4K H.264 / ProRes"],
    comparison: {
      title: { ar: "الفروقات بين مستويات الإنتاج", en: "Motion Package Scope" },
      subtitle: { ar: "من تحريك سريع للشعار والإعلانات إلى إنتاج 3D فاخر.", en: "From snappy social reels to flagship 3D productions." },
      columns: [
        {
          label: { ar: "Mini - Basic", en: "Mini - Basic" },
          badge: { ar: "محتوى سريع", en: "Fast Social Assets" },
          color: "from-yellow-400 to-orange-500",
          points: [
            { ar: "تحريك شعار أو إعلان فيديو قصير للمنصات الاجتماعية.", en: "Animated logo sting or concise vertical promo clip." },
            { ar: "مؤثرات صوتية وتصدير بجودة عالية.", en: "Clean SFX and high-resolution social export." },
          ],
        },
        {
          label: { ar: "Starter - Business", en: "Starter - Business" },
          badge: { ar: "فيديوهات Explainer", en: "Explainer Videos" },
          color: "from-orange-500 to-pink-500",
          points: [
            { ar: "سيناريو + Storyboard + تحريك 2D احترافي.", en: "Script, custom styleframes, and bespoke 2D animation." },
            { ar: "مثالي لصفحات الهبوط والحملات الإعلانية.", en: "Built for landing pages and performance ads." },
          ],
        },
        {
          label: { ar: "Pro - Signature", en: "Pro - Signature" },
          badge: { ar: "إنتاج 3D وسينمائي", en: "3D & Flagship Ads" },
          color: "from-violet-600 to-fuchsia-500",
          points: [
            { ar: "مشاهد 3D مخصصة، إضاءة احترافية، ومؤثرات متقدمة.", en: "Custom 3D scenes, lighting, and flagship direction." },
            { ar: "عدة مقاسات ومخرجات للحملات الكبرى.", en: "Multi-aspect deliverables for omni-channel launches." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل يمكن استلام الفيديو بمقاس عمودي لـ TikTok و Reels؟", en: "Do you provide vertical 9:16 exports?" },
        answer: { ar: "نعم، نجهز المقاسات المطلوبة (16:9، 9:16، 1:1) حسب الباقة المختارة لتكون جاهزة للإعلانات فوراً.", en: "Yes, we export in 16:9, 9:16, or 1:1 depending on your selected package." },
      },
    ],
    groups: [
      {
        id: "grp-motion",
        slug: "motion-graphics-video",
        label: { ar: "باقات الموشن جرافيك والفيديو", en: "Motion & Video Packages" },
        shortLabel: { ar: "Motion & Video", en: "Motion & Video" },
        description: {
          ar: "إنتاج فيديوهات 2D و 3D و Explainer Videos وإعلانات المنتجات.",
          en: "2D/3D motion graphics, explainers, and product commercials.",
        },
        badge: { ar: "6 باقات", en: "6 Packages" },
      },
    ],
  },
  {
    id: "srv-marketing",
    number: "08",
    slug: "digital-marketing",
    name: {
      ar: "التسويق الرقمي",
      en: "Digital Marketing",
    },
    shortTitle: { ar: "التسويق الرقمي", en: "Digital Marketing" },
    tagline: {
      ar: "باقات شهرية متكاملة لإدارة الإعلانات، المحتوى، و SEO لتحويل الظهور إلى مبيعات حقيقية.",
      en: "Monthly growth retainers covering paid ads, content, social media, and SEO.",
    },
    intro: {
      ar: "أفضل موقع أو منتج يحتاج إلى وصول ذكي للعملاء المناسبين. نخطط وندير حملاتك الإعلانية، محتواك الرقمي، وظهورك في محركات البحث ضمن باقات شهرية شفافة ومبنية على الأرقام.",
      en: "Even the best product needs consistent demand. We run data-backed ad campaigns, social content engines, and SEO strategies under transparent monthly packages.",
    },
    icon: "Megaphone",
    gradient: "from-cyan-500 via-blue-600 to-violet-600",
    accentColor: "#06B6D4",
    softBg: "from-cyan-50/85 via-blue-50/75 to-violet-50/65",
    isMonthly: true,
    pricingEditableNote: true,
    whatWeDeliver: [
      { ar: "إدارة الحملات الإعلانية (Meta، TikTok، Google Ads).", en: "Paid media management (Meta, TikTok, and Google Ads)." },
      { ar: "إدارة حسابات التواصل الاجتماعي وصناعة المحتوى الجذاب.", en: "Social media management and scroll-stopping creative content." },
      { ar: "تحسين محركات البحث (SEO) لبناء زيارات عضوية مستدامة.", en: "SEO foundations and content for compounding organic traffic." },
      { ar: "استراتيجية رقمية وتقارير أداء شهرية واضحة بالأرقام.", en: "Digital strategy and transparent monthly KPI reports." },
    ],
    problemsSolved: [
      { ar: "صرف ميزانية إعلانات بدون استهداف دقيق أو تتبع للعائد.", en: "Wasted ad spend without clear tracking or ROAS visibility." },
      { ar: "غياب الاستمرارية في النشر وتراجع التفاعل مع الصفحة.", en: "Inconsistent posting causing stalled reach and engagement." },
      { ar: "الاعتماد الكلي على الإعلانات دون بناء أصول عضوية (SEO).", en: "Over-reliance on ads with zero organic search presence." },
    ],
    idealFor: [
      { ar: "المتاجر الإلكترونية الراغبة في زيادة الطلبات شهرياً.", en: "E-commerce stores scaling monthly order volume." },
      { ar: "الشركات المحلية ومقدمو الخدمات (عيادات، عقارات، تدريب).", en: "Local businesses, clinics, real estate, and academies." },
      { ar: "العلامات التي تريد فريق تسويق رقمي متكاملاً بتكلفة مرنة.", en: "Brands seeking a flexible, full-stack growth partner." },
    ],
    practicalExamples: [
      { ar: "إطلاق حملات Meta & TikTok لمتجر إلكتروني مع اختبار عدة إعلانات.", en: "Meta & TikTok scaling campaigns with ongoing creative testing." },
      { ar: "خطة محتوى شهرية تشمل تصاميم ومنشورات و Reels متناسقة مع الهوية.", en: "Monthly content calendar with on-brand designs and Reels." },
      { ar: "خطة SEO وتقارير تحليلية لتحسين تصدر موقعك في Google.", en: "Technical and content SEO program driving steady search leads." },
    ],
    processSteps: [
      {
        step: 1,
        title: { ar: "التشخيص والاستراتيجية الشهرية", en: "Audit & Growth Strategy" },
        description: { ar: "نراجع حساباتك الحالية، المنافسين، الجمهور المستهدف، ونضع خطة أهداف ومحتوى واضحة.", en: "We audit channels, competitors, and audiences to define a clear monthly roadmap." },
        duration: { ar: "الأسبوع 1", en: "Week 1" },
        icon: "BarChart3",
      },
      {
        step: 2,
        title: { ar: "إنتاج المحتوى وتجهيز الإعلانات", en: "Creative & Campaign Setup" },
        description: { ar: "نجهز النصوص والتصاميم والـ Pixels ونربط أدوات التتبع قبل إطلاق أي درهم إعلاني.", en: "We produce creatives, copy, pixels, and conversion tracking before launching spend." },
        duration: { ar: "الأسبوع 1 - 2", en: "Week 1 - 2" },
        icon: "PenLine",
      },
      {
        step: 3,
        title: { ar: "إطلاق الحملات والنشر المستمر", en: "Launch & Daily Management" },
        description: { ar: "نطلق الحملات الإعلانية وننفذ جدول النشر مع مراقبة الأداء والرد على المؤشرات المبكرة.", en: "We deploy campaigns and content calendars with active monitoring." },
        duration: { ar: "مستمر", en: "Ongoing" },
        icon: "Send",
      },
      {
        step: 4,
        title: { ar: "التحسين واختبار الأداء (A/B Testing)", en: "Optimization & A/B Testing" },
        description: { ar: "نختبر عدة زوايا إعلانية وجماهير لخفض تكلفة النتيجة وتعظيم العائد على الإنفاق.", en: "We rotate hooks, creatives, and audiences to lower acquisition cost." },
        duration: { ar: "أسبوعياً", en: "Weekly" },
        icon: "SlidersHorizontal",
      },
      {
        step: 5,
        title: { ar: "التقرير الشهري وخطة الشهر القادم", en: "Monthly Report & Next Sprint" },
        description: { ar: "نعرض لك تقريراً شفافاً بالنتائج والدروس المستفادة وما سنضاعفه في الشهر التالي.", en: "We deliver a clear KPI review and action plan for the upcoming month." },
        duration: { ar: "نهاية كل شهر", en: "Month-end" },
        icon: "PieChart",
      },
    ],
    toolsAndTech: ["Meta Ads Manager", "TikTok Ads", "Google Ads", "Google Analytics 4", "Search Console", "Meta Pixel / CAPI", "Content Calendars"],
    comparison: {
      title: { ar: "الباقات الشهرية للتسويق الرقمي", en: "Monthly Retainer Comparison" },
      subtitle: { ar: "اختر سرعة النمو المناسبة لميزانيتك وعدد قنواتك (لا تشمل الميزانية الإعلانية المدفوعة للمنصات).", en: "Choose your growth pace (ad spend paid directly to platforms is separate)." },
      columns: [
        {
          label: { ar: "Mini - Basic (حضور منتظم)", en: "Mini - Basic (Consistent Presence)" },
          badge: { ar: "بداية ذكية", en: "Starter Growth" },
          color: "from-cyan-500 to-blue-500",
          points: [
            { ar: "إدارة منصة أو منصتين بمحتوى منظم وحملات أساسية.", en: "1–2 channels with consistent posts and core campaigns." },
            { ar: "تقرير أداء شهري واضح.", en: "Clear monthly performance summary." },
          ],
        },
        {
          label: { ar: "Starter - Business (نمو ومبيعات)", en: "Starter - Business (Performance)" },
          badge: { ar: "الأكثر طلباً", en: "Best Value" },
          color: "from-blue-600 to-violet-600",
          points: [
            { ar: "إدارة حملات Meta/TikTok/Google مع اختبار إعلاني مستمر.", en: "Multi-channel paid ads with continuous A/B testing." },
            { ar: "محتوى إبداعي وتهيئة SEO أساسية.", en: "Creative content cadence and foundational SEO." },
          ],
        },
        {
          label: { ar: "Pro - Enterprise (شريك نمو كامل)", en: "Pro - Enterprise (Full Growth)" },
          badge: { ar: "توسع قوي", en: "Full Scale" },
          color: "from-violet-600 to-pink-500",
          points: [
            { ar: "استراتيجية شاملة، SEO متقدم، وإدارة متعددة القنوات.", en: "Full-funnel strategy, advanced SEO, and omni-channel ads." },
            { ar: "اجتماعات متابعة دورية وتحسين مستمر لمعدل التحويل.", en: "Dedicated growth reviews and CRO guidance." },
          ],
        },
      ],
    },
    faqs: [
      {
        question: { ar: "هل سعر الباقة الشهرية يشمل ميزانية الإعلانات؟", en: "Does the monthly retainer include ad spend?" },
        answer: { ar: "لا، السعر يغطي الإدارة والاستراتيجية وصناعة المحتوى وتحسين الحملات. ميزانية الإعلانات تُدفع مباشرة للمنصات (Meta / Google / TikTok).", en: "No, the retainer covers strategy, management, creative, and optimization. Ad spend is paid directly to the ad platforms." },
      },
    ],
    groups: [
      {
        id: "grp-marketing",
        slug: "digital-marketing",
        label: { ar: "باقات التسويق الرقمي (شهرياً)", en: "Digital Marketing (Monthly)" },
        shortLabel: { ar: "Monthly Plans", en: "Monthly Plans" },
        description: {
          ar: "باقات شهرية قابلة للتعديل من لوحة الإدارة لإدارة الحملات والمحتوى و SEO.",
          en: "Monthly retainers editable from the admin dashboard for ads, content, and SEO.",
        },
        badge: { ar: "6 باقات شهرية", en: "6 Monthly" },
      },
    ],
  },
];
