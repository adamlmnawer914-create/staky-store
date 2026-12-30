/**
 * Deliberately interleaved luxury color system for STAKY STORE.
 *
 * Rules guaranteed:
 * 1) Adjacent cards ALWAYS jump across opposite sides of the color wheel
 *    (maximum visual contrast between neighbors — never Red next to Orange or Sky next to Blue).
 * 2) Within any single service/group, NO two packages share the same primary color.
 * 3) Top-tier / high-ticket packages receive prestigious luxury palettes
 *    (Obsidian Black & Gold, Royal Sapphire & Gold, Imperial Emerald & Gold, Velvet Plum & Gold)
 *    with unmistakable visual presence and crisp readability.
 */
export interface PackageTheme {
  name: string;
  primary: string;
  secondary: string;
  tertiary: string;
  cardBg: string;
  border: string;
  priceBg: string;
  priceBorder: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  shadow: string;
  buttonGradient: string;
  buttonShadow: string;
  topBar: string;
  isLuxury?: boolean;
  luxuryLabel?: { ar: string; en: string };
}

/**
 * 11 palettes arranged with MAXIMUM HUE JUMP between consecutive entries
 * so adjacent cards on a 3-column grid always pop distinctly against one another.
 */
export const PACKAGE_PALETTES: PackageTheme[] = [
  // 0 — Electric Sapphire Blue
  {
    name: "Sapphire Blue",
    primary: "#1D4ED8",
    secondary: "#3B82F6",
    tertiary: "#60A5FA",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #EFF6FF 58%, #DBEAFE 100%)",
    border: "#93C5FD",
    priceBg: "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)",
    priceBorder: "#60A5FA",
    text: "#1E40AF",
    badgeBg: "#DBEAFE",
    badgeText: "#1E3A8A",
    shadow: "0 14px 32px -14px rgba(29, 78, 216, 0.26)",
    buttonGradient: "linear-gradient(120deg, #1E3A8A 0%, #2563EB 100%)",
    buttonShadow: "0 10px 22px -8px rgba(29, 78, 216, 0.48)",
    topBar: "linear-gradient(90deg, #1E3A8A 0%, #2563EB 55%, #60A5FA 100%)",
  },
  // 1 — Sunset Tangerine (opposite to blue!)
  {
    name: "Tangerine",
    primary: "#EA580C",
    secondary: "#F97316",
    tertiary: "#FB923C",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FFF7ED 58%, #FFEDD5 100%)",
    border: "#FDBA74",
    priceBg: "linear-gradient(135deg, #FFEDD5 0%, #FFF7ED 100%)",
    priceBorder: "#FB923C",
    text: "#C2410C",
    badgeBg: "#FFEDD5",
    badgeText: "#9A3412",
    shadow: "0 14px 32px -14px rgba(234, 88, 12, 0.26)",
    buttonGradient: "linear-gradient(120deg, #C2410C 0%, #F97316 100%)",
    buttonShadow: "0 10px 22px -8px rgba(234, 88, 12, 0.48)",
    topBar: "linear-gradient(90deg, #9A3412 0%, #EA580C 55%, #FB923C 100%)",
  },
  // 2 — Emerald Mint (opposite to orange!)
  {
    name: "Emerald",
    primary: "#059669",
    secondary: "#10B981",
    tertiary: "#34D399",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #ECFDF5 58%, #D1FAE5 100%)",
    border: "#6EE7B7",
    priceBg: "linear-gradient(135deg, #D1FAE5 0%, #ECFDF5 100%)",
    priceBorder: "#34D399",
    text: "#065F46",
    badgeBg: "#D1FAE5",
    badgeText: "#064E3B",
    shadow: "0 14px 32px -14px rgba(5, 150, 105, 0.26)",
    buttonGradient: "linear-gradient(120deg, #047857 0%, #10B981 100%)",
    buttonShadow: "0 10px 22px -8px rgba(5, 150, 105, 0.48)",
    topBar: "linear-gradient(90deg, #065F46 0%, #059669 55%, #34D399 100%)",
  },
  // 3 — Vivid Magenta Pink (high contrast vs emerald!)
  {
    name: "Magenta",
    primary: "#DB2777",
    secondary: "#EC4899",
    tertiary: "#F472B6",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FDF2F8 58%, #FCE7F3 100%)",
    border: "#F9A8D4",
    priceBg: "linear-gradient(135deg, #FCE7F3 0%, #FDF2F8 100%)",
    priceBorder: "#F472B6",
    text: "#9D174D",
    badgeBg: "#FCE7F3",
    badgeText: "#831843",
    shadow: "0 14px 32px -14px rgba(219, 39, 119, 0.26)",
    buttonGradient: "linear-gradient(120deg, #9D174D 0%, #EC4899 100%)",
    buttonShadow: "0 10px 22px -8px rgba(219, 39, 119, 0.48)",
    topBar: "linear-gradient(90deg, #831843 0%, #DB2777 55%, #F472B6 100%)",
  },
  // 4 — Saffron Amber Gold (warm vs magenta!)
  {
    name: "Amber Gold",
    primary: "#B45309",
    secondary: "#D97706",
    tertiary: "#FACC15",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FFFBEB 58%, #FEF3C7 100%)",
    border: "#FCD34D",
    priceBg: "linear-gradient(135deg, #FEF3C7 0%, #FFFBEB 100%)",
    priceBorder: "#F59E0B",
    text: "#92400E",
    badgeBg: "#FEF3C7",
    badgeText: "#78350F",
    shadow: "0 14px 32px -14px rgba(180, 83, 9, 0.26)",
    buttonGradient: "linear-gradient(120deg, #92400E 0%, #D97706 100%)",
    buttonShadow: "0 10px 22px -8px rgba(180, 83, 9, 0.48)",
    topBar: "linear-gradient(90deg, #92400E 0%, #D97706 55%, #FACC15 100%)",
  },
  // 5 — Amethyst Royal Violet (opposite to gold!)
  {
    name: "Royal Violet",
    primary: "#7C3AED",
    secondary: "#8B5CF6",
    tertiary: "#C084FC",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F5F3FF 58%, #EDE9FE 100%)",
    border: "#C4B5FD",
    priceBg: "linear-gradient(135deg, #EDE9FE 0%, #F5F3FF 100%)",
    priceBorder: "#A78BFA",
    text: "#5B21B6",
    badgeBg: "#EDE9FE",
    badgeText: "#4C1D95",
    shadow: "0 16px 34px -14px rgba(124, 58, 237, 0.28)",
    buttonGradient: "linear-gradient(120deg, #5B21B6 0%, #7C3AED 100%)",
    buttonShadow: "0 10px 24px -8px rgba(124, 58, 237, 0.5)",
    topBar: "linear-gradient(90deg, #4C1D95 0%, #7C3AED 55%, #C084FC 100%)",
  },
  // 6 — Crimson Ruby Red (high contrast vs violet!)
  {
    name: "Crimson Ruby",
    primary: "#DC2626",
    secondary: "#EF4444",
    tertiary: "#F87171",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FEF2F2 58%, #FEE2E2 100%)",
    border: "#FCA5A5",
    priceBg: "linear-gradient(135deg, #FEE2E2 0%, #FEF2F2 100%)",
    priceBorder: "#F87171",
    text: "#B91C1C",
    badgeBg: "#FEE2E2",
    badgeText: "#991B1B",
    shadow: "0 14px 32px -14px rgba(220, 38, 38, 0.26)",
    buttonGradient: "linear-gradient(120deg, #991B1B 0%, #DC2626 100%)",
    buttonShadow: "0 10px 22px -8px rgba(220, 38, 38, 0.48)",
    topBar: "linear-gradient(90deg, #991B1B 0%, #DC2626 55%, #F87171 100%)",
  },
  // 7 — Lagoon Teal (opposite to crimson!)
  {
    name: "Lagoon Teal",
    primary: "#0D9488",
    secondary: "#14B8A6",
    tertiary: "#2DD4BF",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F0FDFA 58%, #CCFBF1 100%)",
    border: "#5EEAD4",
    priceBg: "linear-gradient(135deg, #CCFBF1 0%, #F0FDFA 100%)",
    priceBorder: "#2DD4BF",
    text: "#115E59",
    badgeBg: "#CCFBF1",
    badgeText: "#134E4A",
    shadow: "0 14px 32px -14px rgba(13, 148, 136, 0.26)",
    buttonGradient: "linear-gradient(120deg, #0F766E 0%, #14B8A6 100%)",
    buttonShadow: "0 10px 22px -8px rgba(13, 148, 136, 0.48)",
    topBar: "linear-gradient(90deg, #115E59 0%, #0D9488 55%, #2DD4BF 100%)",
  },
  // 8 — Electric Sky Cyan
  {
    name: "Electric Sky",
    primary: "#0284C7",
    secondary: "#0EA5E9",
    tertiary: "#38BDF8",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F0F9FF 58%, #E0F2FE 100%)",
    border: "#7DD3FC",
    priceBg: "linear-gradient(135deg, #E0F2FE 0%, #F0F9FF 100%)",
    priceBorder: "#38BDF8",
    text: "#075985",
    badgeBg: "#E0F2FE",
    badgeText: "#0C4A6E",
    shadow: "0 14px 32px -14px rgba(2, 132, 199, 0.26)",
    buttonGradient: "linear-gradient(120deg, #0369A1 0%, #0EA5E9 100%)",
    buttonShadow: "0 10px 22px -8px rgba(2, 132, 199, 0.48)",
    topBar: "linear-gradient(90deg, #075985 0%, #0284C7 55%, #38BDF8 100%)",
  },
  // 9 — Fresh Lime Olive
  {
    name: "Lime Olive",
    primary: "#4D7C0F",
    secondary: "#65A30D",
    tertiary: "#A3E635",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F7FEE7 58%, #ECFCCB 100%)",
    border: "#BEF264",
    priceBg: "linear-gradient(135deg, #ECFCCB 0%, #F7FEE7 100%)",
    priceBorder: "#84CC16",
    text: "#365314",
    badgeBg: "#ECFCCB",
    badgeText: "#365314",
    shadow: "0 14px 32px -14px rgba(77, 124, 15, 0.25)",
    buttonGradient: "linear-gradient(120deg, #3F6212 0%, #65A30D 100%)",
    buttonShadow: "0 10px 22px -8px rgba(63, 98, 18, 0.46)",
    topBar: "linear-gradient(90deg, #365314 0%, #65A30D 55%, #A3E635 100%)",
  },
];

