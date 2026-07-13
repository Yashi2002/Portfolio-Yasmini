import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { PROJECTS, type Project } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { MaskReveal, FadeUp, Rule } from "../ui/Reveal";
import { Action } from "../ui/Action";
import { Plate } from "../ui/Plate";

const featured = PROJECTS.filter((p) => p.featured);
const rest = PROJECTS.filter((p) => !p.featured);

export function Work() {
  return (
    <section id="work" className="relative">
      <div className="shell">
        <SectionHead
          index="02"
          label="Selected Work"
          statement={
            <>
              Four projects, told properly.
              <br />
              The rest are <span className="italic text-muted">indexed below.</span>
            </>
          }
        />

        {featured.map((project, i) => (
          <CaseStudy key={project.name} project={project} number={i + 1} flip={i % 2 === 1} />
        ))}

        <Index projects={rest} />
      </div>
    </section>
  );
}

/**
 * A case-study spread. The visual pins while the narrative scrolls past it —
 * the reader holds the artefact in view for the whole argument, which is what
 * an Apple product page does and what a grid of cards can never do.
 *
 * Sides alternate down the page so the eye never settles into a template.
 */
function CaseStudy({
  project,
  number,
  flip,
}: {
  project: Project;
  number: number;
  flip: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // A slow drift on the pinned plate. Enough to feel alive, not enough to notice.
  const plateY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <article ref={ref} className="pt-[clamp(6rem,14vh,11rem)]">
      {/* ── Title block ── */}
      <div className="grid-editorial items-end">
        <div className="col-span-4 md:col-span-3">
          <FadeUp className="flex items-baseline gap-3">
            <span className="font-mono text-label text-accent">
              {String(number).padStart(2, "0")}
            </span>
            <span className="label">{project.year}</span>
          </FadeUp>
          <FadeUp delay={0.06} className="label mt-3 block text-muted">
            {project.discipline}
          </FadeUp>
        </div>

        <h3 className="col-span-4 mt-6 display text-d2 text-white md:col-span-9 md:mt-0">
          <MaskReveal>{project.name}</MaskReveal>
        </h3>
      </div>

      <FadeUp delay={0.1} className="mt-8">
        <Rule />
      </FadeUp>

      {/* ── The spread ── */}
      <div className="grid-editorial mt-12 md:mt-16">
        <motion.div
          className={`col-span-4 md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : "md:col-start-1"}`}
          style={{ y: plateY }}
        >
          {/* Sticky offset clears the fixed top rail. */}
          <div className="md:sticky md:top-24">
            <Plate project={project} className="aspect-[4/3]" />
            <p className="mt-4 font-mono text-micro uppercase text-faint">
              Fig. {String(number + 1).padStart(2, "0")} — {project.tagline}
            </p>
          </div>
        </motion.div>

        <div
          className={`col-span-4 mt-14 md:col-span-5 md:mt-0 ${
            flip ? "md:order-1 md:col-start-1" : "md:col-start-8"
          }`}
        >
          <Passage label="Problem" body={project.problem} />
          <Passage label="Approach" body={project.approach} />
          <Passage label="Impact" body={project.impact} />
          <Passage label="Role" body={project.role} />

          {project.metrics.length > 0 && (
            <motion.dl
              className="mt-14 grid grid-cols-2 gap-px border border-line bg-line"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
            >
              {project.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  /* An odd count would otherwise leave the final cell empty,
                     exposing the grid's gap colour as a dead grey box. The last
                     one spans the row instead. */
                  className={`bg-ink px-5 py-6 ${
                    project.metrics.length % 2 === 1 && i === project.metrics.length - 1
                      ? "col-span-2"
                      : ""
                  }`}
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
                >
                  <dd className="display text-d3 text-accent">{m.value}</dd>
                  <dt className="label mt-2 block">{m.label}</dt>
                </motion.div>
              ))}
            </motion.dl>
          )}

          <FadeUp className="mt-10 flex flex-wrap gap-x-5 gap-y-2">
            {project.tech.map((t) => (
              <span key={t} className="font-mono text-micro uppercase text-faint">
                {t}
              </span>
            ))}
          </FadeUp>

          {project.links.length > 0 && (
            <FadeUp delay={0.08} className="mt-10 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <Action key={l.label} href={l.href} external={l.href.startsWith("http")}>
                  {l.label}
                </Action>
              ))}
            </FadeUp>
          )}
        </div>
      </div>
    </article>
  );
}

