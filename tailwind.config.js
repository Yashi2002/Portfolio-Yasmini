/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090909",
        surface: "#111111",
        raised: "#161616",
        line: "#202020",
        "line-soft": "#181818",
        muted: "#8A8A85",
        faint: "#5B5B57",
        accent: {
          DEFAULT: "#10E39B",
          dim: "#0BA875",
        },
      },
      fontFamily: {
        display: ["'Instrument Serif'", "Georgia", "serif"],
        sans: ["'Inter Tight'", "Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Editorial display scale — serif, tight leading, optical tracking.
        d1: ["clamp(3rem, 9vw, 8.5rem)", { lineHeight: "0.93", letterSpacing: "-0.025em" }],
        d2: ["clamp(2.25rem, 5.6vw, 5rem)", { lineHeight: "0.97", letterSpacing: "-0.02em" }],
        d3: ["clamp(1.75rem, 3.2vw, 2.875rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        lead: ["clamp(1.0625rem, 1.3vw, 1.25rem)", { lineHeight: "1.55", letterSpacing: "-0.011em" }],
        body: ["0.9375rem", { lineHeight: "1.68", letterSpacing: "-0.005em" }],
        // Micro labels — mono, uppercase, wide tracking.
        label: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.16em" }],
        micro: ["0.625rem", { lineHeight: "1", letterSpacing: "0.18em" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 4vw, 3.5rem)",
      },
      maxWidth: {
        /* Leaves the outer gutter clear for the fixed scroll rail at large sizes. */
        shell: "1440px",
        measure: "62ch",
      },
      transitionTimingFunction: {
        // One expressive curve, used everywhere. Consistency reads as intent.
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
