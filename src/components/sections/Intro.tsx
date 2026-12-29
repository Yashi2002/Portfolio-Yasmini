import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE, FIGURES, MASTHEAD, MARQUEE_ITEMS } from "../../lib/data";
import { EASE, EASE_OUT_EXPO } from "../../lib/motion";
import { scrollToId } from "../../hooks/useSmoothScroll";
import { useMagnetic } from "../../hooks/useMagnetic";
import { Monogram } from "../ui/Monogram";
import { PixelMascot } from "../ui/PixelMascot";
import { triggerSpringGust } from "../sakura/windField";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";
import { ImageMaskReveal, MaskReveal, StaggerGroup, StaggerItem } from "../ui/Reveal";

function useKathmanduTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kathmandu",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        return "";
      }
    };
    setTime(format());
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

const MASCOT_SAKURA_LINES = [
  {
    tag: "Under the cherry tree · interactive",
    text: "Brush the 3D blossoms or click here to stir a spring gust — scroll to watch them bloom.",
  },
  {
    tag: "A petal landed on the keyboard",
    text: "Training vision models by morning, shipping TypeScript & Django platforms by afternoon.",
  },
  {
    tag: "hello_sakura.py",
    text: "53,000 Nepali Sign Language frames & multi-tenant production systems — brewed in Kathmandu.",
  },
];

