import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import portrait from "../../assets/yasmini.webp";
import { PROFILE, FIGURES, MASTHEAD } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { MaskReveal, Rule } from "../ui/Reveal";
import { scrollToId } from "../../hooks/useSmoothScroll";

/**
 * The opening. Not a hero: no centred name, no photo-on-the-right. It reads as
 * the first spread of a magazine — a standfirst, a statement set in serif across
 * eight columns, a portrait cropped into a vertical plate that breaks the
 * section's bottom rule, and a masthead of facts down the left.
 */
export function Intro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The portrait drifts slower than the page, and the statement drifts faster.
  // The parallax split is what makes the spread feel like layered paper.
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="index" ref={ref} className="relative">
      <div className="shell">
        {/* Standfirst — sits where a masthead would, above everything. */}
        <motion.div
          className="grid-editorial pt-32 md:pt-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 1.7 }}
        >
          <div className="col-span-4 md:col-span-6">
            <p className="label text-accent">{MASTHEAD.discipline}</p>
          </div>
          <div className="col-span-4 hidden md:col-span-6 md:block">
            <p className="label text-right">{MASTHEAD.location}</p>
          </div>
        </motion.div>

        <div className="grid-editorial relative mt-8 md:mt-12">
          {/* ── The statement. Eight columns, serif, one italic emphasis. ── */}
          <motion.div
            className="col-span-4 md:col-span-8"
            style={{ y: textY, opacity: fade }}
          >
            {/* on="mount": these delays are choreography against the preloader
                lifting, not a scroll reveal. */}
            <h1 className="display text-d1 text-white">
              <MaskReveal on="mount" delay={1.75}>
                Building
              </MaskReveal>
              <MaskReveal on="mount" delay={1.83}>
                <span className="italic text-accent">intelligent</span> systems
              </MaskReveal>
              <MaskReveal on="mount" delay={1.91}>
                for real-world
              </MaskReveal>
              <MaskReveal on="mount" delay={1.99}>
                impact.
              </MaskReveal>
            </h1>

            <motion.p
              className="mt-10 max-w-measure text-lead text-muted md:mt-14"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 2.25 }}
            >
              {PROFILE.intro}
            </motion.p>

            <motion.div
              className="mt-10 flex items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 2.45 }}
            >
              <button
                onClick={() => scrollToId("work")}
                className="group flex items-center gap-3"
                data-cursor="View"
              >
                <span className="font-mono text-label uppercase text-white">Selected Work</span>
                <span className="block h-px w-10 bg-line transition-all duration-700 ease-editorial group-hover:w-16 group-hover:bg-accent" />
              </button>
            </motion.div>
          </motion.div>

          {/* ── The plate. Not an image card: a contact sheet. ── */}
          <motion.figure
            className="col-span-4 mt-16 md:col-span-3 md:col-start-10 md:mt-0"
            style={{ y: portraitY }}
          >
            <Portrait />

            <figcaption className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
              <span className="font-mono text-micro uppercase text-faint">Fig. 01</span>
              <span className="font-mono text-micro uppercase text-faint">
                {MASTHEAD.location}
              </span>
            </figcaption>
          </motion.figure>
        </div>

        {/* ── Masthead of figures. Numbers as typography, not as figure cards. ── */}
        <div className="mt-24 md:mt-36">
          <Rule />
          <motion.dl
            className="grid grid-cols-2 md:grid-cols-4"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {FIGURES.map((f, i) => (
              <motion.div
                key={f.label}
                className="border-b border-line py-7 md:border-b-0 md:border-r md:last:border-r-0 md:pr-6 md:[&:not(:first-child)]:pl-6"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
              >
                <dd className="display text-d3 text-white">
                  {f.value}
                  <span className="text-accent">{f.unit}</span>
                </dd>
                <dt className="label mt-3 block">{f.label}</dt>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

/** A true arch: the top corners round to half the width, the bottom stays square. */
const ARCH = "9999px 9999px 0 0";

/**
 * The portrait, art-directed rather than placed. The image is masked into an
 * arch and sits inside a hairline frame it doesn't quite line up with — the
 * frame is offset up and to the left, the way a misregistered plate sits off
 * its guide in print. That deliberate misalignment is what stops it reading as
 * a rectangle in a slot.
 *
 * It arrives desaturated and resolves to colour on hover, so the image rewards
 * attention instead of demanding it.
 */
function Portrait() {
  return (
    <div className="group relative">
      {/* The registration frame — offset, empty, purely structural. */}
      <motion.div
        aria-hidden
        className="absolute -left-3 -top-3 h-full w-full border border-line transition-[transform] duration-[1200ms] ease-editorial group-hover:translate-x-1.5 group-hover:translate-y-1.5"
        style={{ borderRadius: ARCH }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 2.2 }}
      />

      <motion.div
        className="relative aspect-[3/4.4] w-full overflow-hidden bg-surface"
        style={{ borderRadius: ARCH }}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.5, ease: EASE, delay: 1.9 }}
      >
        <img
          src={portrait}
          alt="Yasmini Gyawali"
          width={640}
          height={853}
          fetchPriority="high"
          className="h-full w-full scale-105 object-cover object-top grayscale contrast-[1.08] transition-[filter,transform] duration-[1400ms] ease-editorial group-hover:scale-100 group-hover:grayscale-0"
        />
        {/* Seats the image into the page rather than letting it float on top. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
      </motion.div>
    </div>
  );
}
