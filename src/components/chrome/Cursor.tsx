import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Editorial cherry-wine cursor tuned for the Sakura ivory & plum palette.
 * Keeps the native pointer intact while trailing with a fine cherry dot
 * that expands into a labeled disc on [data-cursor] elements.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 460, damping: 36, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 460, damping: 36, mass: 0.3 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setVisible(true);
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

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  if (!enabled || !visible) return null;

  const size = label ? 68 : hovering ? 28 : 7;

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
          backgroundColor: label
            ? "#7A2643"
            : hovering
              ? "rgba(184, 114, 135, 0.14)"
              : "#7A2643",
          borderColor: hovering && !label ? "#7A2643" : "rgba(122, 38, 67, 0)",
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderWidth: 1 }}
      >
        <motion.span
          className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ivory"
          animate={{ opacity: label ? 1 : 0 }}
          transition={{ duration: 0.16 }}
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
