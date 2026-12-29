/**
 * Curated luxury color themes assigned deterministically per package so
 * every package card & detail page feels distinct, cohesive, and elevated.
 */
export interface PackageTheme {
  gradient: string;      // Tailwind gradient classes (e.g. from-violet-600 via-purple-500 to-fuchsia-500)
  softBg: string;        // Subtle tinted surface for price box
  ring: string;          // Subtle border/ring color
  text: string;          // Accent text color
  badgeBg: string;       // Soft badge fill
  shadow: string;        // Colored hover shadow
}

const LUXURY_THEMES: PackageTheme[] = [
  {
    gradient: "from-violet-600 via-purple-600 to-fuchsia-500",
    softBg: "from-violet-50/90 to-fuchsia-50/60",
    ring: "ring-violet-200/80",
    text: "text-violet-700",
    badgeBg: "bg-violet-50 text-violet-700 ring-violet-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(124,58,237,0.28)]",
  },
  {
    gradient: "from-blue-600 via-indigo-500 to-cyan-500",
    softBg: "from-blue-50/90 to-cyan-50/60",
    ring: "ring-blue-200/80",
    text: "text-blue-700",
    badgeBg: "bg-blue-50 text-blue-700 ring-blue-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(37,99,235,0.26)]",
  },
  {
    gradient: "from-pink-600 via-rose-500 to-orange-400",
    softBg: "from-pink-50/90 to-orange-50/60",
    ring: "ring-pink-200/80",
    text: "text-pink-700",
    badgeBg: "bg-pink-50 text-pink-700 ring-pink-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(236,72,153,0.26)]",
  },
  {
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    softBg: "from-amber-50/90 to-orange-50/60",
    ring: "ring-amber-200/80",
    text: "text-orange-700",
    badgeBg: "bg-amber-50 text-amber-800 ring-amber-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(249,115,22,0.26)]",
  },
  {
    gradient: "from-emerald-600 via-teal-500 to-cyan-500",
    softBg: "from-emerald-50/90 to-cyan-50/60",
    ring: "ring-emerald-200/80",
    text: "text-emerald-700",
    badgeBg: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(16,185,129,0.26)]",
  },
  {
    gradient: "from-indigo-600 via-violet-500 to-sky-500",
    softBg: "from-indigo-50/90 to-sky-50/60",
    ring: "ring-indigo-200/80",
    text: "text-indigo-700",
    badgeBg: "bg-indigo-50 text-indigo-700 ring-indigo-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(79,70,229,0.26)]",
  },
  {
    gradient: "from-fuchsia-600 via-pink-500 to-violet-500",
    softBg: "from-fuchsia-50/90 to-violet-50/60",
    ring: "ring-fuchsia-200/80",
    text: "text-fuchsia-700",
    badgeBg: "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(192,38,211,0.26)]",
  },
  {
    gradient: "from-cyan-600 via-sky-500 to-blue-600",
    softBg: "from-cyan-50/90 to-blue-50/60",
    ring: "ring-cyan-200/80",
    text: "text-cyan-700",
    badgeBg: "bg-cyan-50 text-cyan-700 ring-cyan-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(8,145,178,0.26)]",
  },
  {
    gradient: "from-rose-600 via-pink-500 to-amber-400",
    softBg: "from-rose-50/90 to-amber-50/60",
    ring: "ring-rose-200/80",
    text: "text-rose-700",
    badgeBg: "bg-rose-50 text-rose-700 ring-rose-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(225,29,72,0.26)]",
  },
  {
    gradient: "from-purple-700 via-indigo-600 to-blue-500",
    softBg: "from-purple-50/90 to-blue-50/60",
    ring: "ring-purple-200/80",
    text: "text-purple-700",
    badgeBg: "bg-purple-50 text-purple-700 ring-purple-200/70",
    shadow: "hover:shadow-[0_24px_56px_-16px_rgba(126,34,206,0.28)]",
  },
  {
    gradient: "from-slate-800 via-indigo-900 to-violet-700",
    softBg: "from-slate-100/90 to-violet-50/70",
    ring: "ring-slate-300/80",
    text: "text-indigo-900",
    badgeBg: "bg-slate-900 text-amber-300 ring-slate-700",
    shadow: "hover:shadow-[0_26px_60px_-16px_rgba(30,27,75,0.34)]",
  },
];

export function getPackageTheme(slug: string, tierOrder: number = 1): PackageTheme {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  const index = Math.abs(hash + tierOrder - 1) % LUXURY_THEMES.length;
  // Give Infinity/Custom/Supreme/Ultimate tiers a flagship royal dark-violet look when tierOrder >= 10
  if (tierOrder >= 10) {
    return LUXURY_THEMES[LUXURY_THEMES.length - 1];
  }
  return LUXURY_THEMES[index];
}
