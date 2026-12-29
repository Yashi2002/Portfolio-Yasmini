import { useState } from "react";
import { motion } from "framer-motion";
import { RESEARCH } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { BotanicalTwigLine, SakuraNodeIcon } from "../sakura/BotanicalMotifs";
import { FadeUp, ShowcaseReveal, StaggerGroup, StaggerItem, WordReveal } from "../ui/Reveal";

export function Research() {
  const [activeStage, setActiveStage] = useState<string>(RESEARCH.pipeline[2].stage);

  return (
    <section id="research" className="relative">
      <div className="shell">
        <SectionHead
          index="03"
          title="Research"
          bloomStage="Stage III · Mid-Bloom"
          statement={
            <>
              Peer-reviewed computer vision for{" "}
              <span className="italic text-cherry">low-resource language inclusion</span>.
            </>
          }
          note="An academic feature examining Vision Transformer and CNN performance on static Nepali Sign Language detection and spelling."
        />

        {/* Formal Scientific Editorial Monograph with Delicate Botanical Line Illustrations */}
        <ShowcaseReveal className="relative mt-14 overflow-hidden border border-hairline-strong bg-cream shadow-subtle md:mt-16">
          <article className="relative">
            {/* Journal Header Masthead */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-strong bg-blossom-100/65 px-6 py-3.5 font-mono text-[11px] md:px-10">
              <div className="flex items-center gap-2.5">
                <SakuraNodeIcon className="h-3.5 w-3.5 text-cherry" filled />
                <span className="font-medium uppercase tracking-[0.12em] text-cherry">
                  {RESEARCH.status} · {RESEARCH.venue}
                </span>
              </div>
              <span className="tabular text-stone">
                {RESEARCH.year} · 53,000 Images · 59 Classes
              </span>
            </div>

            <div className="relative p-6 md:p-10 lg:p-12">
              {/* Subtle botanical line-art illustration in the upper-right margin */}
              <BotanicalTwigLine
                className="pointer-events-none absolute right-4 top-4 hidden w-44 text-cherry-muted/45 lg:block"
              />

              <div className="grid-editorial relative z-10 items-start gap-y-8">
                {/* Left Marginalia Column */}
                <FadeUp
                  delay={0.08}
                  className="col-span-4 border-b border-hairline pb-6 md:col-span-3 md:border-b-0 md:border-r md:pb-0 md:pr-6"
                >
                  <aside>
                    <dl className="space-y-5">
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                          Journal Venue
                        </dt>
                        <dd className="mt-1 font-display text-xl text-charcoal">{RESEARCH.venue}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                          Publication Status
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-cherry">{RESEARCH.status}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                          Year
                        </dt>
                        <dd className="mt-1 font-mono text-xs tabular text-charcoal">
                          {RESEARCH.year}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                          Class Taxonomy
                        </dt>
                        <dd className="mt-1 font-mono text-xs tabular text-taupe">
                          36 consonants · 23 words
                        </dd>
                      </div>
                      <div className="border-t border-hairline pt-4">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                          Research Interests
                        </dt>
                        <dd className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs leading-relaxed text-taupe">
                          {RESEARCH.interests.join(" · ")}
                        </dd>
                      </div>
                    </dl>
                  </aside>
                </FadeUp>

                {/* Paper Title, Drop-cap Abstract & Verified Results */}
                <div className="col-span-4 md:col-span-9 md:pl-4">
                  <h3 className="display max-w-[24ch] text-[clamp(1.9rem,3.5vw,3rem)] font-light leading-[1.06] text-charcoal">
                    <WordReveal text={RESEARCH.title} staggerStep={0.035} />
                  </h3>

                  <FadeUp delay={0.14}>
                    <p className="editorial-dropcap mt-6 max-w-measure text-lead text-taupe">
                      {RESEARCH.abstract}
                    </p>
                  </FadeUp>

                  {/* Verified Findings Ledger */}
                  <StaggerGroup
                    step={0.08}
                    className="mt-10 grid grid-cols-1 border border-hairline sm:grid-cols-3"
                  >
                    {RESEARCH.findings.map((f) => (
                      <StaggerItem
                        key={f.label}
                        className="border-b border-hairline bg-blossom-50/70 p-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
                      >
                        <dl>
                          <dd className="font-display text-4xl font-light tabular text-cherry md:text-5xl">
                            {f.value}
                          </dd>
                          <dt className="mt-2 text-sm font-semibold text-charcoal">{f.label}</dt>
                          <p className="mt-1 text-xs text-stone">{f.note}</p>
                        </dl>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              </div>

              {/* Interactive 5-Stage Recognition Pipeline */}
              <div className="mt-12 border-t border-hairline-strong pt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cherry">
                      System Architecture
                    </span>
                    <h4 className="mt-1 font-display text-2xl text-charcoal md:text-3xl">
                      Five-stage pipeline from capture to speech
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-stone">
                    Select a stage to inspect
                  </span>
                </div>

                <ol className="mt-8 grid grid-cols-1 border border-hairline md:grid-cols-5">
                  {RESEARCH.pipeline.map((s, idx) => {
                    const selected = activeStage === s.stage;
                    return (
                      <motion.li
                        key={s.stage}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT}
                        transition={{ duration: 0.45, ease: EASE, delay: idx * 0.06 }}
                        onMouseEnter={() => setActiveStage(s.stage)}
                        onClick={() => setActiveStage(s.stage)}
                        className={`cursor-pointer border-b border-hairline p-5 transition-colors duration-200 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 ${
                          selected ? "bg-cherry text-cream" : "bg-cream hover:bg-blossom-100/55"
                        }`}
                      >
                        <div className="flex items-baseline justify-between">
                          <span
                            className={`font-mono text-xs tabular ${
                              selected ? "text-blossom-200" : "text-cherry"
                            }`}
                          >
                            {s.stage}
                          </span>
                          <span
                            className={`font-mono text-[10px] ${
                              selected ? "text-ivory/75" : "text-stone"
                            }`}
                          >
                            {s.spec}
                          </span>
                        </div>
                        <h5
                          className={`mt-4 display text-2xl ${
                            selected ? "italic text-cream" : "text-charcoal"
                          }`}
                        >
                          {s.name}
                        </h5>
                        <p
                          className={`mt-2.5 text-xs leading-relaxed ${
                            selected ? "text-ivory/85" : "text-taupe"
                          }`}
                        >
                          {s.detail}
                        </p>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </article>
        </ShowcaseReveal>
      </div>
    </section>
  );
}
