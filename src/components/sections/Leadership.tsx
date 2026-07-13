import { useState } from "react";
import { motion } from "framer-motion";
import { LEADERSHIP, CREDENTIALS } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { FadeUp, Rule } from "../ui/Reveal";

export function Leadership() {
  // Hovering one row dims the rest. Focus by subtraction — nothing glows, the
  // others simply recede.
  const [focus, setFocus] = useState<number | null>(null);

  return (
    <section id="leadership" className="relative">
      <div className="shell">
        <SectionHead
          index="04"
          label="Leadership"
          statement={
            <>
              I build teams and rooms,
              <br />
              <span className="italic text-muted">not only systems.</span>
            </>
          }
          note="Board work, mentorship programmes, and campus operations — most of it aimed at getting more women into engineering and keeping them there."
        />

        <div
          className="mt-16 md:mt-24"
          onMouseLeave={() => setFocus(null)}
        >
          <Rule />
          {LEADERSHIP.map((item, i) => (
            <motion.div
              key={item.role + item.org}
              className="border-b border-line"
              onMouseEnter={() => setFocus(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}
            >
              <motion.div
                className="grid-editorial py-9"
                animate={{ opacity: focus === null || focus === i ? 1 : 0.32 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="col-span-4 flex items-baseline gap-3 md:col-span-1">
                  <span className="font-mono text-micro text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="col-span-4 mt-3 md:col-span-5 md:mt-0">
                  <h3 className="display text-d3 text-white">{item.role}</h3>
                  <p className="label mt-2 block text-muted">{item.org}</p>
                </div>

                <p className="col-span-4 mt-4 max-w-measure text-body text-muted md:col-span-6 md:mt-0">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Credentials sit here rather than in their own section — they're
            evidence for this argument, not a separate one. */}
        <div className="mt-20 md:mt-28">
          <FadeUp className="label mb-8 block text-muted">Credentials</FadeUp>
          <div className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
            {CREDENTIALS.map((c, i) => (
              <motion.div
                key={c.title}
                className="group bg-ink p-6 transition-colors duration-700 ease-editorial hover:bg-surface"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
              >
                <span className="block h-1 w-1 bg-accent transition-transform duration-500 ease-editorial group-hover:scale-[2.5]" />
                <h4 className="mt-6 text-body leading-snug text-white">{c.title}</h4>
                <p className="label mt-2 block">{c.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
