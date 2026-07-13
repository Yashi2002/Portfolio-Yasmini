import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROFILE, MASTHEAD } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { MaskReveal, Rule } from "../ui/Reveal";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

const CHANNELS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "LinkedIn", value: "in/yasmini-gyawali", href: PROFILE.socials.linkedin },
  { label: "GitHub", value: "Yashi2002", href: PROFILE.socials.github },
  { label: "Résumé", value: "PDF, 2026", href: PROFILE.resumeUrl },
];

/**
 * The close. No form — a form asks the visitor to do work, and a recruiter with
 * my email already has everything they need. Just a statement, the address set
 * as large as the page allows, and four ways through.
 */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "0%"]);

  return (
    <section id="contact" ref={ref} className="relative">
      <div className="shell">
        <div className="pt-[clamp(6rem,16vh,12rem)]">
          <Rule />
        </div>

        <motion.div style={{ y }} className="pt-16 md:pt-24">
          <p className="label mb-10 block text-accent">08 — Contact</p>

          <h2 className="display text-d1 text-white">
            <MaskReveal>Have something</MaskReveal>
            <MaskReveal delay={0.08}>
              worth <span className="italic text-accent">building?</span>
            </MaskReveal>
          </h2>

          {/* The email, set at display scale. It's the primary action, so it's
              the largest interactive thing on the page. */}
          <motion.a
            href={`mailto:${PROFILE.email}`}
            data-cursor="Write"
            className="group mt-16 block w-fit"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          >
            <span className="display text-d3 text-muted transition-colors duration-700 ease-editorial group-hover:text-white">
              {PROFILE.email}
            </span>
            <span className="mt-2 block h-px w-0 bg-accent transition-all duration-700 ease-editorial group-hover:w-full" />
          </motion.a>
        </motion.div>

        {/* ── Channels ── */}
        <div className="mt-24 md:mt-32">
          <Rule />
          <div className="grid grid-cols-2 md:grid-cols-4">
            {CHANNELS.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") || c.href.endsWith(".pdf") ? "_blank" : undefined}
                rel="noreferrer"
                className="group border-b border-line py-8 md:border-b-0 md:border-r md:last:border-r-0 md:pr-6 md:[&:not(:first-child)]:pl-6"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.07 }}
              >
                <span className="label block text-faint transition-colors duration-500 group-hover:text-accent">
                  {c.label}
                </span>
                <span className="mt-3 flex items-center gap-2 text-body text-white">
                  {c.value}
                  <span
                    aria-hidden
                    className="inline-block translate-x-0 opacity-0 transition-all duration-500 ease-editorial group-hover:translate-x-1 group-hover:opacity-100"
                  >
                    ↗
                  </span>
                </span>
              </motion.a>
            ))}
          </div>
          <Rule />
        </div>

        {/* ── Colophon ── */}
        <footer className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <p className="label">
            © {new Date().getFullYear()} {PROFILE.name} — {MASTHEAD.location}
          </p>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-faint transition-colors duration-500 hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-faint transition-colors duration-500 hover:text-accent"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>

          <p className="label">Set in Instrument Serif & Inter Tight</p>
        </footer>
      </div>
    </section>
  );
}
