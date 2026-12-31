import type { LocalizedText, ProjectLanguageOption } from "@/types/store";

export const LANGUAGE_GROUPS: { id: string; label: LocalizedText; order: number }[] = [
  { id: "moroccan", label: { ar: "المغرب (الدارجة والأمازيغية)", en: "Morocco (Darija & Amazigh)" }, order: 1 },
  { id: "msa", label: { ar: "العربية الفصحى", en: "Modern Standard Arabic" }, order: 2 },
  { id: "maghreb", label: { ar: "لهجات المغرب العربي", en: "Maghreb Arabic Dialects" }, order: 3 },
  { id: "nile", label: { ar: "لهجات وادي النيل", en: "Nile Valley Dialects" }, order: 4 },
  { id: "levant", label: { ar: "لهجات بلاد الشام", en: "Levantine Dialects" }, order: 5 },
  { id: "iraq", label: { ar: "العراق", en: "Iraq" }, order: 6 },
  { id: "gulf", label: { ar: "الخليج وشبه الجزيرة العربية", en: "Gulf & Arabian Peninsula" }, order: 7 },
  { id: "foreign", label: { ar: "اللغات الأجنبية", en: "International Languages" }, order: 8 },
];

const groupMap = new Map(LANGUAGE_GROUPS.map((g) => [g.id, g.label]));

function g(id: string): LocalizedText {
  return groupMap.get(id) || { ar: id, en: id };
}

export const SEED_PROJECT_LANGUAGES: ProjectLanguageOption[] = [
  // ==================== TIER 1 (× 1) — Morocco ====================
  { id: "lang-ma-darija", nameAr: "الدارجة المغربية", nameEn: "Moroccan Darija", groupId: "moroccan", groupLabel: g("moroccan"), tier: "tier1", isActive: true, order: 1 },
  { id: "lang-ma-tarifit", nameAr: "تاريفيت", nameEn: "Tarifit", groupId: "moroccan", groupLabel: g("moroccan"), tier: "tier1", isActive: true, order: 2 },
  { id: "lang-ma-tamazight", nameAr: "تمازيغت", nameEn: "Central Atlas Tamazight", groupId: "moroccan", groupLabel: g("moroccan"), tier: "tier1", isActive: true, order: 3 },
  { id: "lang-ma-tashelhit", nameAr: "تاشلحيت", nameEn: "Tashelhit", groupId: "moroccan", groupLabel: g("moroccan"), tier: "tier1", isActive: true, order: 4 },

  // ==================== TIER 2 (× 2) — MSA & Arabic Dialects ====================
  { id: "lang-ar-msa", nameAr: "العربية الفصحى", nameEn: "Modern Standard Arabic", groupId: "msa", groupLabel: g("msa"), tier: "tier2", isActive: true, order: 10 },

  // Maghreb
  { id: "lang-dz", nameAr: "الجزائرية", nameEn: "Algerian Arabic", groupId: "maghreb", groupLabel: g("maghreb"), tier: "tier2", isActive: true, order: 20 },
  { id: "lang-tn", nameAr: "التونسية", nameEn: "Tunisian Arabic", groupId: "maghreb", groupLabel: g("maghreb"), tier: "tier2", isActive: true, order: 21 },
  { id: "lang-ly", nameAr: "الليبية", nameEn: "Libyan Arabic", groupId: "maghreb", groupLabel: g("maghreb"), tier: "tier2", isActive: true, order: 22 },
  { id: "lang-mr", nameAr: "الحسانية الموريتانية", nameEn: "Mauritanian Hassaniya", groupId: "maghreb", groupLabel: g("maghreb"), tier: "tier2", isActive: true, order: 23 },

  // Nile Valley
  { id: "lang-eg", nameAr: "المصرية", nameEn: "Egyptian Arabic", groupId: "nile", groupLabel: g("nile"), tier: "tier2", isActive: true, order: 30 },
  { id: "lang-sd", nameAr: "السودانية", nameEn: "Sudanese Arabic", groupId: "nile", groupLabel: g("nile"), tier: "tier2", isActive: true, order: 31 },

  // Levant
  { id: "lang-sy", nameAr: "السورية", nameEn: "Syrian Arabic", groupId: "levant", groupLabel: g("levant"), tier: "tier2", isActive: true, order: 40 },
  { id: "lang-lb", nameAr: "اللبنانية", nameEn: "Lebanese Arabic", groupId: "levant", groupLabel: g("levant"), tier: "tier2", isActive: true, order: 41 },
  { id: "lang-jo", nameAr: "الأردنية", nameEn: "Jordanian Arabic", groupId: "levant", groupLabel: g("levant"), tier: "tier2", isActive: true, order: 42 },
  { id: "lang-ps", nameAr: "الفلسطينية", nameEn: "Palestinian Arabic", groupId: "levant", groupLabel: g("levant"), tier: "tier2", isActive: true, order: 43 },

  // Iraq
  { id: "lang-iq", nameAr: "العراقية", nameEn: "Iraqi Arabic", groupId: "iraq", groupLabel: g("iraq"), tier: "tier2", isActive: true, order: 50 },

  // Gulf & Arabian Peninsula
  { id: "lang-sa-najdi", nameAr: "السعودية النجدية", nameEn: "Saudi Najdi Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 60 },
  { id: "lang-sa-hijazi", nameAr: "السعودية الحجازية", nameEn: "Saudi Hijazi Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 61 },
  { id: "lang-sa-south-east", nameAr: "السعودية الجنوبية والشرقية", nameEn: "Saudi Southern & Eastern Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 62 },
  { id: "lang-kw", nameAr: "الكويتية", nameEn: "Kuwaiti Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 63 },
  { id: "lang-bh", nameAr: "البحرينية", nameEn: "Bahraini Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 64 },
  { id: "lang-qa", nameAr: "القطرية", nameEn: "Qatari Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 65 },
  { id: "lang-ae", nameAr: "الإماراتية", nameEn: "Emirati Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 66 },
  { id: "lang-om", nameAr: "العُمانية", nameEn: "Omani Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 67 },
  { id: "lang-ye", nameAr: "اليمنية", nameEn: "Yemeni Arabic", groupId: "gulf", groupLabel: g("gulf"), tier: "tier2", isActive: true, order: 68 },

  // ==================== TIER 3 (× 4) — International Languages ====================
  { id: "lang-en", nameAr: "الإنجليزية", nameEn: "English", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", variants: ["US", "UK", "International"], isActive: true, order: 70 },
  { id: "lang-fr", nameAr: "الفرنسية", nameEn: "French", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", variants: ["France", "Canada"], isActive: true, order: 71 },
  { id: "lang-de", nameAr: "الألمانية", nameEn: "German", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", variants: ["Germany", "Austria", "Switzerland"], isActive: true, order: 72 },
  { id: "lang-it", nameAr: "الإيطالية", nameEn: "Italian", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", isActive: true, order: 73 },
  { id: "lang-es", nameAr: "الإسبانية", nameEn: "Spanish", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", variants: ["Spain", "Latin America"], isActive: true, order: 74 },
  { id: "lang-pt", nameAr: "البرتغالية", nameEn: "Portuguese", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", variants: ["Portugal", "Brazil"], isActive: true, order: 75 },
  { id: "lang-tr", nameAr: "التركية", nameEn: "Turkish", groupId: "foreign", groupLabel: g("foreign"), tier: "tier3", isActive: true, order: 76 },
];
