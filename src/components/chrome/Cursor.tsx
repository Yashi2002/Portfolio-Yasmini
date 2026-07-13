import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * A cursor that reads the element under it and changes state:
 *  - default          a small filled dot
 *  - [data-cursor]    expands into a labelled disc ("VIEW", "OPEN", …)
 *  - interactive      a hollow ring
 *
 * The native cursor is kept — hiding it entirely is a common failure mode that
 * breaks text selection affordance. Instead this trails alongside it.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Light spring: the lag is the point, but too much reads as broken.
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      const el = (e.target as HTMLElement)?.closest?.("[data-cursor], a, button");
      if (!el) {
        setLabel(null);
        setHovering(false);
        return;
      }
      setLabel(el.getAttribute("data-cursor"));
      setHovering(true);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  if (!enabled) return null;

  const size = label ? 72 : hovering ? 32 : 7;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          backgroundColor: label ? "#10E39B" : hovering ? "rgba(16,227,155,0)" : "#10E39B",
          borderColor: hovering && !label ? "#10E39B" : "rgba(16,227,155,0)",
        }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        style={{ borderWidth: 1 }}
      >
        <motion.span
          className="font-mono text-micro uppercase text-ink"
          animate={{ opacity: label ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
