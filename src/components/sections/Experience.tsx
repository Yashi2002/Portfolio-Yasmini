import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";

export function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="shell">
        <SectionHead
          index="05"
          title="Experience"
          statement={
            <>
              A career archive built on one rhythm:{" "}
              <span className="italic text-cherry">engineer it, then teach it</span>.
            </>
          }
          note="Production full-stack engineering alongside undergraduate Software Engineering instruction."
        />

        <div className="mt-14 border-t border-hairline-strong">
          {EXPERIENCE.map((item, idx) => (
            <Entry
              key={item.company + item.role}
              item={item}
              index={idx}
              defaultOpen={idx === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Entry({
  item,
  index,
  defaultOpen = false,
}: {
  item: ExperienceItem;
  index: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.48, ease: EASE, delay: index * 0.06 }}
      className="border-b border-hairline"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        data-cursor={open ? "CLOSE" : "DOSSIER"}
        className="group grid-editorial w-full cursor-pointer items-start py-7 text-left transition-colors duration-200 ease-editorial hover:bg-blossom-100/40 md:px-3"
      >
        <div className="col-span-4 flex items-center gap-3 md:col-span-2 md:flex-col md:items-start md:gap-1.5">
          <div className="flex items-center gap-2">
            <SakuraNodeIcon
              className={`h-3 w-3 transition-colors duration-200 ${
                open ? "text-cherry" : "text-rose group-hover:text-cherry"
              }`}
              filled={open}
            />
            <span className="font-mono text-xs font-medium tabular text-cherry">
              {item.period}
            </span>
          </div>
          <span className="font-mono text-[11px] text-stone">{item.location}</span>
          {item.kind === "education" && (
            <span className="mt-1 border border-rose-border bg-blossom-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-cherry">
              Academic
            </span>
          )}
        </div>

        <div className="col-span-4 mt-2 md:col-span-4 md:mt-0">
          <h3 className="display text-d3 text-charcoal transition-transform duration-200 ease-editorial group-hover:translate-x-1 group-hover:text-cherry">
            {item.role}
          </h3>
          <p className="mt-1 text-meta font-medium text-taupe">{item.company}</p>
        </div>

        <div className="col-span-4 mt-3 flex items-start justify-between gap-4 md:col-span-6 md:mt-0">
          <p className="text-body text-taupe">{item.description}</p>
          <Plus
            className={`mt-1.5 h-4 w-4 shrink-0 text-stone transition-transform duration-200 ease-editorial group-hover:text-cherry ${
              open ? "rotate-45 text-cherry" : ""
            }`}
            strokeWidth={1.5}
            aria-hidden
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid-editorial pb-8 pt-1 md:px-3">
              <div className="col-span-4 border border-hairline bg-cream px-6 py-3 md:col-span-6 md:col-start-7">
                <p className="border-b border-hairline pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cherry">
                  Key Contributions
                </p>
                <ul>
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 border-b border-hairline py-3 text-body text-taupe last:border-b-0"
                    >
                      <span
                        className="mt-2.5 block h-1.5 w-1.5 shrink-0 rotate-45 bg-cherry/70"
                        aria-hidden
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
