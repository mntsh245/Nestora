import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-subtle": "var(--surface-subtle)",
        "surface-border": "var(--surface-border)",
        foreground: "var(--foreground)",
        "foreground-secondary": "var(--foreground-secondary)",
        primary: {
          DEFAULT: "var(--primary)",
          hover: "var(--primary-hover)",
          foreground: "var(--primary-foreground)",
        },
        violet: {
          accent: "#7C3AED",
        },
        lavender: {
          accent: "#A78BFA",
          subtle: "#EEEAFE",
        },
        gold: {
          champagne: "#D6B56D",
          glow: "rgba(214, 181, 109, 0.25)",
        },
        navy: {
          deep: "#1E1B4B",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        heading: ["'Plus Jakarta Sans'", "Inter", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 27, 69, 0.08)",
        "glass-dark": "0 8px 32px 0 rgba(0, 0, 0, 0.35)",
        card: "0 2px 10px -2px rgba(33, 27, 69, 0.05), 0 10px 20px -5px rgba(33, 27, 69, 0.04)",
        "card-hover": "0 8px 30px -4px rgba(67, 56, 202, 0.12)",
      },
      animation: {
        "mesh-float": "meshFloat 18s ease-in-out infinite alternate",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "badge-shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        meshFloat: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, -25px) scale(1.08)" },
          "100%": { transform: "translate(-30px, 20px) scale(0.96)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