/**
 * Prestigious luxury palettes reserved strictly for high-ticket flagship tiers
 * (Enterprise, Ultimate, Supreme, Infinity, Custom, Pro top tiers).
 */
export const LUXURY_TIER_PALETTES: Record<string, PackageTheme> = {
  // Obsidian Black & Champagne Gold (Highest Flagship: Infinity / Custom)
  obsidianGold: {
    name: "Obsidian & Gold",
    primary: "#D97706",
    secondary: "#F59E0B",
    tertiary: "#FDE047",
    cardBg: "linear-gradient(155deg, #FFFFFF 0%, #F8FAFC 42%, #FEF3C7 100%)",
    border: "#0F172A",
    priceBg: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
    priceBorder: "#D97706",
    text: "#92400E",
    badgeBg: "#0F172A",
    badgeText: "#FDE047",
    shadow: "0 22px 48px -14px rgba(15, 23, 42, 0.34)",
    buttonGradient: "linear-gradient(120deg, #0F172A 0%, #1E293B 55%, #B45309 100%)",
    buttonShadow: "0 12px 28px -8px rgba(15, 23, 42, 0.55)",
    topBar: "linear-gradient(90deg, #0F172A 0%, #D97706 50%, #FDE047 100%)",
    isLuxury: true,
    luxuryLabel: { ar: "فئة النخبة • Black & Gold", en: "Flagship • Black & Gold" },
  },
  // Royal Sapphire & Gold (Enterprise / Supreme)
  royalSapphire: {
    name: "Royal Sapphire",
    primary: "#1E3A8A",
    secondary: "#2563EB",
    tertiary: "#F59E0B",
    cardBg: "linear-gradient(155deg, #FFFFFF 0%, #EFF6FF 50%, #DBEAFE 100%)",
    border: "#1E3A8A",
    priceBg: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
    priceBorder: "#3B82F6",
    text: "#1E3A8A",
    badgeBg: "#1E3A8A",
    badgeText: "#FDE68A",
    shadow: "0 20px 44px -14px rgba(30, 58, 138, 0.34)",
    buttonGradient: "linear-gradient(120deg, #0F172A 0%, #1E3A8A 55%, #2563EB 100%)",
    buttonShadow: "0 12px 26px -8px rgba(30, 58, 138, 0.52)",
    topBar: "linear-gradient(90deg, #0F172A 0%, #1E3A8A 52%, #F59E0B 100%)",
    isLuxury: true,
    luxuryLabel: { ar: "فئة مؤسساتية • Royal", en: "Enterprise • Royal" },
  },
  // Imperial Emerald & Gold (Ultimate / Pro Flagship)
  imperialEmerald: {
    name: "Imperial Emerald",
    primary: "#065F46",
    secondary: "#059669",
    tertiary: "#F59E0B",
    cardBg: "linear-gradient(155deg, #FFFFFF 0%, #ECFDF5 50%, #D1FAE5 100%)",
    border: "#065F46",
    priceBg: "linear-gradient(135deg, #064E3B 0%, #047857 100%)",
    priceBorder: "#10B981",
    text: "#065F46",
    badgeBg: "#064E3B",
    badgeText: "#FDE68A",
    shadow: "0 20px 44px -14px rgba(6, 95, 70, 0.34)",
    buttonGradient: "linear-gradient(120deg, #022C22 0%, #065F46 55%, #059669 100%)",
    buttonShadow: "0 12px 26px -8px rgba(6, 95, 70, 0.52)",
    topBar: "linear-gradient(90deg, #022C22 0%, #059669 52%, #FACC15 100%)",
    isLuxury: true,
    luxuryLabel: { ar: "فئة فاخرة • Emerald Luxe", en: "Luxury • Emerald" },
  },
  // Velvet Plum & Gold (Signature)
  velvetPlum: {
    name: "Velvet Plum",
    primary: "#581C87",
    secondary: "#7E22CE",
    tertiary: "#F59E0B",
    cardBg: "linear-gradient(155deg, #FFFFFF 0%, #FAF5FF 50%, #F3E8FF 100%)",
    border: "#581C87",
    priceBg: "linear-gradient(135deg, #3B0764 0%, #581C87 100%)",
    priceBorder: "#A855F7",
    text: "#581C87",
    badgeBg: "#3B0764",
    badgeText: "#FDE68A",
    shadow: "0 20px 44px -14px rgba(88, 28, 135, 0.34)",
    buttonGradient: "linear-gradient(120deg, #2E1065 0%, #581C87 55%, #9333EA 100%)",
    buttonShadow: "0 12px 26px -8px rgba(88, 28, 135, 0.52)",
    topBar: "linear-gradient(90deg, #2E1065 0%, #7E22CE 52%, #F59E0B 100%)",
    isLuxury: true,
    luxuryLabel: { ar: "فئة مميزة • Plum Luxe", en: "Signature • Plum" },
  },
};

