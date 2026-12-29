import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useActiveSection } from "../../hooks/useActiveSection";
import { EASE } from "../../lib/motion";
import type { SectionId } from "../../lib/sections";

/**
 * Yasmini's signature 16x16 pixel-art developer mascot — preserved faithfully
 * with cherry-wine blazer, open laptop, crisp pixel rendering, and an optional
 * tiny falling sakura petal drifting beside her in the Sakura universe.
 */
export function PixelMascot({
  className = "h-8 w-8",
  blinking = false,
  withPetal = false,
}: {
  className?: string;
  blinking?: boolean;
  withPetal?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Pixel-art developer mascot"
    >
      {/* Optional pixel sakura petal drifting overhead */}
      {withPetal && (
        <>
          <rect x="13" y="1" width="2" height="1" fill="#F4C2D3" />
          <rect x="14" y="2" width="1" height="1" fill="#DC8AA6" />
          <rect x="1" y="2" width="1" height="1" fill="#F9E6EC" />
        </>
      )}
      {/* Hair */}
      <rect x="4" y="1" width="8" height="2" fill="#2A1E23" />
      <rect x="3" y="3" width="10" height="5" fill="#2A1E23" />
      <rect x="3" y="8" width="2" height="2" fill="#2A1E23" />
      <rect x="11" y="8" width="2" height="2" fill="#2A1E23" />
      {/* Face */}
      <rect x="5" y="3" width="6" height="5" fill="#F3D1BD" />
      {/* Eyes */}
      {blinking ? (
        <>
          <rect x="6" y="5" width="1" height="1" fill="#7A2643" />
          <rect x="9" y="5" width="1" height="1" fill="#7A2643" />
        </>
      ) : (
        <>
          <rect x="6" y="5" width="1" height="1" fill="#22191C" />
          <rect x="9" y="5" width="1" height="1" fill="#22191C" />
        </>
      )}
      {/* Soft sakura blush */}
      <rect x="5" y="6" width="1" height="1" fill="#DC8AA6" />
      <rect x="10" y="6" width="1" height="1" fill="#DC8AA6" />
      {/* Deep cherry blazer */}
      <rect x="4" y="8" width="8" height="3" fill="#7A2643" />
      {/* Laptop */}
      <rect x="3" y="10" width="10" height="4" fill="#E6D2D9" />
      <rect x="4" y="11" width="8" height="2" fill="#FFFDFC" />
      <rect x="7" y="11" width="2" height="1" fill="#C97A93" />
      {/* Base */}
      <rect x="2" y="14" width="12" height="1" fill="#D7BCC6" />
    </svg>
  );
}

const SECTION_NOTES: Record<SectionId, string> = {
  index: "Early bloom — scroll down to watch the cherry blossom tree open.",
  work: "Awakening bloom · 46 games on 1 shared engine. Hover archive rows to preview.",
  research: "Mid-bloom · 53,000 NSL frames & a Vision Transformer — accepted at KEC Journal.",
  leadership: "Vibrant bloom · Building rooms where more women thrive in engineering.",
  experience: "Production platforms by day, Software Engineering labs by afternoon.",
  stack: "Hover any domain node to trace how AI, Frontend, Backend, and GIS connect.",
  writing: "Peer-reviewed deep learning research & personal engineering journal.",
  contact: "Mankai (full bloom) — say hello, she genuinely reads every email.",
};

const EASTER_EGGS = [
  "A sakura petal just landed on the laptop keyboard.",
  "Strict TypeScript, warm sakura ivory, zero generic templates.",
  "Fun fact: MediaPipe + ViT was trained across 59 Nepali sign classes.",
  "NEC Reg. 94751 — licensed, researching, and shipping from Kathmandu.",
];

/**
 * Subtle floating signature companion in the bottom-right corner on desktop.
 * Reacts to the section & bloom stage in view; clicking triggers a blink and
 * cycles playful Sakura-garden developer notes.
 */
export function MascotCompanion() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [blinking, setBlinking] = useState(false);

  if (dismissed) return null;

  const message =
    clickCount === 0
      ? SECTION_NOTES[active]
      : EASTER_EGGS[(clickCount - 1) % EASTER_EGGS.length];

  const handleToggle = () => {
    setBlinking(true);
    setTimeout(() => setBlinking(false), 200);
    if (!open) {
      setOpen(true);
    } else {
      setClickCount((c) => c + 1);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden items-end gap-2.5 lg:flex">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="relative max-w-[270px] border border-hairline-strong bg-cream px-3.5 py-2.5 shadow-editorial"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[11px] leading-relaxed text-charcoal">{message}</p>
              <button
                onClick={() => {
                  setOpen(false);
                  setClickCount(0);
                }}
                aria-label="Close mascot note"
                className="mt-0.5 text-stone transition-colors hover:text-cherry"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between border-t border-hairline pt-1.5 font-mono text-[10px] text-stone">
              <span>click mascot for more</span>
              <button
                onClick={() => setDismissed(true)}
                className="underline decoration-hairline-strong underline-offset-2 hover:text-cherry"
              >
                hide
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={handleToggle}
        data-cursor="NOTE"
        aria-label="Toggle pixel developer mascot note"
        className="group relative flex h-12 w-12 cursor-pointer items-center justify-center border border-hairline-strong bg-cream shadow-editorial transition-transform duration-200 ease-editorial hover:-translate-y-0.5 hover:border-cherry"
      >
        <PixelMascot
          className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
          blinking={blinking}
          withPetal
        />
        <span
          aria-hidden
          className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-cream bg-cherry"
        />
      </button>
    </div>
  );
}
