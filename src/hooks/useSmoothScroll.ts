import { useEffect } from "react";
import Lenis from "lenis";

let lenis: Lenis | null = null;

/** Scroll to an element by id through Lenis, so the eased scroll isn't bypassed. */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: -24, duration: 1.4 });
  else target.scrollIntoView({ behavior: "smooth" });
}

/**
 * Momentum scrolling. This is the single largest contributor to the "expensive"
 * feel — the whole page gains weight. Disabled entirely under reduced-motion,
 * where native scrolling is the correct behaviour.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      wheelMultiplier: 0.9,
      touchMultiplier: 1.6,
    });
    lenis = instance;

    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis = null;
    };
  }, []);
}