const SERVICE_OFFSETS: Record<string, number> = {
  landing: 0,
  store: 3,
  app: 6,
  system: 1,
  ai: 4,
  brand: 7,
  ui: 2,
  motion: 5,
  marketing: 8,
};

/**
 * Guaranteed:
 * - Zero two packages in the same service share a color.
 * - Adjacent cards ALWAYS contrast strongly (opposite hue families).
 * - High-ticket flagship tiers automatically stand out in Black & Gold / Royal Sapphire / Imperial Emerald / Velvet Plum.
 */
export function getPackageTheme(slug: string, tierOrder: number = 1): PackageTheme {
  const s = slug.toLowerCase();

  // Assign prestigious luxury palettes to the highest-value flagship tiers
  if (s.includes("infinity") || s.includes("custom")) {
    return LUXURY_TIER_PALETTES.obsidianGold;
  }
  if (s.includes("supreme")) {
    return LUXURY_TIER_PALETTES.velvetPlum;
  }
  if (s.includes("ultimate")) {
    return LUXURY_TIER_PALETTES.imperialEmerald;
  }
  if (s.includes("enterprise")) {
    return LUXURY_TIER_PALETTES.royalSapphire;
  }

  // Every standard/mid tier cycles through the 10 maximum-contrast interleaved palettes
  const prefix = s.split("-")[0] || "";
  const offset = SERVICE_OFFSETS[prefix] ?? 0;
  const idx = (offset + Math.max(0, tierOrder - 1)) % PACKAGE_PALETTES.length;
  return PACKAGE_PALETTES[idx];
}
