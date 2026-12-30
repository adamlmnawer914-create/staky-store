/**
 * 11 uniquely crafted luxury palettes — one distinct signature identity per package tier (1..11).
 * Uses explicit hex values so styles NEVER get purged by Tailwind and stay ultra-crisp at 60fps.
 */
export interface PackageTheme {
  name: string;
  primary: string;        // Main rich accent color
  secondary: string;      // Paired gradient stop
  tertiary: string;       // Optional third shimmer stop
  cardBg: string;         // Soft luminous tinted gradient background for the card
  border: string;         // Distinct crisp border color
  priceBg: string;        // Richer tinted panel behind the price
  priceBorder: string;    // Border for price box
  text: string;           // High-contrast dark accent text
  badgeBg: string;        // Pill background
  badgeText: string;      // Pill text color
  shadow: string;         // Colored ambient shadow
  buttonGradient: string; // Signature CTA button gradient
  buttonShadow: string;   // Button depth shadow
  topBar: string;         // Top luxury gradient ribbon
}

export const PACKAGE_TIER_PALETTES: PackageTheme[] = [
  // Tier 1 (Mini / Nano) — Fresh Sky Cyan
  {
    name: "Sky Cyan",
    primary: "#0284C7",
    secondary: "#06B6D4",
    tertiary: "#38BDF8",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F0F9FF 60%, #E0F2FE 100%)",
    border: "#BAE6FD",
    priceBg: "linear-gradient(135deg, #E0F2FE 0%, #ECFEFF 100%)",
    priceBorder: "#7DD3FC",
    text: "#0369A1",
    badgeBg: "#E0F2FE",
    badgeText: "#0369A1",
    shadow: "0 14px 32px -14px rgba(2, 132, 199, 0.25)",
    buttonGradient: "linear-gradient(120deg, #0284C7 0%, #06B6D4 100%)",
    buttonShadow: "0 10px 22px -8px rgba(2, 132, 199, 0.48)",
    topBar: "linear-gradient(90deg, #0284C7 0%, #06B6D4 55%, #38BDF8 100%)",
  },
  // Tier 2 (Basic / Mini) — Emerald Mint
  {
    name: "Emerald Mint",
    primary: "#059669",
    secondary: "#10B981",
    tertiary: "#34D399",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #ECFDF5 60%, #D1FAE5 100%)",
    border: "#A7F3D0",
    priceBg: "linear-gradient(135deg, #D1FAE5 0%, #CCFBF1 100%)",
    priceBorder: "#6EE7B7",
    text: "#047857",
    badgeBg: "#D1FAE5",
    badgeText: "#047857",
    shadow: "0 14px 32px -14px rgba(5, 150, 105, 0.25)",
    buttonGradient: "linear-gradient(120deg, #059669 0%, #14B8A6 100%)",
    buttonShadow: "0 10px 22px -8px rgba(5, 150, 105, 0.48)",
    topBar: "linear-gradient(90deg, #059669 0%, #10B981 55%, #2DD4BF 100%)",
  },
  // Tier 3 (Starter) — Electric Sapphire Blue
  {
    name: "Sapphire Blue",
    primary: "#2563EB",
    secondary: "#3B82F6",
    tertiary: "#60A5FA",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #EFF6FF 60%, #DBEAFE 100%)",
    border: "#BFDBFE",
    priceBg: "linear-gradient(135deg, #DBEAFE 0%, #E0E7FF 100%)",
    priceBorder: "#93C5FD",
    text: "#1D4ED8",
    badgeBg: "#DBEAFE",
    badgeText: "#1D4ED8",
    shadow: "0 14px 32px -14px rgba(37, 99, 235, 0.26)",
    buttonGradient: "linear-gradient(120deg, #1D4ED8 0%, #3B82F6 100%)",
    buttonShadow: "0 10px 22px -8px rgba(37, 99, 235, 0.48)",
    topBar: "linear-gradient(90deg, #1D4ED8 0%, #2563EB 55%, #60A5FA 100%)",
  },
  // Tier 4 (Business) — Royal STAKY Violet
  {
    name: "Royal Violet",
    primary: "#7C3AED",
    secondary: "#8B5CF6",
    tertiary: "#C084FC",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F5F3FF 58%, #EDE9FE 100%)",
    border: "#C4B5FD",
    priceBg: "linear-gradient(135deg, #EDE9FE 0%, #F3E8FF 100%)",
    priceBorder: "#A78BFA",
    text: "#6D28D9",
    badgeBg: "#EDE9FE",
    badgeText: "#6D28D9",
    shadow: "0 16px 36px -14px rgba(124, 58, 237, 0.3)",
    buttonGradient: "linear-gradient(120deg, #6D28D9 0%, #8B5CF6 60%, #A855F7 100%)",
    buttonShadow: "0 10px 24px -8px rgba(124, 58, 237, 0.52)",
    topBar: "linear-gradient(90deg, #6D28D9 0%, #8B5CF6 55%, #C084FC 100%)",
  },
  // Tier 5 (Pro) — Fuchsia Magenta
  {
    name: "Fuchsia Glow",
    primary: "#C026D3",
    secondary: "#EC4899",
    tertiary: "#F472B6",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FDF4FF 58%, #FAE8FF 100%)",
    border: "#F0ABFC",
    priceBg: "linear-gradient(135deg, #FAE8FF 0%, #FCE7F3 100%)",
    priceBorder: "#E879F9",
    text: "#A21CAF",
    badgeBg: "#FAE8FF",
    badgeText: "#A21CAF",
    shadow: "0 16px 36px -14px rgba(192, 38, 211, 0.28)",
    buttonGradient: "linear-gradient(120deg, #A21CAF 0%, #EC4899 100%)",
    buttonShadow: "0 10px 24px -8px rgba(192, 38, 211, 0.5)",
    topBar: "linear-gradient(90deg, #A21CAF 0%, #D946EF 50%, #F472B6 100%)",
  },
  // Tier 6 (Signature) — Sunset Coral Rose
  {
    name: "Sunset Rose",
    primary: "#E11D48",
    secondary: "#F43F5E",
    tertiary: "#FB7185",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FFF1F2 58%, #FFE4E6 100%)",
    border: "#FECDD3",
    priceBg: "linear-gradient(135deg, #FFE4E6 0%, #FFEDD5 100%)",
    priceBorder: "#FDA4AF",
    text: "#BE123C",
    badgeBg: "#FFE4E6",
    badgeText: "#BE123C",
    shadow: "0 16px 36px -14px rgba(225, 29, 72, 0.28)",
    buttonGradient: "linear-gradient(120deg, #BE123C 0%, #F43F5E 65%, #FB923C 100%)",
    buttonShadow: "0 10px 24px -8px rgba(225, 29, 72, 0.48)",
    topBar: "linear-gradient(90deg, #BE123C 0%, #F43F5E 55%, #FB923C 100%)",
  },
  // Tier 7 (Premium) — Amber Gold
  {
    name: "Amber Gold",
    primary: "#D97706",
    secondary: "#F59E0B",
    tertiary: "#FACC15",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FFFBEB 58%, #FEF3C7 100%)",
    border: "#FDE68A",
    priceBg: "linear-gradient(135deg, #FEF3C7 0%, #FFEDD5 100%)",
    priceBorder: "#FCD34D",
    text: "#B45309",
    badgeBg: "#FEF3C7",
    badgeText: "#92400E",
    shadow: "0 16px 36px -14px rgba(217, 119, 6, 0.28)",
    buttonGradient: "linear-gradient(120deg, #B45309 0%, #EA580C 60%, #F59E0B 100%)",
    buttonShadow: "0 10px 24px -8px rgba(217, 119, 6, 0.48)",
    topBar: "linear-gradient(90deg, #B45309 0%, #F59E0B 55%, #FACC15 100%)",
  },
  // Tier 8 (Elite) — Indigo Aurora
  {
    name: "Indigo Aurora",
    primary: "#4F46E5",
    secondary: "#6366F1",
    tertiary: "#06B6D4",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #EEF2FF 58%, #E0E7FF 100%)",
    border: "#A5B4FC",
    priceBg: "linear-gradient(135deg, #E0E7FF 0%, #E0F2FE 100%)",
    priceBorder: "#818CF8",
    text: "#3730A3",
    badgeBg: "#E0E7FF",
    badgeText: "#3730A3",
    shadow: "0 16px 38px -14px rgba(79, 70, 229, 0.3)",
    buttonGradient: "linear-gradient(120deg, #3730A3 0%, #6366F1 60%, #0EA5E9 100%)",
    buttonShadow: "0 10px 24px -8px rgba(79, 70, 229, 0.52)",
    topBar: "linear-gradient(90deg, #3730A3 0%, #6366F1 55%, #06B6D4 100%)",
  },
  // Tier 9 (Enterprise) — Deep Teal Luxe
  {
    name: "Deep Teal Luxe",
    primary: "#0F766E",
    secondary: "#0D9488",
    tertiary: "#0284C7",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F0FDFA 58%, #CCFBF1 100%)",
    border: "#99F6E4",
    priceBg: "linear-gradient(135deg, #CCFBF1 0%, #E0F2FE 100%)",
    priceBorder: "#5EEAD4",
    text: "#115E59",
    badgeBg: "#CCFBF1",
    badgeText: "#115E59",
    shadow: "0 16px 38px -14px rgba(15, 118, 110, 0.28)",
    buttonGradient: "linear-gradient(120deg, #115E59 0%, #0D9488 55%, #0284C7 100%)",
    buttonShadow: "0 10px 24px -8px rgba(15, 118, 110, 0.5)",
    topBar: "linear-gradient(90deg, #115E59 0%, #14B8A6 55%, #38BDF8 100%)",
  },
  // Tier 10 (Ultimate / Supreme) — Imperial Plum & Gold
  {
    name: "Imperial Plum",
    primary: "#581C87",
    secondary: "#9333EA",
    tertiary: "#EC4899",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FAF5FF 55%, #F3E8FF 100%)",
    border: "#D8B4FE",
    priceBg: "linear-gradient(135deg, #F3E8FF 0%, #FCE7F3 100%)",
    priceBorder: "#C084FC",
    text: "#581C87",
    badgeBg: "#F3E8FF",
    badgeText: "#581C87",
    shadow: "0 18px 40px -14px rgba(88, 28, 135, 0.3)",
    buttonGradient: "linear-gradient(120deg, #581C87 0%, #9333EA 55%, #EC4899 100%)",
    buttonShadow: "0 12px 26px -8px rgba(88, 28, 135, 0.55)",
    topBar: "linear-gradient(90deg, #581C87 0%, #9333EA 50%, #EC4899 100%)",
  },
  // Tier 11 (Infinity / Custom) — Flagship STAKY Signature Spectrum
  {
    name: "STAKY Spectrum",
    primary: "#1E1B4B",
    secondary: "#7C3AED",
    tertiary: "#F97316",
    cardBg: "linear-gradient(155deg, #FFFFFF 0%, #F5F3FF 36%, #FDF2F8 72%, #FFF7ED 100%)",
    border: "#C4B5FD",
    priceBg: "linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 55%, #FFEDD5 100%)",
    priceBorder: "#A78BFA",
    text: "#312E81",
    badgeBg: "#1E1B4B",
    badgeText: "#FDE047",
    shadow: "0 20px 44px -14px rgba(124, 58, 237, 0.34)",
    buttonGradient: "linear-gradient(115deg, #4C1D95 0%, #2563EB 38%, #EC4899 72%, #F97316 100%)",
    buttonShadow: "0 12px 28px -8px rgba(124, 58, 237, 0.55)",
    topBar: "linear-gradient(90deg, #7C3AED 0%, #2563EB 35%, #EC4899 70%, #F97316 100%)",
  },
];

