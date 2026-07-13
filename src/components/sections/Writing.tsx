import { motion } from "framer-motion";
import { PUBLICATIONS, TALKS } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { Rule } from "../ui/Reveal";

/**
 * Writing & speaking. Publications are real and rendered; talks come from an
 * array that's currently empty — the block simply doesn't render until it's
 * filled, rather than showing an empty state or invented placeholder entries.
 */
export function Writing() {
  return (
    <section id="writing" className="relative">
      <div className="shell">
        <SectionHead
          index="07"
          label="Writing"
          statement={
            <>
              Published work, and the
              <br />
              <span className="italic text-muted">rooms I've spoken in.</span>
            </>
          }
        />

        <div className="mt-16 md:mt-24">
          <Rule />
          {PUBLICATIONS.map((p, i) => (
            <Entry
              key={p.title}
              index={i + 1}
              kind="Paper"
              title={p.title}
              meta={`${p.venue} · ${p.year}`}
              status={p.status}
              summary={p.summary}
              href={p.href}
            />
          ))}

          {TALKS.map((t, i) => (
            <Entry
              key={t.title}
              index={PUBLICATIONS.length + i + 1}
              kind="Talk"
              title={t.title}
              meta={`${t.venue} · ${t.year}`}
              summary={t.summary}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Entry({
  index,
  kind,
  title,
  meta,
  status,
  summary,
  href,
}: {
  index: number;
  kind: string;
  title: string;
  meta: string;
  status?: string;
  summary: string;
  href?: string;
}) {
  // Only becomes a link once there's something to link to.
  const Tag = href ? motion.a : motion.div;

  return (
    <Tag
      {...(href ? { href, target: "_blank", rel: "noreferrer", "data-cursor": "Read" } : {})}
      className="group grid-editorial block border-b border-line py-10"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="col-span-4 flex items-baseline gap-3 md:col-span-2">
        <span className="font-mono text-micro text-accent">
          {String(index).padStart(2, "0")}
        </span>
        <span className="label">{kind}</span>
      </div>

      <div className="col-span-4 mt-5 md:col-span-7 md:mt-0">
        <h3 className="display text-d3 text-white transition-colors duration-500 ease-editorial group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-4 max-w-measure text-body text-muted">{summary}</p>
      </div>

      <div className="col-span-4 mt-5 flex items-center gap-4 md:col-span-3 md:mt-0 md:flex-col md:items-end md:gap-2">
        <span className="label text-muted">{meta}</span>
        {status && (
          <span className="border border-accent/30 px-2.5 py-1 font-mono text-micro uppercase text-accent">
            {status}
          </span>
        )}
      </div>
    </Tag>
  );
}
