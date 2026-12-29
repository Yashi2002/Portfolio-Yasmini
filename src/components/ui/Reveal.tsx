import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  EASE,
  EASE_OUT_EXPO,
  VIEWPORT,
  cardReveal,
  drawLine,
  fadeUp,
  maskUp,
  slideInLeft,
  stagger,
} from "../../lib/motion";

/** Line / heading mask reveal sliding cleanly from behind an overflow clip. */
export function MaskReveal({
  children,
  delay = 0,
  duration = 0.65,
  className,
  on = "inView",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  on?: "inView" | "mount";
}) {
  const trigger =
    on === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.span
      className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
      initial="hidden"
      {...trigger}
    >
      <motion.span
        className={className}
        style={{ display: "block" }}
        variants={maskUp}
        transition={{ duration, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Word-by-word heading reveal for expressive editorial statements. */
export function WordReveal({
  text,
  delay = 0,
  staggerStep = 0.045,
  className = "",
  on = "inView",
}: {
  text: string;
  delay?: number;
  staggerStep?: number;
  className?: string;
  on?: "inView" | "mount";
}) {
  const words = text.split(" ");
  const trigger =
    on === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.span
      className={className}
      variants={stagger(staggerStep, delay)}
      initial="hidden"
      {...trigger}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="inline-block"
            variants={maskUp}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </motion.span>
  );
}

/** Gentle upward opacity reveal for paragraphs & supporting content. */
export function FadeUp({
  children,
  delay = 0,
  duration = 0.55,
  className,
  on = "inView",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  on?: "inView" | "mount";
}) {
  const trigger =
    on === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      {...trigger}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Subtle horizontal slide-in for section numerals and editorial metadata labels. */
export function SlideLabel({
  children,
  delay = 0,
  className,
  on = "inView",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  on?: "inView" | "mount";
}) {
  const trigger =
    on === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.div
      className={className}
      variants={slideInLeft}
      initial="hidden"
      {...trigger}
      transition={{ duration: 0.45, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Project / feature showcase container reveal with subtle vertical lift & scale. */
export function ShowcaseReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={cardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Elegant editorial clip-path mask reveal for photography & project plates. */
export function ImageMaskReveal({
  children,
  delay = 0,
  className = "",
  on = "inView",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  on?: "inView" | "mount";
}) {
  const reduced = useReducedMotion();
  const trigger =
    on === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reduced ? { opacity: 0 } : { clipPath: "inset(8% 0% 0% 0%)", opacity: 0 }}
      variants={{
        visible: reduced
          ? { opacity: 1 }
          : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
      }}
      {...trigger}
      transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Restrained GPU-composited scroll parallax wrapper. Respects reduced motion. */
export function Parallax({
  children,
  offset = 22,
  className = "",
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduced ? 0 : y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Hairline rule that draws smoothly from left to right on enter. */
export function Rule({
  className = "",
  double = false,
  delay = 0,
}: {
  className?: string;
  double?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      variants={drawLine}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay }}
      className={`origin-left ${double ? "double-rule" : "h-px w-full bg-hairline"} ${className}`}
    />
  );
}

/** Stagger container & item pair for grids, ledgers, and lists. */
export function StaggerGroup({
  children,
  className = "",
  step = 0.06,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger(step, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
