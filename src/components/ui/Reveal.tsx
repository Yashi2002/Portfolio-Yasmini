import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE, VIEWPORT, fadeUp, maskUp } from "../../lib/motion";

/**
 * Text that rises from behind a mask, line by line. Pass each line as a separate
 * child so the stagger reads as typesetting rather than as one block moving.
 */
export function MaskReveal({
  children,
  delay = 0,
  className,
  /**
   * "inView" reveals when the line is scrolled to — the default, and right for
   * everything below the fold.
   *
   * "mount" reveals once, on load. The opening headline needs this: its delay
   * is choreography against the preloader, not a scroll response. On "inView"
   * that delay would restart every time the line re-entered the viewport, so a
   * visitor who landed mid-page and scrolled up would watch the headline sit
   * blank for nearly two seconds.
   */
  on = "inView",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  on?: "inView" | "mount";
}) {
  /**
   * The observer MUST sit on the mask, never on the masked child. The child
   * starts translated fully below the mask's overflow:hidden box, and
   * IntersectionObserver clips a target's rect against its ancestors — so an
   * observer on the child would report "never in view", the reveal would never
   * fire, and the text would stay clipped forever. The mask itself is never
   * clipped, so it is the safe thing to watch; the child follows by variant
   * propagation.
   */
  const trigger =
    on === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.span className="mask-line" initial="hidden" {...trigger}>
      <motion.span
        className={className}
        style={{ display: "block" }}
        variants={maskUp}
        transition={{ duration: 1.05, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Quiet reveal for body copy, meta, and anything that shouldn't compete with a headline. */
export function FadeUp({
  children,
  delay = 0,
  className,
  as: Tag = motion.div,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: typeof motion.div;
}) {
  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/** A hairline that draws itself. Used to open and close sections. */
export function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={`h-px w-full origin-left bg-line ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, ease: EASE, delay }}
    />
  );
}
