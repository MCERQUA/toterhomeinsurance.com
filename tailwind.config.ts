import type { Config } from "tailwindcss";

/* ============================================================
   TOTER HOME INSURANCE — "Hauler\'s Pride" palette
   clay = deep maroon · sage = slate blue · gold = champagne gold
   ============================================================ */

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F4",
        sand: "#F0EBE4",
        white: "#FFFFFF",
        clay: {
          DEFAULT: "#5A1A28",
          dark: "#3E0E1C",
          light: "#7A2E40",
          50: "#F5EEF0",
          100: "#E8D4D8",
          200: "#D1A9B2",
          300: "#B87D8C",
          400: "#9C5466",
          500: "#7A2E40",
          600: "#5A1A28",
          700: "#3E0E1C",
          800: "#260811",
          900: "#100306",
        },
        sage: {
          DEFAULT: "#3A5A7A",
          dark: "#28415A",
          light: "#5A7A9A",
          50: "#EAF0F6",
          100: "#D0DFE9",
          200: "#A2C0D4",
          300: "#74A0BE",
          400: "#4A7EA8",
          500: "#3A5A7A",
          600: "#28415A",
          700: "#1C2E3E",
        },
        gold: {
          DEFAULT: "#C8A84B",
          dark: "#9E7E28",
          light: "#DBBF6E",
          50: "#FCF7EA",
          100: "#F7EAC8",
          200: "#EDD897",
          300: "#DFC46A",
          400: "#D4B455",
          500: "#C8A84B",
          600: "#9E7E28",
          700: "#74591A",
        },
        espresso: "#1C1008",
        cocoa: "#4A3828",
        mocha: "#7A6450",
        adobe: "#DDD4C8",
        adobeDark: "#C4B8A8",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        arch: "2rem 2rem 2rem 2rem",
        arch2: "2.5rem 2.5rem 1.5rem 1.5rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "sunrise-bands":
          "linear-gradient(180deg, #FAF7F4 0%, #F0EBE4 40%, #E8DDD4 70%, #FAF7F4 100%)",
        "warm-radial":
          "radial-gradient(circle at 30% 20%, rgba(90,26,40,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(200,168,75,0.10) 0%, transparent 55%)",
        "clay-gradient": "linear-gradient(135deg, #5A1A28 0%, #7A2E40 100%)",
        "sage-gradient": "linear-gradient(135deg, #3A5A7A 0%, #5A7A9A 100%)",
        "gold-gradient": "linear-gradient(135deg, #C8A84B 0%, #DBBF6E 100%)",
      },
      boxShadow: {
        warm: "0 10px 40px -15px rgba(90, 26, 40, 0.20), 0 4px 12px -6px rgba(28, 16, 8, 0.08)",
        "warm-lg": "0 30px 70px -20px rgba(90, 26, 40, 0.25), 0 10px 30px -10px rgba(28, 16, 8, 0.10)",
        card: "0 2px 8px -2px rgba(28, 16, 8, 0.06), 0 1px 3px -1px rgba(28, 16, 8, 0.04)",
        "card-hover": "0 20px 50px -15px rgba(90, 26, 40, 0.20), 0 8px 20px -8px rgba(28, 16, 8, 0.10)",
        arch: "inset 0 -8px 30px -10px rgba(90, 26, 40, 0.08)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "slow-zoom": { "0%, 100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.05)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        "arch-rise": { "0%": { transform: "scaleY(0.6)", opacity: "0", transformOrigin: "bottom" }, "100%": { transform: "scaleY(1)", opacity: "1", transformOrigin: "bottom" } },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        "slow-zoom": "slow-zoom 20s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "arch-rise": "arch-rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
