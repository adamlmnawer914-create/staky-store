/**
 * 11 radically distinct color families distributed evenly around the color wheel.
 * Guaranteed: ZERO two packages in the same service/group share a color,
 * and ALL 9 Business/Featured cards across different services are also unique.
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
}

export const PACKAGE_TIER_PALETTES: PackageTheme[] = [
  // 0 — Crimson Ruby (Red)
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
    shadow: "0 14px 32px -14px rgba(220, 38, 38, 0.28)",
    buttonGradient: "linear-gradient(120deg, #B91C1C 0%, #EF4444 100%)",
    buttonShadow: "0 10px 22px -8px rgba(220, 38, 38, 0.48)",
    topBar: "linear-gradient(90deg, #991B1B 0%, #DC2626 55%, #F87171 100%)",
  },
  // 1 — Tangerine Orange (Orange)
  {
    name: "Tangerine Orange",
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
    shadow: "0 14px 32px -14px rgba(234, 88, 12, 0.28)",
    buttonGradient: "linear-gradient(120deg, #C2410C 0%, #F97316 100%)",
    buttonShadow: "0 10px 22px -8px rgba(234, 88, 12, 0.48)",
    topBar: "linear-gradient(90deg, #9A3412 0%, #EA580C 55%, #FB923C 100%)",
  },
  // 2 — Saffron Gold (Yellow/Amber)
  {
    name: "Saffron Gold",
    primary: "#CA8A04",
    secondary: "#EAB308",
    tertiary: "#FACC15",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #FEFCE8 58%, #FEF9C3 100%)",
    border: "#FDE047",
    priceBg: "linear-gradient(135deg, #FEF9C3 0%, #FEF3C7 100%)",
    priceBorder: "#EAB308",
    text: "#854D0E",
    badgeBg: "#FEF9C3",
    badgeText: "#713F12",
    shadow: "0 14px 32px -14px rgba(202, 138, 4, 0.26)",
    buttonGradient: "linear-gradient(120deg, #A16207 0%, #D97706 100%)",
    buttonShadow: "0 10px 22px -8px rgba(161, 98, 7, 0.46)",
    topBar: "linear-gradient(90deg, #A16207 0%, #EAB308 55%, #FDE047 100%)",
  },
  // 3 — Lime Meadow (Chartreuse/Lime Green)
  {
    name: "Lime Meadow",
    primary: "#65A30D",
    secondary: "#84CC16",
    tertiary: "#A3E635",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F7FEE7 58%, #ECFCCB 100%)",
    border: "#BEF264",
    priceBg: "linear-gradient(135deg, #ECFCCB 0%, #F7FEE7 100%)",
    priceBorder: "#84CC16",
    text: "#3F6212",
    badgeBg: "#ECFCCB",
    badgeText: "#365314",
    shadow: "0 14px 32px -14px rgba(101, 163, 13, 0.26)",
    buttonGradient: "linear-gradient(120deg, #4D7C0F 0%, #65A30D 100%)",
    buttonShadow: "0 10px 22px -8px rgba(77, 124, 15, 0.46)",
    topBar: "linear-gradient(90deg, #3F6212 0%, #65A30D 55%, #A3E635 100%)",
  },
  // 4 — Emerald Jade (Deep Forest Green)
  {
    name: "Emerald Jade",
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
  // 5 — Lagoon Teal (Turquoise/Teal)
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
    shadow: "0 14px 32px -14px rgba(13, 148, 136, 0.28)",
    buttonGradient: "linear-gradient(120deg, #0F766E 0%, #14B8A6 100%)",
    buttonShadow: "0 10px 22px -8px rgba(13, 148, 136, 0.48)",
    topBar: "linear-gradient(90deg, #115E59 0%, #0D9488 55%, #2DD4BF 100%)",
  },
  // 6 — Electric Sky (Bright Cyan/Sky)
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
    shadow: "0 14px 32px -14px rgba(2, 132, 199, 0.28)",
    buttonGradient: "linear-gradient(120deg, #0369A1 0%, #0EA5E9 100%)",
    buttonShadow: "0 10px 22px -8px rgba(2, 132, 199, 0.48)",
    topBar: "linear-gradient(90deg, #075985 0%, #0284C7 55%, #38BDF8 100%)",
  },
  // 7 — Royal Sapphire (Deep Cobalt Blue)
  {
    name: "Royal Sapphire",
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
    shadow: "0 14px 32px -14px rgba(29, 78, 216, 0.28)",
    buttonGradient: "linear-gradient(120deg, #1E3A8A 0%, #2563EB 100%)",
    buttonShadow: "0 10px 22px -8px rgba(29, 78, 216, 0.5)",
    topBar: "linear-gradient(90deg, #1E3A8A 0%, #1D4ED8 55%, #60A5FA 100%)",
  },
  // 8 — Amethyst Violet (Pure Royal Purple)
  {
    name: "Amethyst Violet",
    primary: "#7C3AED",
    secondary: "#8B5CF6",
    tertiary: "#A78BFA",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F5F3FF 58%, #EDE9FE 100%)",
    border: "#C4B5FD",
    priceBg: "linear-gradient(135deg, #EDE9FE 0%, #F5F3FF 100%)",
    priceBorder: "#A78BFA",
    text: "#5B21B6",
    badgeBg: "#EDE9FE",
    badgeText: "#4C1D95",
    shadow: "0 16px 34px -14px rgba(124, 58, 237, 0.3)",
    buttonGradient: "linear-gradient(120deg, #5B21B6 0%, #7C3AED 100%)",
    buttonShadow: "0 10px 24px -8px rgba(124, 58, 237, 0.52)",
    topBar: "linear-gradient(90deg, #4C1D95 0%, #7C3AED 55%, #C084FC 100%)",
  },
  // 9 — Hot Magenta (Vivid Pink / Fuchsia)
  {
    name: "Hot Magenta",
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
    shadow: "0 16px 34px -14px rgba(219, 39, 119, 0.3)",
    buttonGradient: "linear-gradient(120deg, #9D174D 0%, #EC4899 100%)",
    buttonShadow: "0 10px 24px -8px rgba(219, 39, 119, 0.5)",
    topBar: "linear-gradient(90deg, #831843 0%, #DB2777 55%, #F472B6 100%)",
  },
  // 10 — Obsidian Midnight (Luxury Charcoal Slate + Warm Gold Accent)
  {
    name: "Obsidian Midnight",
    primary: "#0F172A",
    secondary: "#334155",
    tertiary: "#D97706",
    cardBg: "linear-gradient(160deg, #FFFFFF 0%, #F8FAFC 55%, #E2E8F0 100%)",
    border: "#94A3B8",
    priceBg: "linear-gradient(135deg, #E2E8F0 0%, #F1F5F9 100%)",
    priceBorder: "#64748B",
    text: "#0F172A",
    badgeBg: "#0F172A",
    badgeText: "#FDE047",
    shadow: "0 18px 38px -14px rgba(15, 23, 42, 0.32)",
    buttonGradient: "linear-gradient(120deg, #0F172A 0%, #334155 100%)",
    buttonShadow: "0 12px 26px -8px rgba(15, 23, 42, 0.52)",
    topBar: "linear-gradient(90deg, #0F172A 0%, #334155 60%, #F59E0B 100%)",
  },
];

/**
 * Unique cyclic offset per service/group across the 11 color families.
 * Mathematically guarantees:
 * 1) Every package inside a single service/group has a 100% UNIQUE primary color (no repeats!).
 * 2) All 9 Business/Featured cards across different services ALSO have 100% UNIQUE colors!
 */
const SERVICE_OFFSETS: Record<string, number> = {
  landing: 0,    // tier 4 -> 3 (Lime Meadow)
  store: 2,      // tier 4 -> 5 (Lagoon Teal)
  app: 4,        // tier 5 -> 8 (Amethyst Violet)
  system: 6,     // tier 4 -> 9 (Hot Magenta)
  ai: 7,         // tier 4 -> 10 (Obsidian Midnight)
  brand: 8,      // tier 4 -> 0 (Crimson Ruby)
  ui: 9,         // tier 4 -> 1 (Tangerine Orange)
  motion: 10,    // tier 4 -> 2 (Saffron Gold)
  marketing: 3,  // tier 4 -> 6 (Electric Sky)
};

export function getPackageTheme(slug: string, tierOrder: number = 1): PackageTheme {
  const prefix = slug.toLowerCase().split("-")[0] || "";
  const offset = SERVICE_OFFSETS[prefix] ?? 0;
  const idx = (offset + Math.max(0, tierOrder - 1)) % PACKAGE_TIER_PALETTES.length;
  return PACKAGE_TIER_PALETTES[idx];
}
