import { motion } from "framer-motion";
import type { Project } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";

/**
 * A project's visual. Where a screenshot exists it's used; where one doesn't,
 * we set a typographic plate instead of a grey box. A missing image should read
 * as a design decision, not as an absence — so the fallback is the project's own
 * name, set large in the display serif over the column grid.
 */
export function Plate({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <motion.div
      className={`group relative overflow-hidden border border-line bg-surface ${className}`}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={VIEWPORT}
      transition={{ duration: 1.3, ease: EASE }}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className={`h-full w-full transition-[transform,filter] duration-[1400ms] ease-editorial group-hover:scale-[1.04] ${
            project.imageFit === "contain"
              ? "object-contain p-10 md:p-14"
              : "object-cover grayscale-[0.35] group-hover:grayscale-0"
          }`}
        />
      ) : (
        <TypographicPlate project={project} />
      )}

      {/* Hairline crop marks — a print convention, and the cheapest way to make
          a rectangle feel composed rather than default. */}
      <Corner className="left-3 top-3 border-l border-t" />
      <Corner className="right-3 top-3 border-r border-t" />
      <Corner className="bottom-3 left-3 border-b border-l" />
      <Corner className="bottom-3 right-3 border-b border-r" />
    </motion.div>
  );
}

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-3 w-3 border-white/15 ${className}`} />;
}

function TypographicPlate({ project }: { project: Project }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-8 md:p-10">
      {/* The column grid, surfaced. Ties the plate to the page's underlying structure. */}
      <div aria-hidden className="absolute inset-0 grid grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border-l border-white/[0.03] last:border-r" />
        ))}
      </div>

      <div className="relative flex items-baseline justify-between">
        <span className="font-mono text-micro uppercase text-faint">{project.discipline}</span>
        <span className="font-mono text-micro uppercase text-faint">{project.year}</span>
      </div>

      <p className="relative display text-d2 leading-[0.95] text-white/[0.09] transition-colors duration-1000 ease-editorial group-hover:text-white/[0.16]">
        {project.name}
      </p>

      <div className="relative flex flex-wrap gap-x-4 gap-y-1">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="font-mono text-micro uppercase text-faint">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
