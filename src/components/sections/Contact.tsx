import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE, MASTHEAD } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { useMagnetic } from "../../hooks/useMagnetic";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { Monogram } from "../ui/Monogram";
import { PixelMascot } from "../ui/PixelMascot";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";
import { FadeUp, MaskReveal, SlideLabel, StaggerGroup, StaggerItem } from "../ui/Reveal";

const CHANNELS = [
  { label: "Direct Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "LinkedIn", value: "in/yasmini-gyawali", href: PROFILE.socials.linkedin },
  { label: "GitHub", value: "github.com/Yashi2002", href: PROFILE.socials.github },
  { label: "Curriculum Vitae", value: "Download PDF · 2026", href: PROFILE.resumeUrl },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [mascotWave, setMascotWave] = useState(false);
  const ctaMag = useMagnetic(0.18);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const sealRotate = useTransform(scrollYProgress, [0, 1], [-18, 12]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative mt-24 overflow-hidden bg-plum-deep text-ivory md:mt-32"
    >
      <div className="shell relative z-10 pt-20 md:pt-28">
        <SlideLabel className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-5 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-2.5 text-blossom-300">
            <SakuraNodeIcon className="h-3.5 w-3.5" filled />
            <span>§08</span>
            <span className="text-ivory/30">/</span>
            <span className="uppercase tracking-[0.14em]">Stage V · Full Bloom (Mankai)</span>
            <span className="hidden text-ivory/30 sm:inline">/</span>
            <span className="hidden text-ivory/75 sm:inline">
              {MASTHEAD.location} · {MASTHEAD.license}
            </span>
          </div>
        </SlideLabel>

        <div className="grid-editorial mt-12 items-end gap-y-10 md:mt-16">
          <div className="col-span-4 md:col-span-9">
            <h2 className="display text-[clamp(2.65rem,6.2vw,5.6rem)] font-light leading-[0.95] tracking-[-0.028em] text-ivory">
              <MaskReveal delay={0.04}>Let&apos;s grow something</MaskReveal>
              <MaskReveal delay={0.14}>
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.28 }}
                  className="inline-block italic text-blossom-300"
                >
                  meaningful
                </motion.span>{" "}
                together.
              </MaskReveal>
            </h2>

            <FadeUp delay={0.18}>
              <p className="mt-6 max-w-measure text-lead text-ivory/80">
                Open to software engineering roles, deep learning research collaborations, and
                thoughtful production systems.
              </p>
            </FadeUp>

            <FadeUp delay={0.24} className="mt-10 flex flex-wrap items-center gap-4">
              <motion.a
                ref={ctaMag.ref as React.RefObject<HTMLAnchorElement>}
                style={{ x: ctaMag.x, y: ctaMag.y }}
                onMouseMove={ctaMag.onMouseMove}
                onMouseLeave={ctaMag.onMouseLeave}
                href={`mailto:${PROFILE.email}`}
                data-cursor="SAY HI"
                className="group inline-flex h-12 cursor-pointer items-center gap-3 border border-cream bg-cream px-6 text-xs font-medium uppercase tracking-[0.12em] text-plum-deep transition-colors duration-200 ease-editorial hover:border-blossom-200 hover:bg-blossom-200"
              >
                <span>Write an Email</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </motion.a>

              <button
                onClick={copyEmail}
                data-cursor="COPY"
                className="inline-flex h-12 cursor-pointer items-center gap-2.5 border border-ivory/25 bg-ivory/5 px-5 text-xs font-medium text-ivory transition-colors duration-200 ease-editorial hover:border-blossom-300 hover:bg-ivory/10"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-blossom-300" strokeWidth={1.75} aria-hidden />
                    <span className="font-mono">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ivory/65" strokeWidth={1.5} aria-hidden />
                    <span className="font-mono">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </FadeUp>
          </div>

          <div className="hidden md:col-span-3 md:flex md:justify-end">
            <motion.div
              style={{ rotate: reduced ? 0 : sealRotate }}
              className="will-change-transform"
            >
              <Monogram variant="seal" className="h-28 w-28 text-blossom-300/55" />
            </motion.div>
          </div>
        </div>

        {/* 4-Column Hairline Directory (2x2 on tablet so emails/handles never wrap mid-word) */}
        <div className="mt-16 border-y border-ivory/15">
          <StaggerGroup step={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map((c, idx) => (
              <StaggerItem
                key={c.label}
                className={`border-b border-ivory/15 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                  idx >= 2 ? "sm:border-b-0" : ""
                }`}
              >
                <a
                  href={c.href}
                  target={c.href.startsWith("http") || c.href.endsWith(".pdf") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group block cursor-pointer py-6 transition-colors duration-200 hover:bg-ivory/[0.04] sm:px-6 sm:odd:pl-0 lg:px-6 lg:first:pl-0"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-blossom-300/90 transition-colors duration-200 group-hover:text-blossom-200">
                    {c.label}
                  </span>
                  <span className="mt-2 block break-words text-sm font-medium text-ivory lg:text-body">
                    {c.value}
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Colophon Footer with Pixel Mascot resting under the full-bloom tree */}
        <footer className="flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <button
            type="button"
            onClick={() => setMascotWave((w) => !w)}
            className="group flex cursor-pointer items-center gap-3.5 text-left"
          >
            <div className="border border-blossom-300/30 bg-ivory/10 p-1.5 transition-colors duration-200 group-hover:border-blossom-300">
              <PixelMascot className="h-8 w-8 shrink-0" blinking={mascotWave} withPetal />
            </div>
            <div>
              <p className="font-display text-base italic text-ivory">
                {PROFILE.name} — {MASTHEAD.discipline}
              </p>
              <p className="font-mono text-[11px] text-ivory/60">
                {mascotWave
                  ? "Thanks for visiting the sakura garden — hope to hear from you."
                  : `© ${new Date().getFullYear()} · Engineered in ${MASTHEAD.location}`}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-ivory/15 text-ivory/75 transition-colors duration-200 hover:border-blossom-300 hover:text-blossom-200"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-ivory/15 text-ivory/75 transition-colors duration-200 hover:border-blossom-300 hover:text-blossom-200"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
