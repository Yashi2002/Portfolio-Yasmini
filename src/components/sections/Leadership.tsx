import { Users, Sparkles } from "lucide-react";
import { LEADERSHIP, LEADERSHIP_HIGHLIGHTS } from "../../lib/data";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { motion } from "framer-motion";

export function Leadership() {
  return (
    <Section id="leadership">
      <div className="mb-14 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan/15 text-cyan-light">
          <Users className="h-5 w-5" />
        </span>
        <SectionHeading
          eyebrow="Impact & Community"
          title={
            <>
              Leadership & <span className="text-gradient">Community</span>.
            </>
          }
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <Reveal className="relative pl-10 lg:col-span-2">
          <div className="absolute left-[7px] top-2 bottom-2 w-px timeline-rail opacity-60" />
          <div className="space-y-8">
            {LEADERSHIP.map((item, i) => (
              <motion.div
                key={`${item.role}-${item.org}`}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                className="relative rounded-2xl glass p-6"
              >
                <span className="absolute -left-[37px] top-7 flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-4 w-4 rounded-full bg-cyan/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan ring-4 ring-background" />
                </span>
                <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-cyan-light">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="h-full rounded-2xl glass p-7">
            <Sparkles className="mb-4 h-6 w-6 text-violet-light" />
            <h3 className="mb-5 text-lg font-semibold text-white">Highlights</h3>
            <ul className="space-y-4">
              {LEADERSHIP_HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet to-cyan" />
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted">
              From facilitating workshops to public speaking and one-on-one mentorship, I work to
              grow the next generation of engineers and champion diversity in technology.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
