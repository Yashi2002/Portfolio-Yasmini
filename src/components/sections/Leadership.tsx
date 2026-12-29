import { motion } from "framer-motion";
import { LEADERSHIP, CREDENTIALS } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";
import { FadeUp, StaggerGroup, StaggerItem } from "../ui/Reveal";

export function Leadership() {
  return (
    <section id="leadership" className="relative">
      <div className="shell">
        <SectionHead
          index="04"
          title="Leadership"
          bloomStage="Stage IV · Vibrant Bloom"
          statement={
            <>
              Building rooms and mentorship cohorts,{" "}
              <span className="italic text-cherry">not only software</span>.
            </>
          }
          note="Board strategy, mentorship cohorts, campus operations, and undergraduate teaching focused on expanding pathways for women in engineering."
        />

        {/* Blossom-Marked Editorial Leadership Timeline */}
        <div className="relative mt-14 border-t border-hairline-strong">
          {/* Vertical botanical stem on desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-6 left-[18px] top-6 hidden w-px bg-rose-border md:block"
          />

          {LEADERSHIP.map((item, idx) => (
            <motion.div
              key={item.role + item.org}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, ease: EASE, delay: idx * 0.07 }}
              className="group relative grid-editorial border-b border-hairline py-8 transition-colors duration-200 hover:bg-blossom-100/35 md:pl-10 md:pr-3"
            >
              {/* Blossom milestone marker on the stem */}
              <span
                aria-hidden
                className="absolute left-[7px] top-9 hidden h-6 w-6 items-center justify-center rounded-full border border-rose-border bg-cream text-cherry transition-transform duration-300 ease-editorial group-hover:scale-110 group-hover:border-cherry md:flex"
              >
                <SakuraNodeIcon className="h-3.5 w-3.5" filled />
              </span>

              <div className="col-span-4 flex items-center gap-3 md:col-span-2 md:items-baseline md:gap-4">
                <SakuraNodeIcon className="h-4 w-4 text-cherry md:hidden" filled />
                <span className="font-display text-2xl italic text-cherry">{item.index}.</span>
                <span className="font-mono text-[11px] text-stone">{item.focus}</span>
              </div>

              <div className="col-span-4 mt-2 md:col-span-4 md:mt-0">
                <h3 className="display text-d3 text-charcoal transition-colors duration-200 group-hover:text-cherry">
                  {item.role}
                </h3>
                <p className="mt-1 text-meta font-medium text-cherry/90">{item.org}</p>
              </div>

              <p className="col-span-4 mt-3 max-w-measure text-body text-taupe md:col-span-6 md:mt-0">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Credentials & Honors Ledger */}
        <div className="mt-16">
          <FadeUp className="flex items-baseline justify-between border-b border-hairline-strong pb-4">
            <h3 className="display text-2xl text-charcoal md:text-3xl">
              Credentials &amp; <span className="italic text-cherry">honors</span>
            </h3>
            <span className="font-mono text-xs text-stone">Verified Record</span>
          </FadeUp>

          <StaggerGroup
            step={0.05}
            className="grid grid-cols-1 border-b border-hairline sm:grid-cols-2 lg:grid-cols-3"
          >
            {CREDENTIALS.map((c, idx) => (
              <StaggerItem
                key={c.title}
                className={`border-b border-hairline bg-cream/80 p-6 transition-colors duration-200 hover:bg-cream sm:border-r ${
                  idx % 3 === 2 ? "lg:border-r-0" : ""
                }`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cherry">
                  {c.category}
                </span>
                <h4 className="mt-2 font-display text-xl font-medium leading-snug text-charcoal">
                  {c.title}
                </h4>
                <p className="mt-1.5 text-meta text-stone">{c.issuer}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
