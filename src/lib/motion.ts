import type { Transition, Variants } from "framer-motion";

/**
 * One easing curve carries the whole site. Every reveal, hover, and transition
 * borrows from it, which is what makes the motion read as a system rather than
 * as a pile of effects.
 */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const ENTER: Transition = { duration: 1.1, ease: EASE };
export const ENTER_FAST: Transition = { duration: 0.65, ease: EASE };

/** Text rises from behind a mask. The workhorse reveal. */
export const maskUp: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%" },
};

/** Quiet secondary reveal for body copy and meta. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

/** A hairline that draws itself along its length. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
};

/** Stagger children by index without repeating transition config at each site. */
export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Shared viewport config so sections trigger at a consistent depth. */
export const VIEWPORT = { once: true, margin: "0px 0px -18% 0px" } as const;
