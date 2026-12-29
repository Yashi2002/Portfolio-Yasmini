import { motion } from "framer-motion";
import type { Project } from "../../lib/data";
import { EASE_OUT_EXPO, VIEWPORT } from "../../lib/motion";

export function Plate({
  project,
  className = "",
  dark = false,
  animateReveal = true,
}: {
  project: Project;
  className?: string;
  dark?: boolean;
  animateReveal?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden border ${
        dark
          ? "border-ivory/20 bg-charcoal"
          : "border-hairline-strong bg-parchment"
      } ${className}`}
    >
      {project.image ? (
        <>
          <motion.img
            src={project.image}
            alt={
              project.imageCredit
                ? `Editorial plate illustrating ${project.name}`
                : `Visual from ${project.name}`
            }
            loading="lazy"
            initial={animateReveal ? { scale: 1.07, opacity: 0.9 } : false}
            whileInView={animateReveal ? { scale: 1, opacity: 1 } : undefined}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className={`h-full w-full transition-transform duration-700 ease-editorial will-change-transform group-hover:scale-[1.035] ${
              project.imageFit === "contain"
                ? "bg-paper object-contain p-6 md:p-8"
                : "object-cover"
            }`}
          />

          {project.imageCredit && (
            <span
              className={`absolute bottom-3 left-3 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] backdrop-blur-sm ${
                dark
                  ? "border border-ivory/20 bg-charcoal/80 text-ivory/80"
                  : "border border-ivory/15 bg-charcoal/80 text-ivory"
              }`}
            >
              {project.imageCredit}
            </span>
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-6 md:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-meta text-taupe">{project.discipline}</span>
            <span className="font-mono text-xs tabular text-stone">{project.year}</span>
          </div>
          <p className="display text-d2 text-charcoal/25">{project.name}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="border border-hairline bg-paper px-2 py-0.5 font-mono text-xs text-taupe"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
