/**
 * Harmonious luxury color themes curated specifically around the STAKY STORE logo palette.
 * Ordered intentionally by package tier so neighboring cards form a refined, cohesive collection.
 */
export interface PackageTheme {
  gradient: string;      // Rich button / top hairline gradient
  softBg: string;        // Delicate tinted price box background
  border: string;        // Clean crisp card border
  accentText: string;    // Refined accent label color
  iconBg: string;        // Soft gradient for check icon circle
  hoverShadow: string;   // Subtle colored elevation on hover
  buttonStyle: string;   // Tailored CTA button gradient + shadow
}

const CURATED_PALETTES: PackageTheme[] = [
  // 0: Royal Violet (Signature STAKY)
  {
    gradient: "from-[#6D28D9] via-[#7C3AED] to-[#A855F7]",
    softBg: "bg-[#F5F3FF]",
    border: "border-[#DDD6FE]",
    accentText: "text-[#6D28D9]",
    iconBg: "from-[#6D28D9] to-[#A855F7]",
    hoverShadow: "hover:shadow-[0_20px_44px_-16px_rgba(109,40,217,0.22)]",
    buttonStyle: "from-[#6D28D9] to-[#7C3AED] shadow-[0_10px_22px_-8px_rgba(109,40,217,0.45)]",
  },
  // 1: Electric Sapphire Blue
  {
    gradient: "from-[#1D4ED8] via-[#2563EB] to-[#38BDF8]",
    softBg: "bg-[#EFF6FF]",
    border: "border-[#BFDBFE]",
    accentText: "text-[#1D4ED8]",
    iconBg: "from-[#1D4ED8] to-[#0EA5E9]",
    hoverShadow: "hover:shadow-[0_20px_44px_-16px_rgba(37,99,235,0.22)]",
    buttonStyle: "from-[#1D4ED8] to-[#2563EB] shadow-[0_10px_22px_-8px_rgba(37,99,235,0.42)]",
  },
  // 2: Velvet Magenta Pink
  {
    gradient: "from-[#BE185D] via-[#EC4899] to-[#F472B6]",
    softBg: "bg-[#FDF2F8]",
    border: "border-[#FBCFE8]",
    accentText: "text-[#BE185D]",
    iconBg: "from-[#BE185D] to-[#EC4899]",
    hoverShadow: "hover:shadow-[0_20px_44px_-16px_rgba(236,72,153,0.22)]",
    buttonStyle: "from-[#BE185D] to-[#EC4899] shadow-[0_10px_22px_-8px_rgba(236,72,153,0.42)]",
  },
  // 3: Indigo Iris
  {
    gradient: "from-[#4338CA] via-[#6366F1] to-[#818CF8]",
    softBg: "bg-[#EEF2FF]",
    border: "border-[#C7D2FE]",
    accentText: "text-[#4338CA]",
    iconBg: "from-[#4338CA] to-[#6366F1]",
    hoverShadow: "hover:shadow-[0_20px_44px_-16px_rgba(99,102,241,0.22)]",
    buttonStyle: "from-[#4338CA] to-[#6366F1] shadow-[0_10px_22px_-8px_rgba(79,70,229,0.42)]",
  },
  // 4: Warm Sunset Amber-Orange
  {
    gradient: "from-[#C2410C] via-[#EA580C] to-[#F59E0B]",
    softBg: "bg-[#FFF7ED]",
    border: "border-[#FED7AA]",
    accentText: "text-[#C2410C]",
    iconBg: "from-[#EA580C] to-[#F59E0B]",
    hoverShadow: "hover:shadow-[0_20px_44px_-16px_rgba(234,88,12,0.22)]",
    buttonStyle: "from-[#EA580C] to-[#F97316] shadow-[0_10px_22px_-8px_rgba(234,88,12,0.42)]",
  },
  // 5: Flagship Royal Midnight (Ultimate / Enterprise / Infinity / Custom)
  {
    gradient: "from-[#0E111B] via-[#312E81] to-[#6D28D9]",
    softBg: "bg-[#F1F5F9]",
    border: "border-[#CBD5E1]",
    accentText: "text-[#312E81]",
    iconBg: "from-[#0E111B] to-[#4338CA]",
    hoverShadow: "hover:shadow-[0_22px_48px_-16px_rgba(30,27,75,0.28)]",
    buttonStyle: "from-[#0E111B] via-[#312E81] to-[#6D28D9] shadow-[0_12px_26px_-8px_rgba(49,46,129,0.48)]",
  },
];

/**
 * Deterministic, ordered theme mapping by tier order.
 * Eliminates random clashing rainbow colors and gives every package tier a refined, cohesive identity.
 */
export function getPackageTheme(slug: string, tierOrder: number = 1): PackageTheme {
  const s = slug.toLowerCase();
  if (
    s.includes("infinity") ||
    s.includes("custom") ||
    s.includes("supreme") ||
    s.includes("enterprise")
  ) {
    return CURATED_PALETTES[5];
  }
  if (s.includes("ultimate") || s.includes("signature")) {
    return CURATED_PALETTES[4];
  }
  const idx = Math.max(0, tierOrder - 1) % 5;
  return CURATED_PALETTES[idx];
}
