import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "../../lib/motion";

const WORDS = ["Computer Engineer", "AI Researcher", "Full Stack"];

/**
 * The loading sequence. A count to 100 against a rotating role list, then the
 * panel lifts to reveal the page. Deliberately short — a preloader that outstays
 * its welcome is a tax on the visitor, not a flourish.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      onDone();
      return;
    }

    const started = performance.now();
    const DURATION = 1500;
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - started) / DURATION, 1);
      // Ease-out so the number decelerates into 100 instead of hitting a wall.
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        setOpen(false);
        onDone();
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  const wordIndex = Math.min(Math.floor((count / 100) * WORDS.length), WORDS.length - 1);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-ink px-gutter py-8"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <div className="flex items-center justify-between">
            <span className="label">Yasmini Gyawali</span>
            <span className="label">Portfolio — 2026</span>
          </div>

          <div className="flex items-end justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                className="display text-d3 text-muted"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>

            <span className="display text-d1 leading-none tabular-nums">
              {count}
              <span className="text-accent">.</span>
            </span>
          </div>

          {/* Progress hairline — the only literal loading indicator. */}
          <motion.div
            className="mt-8 h-px origin-left bg-accent"
            style={{ scaleX: count / 100 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
