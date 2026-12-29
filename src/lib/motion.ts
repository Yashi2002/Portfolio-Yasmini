import type { Transition, Variants } from "framer-motion";

/** Signature editorial easing curves. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const ENTER: Transition = { duration: 0.6, ease: EASE };
export const ENTER_FAST: Transition = { duration: 0.32, ease: EASE };
export const ENTER_SLOW: Transition = { duration: 0.85, ease: EASE_OUT_EXPO };

export const maskUp: Variants = {
  hidden: { y: "105%", opacity: 0 },
  visible: { y: "0%", opacity: 1 },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0 },
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Trigger once when ~12% enters the viewport so animations never replay awkwardly. */
export const VIEWPORT = { once: true, amount: 0.12 } as const;
