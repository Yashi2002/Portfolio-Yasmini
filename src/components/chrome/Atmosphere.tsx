import { useEffect, useRef } from "react";

/**
 * Everything that sits behind the content: film grain, the hairline column
 * grid, and a spotlight that trails the cursor. All three are tuned to sit just
 * at the edge of perception — you should notice the page feels like a surface,
 * not notice the effects themselves.
 */
export function Atmosphere() {
  return (
    <>
      <ColumnGrid />
      <Spotlight />
      <Grain />
    </>
  );
}

/** The 12-column grid, made faintly visible. Anchors every section to the same rhythm. */
function ColumnGrid() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 flex justify-center">
      <div className="shell grid-editorial h-full">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`h-full border-l border-white/[0.022] ${i >= 4 ? "hidden md:block" : ""} ${
              i === 11 ? "border-r" : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * A soft light source following the pointer. Written to a CSS custom property
 * rather than React state — this runs on every mousemove and must never
 * re-render the tree.
 */
function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty("--x", `${e.clientX}px`);
        ref.current?.style.setProperty("--y", `${e.clientY}px`);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={{
        background:
          "radial-gradient(520px circle at var(--x, 50%) var(--y, 0%), rgba(255,255,255,0.028), transparent 70%)",
      }}
    />
  );
}

/** Film grain. Sits above content so it dusts the images too, like print. */
function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] opacity-[0.035] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
