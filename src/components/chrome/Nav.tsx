import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { SECTIONS } from "../../lib/sections";
import { PROFILE } from "../../lib/data";
import { useActiveSection } from "../../hooks/useActiveSection";
import { scrollToId } from "../../hooks/useSmoothScroll";
import { EASE } from "../../lib/motion";

/** Top rail. A hairline, a wordmark, and the current section. That's the whole chrome. */
export function Nav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const current = SECTIONS.find((s) => s.id === active) ?? SECTIONS[0];

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[90]"
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1.6 }}
      >
        {/* The bar earns its background only once content sits behind it. */}
        <div
          className={`absolute inset-0 border-b transition-colors duration-700 ease-editorial ${
            scrolled ? "border-line bg-ink/70 backdrop-blur-md" : "border-transparent"
          }`}
        />

        <nav className="shell relative flex h-16 items-center justify-between">
          <button
            onClick={() => scrollToId("index")}
            className="group flex items-baseline gap-2.5 font-mono text-label uppercase text-white"
          >
            <span className="h-1.5 w-1.5 bg-accent transition-transform duration-500 ease-editorial group-hover:rotate-45" />
            Yasmini Gyawali
          </button>

          {/* Desktop: the section list, with the active item marked by a dot rather than a heavy pill. */}
          <ul className="hidden items-center gap-7 md:flex">
            {SECTIONS.slice(1).map((s) => (
              <li key={s.id}>
                <NavLink
                  label={s.label}
                  active={active === s.id}
                  onClick={() => scrollToId(s.id)}
                />
              </li>
            ))}
            <li>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-label uppercase text-accent transition-opacity duration-300 hover:opacity-70"
              >
                Résumé
              </a>
            </li>
          </ul>

          {/* Mobile: current section doubles as the menu trigger, so the bar stays one line. */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-2 font-mono text-label uppercase text-muted md:hidden"
            aria-label="Open menu"
          >
            <span className="text-accent">{current.index}</span>
            {current.label}
            <span className="ml-1 flex flex-col gap-[3px]">
              <span className="block h-px w-4 bg-muted" />
              <span className="block h-px w-4 bg-muted" />
            </span>
          </button>
        </nav>
      </motion.header>

      <ScrollRail active={active} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  );
}

function NavLink({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="group relative block py-1">
      <span
        className={`font-mono text-label uppercase transition-colors duration-500 ease-editorial ${
          active ? "text-white" : "text-faint group-hover:text-muted"
        }`}
      >
        {label}
      </span>
      {/* Underline grows from the left on hover; the active section keeps it. */}
      <span
        className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-500 ease-editorial ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </button>
  );
}

/**
 * Right-edge index. Ticks for each section; the active one extends and names
 * itself. Gives the page a sense of position without a progress bar.
 */
function ScrollRail({ active }: { active: string }) {
  return (
    <div className="fixed right-6 top-1/2 z-[90] hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex">
      {SECTIONS.map((s) => {
        const on = active === s.id;
        return (
          <button
            key={s.id}
            onClick={() => scrollToId(s.id)}
            className="group flex items-center gap-3"
            aria-label={s.label}
          >
            {/* Labels stay hidden until hovered — an always-on active label would
                overhang the content column at this width, and the extended accent
                tick already says which section you're in. */}
            <span
              className={`whitespace-nowrap font-mono text-micro uppercase opacity-0 transition-all duration-500 ease-editorial group-hover:opacity-100 ${
                on ? "text-accent" : "text-faint"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`h-px transition-all duration-500 ease-editorial ${
                on ? "w-8 bg-accent" : "w-3 bg-line group-hover:w-5 group-hover:bg-muted"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

/** Full-screen menu. Serif, oversized, staggered — a destination, not a dropdown. */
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
          className="fixed inset-0 z-[110] flex flex-col bg-ink px-gutter py-6 md:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex h-10 items-center justify-between">
            <span className="label">Menu</span>
            <button onClick={onClose} className="label text-accent" aria-label="Close menu">
              Close
            </button>
          </div>

          <ul className="mt-auto flex flex-col gap-1 pb-10">
            {SECTIONS.map((s, i) => (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.05 }}
              >
                <button
                  onClick={() => {
                    onClose();
                    // Let the panel finish clearing before the scroll starts.
                    setTimeout(() => scrollToId(s.id), 500);
                  }}
                  className="flex w-full items-baseline gap-4 border-b border-line-soft py-3 text-left"
                >
                  <span className="font-mono text-micro text-faint">{s.index}</span>
                  <span
                    className={`display text-d3 ${active === s.id ? "text-accent" : "text-white"}`}
                  >
                    {s.label}
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
