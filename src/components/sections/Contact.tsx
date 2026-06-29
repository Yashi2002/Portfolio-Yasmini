import { useState, type FormEvent } from "react";
import { Mail, FileDown, Send, CheckCircle2 } from "lucide-react";
import { PROFILE } from "../../lib/data";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    accent: "violet" as const,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: PROFILE.socials.linkedin.replace("https://", ""),
    href: PROFILE.socials.linkedin,
    accent: "cyan" as const,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: PROFILE.socials.github.replace("https://", ""),
    href: PROFILE.socials.github,
    accent: "violet" as const,
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name") ?? ""}`);
    const body = encodeURIComponent(
      `${data.get("message") ?? ""}\n\n— ${data.get("name") ?? ""} (${data.get("email") ?? ""})`
    );
    // Opens the visitor's mail client pre-filled (no backend required).
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <Section id="contact" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 mx-auto h-64 max-w-3xl rounded-full bg-violet/10 blur-[120px]" />

      <Reveal className="mx-auto mb-16 max-w-2xl text-center">
        <p className="label mb-4 text-cyan-light">Get in touch</p>
        <h2 className="font-sans text-display-lg text-white">
          Let's build something <span className="text-gradient">meaningful together</span>.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Currently open to research collaborations, high-impact engineering roles, and innovative
          projects. Reach out and let's start a conversation.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-5">
        {/* Contact methods */}
        <div className="space-y-4 lg:col-span-2">
          {CONTACT_CARDS.map((card, i) => (
            <Reveal key={card.label} delay={i * 0.08}>
              <a
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl glass p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20"
              >
                <span
                  className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${
                    card.accent === "violet"
                      ? "bg-violet/12 text-violet-light"
                      : "bg-cyan/12 text-cyan-light"
                  }`}
                >
                  <card.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">{card.label}</div>
                  <div className="truncate text-sm text-muted group-hover:text-white">
                    {card.value}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.24}>
            <a
              href={PROFILE.resumeUrl}
              download
              className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-white/[0.02] p-5 text-sm font-semibold text-white transition-all hover:border-white/20 hover:bg-white/[0.05]"
            >
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.15} className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="rounded-2xl glass p-7 md:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Jane Doe" />
              <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
            </div>
            <div className="mt-5">
              <label className="label mb-2 block text-[10px] text-subtle">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="How can we collaborate?"
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-subtle focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet py-4 text-sm font-semibold text-white transition-all hover:shadow-[0_10px_40px_-8px_rgba(124,58,237,0.6)] active:scale-[0.98]"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Opening your mail client…
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label mb-2 block text-[10px] text-subtle">{label}</label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-subtle focus:border-violet focus:outline-none focus:ring-1 focus:ring-violet"
      />
    </div>
  );
}
