import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { EXPERIENCE, type ExperienceItem } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // The rail should be full by the time the last entry reaches the middle of
    // the screen, not when the section finally leaves — otherwise it never fills.
    offset: ["start 65%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  return (
    <section id="experience" className="relative">
      <div className="shell">
        <SectionHead
          index="05"
          label="Experience"
          statement={
            <>
              Four roles, one throughline:
              <br />
              <span className="italic text-muted">ship it, then teach it.</span>
            </>
          }
        />

        <div ref={ref} className="relative mt-16 md:mt-24">
          {/* The rail. A dormant hairline, overlaid by an accent line that fills
              in lockstep with the scroll position. */}
          <div className="absolute left-0 top-0 h-full w-px bg-line md:left-[8.333%]">
            <motion.div
              className="h-full w-px origin-top bg-accent"
              style={{ scaleY: fill }}
            />
          </div>

          {EXPERIENCE.map((item, i) => (
            <Entry key={item.company + item.role} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Entry({ item, index }: { item: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="relative pb-14 pl-8 last:pb-0 md:pl-0"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.08 }}
    >
      {/* Node — sits on the rail. */}
      <motion.span
        className="absolute left-0 top-2 z-10 block h-[9px] w-[9px] -translate-x-[4px] bg-accent md:left-[8.333%]"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.5, ease: EASE, delay: 0.2 + index * 0.08 }}
      />

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group grid w-full grid-cols-4 gap-x-4 text-left md:grid-cols-12 md:gap-x-6 md:pl-[calc(8.333%+2rem)]"
      >
        <div className="col-span-4 md:col-span-2">
          <span className="label text-accent">{item.period}</span>
        </div>

        <div className="col-span-4 mt-3 md:col-span-6 md:mt-0">
          <h3 className="display text-d3 text-white transition-transform duration-700 ease-editorial group-hover:translate-x-1">
            {item.role}
          </h3>
          <p className="label mt-2 block text-muted">{item.company}</p>
        </div>

        <div className="col-span-4 mt-4 flex items-start justify-between gap-6 md:col-span-4 md:mt-0">
          <p className="text-body text-muted">{item.description}</p>
          <span
            aria-hidden
            className={`mt-1 shrink-0 font-mono text-label text-faint transition-all duration-500 ease-editorial group-hover:text-accent ${
              open ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <ul className="grid grid-cols-4 gap-x-4 pt-8 md:grid-cols-12 md:gap-x-6 md:pl-[calc(8.333%+2rem)]">
              <li className="col-span-4 md:col-span-8 md:col-start-3">
                <ul className="border-t border-line-soft">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-4 border-b border-line-soft py-3 text-body text-muted"
                    >
                      <span className="mt-2.5 block h-px w-4 shrink-0 bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
