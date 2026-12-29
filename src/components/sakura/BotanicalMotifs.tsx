/**
 * Delicate botanical line-art & sakura blossom primitives used across the
 * portfolio for section markers, scientific marginalia, and editorial accents.
 */

export function SakuraNodeIcon({
  className = "h-4 w-4",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M12 11.4C10.2 8.8 9.2 5.4 10.6 3.5C11.1 2.9 11.7 3.7 12 4.5C12.3 3.7 12.9 2.9 13.4 3.5C14.8 5.4 13.8 8.8 12 11.4Z"
          transform={`rotate(${deg} 12 12)`}
          fill={filled ? "currentColor" : "none"}
          fillOpacity={filled ? 0.22 : 0}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
    </svg>
  );
}

/**
 * Fine-line botanical cherry blossom twig illustration for scientific
 * editorial features (Research & Writing).
 */
export function BotanicalTwigLine({
  className = "w-48 h-auto",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 260 110"
      fill="none"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden
    >
      {/* Delicate organic ink branch */}
      <path
        d="M8 94C48 80 94 58 144 46C184 36 218 28 248 16"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M86 67C108 51 124 34 140 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M158 43C180 54 202 64 226 68"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.42"
      />
      {/* Leaf outline */}
      <path
        d="M114 55C120 42 134 36 144 40C138 51 126 57 114 55Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.06"
      />
      {/* Three fine-line sakura blossoms */}
      <g transform="translate(142 18) scale(0.82)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0C-4 -5 -6 -12 -3 -15C-1.5 -16.2 -0.5 -14.2 0 -12.6C0.5 -14.2 1.5 -16.2 3 -15C6 -12 4 -5 0 0Z"
            transform={`rotate(${deg})`}
            fill="#F9E6EC"
            fillOpacity="0.85"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
        <circle cx="0" cy="0" r="2.2" fill="currentColor" opacity="0.7" />
      </g>
      <g transform="translate(206 32) scale(0.68)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0C-4 -5 -6 -12 -3 -15C-1.5 -16.2 -0.5 -14.2 0 -12.6C0.5 -14.2 1.5 -16.2 3 -15C6 -12 4 -5 0 0Z"
            transform={`rotate(${deg})`}
            fill="#F4D0DC"
            fillOpacity="0.75"
            stroke="currentColor"
            strokeWidth="1.05"
          />
        ))}
        <circle cx="0" cy="0" r="2" fill="currentColor" opacity="0.65" />
      </g>
      <g transform="translate(226 67) scale(0.55)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0C-4 -5 -6 -12 -3 -15C-1.5 -16.2 -0.5 -14.2 0 -12.6C0.5 -14.2 1.5 -16.2 3 -15C6 -12 4 -5 0 0Z"
            transform={`rotate(${deg})`}
            fill="#FFFDFC"
            fillOpacity="0.9"
            stroke="currentColor"
            strokeWidth="1.15"
          />
        ))}
        <circle cx="0" cy="0" r="2" fill="currentColor" opacity="0.65" />
      </g>
      {/* Tiny unopened buds */}
      <ellipse
        cx="72"
        cy="66"
        rx="4.2"
        ry="2.5"
        transform="rotate(-28 72 66)"
        fill="#ECB3C6"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <ellipse
        cx="248"
        cy="16"
        rx="3.8"
        ry="2.2"
        transform="rotate(-20 248 16)"
        fill="#ECB3C6"
        stroke="currentColor"
        strokeWidth="0.85"
      />
    </svg>
  );
}
