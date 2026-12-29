/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Primary Sakura Ivory & Blush Surfaces
        ivory: "#FBF6F4",
        cream: "#FFFDFC",
        paper: "#FFFDFC",
        parchment: "#F6EAEE",
        linen: "#F1DFE5",
        blossom: {
          50: "#FDF5F7",
          100: "#F9E6EC",
          200: "#F4D0DC",
          300: "#ECB3C6",
          400: "#DC8AA6",
          500: "#C16482",
        },
        // Secondary Ink & Botanical Accents
        charcoal: "#22191C",
        ink: "#22191C",
        plum: {
          DEFAULT: "#341824",
          deep: "#240F18",
          soft: "#4A2334",
        },
        cherry: {
          DEFAULT: "#7A2643",
          dark: "#57182E",
          muted: "#A64B68",
          light: "#C97A93",
        },
        // Backwards-compatible semantic aliases tuned to the Sakura palette
        burgundy: {
          DEFAULT: "#7A2643",
          dark: "#57182E",
          soft: "#963656",
        },
        rose: {
          DEFAULT: "#B87287",
          muted: "#9C5F72",
          blush: "#F9E6EC",
          border: "#E6C7D1",
        },
        taupe: "#55454A",
        stone: "#7D6A70",
        hairline: "#EAD8DF",
        "hairline-strong": "#D7BCC6",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      fontSize: {
        cover: ["clamp(3.35rem, 9.2vw, 8.4rem)", { lineHeight: "0.88", letterSpacing: "-0.03em" }],
        d1: ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        d2: ["clamp(1.95rem, 3.4vw, 3.1rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        d3: ["clamp(1.4rem, 2vw, 1.9rem)", { lineHeight: "1.18", letterSpacing: "-0.014em" }],
        lead: ["clamp(1.0625rem, 1.18vw, 1.1875rem)", { lineHeight: "1.7", letterSpacing: "0em" }],
        body: ["0.9375rem", { lineHeight: "1.74", letterSpacing: "0em" }],
        meta: ["0.8125rem", { lineHeight: "1.45", letterSpacing: "0.01em" }],
        micro: ["0.6875rem", { lineHeight: "1.35", letterSpacing: "0.12em" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 4.2vw, 3.75rem)",
      },
      maxWidth: {
        shell: "1380px",
        measure: "62ch",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(52, 24, 36, 0.05)",
        editorial: "0 22px 48px -20px rgba(87, 24, 46, 0.14)",
        plate: "0 28px 60px -24px rgba(52, 24, 36, 0.22)",
        blossom: "0 16px 40px -16px rgba(184, 114, 135, 0.25)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "gentle-sway": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "50%": { transform: "rotate(1.1deg)" },
        },
        "blossom-breathe": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.92" },
          "50%": { transform: "scale(1.03)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "gentle-sway": "gentle-sway 9s ease-in-out infinite",
        "blossom-breathe": "blossom-breathe 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
