import { BrainCircuit, MonitorSmartphone, Server, Database, Wrench } from "lucide-react";
import { SKILLS, type SkillCategory } from "../../lib/data";
import { Section, SectionHeading } from "../ui/Section";
import { StaggerGroup, StaggerItem } from "../ui/Reveal";
import { cn } from "../../lib/utils";

const ICONS = {
  ai: BrainCircuit,
  frontend: MonitorSmartphone,
  backend: Server,
  database: Database,
  tools: Wrench,
} as const;

function SkillCard({ category }: { category: SkillCategory }) {
  const Icon = ICONS[category.icon];
  const accent = category.accent === "violet" ? "text-violet-light" : "text-cyan-light";
  const bg = category.accent === "violet" ? "bg-violet/12" : "bg-cyan/12";

  return (
    <StaggerItem className="h-full">
      <div className="group h-full rounded-2xl glass p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
        <div className={cn("mb-6 flex h-12 w-12 items-center justify-center rounded-xl", bg, accent)}>
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-5 text-lg font-semibold text-white">{category.title}</h3>
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-muted transition-colors group-hover:border-white/10 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </StaggerItem>
  );
}

export function Skills() {
  return (
    <Section id="skills" className="bg-surface-low/40">
      <div className="mb-14">
        <SectionHeading
          eyebrow="Toolkit"
          title={
            <>
              Technical <span className="text-gradient">Ecosystem</span>.
            </>
          }
          description="The technologies I reach for across AI research, full-stack delivery, and everything in between."
        />
      </div>

      <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
        {SKILLS.map((category) => (
          <SkillCard key={category.title} category={category} />
        ))}
      </StaggerGroup>
    </Section>
  );
}
