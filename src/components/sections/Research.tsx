import { motion } from "framer-motion";
import { RESEARCH } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { MaskReveal, FadeUp, Rule } from "../ui/Reveal";

export function Research() {
  return (
    <section id="research" className="relative">
      <div className="shell">
        <SectionHead index="03" label="Research" />

        {/* ── The paper ── */}
        <div className="grid-editorial mt-16 md:mt-24">
          <div className="col-span-4 md:col-span-3">
            <FadeUp className="flex flex-col gap-3">
              <span className="inline-flex w-fit items-center gap-2 border border-accent/30 px-3 py-1.5">
                <span className="h-1 w-1 animate-pulse bg-accent" />
                <span className="font-mono text-micro uppercase text-accent">
                  {RESEARCH.status}
                </span>
              </span>
              <span className="label text-muted">{RESEARCH.venue}</span>
              <span className="label">{RESEARCH.year}</span>
            </FadeUp>
          </div>

          <div className="col-span-4 md:col-span-9">
            <h3 className="display text-d2 text-white">
              <MaskReveal>Nepali Sign Language</MaskReveal>
              <MaskReveal delay={0.08}>
                <span className="italic">detection</span> & spelling,
              </MaskReveal>
              <MaskReveal delay={0.16}>using deep learning.</MaskReveal>
            </h3>

            <FadeUp delay={0.2} className="mt-10 max-w-measure text-lead text-muted">
              {RESEARCH.abstract}
            </FadeUp>
          </div>
        </div>

        {/* ── Findings. Set as figures, not as cards. ── */}
        <div className="mt-24 md:mt-32">
          <Rule />
          <div className="grid grid-cols-1 md:grid-cols-3">
            {RESEARCH.findings.map((f, i) => (
              <motion.div
                key={f.label}
                className="border-b border-line py-10 md:border-b-0 md:border-r md:last:border-r-0 md:pr-8 md:[&:not(:first-child)]:pl-8"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
              >
                <p className="display text-d2 text-white">{f.value}</p>
                <p className="mt-4 text-body text-white">{f.label}</p>
                <p className="label mt-2 block">{f.note}</p>
              </motion.div>
            ))}
          </div>
          <Rule />
        </div>

        {/* ── The pipeline, drawn in type ── */}
        <Pipeline />
      </div>
    </section>
  );
}

/**
 * The architecture, as a typographic diagram. No boxes-and-arrows graphic — the
 * stages are set as a row of numbered entries on a hairline that draws itself
 * across as you arrive. On narrow screens the same hairline runs vertically.
 */
function Pipeline() {
  return (
    <div className="pt-24 md:pt-32">
      <FadeUp className="label mb-12 block text-muted">Architecture — capture to speech</FadeUp>

      <div className="relative">
        {/* The connecting rail. Horizontal on desktop, vertical on mobile. */}
        <motion.div
          className="absolute left-[3px] top-0 hidden h-full w-px origin-top bg-line md:block md:left-0 md:top-[3px] md:h-px md:w-full md:origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.6, ease: EASE }}
        />

        <ol className="grid grid-cols-1 gap-y-10 md:grid-cols-5 md:gap-x-6">
          {RESEARCH.pipeline.map((s, i) => (
            <motion.li
              key={s.stage}
              className="relative pl-6 md:pl-0 md:pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.12 }}
            >
              {/* The node on the rail. */}
              <motion.span
                className="absolute left-0 top-1.5 block h-[7px] w-[7px] bg-accent md:top-0"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.5, ease: EASE, delay: 0.35 + i * 0.12 }}
              />
              <p className="font-mono text-micro text-faint">{s.stage}</p>
              <h4 className="mt-2 display text-d3 text-white">{s.name}</h4>
              <p className="mt-3 text-body text-muted md:pr-4">{s.detail}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
