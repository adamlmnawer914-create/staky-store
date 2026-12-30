import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["var(--font-cairo)", "IBM Plex Sans Arabic", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "var(--font-cairo)", "system-ui", "sans-serif"],
      },
      colors: {
        staky: {
          ink: "#0E111B",
          slate: "#475069",
          muted: "#6E7791",
          bg: "#F9FAFE",
          surface: "#FFFFFF",
          purple: "#7C3AED",
          blue: "#2563EB",
          cyan: "#06B6D4",
          pink: "#EC4899",
          orange: "#F97316",
          yellow: "#FACC15",
        },
      },
      boxShadow: {
        glass: "0 12px 40px -12px rgba(79, 70, 229, 0.14), 0 4px 16px -4px rgba(15, 23, 42, 0.05)",
        "glass-hover": "0 24px 60px -16px rgba(124, 58, 237, 0.22), 0 8px 24px -6px rgba(236, 72, 153, 0.12)",
        orb: "0 30px 70px -18px rgba(37, 99, 235, 0.28)",
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-medium": "floatMedium 5.5s ease-in-out infinite",
        "float-fast": "floatFast 4.5s ease-in-out infinite",
        "gradient-shift": "gradientShift 12s ease infinite",
        "orbit-slow": "orbitSlow 22s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-10px) translateX(6px)" },
        },
        floatFast: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        orbitSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
