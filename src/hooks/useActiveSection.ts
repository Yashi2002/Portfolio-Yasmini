import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "../lib/sections";

/**
 * Tracks which section owns the viewport. Uses a band across the middle of the
 * screen rather than the top edge, so the marker moves when a section genuinely
 * dominates the view — not the instant its first pixel appears.
 */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
