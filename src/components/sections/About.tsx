import { Quote } from "lucide-react";
import { JOURNEY } from "../../lib/data";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { motion } from "framer-motion";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-14 md:grid-cols-5 md:gap-16">
        {/* Story */}
        <div className="md:col-span-2">
          <Reveal>
            <p className="label mb-4 text-violet-light">About</p>
            <h2 className="font-sans text-headline font-semibold tracking-tight text-white">
              Engineering <span className="text-gradient">Intelligence</span>.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 space-y-5 text-base leading-relaxed text-muted">
            <p>
              I'm a Computer Engineering graduate working at the intersection of robust software
              engineering and applied machine learning. I don't just build applications — I
              engineer intelligent systems that bridge the gap between data and human utility.
            </p>
            <p>
              My work spans AI research, full-stack development, and a deep commitment to
              accessibility — from a published deep-learning study on Nepali Sign Language to
              production web and mobile products. Alongside building, I teach and mentor, and I've
              led teams and communities through Women Leaders in Technology and Locus.
            </p>
            <p>
              Whether researching Vision Transformers or shipping a polished interface, I'm driven
              by the same thing: a love for building products that solve real problems for real
              people.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="group relative mt-10 overflow-hidden rounded-2xl glass p-7">
              <div className="absolute inset-0 shimmer-bg opacity-0 transition-opacity duration-500 group-hover:animate-shimmer group-hover:opacity-100" />
              <Quote className="mb-3 h-6 w-6 text-cyan-light" />
              <p className="relative text-base italic leading-relaxed text-white/90">
                "Complexity is a challenge to be simplified, not an obstacle to be avoided. Every
                line of code should serve a purpose beyond execution."
              </p>
            </div>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="md:col-span-3">
          <Reveal delay={0.15} className="relative pl-10">
            <div className="absolute left-[7px] top-2 bottom-2 w-px timeline-rail opacity-60" />
            <div className="space-y-10">
              {JOURNEY.map((item, i) => (
                <motion.div
                  key={`${item.year}-${item.title}`}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                  className="relative"
                >
                  <span className="absolute -left-[37px] top-1 flex h-4 w-4 items-center justify-center">
                    <span className="absolute h-4 w-4 rounded-full bg-violet/30" />
                    <span className="h-2.5 w-2.5 rounded-full bg-violet ring-4 ring-background animate-pulse-ring" />
                  </span>
                  <span className="label mb-2 block text-violet-light">{item.year}</span>
                  <h3 className="mb-1.5 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
