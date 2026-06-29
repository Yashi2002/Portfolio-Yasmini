import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, Check } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "../../lib/data";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal } from "../ui/Reveal";

function ExperienceCard({ item, index }: { item: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="relative"
    >
      <span className="absolute -left-[37px] top-6 flex h-4 w-4 items-center justify-center">
        <span className="absolute h-4 w-4 rounded-full bg-violet/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-violet ring-4 ring-background" />
      </span>

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full rounded-2xl glass p-6 text-left transition-colors hover:border-white/20"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{item.role}</h3>
            <p className="mt-1 text-sm font-medium text-violet-light">{item.company}</p>
          </div>
          <div className="flex flex-shrink-0 items-center gap-3">
            <span className="hidden font-mono text-xs text-subtle sm:block">{item.period}</span>
            <ChevronDown
              className={`h-5 w-5 text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </div>
        </div>
        <span className="mt-2 block font-mono text-xs text-subtle sm:hidden">{item.period}</span>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-light" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <div className="mb-14 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet/15 text-violet-light">
          <Briefcase className="h-5 w-5" />
        </span>
        <SectionHeading
          eyebrow="Career Path"
          title={
            <>
              Professional <span className="text-gradient">Experience</span>.
            </>
          }
        />
      </div>

      <Reveal className="relative mx-auto max-w-3xl pl-10">
        <div className="absolute left-[7px] top-2 bottom-2 w-px timeline-rail opacity-60" />
        <div className="space-y-6">
          {EXPERIENCE.map((item, i) => (
            <ExperienceCard key={item.company} item={item} index={i} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