/**
 * Explicit unique luxury palettes for every popular/featured package on the homepage
 * so ALL 6 cards side-by-side look strikingly distinct and cohesive.
 */
const FEATURED_SLUG_MAP: Record<string, number> = {
  "landing-business": 2,    // Sapphire Blue
  "store-business": 5,      // Sunset Coral Rose
  "app-business": 1,        // Emerald Mint
  "system-business": 8,     // Deep Teal Luxe
  "ai-business": 3,         // Royal Violet
  "brand-business": 6,      // Amber Gold
  "ui-business": 4,         // Fuchsia Glow
  "motion-business": 0,     // Sky Cyan
  "marketing-business": 7,  // Indigo Aurora
};

/**
 * Deterministic service offset so sibling tiers stay unique AND same-tier packages
 * across different services (e.g. Landing Mini vs Store Mini vs App Mini) look distinct!
 */
const SERVICE_OFFSETS: Record<string, number> = {
  landing: 0,
  store: 3,
  app: 1,
  system: 7,
  ai: 4,
  brand: 6,
  ui: 2,
  motion: 5,
  marketing: 8,
};

/**
 * Assigns a completely unique, vibrant luxury palette to every package.
 * - On the homepage (Featured / Popular), every card has a different jewel tone.
 * - Inside every service page, every tier has a different jewel tone.
 * - Infinity / Custom packages always get the flagship STAKY Spectrum identity.
 */
export function getPackageTheme(slug: string, tierOrder: number = 1): PackageTheme {
  const s = slug.toLowerCase();
  if (s.includes("infinity") || s.includes("custom")) {
    return PACKAGE_TIER_PALETTES[10]; // STAKY Signature Spectrum
  }
  if (s in FEATURED_SLUG_MAP) {
    return PACKAGE_TIER_PALETTES[FEATURED_SLUG_MAP[s]];
  }
  const prefix = s.split("-")[0] || "";
  const offset = SERVICE_OFFSETS[prefix] ?? 0;
  // Cycle across palettes 0..9 (keeping #10 exclusive for Infinity / Custom)
  const idx = Math.abs(offset + tierOrder - 1) % 10;
  return PACKAGE_TIER_PALETTES[idx];
}
