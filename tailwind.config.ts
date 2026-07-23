import type { Config } from "tailwindcss";

/**
 * Fenix Tech design tokens — design.md §1.
 * White luxury tech: white surfaces, single orange accent, no gradients.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FFFFFF",
        surface: "#F3F3F3",
        ink: "#111111",
        muted: "#5F5F5F",
        line: "#E7E7E7",
        accent: "#F24A00",
        "accent-pressed": "#D63F00",
        "accent-soft": "#FEF0EA",
        dark: "#111111",
        // Semantic colors — forms/cart feedback only, never decorative (design.md §1.1)
        success: "#1E7B44",
        error: "#C81E1E",
        warning: "#A35C00",
      },
      fontFamily: {
        sans: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1320px",
      },
      borderRadius: {
        card: "16px",
        media: "24px",
      },
      boxShadow: {
        card: "0 8px 30px rgba(0,0,0,.06)",
        "card-hover": "0 16px 48px rgba(0,0,0,.10)",
        "accent-glow": "0 0 24px rgba(242,74,0,.35)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.22,1,0.36,1)",
      },
      transitionDuration: {
        "150": "150ms",
        "300": "300ms",
        "500": "500ms",
        "700": "700ms",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        // A14 validation error shake: ±4px, 2 cycles, 150ms each
        "input-shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "input-shake": "input-shake 150ms ease-in-out 2",
      },
    },
  },
  plugins: [],
};

export default config;
