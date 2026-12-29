import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SECTIONS } from "../../lib/sections";
import { PROFILE, MASTHEAD } from "../../lib/data";
import { useActiveSection } from "../../hooks/useActiveSection";
import { scrollToId } from "../../hooks/useSmoothScroll";
import { EASE } from "../../lib/motion";
import { Monogram } from "../ui/Monogram";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";

export function Nav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 28));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`absolute inset-0 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-editorial ${
            scrolled
              ? "border-hairline bg-ivory/95 backdrop-blur-md"
              : "border-hairline/60 bg-ivory/90 backdrop-blur-sm"
          }`}
        />

        <nav aria-label="Primary" className="shell relative flex h-16 items-center justify-between">
          <button
            onClick={() => scrollToId("index")}
            className="group flex cursor-pointer items-center gap-3 text-left"
          >
            <Monogram className="h-9 w-9 text-cherry transition-transform duration-300 ease-editorial group-hover:scale-[1.04] group-hover:text-plum" />
            <div className="flex flex-col">
              <span className="font-display text-[20px] font-medium leading-none tracking-[-0.015em] text-charcoal transition-colors duration-200 group-hover:text-cherry">
                {PROFILE.name}
              </span>
              <span className="mt-1 hidden font-mono text-[10px] tracking-[0.08em] text-stone sm:block">
                {MASTHEAD.discipline} · {MASTHEAD.location}
              </span>
            </div>
          </button>

          <ul className="hidden items-center gap-6 lg:flex">
            {SECTIONS.slice(1).map((s) => (
              <li key={s.id}>
                <NavLink
                  index={s.index}
                  label={s.label}
                  active={active === s.id}
                  onClick={() => scrollToId(s.id)}
                />
              </li>
            ))}
            <li className="pl-2">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-cherry bg-cherry px-4 text-xs font-medium uppercase tracking-[0.08em] text-cream transition-all duration-200 ease-editorial hover:bg-cherry-dark active:scale-[0.98]"
              >
                Résumé
              </a>
            </li>
          </ul>

          <button
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline-strong bg-cream text-charcoal transition-colors duration-150 hover:border-cherry hover:text-cherry lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden />
          </button>
        </nav>

        {/* Cherry blossom reading & bloom progress indicator */}
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-blossom-300 via-cherry-muted to-cherry will-change-transform"
          style={{ scaleX: progress }}
        />
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  );
}

function NavLink({
  index,
  label,
  active,
  onClick,
}: {
  index: string;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative flex cursor-pointer items-baseline gap-1.5 py-1.5 text-[13px] transition-colors duration-200 ease-editorial active:scale-[0.97] ${
        active ? "font-medium text-cherry" : "text-taupe hover:text-charcoal"
      }`}
    >
      <span
        className={`font-mono text-[10px] tabular transition-colors duration-200 ${
          active ? "text-cherry" : "text-stone/80 group-hover:text-cherry"
        }`}
      >
        {index}
      </span>
      <span className="transition-transform duration-200 ease-editorial group-hover:-translate-y-[0.5px]">
        {label}
      </span>
      {active && (
        <motion.span
          layoutId="nav-active-underline"
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-cherry"
        />
      )}
    </button>
  );
}

function MobileMenu({
  open,
  onClose,
  active,
}: {
  open: boolean;
  onClose: () => void;
  active: string;
}) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-ivory px-gutter py-4 lg:hidden"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: EASE }}
        >
          <div className="flex h-12 items-center justify-between border-b border-hairline pb-3">
            <div className="flex items-center gap-2.5">
              <Monogram className="h-8 w-8 text-cherry" />
              <span className="font-display text-2xl font-medium text-charcoal">
                {PROFILE.name}
              </span>
            </div>
            <button
              onClick={onClose}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline-strong bg-cream text-charcoal"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            </button>
          </div>

          <ul className="mt-6 flex flex-col">
            {SECTIONS.map((s, idx) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: 0.04 * idx }}
              >
                <button
                  onClick={() => {
                    onClose();
                    setTimeout(() => scrollToId(s.id), 180);
                  }}
                  className="flex min-h-[54px] w-full cursor-pointer items-center justify-between border-b border-hairline py-3 text-left"
                >
                  <span className="flex items-center gap-2.5">
                    {active === s.id && (
                      <SakuraNodeIcon className="h-4 w-4 text-cherry" filled />
                    )}
                    <span
                      className={`display text-d3 ${
                        active === s.id ? "italic text-cherry" : "text-charcoal"
                      }`}
                    >
                      {s.label}
                    </span>
                  </span>
                  <span className="font-mono text-xs tabular text-stone">{s.index}</span>
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="mt-auto pb-4 pt-6">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center bg-cherry text-xs font-medium uppercase tracking-[0.1em] text-cream"
            >
              View Résumé (PDF)
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
