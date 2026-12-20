import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Semantic design tokens (customer-facing site) ───────────── */
        surface: {
          DEFAULT: "#FFFFFF",
          secondary: "#F7F8FA",
          dark: "#111113",
          brand: "#F4F1FF",
          accent: "#FFF5ED",
        },
        content: {
          DEFAULT: "#111113",
          secondary: "#4B5563",
          muted: "#626976",
          inverse: "#FFFFFF",
          "inverse-muted": "#B4B8C2",
        },
        brand: {
          DEFAULT: "#5B32E6",
          dark: "#4321B8",
          soft: "#F4F1FF",
          light: "#B9A3FF",
        },
        accent: {
          DEFAULT: "#F45A0A",
          text: "#B83D00",
          soft: "#FFF5ED",
          light: "#FFB48A",
        },
        line: {
          DEFAULT: "#E5E7EB",
          strong: "#D1D5DB",
          dark: "rgba(255,255,255,0.14)",
        },
        success: {
          DEFAULT: "#087A55",
          soft: "#E8F5EF",
          light: "#7EE0B8",
        },

        /* ── Legacy aliases (kept so admin, portal & auth views keep working) */
        obsidian: "var(--bg-obsidian)",
        void: "var(--bg-void)",
        graphite: "var(--bg-graphite)",
        slate: "var(--bg-slate)",
        steel: "var(--border-steel)",
        ice: "var(--text-ice)",
        frost: "var(--text-frost)",
        mist: "var(--text-mist)",
        "glass-white": "var(--glass-bg)",
        "glass-border": "var(--glass-border)",
        "glass-hover": "var(--glass-hover)",
        cyan: {
          DEFAULT: "#06B6D4",
          50: "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          300: "#67E8F9",
          400: "#22D3EE",
          500: "#06B6D4",
          600: "#0891B2",
          700: "#0E7490",
          800: "#155E75",
          900: "#164E63",
        },
        "cyan-glow": "rgba(6, 182, 212, 0.15)",
        "cyan-border": "rgba(6, 182, 212, 0.25)",
        "success-glow": "rgba(16, 185, 129, 0.15)",
        "warning-glow": "rgba(245, 158, 11, 0.15)",
        "danger-glow": "rgba(239, 68, 68, 0.15)",
        warning: "#B45309",
        danger: "#B91C1C",
      },

      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },

      fontSize: {
        /* Legacy scale (still referenced by admin/portal views) */
        "display-2xl": ["5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-xl": ["3.75rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-lg": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "display-sm": ["1.875rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "body-xl": ["1.25rem", { lineHeight: "1.6" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body-md": ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        "body-xs": ["0.75rem", { lineHeight: "1.5" }],
        caption: ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.05em" }],
      },

      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
        "160": "40rem",
      },

      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
      },

      boxShadow: {
        /* Restrained shadows for the customer-facing redesign */
        "soft-sm": "0 1px 2px rgba(17,17,19,0.04)",
        "soft-md": "0 8px 24px rgba(17,17,19,0.06)",
        "soft-lg": "0 20px 60px rgba(17,17,19,0.10)",
        "soft-xl": "0 28px 80px rgba(67,33,184,0.12)",
        /* Legacy aliases */
        sm: "0 1px 2px rgba(17,17,19,0.04)",
        md: "0 8px 24px rgba(17,17,19,0.06)",
        lg: "0 20px 60px rgba(17,17,19,0.10)",
        xl: "0 28px 80px rgba(17,17,19,0.12)",
        glow: "0 0 24px -4px rgba(91,50,230,0.18)",
        "glow-lg": "0 0 48px -8px rgba(91,50,230,0.18)",
        inner: "inset 0 1px 0 0 rgba(255, 255, 255, 0.03)",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
