/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        surface: "#111113",
        card: "#111113",
        "surface-low": "#0c0c0e",
        "surface-bright": "#1a1a1e",
        muted: "#A1A1AA",
        subtle: "#71717A",
        line: "rgba(255,255,255,0.08)",
        violet: {
          DEFAULT: "#7C3AED",
          light: "#A78BFA",
          soft: "#C4B5FD",
        },
        cyan: {
          DEFAULT: "#22D3EE",
          light: "#5DE6FF",
        },
      },
      fontFamily: {
        sans: ["Geist", "Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-lg": ["clamp(2.75rem, 7vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.04em", fontWeight: "700" }],
        headline: ["clamp(1.75rem, 4vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" }],
      },
      maxWidth: {
        container: "1200px",
      },
      spacing: {
        section: "120px",
        gutter: "24px",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "blob-1": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(40px, -60px) scale(1.1)" },
          "66%": { transform: "translate(-30px, 40px) scale(0.95)" },
        },
        "blob-2": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(-50px, 30px) scale(1.05)" },
          "66%": { transform: "translate(30px, -40px) scale(1.1)" },
        },
        "pulse-ring": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(124,58,237,0.45)" },
          "50%": { boxShadow: "0 0 0 9px rgba(124,58,237,0)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        "blob-1": "blob-1 18s ease-in-out infinite",
        "blob-2": "blob-2 22s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
