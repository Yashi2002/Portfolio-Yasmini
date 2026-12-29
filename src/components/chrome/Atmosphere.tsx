/**
 * Washi-paper editorial atmosphere + gentle spring morning sunlight warmth.
 * Ultra-subtle archival grain sitting just at the threshold of perception.
 */
export function Atmosphere() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 88% 8%, rgba(244, 208, 220, 0.38) 0%, rgba(251, 246, 244, 0) 68%), radial-gradient(ellipse 55% 45% at 10% 42%, rgba(249, 230, 236, 0.28) 0%, rgba(251, 246, 244, 0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] opacity-[0.026] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </>
  );
}
