import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, Plus, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "../../lib/data";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { GithubIcon } from "../ui/BrandIcons";
import { cn } from "../../lib/utils";

const LINK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  GitHub: GithubIcon,
  "Live Demo": ExternalLink,
  "Live Site": ExternalLink,
  Demo: ExternalLink,
  "Case Study": FileText,
  Research: FileText,
};

function ProjectVisual({ index }: { index: number }) {
  // deterministic decorative gradient header per project
  const palettes = [
    "from-violet/40 via-violet/10 to-cyan/20",
    "from-cyan/30 via-background to-violet/30",
    "from-violet/30 via-background to-cyan/20",
    "from-cyan/25 via-violet/20 to-background",
  ];
  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-gradient-to-br",
        palettes[index % palettes.length]
      )}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute bottom-4 right-4 font-mono text-5xl font-bold text-white/10">
        0{index + 1}
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="label mb-1.5 text-[10px] text-violet-light">{label}</p>
      <p className="text-sm leading-relaxed text-muted">{value}</p>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index % 2 === 0 ? 0 : 0.12}>
      <motion.article
        layout
        className="group overflow-hidden rounded-2xl glass transition-colors duration-300 hover:border-white/20"
      >
        <div className="relative overflow-hidden">
          <div className="transition-transform duration-500 group-hover:scale-[1.03]">
            <ProjectVisual index={index} />
          </div>
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full glass-strong px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/80"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-7">
          <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-violet-light">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.tagline}</p>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <DetailRow label="Overview" value={project.overview} />
                  </div>
                  <DetailRow label="Problem" value={project.problem} />
                  <DetailRow label="Solution" value={project.solution} />
                  <DetailRow label="My Role" value={project.role} />
                  <DetailRow label="Challenges" value={project.challenges} />
                  <div className="sm:col-span-2">
                    <DetailRow label="Results" value={project.results} />
                  </div>
                  <div className="sm:col-span-2">
                    <p className="label mb-2 text-[10px] text-violet-light">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-violet-light"
            >
              <Plus
                className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-45")}
              />
              {open ? "Hide details" : "Case study"}
            </button>
            {project.links.map((link) => {
              const Icon = LINK_ICONS[link.label] ?? ArrowUpRight;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-light transition-colors hover:text-white"
                >
                  {link.label}
                  <Icon className="h-3.5 w-3.5" />
                </a>
              );
            })}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" className="bg-surface-low/40">
      <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Featured <span className="text-gradient">Projects</span>.
            </>
          }
          description="A showcase of engineering precision and research impact — expand any project for the full case study."
        />
        <p className="label hidden md:block">0{PROJECTS.length} Featured Works</p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
