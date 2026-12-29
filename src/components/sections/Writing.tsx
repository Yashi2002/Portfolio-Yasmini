import { PUBLICATIONS, TALKS } from "../../lib/data";
import { SectionHead } from "../ui/SectionHead";
import { BotanicalTwigLine, SakuraNodeIcon } from "../sakura/BotanicalMotifs";
import { FadeUp } from "../ui/Reveal";

export function Writing() {
  return (
    <section id="writing" className="relative">
      <div className="shell">
        <SectionHead
          index="07"
          title="Writing"
          statement={
            <>
              Published academic work &amp;{" "}
              <span className="italic text-cherry">editorial journal</span>.
            </>
          }
          note="Research monographs, technical reflections, and notes from the intersection of computer vision and production engineering."
        />

        <div className="relative mt-14 border-y border-hairline-strong bg-cream/80 px-5 md:px-8">
          {/* Delicate botanical journal header ornament */}
          <div className="flex items-center justify-between border-b border-hairline py-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cherry-muted">
              <SakuraNodeIcon className="h-3.5 w-3.5 text-cherry" filled />
              <span>Journal Archive · Kathmandu</span>
            </div>
            <BotanicalTwigLine className="hidden h-9 w-auto text-cherry-muted/45 sm:block" />
          </div>

          {PUBLICATIONS.map((p) => (
            <FadeUp key={p.title}>
              <Entry
                kind="Journal Paper"
                title={p.title}
                venue={p.venue}
                year={p.year}
                status={p.status}
                summary={p.summary}
                href={p.href}
              />
            </FadeUp>
          ))}

          {TALKS.map((t) => (
            <FadeUp key={t.title}>
              <Entry
                kind="Talk"
                title={t.title}
                venue={t.venue}
                year={t.year}
                summary={t.summary}
              />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Entry({
  kind,
  title,
  venue,
  year,
  status,
  summary,
  href,
}: {
  kind: string;
  title: string;
  venue: string;
  year: string;
  status?: string;
  summary: string;
  href?: string;
}) {
  const content = (
    <article className="group grid-editorial border-b border-hairline py-10 last:border-b-0 transition-colors duration-200 hover:bg-blossom-100/35 md:px-2">
      <div className="col-span-4 md:col-span-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cherry">
          {kind}
        </span>
        {status && (
          <p className="mt-2 inline-block border border-rose-border bg-blossom-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-cherry">
            {status}
          </p>
        )}
      </div>

      <div className="col-span-4 mt-3 md:col-span-7 md:mt-0">
        <h3
          className={`display text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.14] text-charcoal ${
            href ? "transition-colors duration-200 group-hover:text-cherry" : ""
          }`}
        >
          {title}
        </h3>
        <p className="mt-4 max-w-measure text-body text-taupe">{summary}</p>
      </div>

      <div className="col-span-4 mt-4 flex items-baseline gap-2 md:col-span-3 md:mt-0 md:flex-col md:items-end md:text-right">
        <span className="font-display text-xl italic text-charcoal">{venue}</span>
        <span className="font-mono text-xs tabular text-stone">{year}</span>
      </div>
    </article>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="block cursor-pointer">
        {content}
      </a>
    );
  }

  return content;
}
