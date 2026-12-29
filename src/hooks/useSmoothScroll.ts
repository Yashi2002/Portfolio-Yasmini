import { useEffect } from "react";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Initializes Lenis smooth scrolling once at the app root.
 * Automatically disabled when the user prefers reduced motion, and cleans up
 * its RAF loop and instance on unmount.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenisInstance = lenis;
    document.documentElement.classList.add("lenis-smooth");

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Intercept same-page hash links (e.g. #research) so they glide smoothly
    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      scrollToId(id);
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("lenis-smooth");
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);
}

/** Smoothly scrolls to a section by ID, accounting for the sticky 64px header. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  if (lenisInstance && !prefersReducedMotion()) {
    lenisInstance.scrollTo(el, { offset: -72, duration: 1.1 });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}
