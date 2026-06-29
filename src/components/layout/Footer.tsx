import { Mail, BookOpen, ArrowUp } from "lucide-react";
import { PROFILE } from "../../lib/data";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

const SOCIALS = [
  { icon: GithubIcon, href: PROFILE.socials.github, label: "GitHub" },
  { icon: LinkedinIcon, href: PROFILE.socials.linkedin, label: "LinkedIn" },
  { icon: BookOpen, href: PROFILE.socials.researchgate, label: "ResearchGate" },
  { icon: Mail, href: `mailto:${PROFILE.email}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-low/60">
      <div className="container-max flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <p className="label text-subtle">
          © {new Date().getFullYear()} Yasmini Gyawali — Built with precision & AI.
        </p>

        <div className="flex items-center gap-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-all hover:-translate-y-0.5 hover:text-white"
            >
              <s.icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-violet/15 text-violet-light transition-all hover:-translate-y-0.5 hover:bg-violet/25"
          >
            <ArrowUp className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
