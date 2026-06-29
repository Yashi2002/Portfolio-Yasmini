import {
  BadgeCheck,
  Dumbbell,
  Mic,
  HeartHandshake,
  Camera,
  PenTool,
  GraduationCap,
} from "lucide-react";
import { CERTIFICATIONS, BEYOND_CODE, type Hobby } from "../../lib/data";
import { Section } from "../ui/Section";
import { Reveal, StaggerGroup, StaggerItem } from "../ui/Reveal";

const HOBBY_ICONS: Record<Hobby["icon"], typeof Dumbbell> = {
  fitness: Dumbbell,
  speaking: Mic,
  mentorship: HeartHandshake,
  content: PenTool,
  photography: Camera,
  learning: GraduationCap,
};

export function Certifications() {
  return (
    <Section id="certifications">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Certifications */}
        <div>
          <Reveal>
            <p className="label mb-3 text-violet-light">Credentials</p>
            <h2 className="mb-8 font-sans text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Certifications & Recognition
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2" stagger={0.08}>
            {CERTIFICATIONS.map((cert) => (
              <StaggerItem key={cert.title}>
                <div className="flex h-full items-center gap-4 rounded-xl glass p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20">
                  <BadgeCheck className="h-6 w-6 flex-shrink-0 text-violet-light" />
                  <div>
                    <div className="text-sm font-semibold text-white">{cert.title}</div>
                    <div className="mt-0.5 text-xs text-subtle">{cert.issuer}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Beyond Code */}
        <div>
          <Reveal>
            <p className="label mb-3 text-cyan-light">Personality</p>
            <h2 className="mb-8 font-sans text-2xl font-semibold tracking-tight text-white md:text-3xl">
              Beyond the Code
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3" stagger={0.07}>
            {BEYOND_CODE.map((hobby) => {
              const Icon = HOBBY_ICONS[hobby.icon];
              return (
                <StaggerItem key={hobby.label}>
                  <div className="group flex h-full flex-col items-center justify-center gap-3 rounded-xl glass p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                    <Icon className="h-6 w-6 text-cyan-light transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-sm font-medium text-white">{hobby.label}</span>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </Section>
  );
}
