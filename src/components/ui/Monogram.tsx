/**
 * Custom editorial YG monogram — interlocking serif-inspired mark framed by a
 * fine botanical-architectural border with subtle sakura blossom corner accents.
 * Works in both light (ivory/cherry) and dark (plum/blush) contexts via currentColor.
 */
export function Monogram({
  className = "h-9 w-9",
  variant = "frame",
}: {
  className?: string;
  variant?: "frame" | "seal";
}) {
  if (variant === "seal") {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        className={className}
        role="img"
        aria-label="YG editorial seal"
      >
        <circle cx="48" cy="48" r="45" stroke="currentColor" strokeWidth="1" opacity="0.65" />
        <circle
          cx="48"
          cy="48"
          r="39"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="2 3"
          opacity="0.5"
        />
        {/* Four delicate sakura petal marks at cardinal points */}
        <circle cx="48" cy="6" r="1.6" fill="currentColor" opacity="0.7" />
        <circle cx="48" cy="90" r="1.6" fill="currentColor" opacity="0.7" />
        <circle cx="6" cy="48" r="1.6" fill="currentColor" opacity="0.7" />
        <circle cx="90" cy="48" r="1.6" fill="currentColor" opacity="0.7" />

        <path
          d="M27 32L39.5 48.5V64M52 32L39.5 48.5M34 64H45"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M68.5 39.5C66 34.5 60.5 32 54.5 33.5C47.5 35.2 44.5 42.2 45.5 49.5C46.5 57.5 52.5 63.5 60.5 63.5C65.5 63.5 68.5 61 70 57.5V50H60.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role="img"
      aria-label="YG Monogram"
    >
      <rect x="1" y="1" width="38" height="38" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <rect x="4" y="4" width="32" height="32" stroke="currentColor" strokeWidth="0.6" opacity="0.28" />
      {/* Subtle botanical notch dot */}
      <circle cx="33.5" cy="6.5" r="1.2" fill="currentColor" opacity="0.65" />
      <path
        d="M10.5 12L16.5 20.5V28.5M22.5 12L16.5 20.5M14 28.5H19"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="square"
      />
      <path
        d="M30 15.8C28.8 13.4 26.2 12.2 23.4 13C20.1 13.8 18.8 17.2 19.3 20.8C19.8 24.7 22.6 28 26.5 28C28.8 28 30.2 26.8 30.8 25V21.5H26.4"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="square"
      />
    </svg>
  );
}