export function Intro() {
  const ktmTime = useKathmanduTime();
  const primaryMag = useMagnetic(0.18);
  const [mascotIdx, setMascotIdx] = useState(0);
  const [blinking, setBlinking] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle GPU-composited parallax layers
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const sealY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const sealRotate = useTransform(scrollYProgress, [0, 1], [0, 16]);

  const handleMascotClick = () => {
    setBlinking(true);
    setTimeout(() => setBlinking(false), 220);
    setMascotIdx((i) => (i + 1) % MASCOT_SAKURA_LINES.length);
    triggerSpringGust(1.55);
  };

  const mascotLine = MASCOT_SAKURA_LINES[mascotIdx];

  return (
    <section ref={heroRef} id="index" className="relative overflow-hidden pt-16">
      <div className="shell relative z-10 pt-6 md:pt-8">
        {/* Editorial Botanical Issue Bar */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-hairline-strong/80 pb-3 font-mono text-[11px] text-stone"
        >
          <div className="flex items-center gap-2.5">
            <SakuraNodeIcon className="h-3.5 w-3.5 text-cherry" filled />
            <span className="font-medium text-charcoal">{MASTHEAD.edition}</span>
            <span className="text-hairline-strong" aria-hidden>/</span>
            <span>{MASTHEAD.discipline}</span>
            <span className="hidden text-hairline-strong sm:inline" aria-hidden>/</span>
            <span className="hidden italic text-cherry-muted sm:inline">Stage I · Early Bloom</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="tabular text-cherry">{MASTHEAD.license}</span>
            <span className="hidden text-hairline-strong sm:inline" aria-hidden>/</span>
            <span className="hidden sm:inline">{MASTHEAD.location}</span>
            {ktmTime && (
              <>
                <span className="hidden text-hairline-strong md:inline" aria-hidden>/</span>
                <span className="hidden tabular md:inline">KTM {ktmTime} NPT</span>
              </>
            )}
          </div>
        </motion.div>

        {/* Monumental Editorial Nameplate */}
        <div className="relative mt-6 md:mt-8">
          <div className="border-b border-hairline pb-4 md:pb-5">
            <h1 className="display text-cover font-light tracking-[-0.032em] text-charcoal">
              <MaskReveal on="mount" delay={0.05} duration={0.75}>
                Yasmini{" "}
                <span className="italic text-cherry">Gyawali</span>
              </MaskReveal>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
              className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cherry">
                Deep Learning × Full-Stack
              </span>
              <span className="text-hairline-strong" aria-hidden>·</span>
              <span className="font-display text-lg italic text-taupe">
                Research &amp; Production Systems
              </span>
            </motion.div>
          </div>

          {/* Main Hero Composition: Editorial Margin + Portrait Plate + Statement & Actions */}
          <div className="grid-editorial relative mt-8 items-start gap-y-10 md:mt-10">
            {/* Left vertical margin annotation (desktop) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
              className="hidden md:col-span-1 md:flex md:flex-col md:items-start md:justify-between md:self-stretch md:pt-2"
            >
              <span className="vertical-label font-mono text-[10px] tracking-[0.18em] text-stone">
                {MASTHEAD.coordinates}
              </span>
              <span className="font-mono text-[10px] text-cherry">§01</span>
            </motion.div>

            {/* Portrait Framed in Botanical Editorial Plate */}
            <div className="col-span-4 md:col-span-5">
              <motion.figure
                style={{ y: reduced ? 0 : portraitY }}
                className="relative mx-auto max-w-[420px] will-change-transform md:mx-0"
              >
                {/* Soft blush offset backing plate */}
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0, x: -6, y: -6 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.28 }}
                  className="absolute -bottom-3 -right-3 inset-0 border border-rose-border bg-blossom-100/80"
                />

                {/* Crisp cream gallery frame */}
                <ImageMaskReveal
                  on="mount"
                  delay={0.14}
                  className="relative border border-hairline-strong bg-cream p-2.5 shadow-editorial"
                >
                  <div data-cursor="PORTRAIT" className="overflow-hidden bg-parchment">
                    <img
                      src="/yasmini.webp"
                      alt="Yasmini Gyawali — Computer Engineer"
                      width={640}
                      height={820}
                      fetchPriority="high"
                      className="aspect-[4/4.85] h-full w-full origin-[34%_24%] scale-[1.36] object-cover object-[38%_20%] contrast-[1.02] saturate-[0.95] transition-transform duration-700 ease-editorial hover:scale-[1.39]"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between px-0.5 text-[11px] text-stone">
                    <span className="font-display text-sm italic text-charcoal">
                      Plate 01 — {PROFILE.name}
                    </span>
                    <span className="font-mono tabular text-cherry-muted">Kathmandu</span>
                  </figcaption>
                </ImageMaskReveal>

                {/* Overlapping Archival YG Monogram Seal */}
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0, scale: 0.84 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: 0.42 }}
                  style={{
                    y: reduced ? 0 : sealY,
                    rotate: reduced ? 0 : sealRotate,
                  }}
                  className="pointer-events-none absolute -right-5 -top-5 z-20 hidden h-20 w-20 items-center justify-center rounded-full border border-cherry/25 bg-cream/95 text-cherry shadow-blossom will-change-transform lg:flex"
                >
                  <Monogram variant="seal" className="h-[74px] w-[74px]" />
                </motion.div>
              </motion.figure>
            </div>

            {/* Right Column: Headline, Verified Intro, Actions & Pixel Mascot under the Tree */}
            <div className="col-span-4 flex flex-col justify-between md:col-span-6 md:pl-4 md:pt-4 lg:pl-8 lg:pr-28 xl:pr-36">
              <div className="relative rounded-sm bg-ivory/75 p-2 backdrop-blur-[1px] md:bg-ivory/65 md:p-3 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
                <p className="display text-[clamp(2rem,3.4vw,3.15rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal">
                  <MaskReveal on="mount" delay={0.18}>
                    Research-driven thinking.
                  </MaskReveal>
                  <MaskReveal on="mount" delay={0.28}>
                    <span className="italic text-cherry">Real-world engineering.</span>
                  </MaskReveal>
                </p>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.42 }}
                  className="mt-6 h-px w-16 origin-left bg-cherry"
                  aria-hidden
                />

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.44 }}
                  className="mt-6 max-w-[54ch] text-lead text-taupe"
                >
                  {PROFILE.intro}
                </motion.p>

                {/* Primary & Secondary Actions */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.52 } },
                  }}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                    }}
                  >
                    <motion.button
                      ref={primaryMag.ref as React.RefObject<HTMLButtonElement>}
                      style={{ x: primaryMag.x, y: primaryMag.y }}
                      onMouseMove={primaryMag.onMouseMove}
                      onMouseLeave={primaryMag.onMouseLeave}
                      onClick={() => scrollToId("work")}
                      data-cursor="EXPLORE"
                      className="group inline-flex h-12 cursor-pointer items-center gap-3 border border-cherry bg-cherry px-6 text-xs font-medium uppercase tracking-[0.12em] text-cream transition-colors duration-200 ease-editorial hover:bg-cherry-dark"
                    >
                      <span>Selected Work</span>
                      <ArrowDownRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </motion.button>
                  </motion.div>

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                    }}
                  >
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex h-12 cursor-pointer items-center gap-2 border border-hairline-strong bg-cream/90 px-5 text-xs font-medium uppercase tracking-[0.12em] text-charcoal transition-colors duration-200 ease-editorial hover:border-cherry hover:text-cherry"
                    >
                      <span>Résumé PDF</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </a>
                  </motion.div>

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                    }}
                  >
                    <button
                      onClick={() => scrollToId("research")}
                      className="cursor-pointer border-b border-rose pb-1 text-sm font-medium text-taupe transition-colors duration-200 hover:border-cherry hover:text-cherry"
                    >
                      KEC Journal feature
                    </button>
                  </motion.div>
                </motion.div>
              </div>

              {/* Pixel-Art Mascot sitting peacefully under the Sakura Tree */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.66 }}
                className="mt-10 border-t border-hairline pt-6"
              >
                <button
                  type="button"
                  onClick={handleMascotClick}
                  data-cursor="PETAL"
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 border border-hairline bg-cream/90 px-4 py-3.5 text-left shadow-subtle transition-colors duration-200 hover:border-rose-border hover:bg-cream"
                >
                  <div className="flex items-center gap-3.5">
                    <motion.div
                      initial={{ scale: 0.72, rotate: -5 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.76 }}
                      className="relative shrink-0"
                    >
                      <PixelMascot
                        className="h-10 w-10 transition-transform duration-200 group-hover:-translate-y-0.5"
                        blinking={blinking}
                        withPetal
                      />
                    </motion.div>
                    <div>
                      <p className="font-mono text-[11px] font-medium text-cherry">
                        {mascotLine.tag}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-taupe">
                        {mascotLine.text}
                      </p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 font-mono text-[10px] tabular text-stone sm:inline">
                    0{mascotIdx + 1}/0{MASCOT_SAKURA_LINES.length}
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Editorial Typography Strip */}
      <div className="marquee-track relative z-10 mt-16 overflow-hidden border-y border-hairline-strong bg-blossom-100/65 py-3.5 md:mt-24">
        <div className="animate-marquee flex w-max items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center">
                  <span className="px-6 font-display text-xl italic tracking-[-0.01em] text-charcoal md:text-2xl">
                    {item}
                  </span>
                  <SakuraNodeIcon className="h-3 w-3 text-cherry/65" filled />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Proof Ledger */}
      <div className="shell relative z-10">
        <StaggerGroup step={0.07} className="grid grid-cols-2 border-b border-hairline md:grid-cols-4">
          {FIGURES.map((f) => (
            <StaggerItem
              key={f.label}
              className="border-b border-hairline py-6 pr-4 odd:border-r md:border-b-0 md:border-r md:px-6 md:py-8 md:first:pl-0 md:last:border-r-0"
            >
              <dl>
                <dd className="font-display text-4xl font-light tabular tracking-tight text-charcoal md:text-[48px]">
                  {f.value}
                  <span className="italic text-cherry">{f.unit}</span>
                </dd>
                <dt className="mt-2 text-meta text-taupe">{f.label}</dt>
              </dl>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