/** A labelled passage: mono label in the margin, serif-adjacent body beneath. */
function Passage({ label, body }: { label: string; body: string }) {
  return (
    <FadeUp className="border-t border-line-soft py-7 first:border-t-0 first:pt-0">
      <p className="label mb-3 block text-accent">{label}</p>
      <p className="max-w-measure text-body text-muted">{body}</p>
    </FadeUp>
  );
}

/* ────────────────────────── The index ────────────────────────── */

/**
 * The catalogue. Everything that isn't a featured spread lives here as a row in
 * a table of contents — a form that scales to any number of projects without
 * degrading into a wall of cards. Hovering a row lifts a preview under the
 * cursor; clicking one opens it in place.
 */
function Index({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  return (
    <div className="pt-[clamp(6rem,14vh,11rem)]">
      <div className="grid-editorial items-baseline">
        <div className="col-span-4 md:col-span-3">
          <FadeUp className="label text-muted">Index</FadeUp>
        </div>
        <div className="col-span-4 md:col-span-9">
          <FadeUp className="label text-faint">
            {projects.length} further projects — click to open
          </FadeUp>
        </div>
      </div>

      <div
        className="mt-8"
        onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
        onMouseLeave={() => setHovered(null)}
      >
        <Rule />
        {projects.map((project, i) => (
          <IndexRow
            key={project.name}
            project={project}
            number={featured.length + i + 1}
            open={open === project.name}
            onToggle={() => setOpen(open === project.name ? null : project.name)}
            onHover={setHovered}
          />
        ))}
      </div>

      {/* The preview follows the pointer, offset so it never sits under it. */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="pointer-events-none fixed z-40 hidden w-72 lg:block"
            style={{ left: cursor.x + 32, top: cursor.y - 110 }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <Plate project={hovered} className="aspect-[4/3]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function IndexRow({
  project,
  number,
  open,
  onToggle,
  onHover,
}: {
  project: Project;
  number: number;
  open: boolean;
  onToggle: () => void;
  onHover: (p: Project | null) => void;
}) {
  return (
    <div className="border-b border-line">
      <motion.button
        onClick={onToggle}
        onMouseEnter={() => onHover(project)}
        onMouseLeave={() => onHover(null)}
        aria-expanded={open}
        className="group grid w-full grid-cols-4 items-center gap-x-4 py-6 text-left md:grid-cols-12 md:gap-x-6"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span className="col-span-1 font-mono text-micro text-faint transition-colors duration-500 group-hover:text-accent">
          {String(number).padStart(2, "0")}
        </span>

        {/* The name slides right on hover — a single, restrained tell. */}
        <span className="col-span-3 display text-d3 text-white transition-transform duration-700 ease-editorial group-hover:translate-x-2 md:col-span-6">
          {project.name}
        </span>

        <span className="col-span-4 hidden font-mono text-micro uppercase text-faint md:col-span-3 md:block">
          {project.discipline}
        </span>

        <span className="col-span-4 hidden justify-self-end font-mono text-micro text-faint md:col-span-2 md:block">
          {project.year}
        </span>

        <span
          aria-hidden
          className={`col-span-4 justify-self-end font-mono text-label text-faint transition-all duration-500 ease-editorial group-hover:text-accent md:hidden ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid-editorial pb-12 pt-2">
              <div className="col-span-4 md:col-span-5 md:col-start-2">
                <Passage label="Problem" body={project.problem} />
                <Passage label="Approach" body={project.approach} />
                <Passage label="Impact" body={project.impact} />
              </div>

              <div className="col-span-4 md:col-span-4 md:col-start-8">
                <Plate project={project} className="aspect-[4/3]" />

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-micro uppercase text-faint">
                      {t}
                    </span>
                  ))}
                </div>

                {project.links.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((l) => (
                      <Action key={l.label} href={l.href} external={l.href.startsWith("http")}>
                        {l.label}
                      </Action>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
