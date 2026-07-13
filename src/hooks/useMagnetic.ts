import { useRef } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

type Magnetic = {
  ref: React.RefObject<HTMLElement | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseLeave: () => void;
};

/**
 * Pulls an element toward the cursor while hovered, then springs it home.
 * `strength` is the fraction of the cursor's offset from centre that the
 * element travels — above ~0.4 it stops feeling magnetic and starts feeling loose.
 */
export function useMagnetic(strength = 0.28): Magnetic {
  const ref = useRef<HTMLElement | null>(null);
  const config = { stiffness: 260, damping: 22, mass: 0.4 };
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, config);
  const y = useSpring(rawY, config);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { ref, x, y, onMouseMove, onMouseLeave };
}
