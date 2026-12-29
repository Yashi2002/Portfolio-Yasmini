import { useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Plus } from "lucide-react";
import { PROJECTS, type Project } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { Action } from "../ui/Action";
import { Plate } from "../ui/Plate";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";
import {
  FadeUp,
  ImageMaskReveal,
  MaskReveal,
  Parallax,
  ShowcaseReveal,
  SlideLabel,
  StaggerGroup,
  StaggerItem,
} from "../ui/Reveal";

const featured = PROJECTS.filter((p) => p.featured);
const archive = PROJECTS.filter((p) => !p.featured);

type Filter = "all" | "ai" | "web";

function matchesFilter(project: Project, filter: Filter): boolean {
  if (filter === "all") return true;
  const d = project.discipline.toLowerCase();
  const isAi =
    d.includes("vision") ||
    d.includes("rag") ||
    d.includes("knowledge") ||
    d.includes("learning");
  return filter === "ai" ? isAi : !isAi;
}

export function Work() {
  const [nsl, playNepal, scholaris, wepark] = featured;

  return (
    <section id="work" className="relative">
      <div className="shell">
        <SectionHead
          index="02"
          title="Selected Work"
          bloomStage="Stage II · Awakening"
          statement={
            <>
              Four flagship builds, each composed as its own{" "}
              <span className="italic text-cherry">editorial case study</span>.
            </>
          }
          note="From Nepali Sign Language computer-vision research to production-grade, multi-tenant software systems."
        />
      </div>

      {/* Case Study I: Deep Burgundy Monograph Feature (Full-bleed band) */}
      {nsl && <NSLMonographSpread project={nsl} />}

      {/* Case Study II: Warm Parchment Asymmetric Broadsheet + Deterministic Engine Diagram */}
      {playNepal && <PlayNepalBroadsheet project={playNepal} />}

      {/* Case Study III: Archival Paper Multi-Column Blueprint + Payment/RBAC Schematic */}
      {scholaris && <ScholarisBlueprint project={scholaris} />}

      {/* Case Study IV: Overlapping Editorial Gallery Composition */}
      {wepark && <WeParkGallerySpread project={wepark} />}

      {/* Curated Archive with Cursor-Following Hover Preview */}
      <div className="shell">
        <ArchiveLedger projects={archive} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CASE STUDY I — NEPALI SIGN LANGUAGE (Deep Burgundy Monograph Feature)      */
/* -------------------------------------------------------------------------- */
function NSLMonographSpread({ project }: { project: Project }) {
  return (
    <article className="mt-14 bg-plum-deep text-ivory md:mt-20">
      <div className="shell py-16 md:py-24">
        {/* Folio strip */}
        <SlideLabel className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ivory/20 pb-5">
          <div className="flex items-center gap-3">
            <SakuraNodeIcon className="h-3.5 w-3.5 text-blossom-300" filled />
            <span className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-blossom-300">
              {project.edition}
            </span>
            <span className="text-ivory/30" aria-hidden>/</span>
            <span className="text-meta text-ivory/80">{project.discipline}</span>
          </div>
          <span className="font-mono text-xs tabular text-ivory/70">{project.year}</span>
        </SlideLabel>

        {/* Dramatic Title & Tagline */}
        <div className="grid-editorial mt-10 items-end gap-y-6">
          <div className="col-span-4 md:col-span-8">
            <h3 className="display text-[clamp(2.4rem,5.2vw,4.6rem)] font-light leading-[0.96] tracking-[-0.025em] text-ivory">
              <MaskReveal delay={0.05}>{project.name}</MaskReveal>
            </h3>
          </div>
          <FadeUp delay={0.14} className="col-span-4 md:col-span-4">
            <p className="font-display text-xl italic leading-snug text-rose-blush/90">
              “{project.tagline}”
            </p>
          </FadeUp>
        </div>

        {/* Main Asymmetric Composition: Dark Plate + Metrics Left, Dossier Right */}
        <div className="grid-editorial mt-12 items-start gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <Parallax offset={14}>
              <ImageMaskReveal className="border border-ivory/20 bg-charcoal p-2.5">
                <div data-cursor="PLATE I">
                  <Plate project={project} dark className="aspect-[16/10.5] border-0" />
                </div>
              </ImageMaskReveal>
            </Parallax>

            {/* Verified Outcomes Ledger */}
            <StaggerGroup
              step={0.06}
              className="mt-6 grid grid-cols-2 border border-ivory/20 sm:grid-cols-4"
            >
              {project.metrics.map((m) => (
                <StaggerItem
                  key={m.label}
                  className="border-b border-r border-ivory/15 px-4 py-4 last:border-r-0 sm:border-b-0"
                >
                  <dl>
                    <dd className="font-display text-3xl font-light tabular text-ivory md:text-4xl">
                      {m.value}
                    </dd>
                    <dt className="mt-1 font-mono text-[11px] text-rose">{m.label}</dt>
                  </dl>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Architecture Flow Bar */}
            <FadeUp delay={0.12} className="mt-6 border border-ivory/20 bg-charcoal/40 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-rose">
                Pipeline Architecture
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-ivory/85">
                {project.architecture}
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.14} className="col-span-4 md:col-span-5 md:pl-4">
            <DarkPassage label="Context" body={project.context} />
            <DarkPassage label="Technical Contributions" body={project.approach} />
            <DarkPassage label="Verified Outcomes" body={project.impact} />
            <DarkPassage label="Role" body={project.role} />

            <div className="mt-7 border-t border-ivory/15 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-rose">
                Technology Stack
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-ivory/80">
                {project.tech.join("  ·  ")}
              </p>
            </div>

            {project.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <Action key={l.label} href={l.href} variant="ivory">
                    {l.label}
                  </Action>
                ))}
              </div>
            )}
          </FadeUp>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* CASE STUDY II — PLAY NEPAL (Warm Parchment Broadsheet + Engine Diagram)    */
/* -------------------------------------------------------------------------- */
function PlayNepalBroadsheet({ project }: { project: Project }) {
  return (
    <article className="border-b border-hairline-strong bg-blossom-100/55">
      <div className="shell py-20 md:py-28">
        <div className="grid-editorial items-start gap-y-10">
          {/* Left Sticky Technical Dossier */}
          <div className="col-span-4 md:sticky md:top-24 md:col-span-5">
            <SlideLabel className="flex items-baseline gap-3 font-mono text-xs text-burgundy">
              <span>{project.edition}</span>
              <span className="text-hairline-strong">/</span>
              <span className="text-stone">{project.year}</span>
            </SlideLabel>

            <h3 className="mt-3 display text-[clamp(2.5rem,4.5vw,4rem)] font-light leading-[0.98] text-charcoal">
              <MaskReveal delay={0.06}>{project.name}</MaskReveal>
            </h3>
            <FadeUp delay={0.12}>
              <p className="mt-3 font-display text-xl italic text-burgundy">
                {project.tagline}
              </p>
            </FadeUp>

            {/* Key Metrics Strip */}
            <StaggerGroup step={0.06} className="mt-7 grid grid-cols-3 border-y border-hairline-strong py-5">
              {project.metrics.map((m) => (
                <StaggerItem key={m.label} className="pr-3">
                  <dl>
                    <dd className="font-display text-3xl font-medium tabular text-charcoal">
                      {m.value}
                    </dd>
                    <dt className="mt-1 text-xs text-taupe">{m.label}</dt>
                  </dl>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <FadeUp delay={0.16} className="mt-6">
              <LightPassage label="Context" body={project.context} />
              <LightPassage label="Technical Contributions" body={project.approach} />
              <LightPassage label="Verified Outcomes" body={project.impact} />
              <LightPassage label="Role" body={project.role} />
            </FadeUp>

            <div className="mt-5 border-t border-hairline pt-4">
              <p className="font-mono text-xs text-stone">{project.tech.join("  ·  ")}</p>
            </div>
          </div>

          {/* Right Layered Visual Plate + Deterministic Architecture Schematic */}
          <div className="col-span-4 md:col-span-7 md:pl-4">
            <Parallax offset={16}>
              <ImageMaskReveal className="border border-hairline-strong bg-paper p-2.5 shadow-editorial">
                <div data-cursor="PLATE II">
                  <Plate project={project} className="aspect-[16/10] border-0" />
                </div>
              </ImageMaskReveal>
            </Parallax>

            {/* Bespoke SVG Architectural Diagram: Shared Pure Engine Contract */}
            <ShowcaseReveal delay={0.12} className="mt-8 border border-hairline-strong bg-paper p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-burgundy">
                  System Schematic — Shared Engine Contract
                </span>
                <span className="font-mono text-[11px] text-stone">
                  46 Games · 1 Deterministic Core
                </span>
              </div>

              <svg
                viewBox="0 0 640 200"
                className="mt-5 h-auto w-full"
                role="img"
                aria-label="Play Nepal deterministic client-server game engine architecture"
              >
                {/* Client box */}
                <rect x="8" y="26" width="168" height="148" fill="#FBF6F4" stroke="#D7BCC6" strokeWidth="1" />
                <text x="22" y="52" className="fill-cherry font-mono text-[10px] uppercase tracking-[0.1em]">
                  Client (React)
                </text>
                <text x="22" y="80" className="fill-charcoal font-display text-[19px]">
                  Optimistic UI
                </text>
                <text x="22" y="104" className="fill-taupe font-sans text-[11px]">
                  Renders &amp; predicts moves
                </text>
                <text x="22" y="122" className="fill-taupe font-sans text-[11px]">
                  using pure engine file
                </text>
                <rect x="22" y="140" width="140" height="22" fill="#F9E6EC" stroke="#E6C7D1" />
                <text x="92" y="155" textAnchor="middle" className="fill-cherry font-mono text-[10px]">
                  predict(state, move)
                </text>

                {/* Shared Contract Center */}
                <rect x="222" y="16" width="196" height="168" fill="#7A2643" />
                <text x="320" y="44" textAnchor="middle" className="fill-blossom-200 font-mono text-[10px] uppercase tracking-[0.12em]">
                  Shared Package
                </text>
                <text x="320" y="76" textAnchor="middle" className="fill-cream font-display text-[22px]">
                  Pure Engine Contract
                </text>
                <line x1="246" y1="92" x2="394" y2="92" stroke="#ECB3C6" strokeWidth="0.75" opacity="0.6" />
                <text x="320" y="114" textAnchor="middle" className="fill-ivory/85 font-mono text-[10px]">
                  Baghchal · Langur Burja
                </text>
                <text x="320" y="132" textAnchor="middle" className="fill-ivory/85 font-mono text-[10px]">
                  Gatti · +43 Modules
                </text>
                <text x="320" y="162" textAnchor="middle" className="fill-blossom-200 font-mono text-[10px]">
                  100% Deterministic
                </text>

                {/* Server box */}
                <rect x="464" y="26" width="168" height="148" fill="#FBF6F4" stroke="#D7BCC6" strokeWidth="1" />
                <text x="478" y="52" className="fill-cherry font-mono text-[10px] uppercase tracking-[0.1em]">
                  Server (Socket.IO)
                </text>
                <text x="478" y="80" className="fill-charcoal font-display text-[19px]">
                  Authoritative
                </text>
                <text x="478" y="104" className="fill-taupe font-sans text-[11px]">
                  Re-validates every turn
                </text>
                <text x="478" y="122" className="fill-taupe font-sans text-[11px]">
                  Persists ELO &amp; replay
                </text>
                <rect x="478" y="140" width="140" height="22" fill="#F6EAEE" stroke="#D7BCC6" />
                <text x="548" y="155" textAnchor="middle" className="fill-charcoal font-mono text-[10px]">
                  Prisma · PostgreSQL
                </text>

                {/* Connecting lines */}
                <line x1="176" y1="100" x2="222" y2="100" stroke="#7A2643" strokeWidth="1.25" />
                <line x1="418" y1="100" x2="464" y2="100" stroke="#7A2643" strokeWidth="1.25" />
                <circle cx="199" cy="100" r="3" fill="#7A2643" />
                <circle cx="441" cy="100" r="3" fill="#7A2643" />
              </svg>

              <p className="mt-4 text-xs leading-relaxed text-stone">
                Because each game engine is a pure function shared across the TypeScript boundary, anti-cheat validation, match replay, and disconnect recovery work identically for all 46 games.
              </p>
            </ShowcaseReveal>
          </div>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* CASE STUDY III — SCHOLARIS (Archival Paper Multi-Column Blueprint)         */
/* -------------------------------------------------------------------------- */
function ScholarisBlueprint({ project }: { project: Project }) {
  return (
    <article className="bg-ivory">
      <div className="shell py-20 md:py-28">
        <ShowcaseReveal className="border border-hairline-strong bg-paper p-6 shadow-subtle md:p-10 lg:p-12">
          {/* Newspaper Masthead Row */}
          <div className="flex flex-col justify-between gap-4 border-b border-hairline-strong pb-6 md:flex-row md:items-end">
            <div>
              <SlideLabel className="flex items-center gap-3 font-mono text-xs text-burgundy">
                <span>{project.edition}</span>
                <span className="text-hairline-strong">/</span>
                <span className="text-stone">{project.discipline}</span>
              </SlideLabel>
              <h3 className="mt-2 display text-[clamp(2.4rem,4.6vw,4.1rem)] font-light leading-[0.98] text-charcoal">
                <MaskReveal delay={0.06}>{project.name}</MaskReveal>
              </h3>
            </div>
            <FadeUp delay={0.14}>
              <p className="max-w-[38ch] font-display text-lg italic leading-snug text-taupe md:text-right">
                {project.tagline}
              </p>
            </FadeUp>
          </div>

          {/* Visual Pair: Editorial Plate + Multi-Tenant Gateway Schematic */}
          <div className="grid-editorial mt-8 items-stretch gap-y-6">
            <ImageMaskReveal className="col-span-4 md:col-span-7">
              <div data-cursor="PLATE III" className="h-full">
                <Plate project={project} className="aspect-[16/10] h-full" />
              </div>
            </ImageMaskReveal>

            <FadeUp
              delay={0.12}
              className="col-span-4 flex flex-col justify-between border border-hairline bg-ivory p-6 md:col-span-5"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                  Multi-Tenant Architecture
                </span>
                <h4 className="mt-2 font-display text-2xl text-charcoal">
                  24 Modules · 8 Roles · 3 Local Gateways
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-taupe">
                  {project.architecture}
                </p>
              </div>

              {/* Payment Gateway & RBAC Matrix Visual */}
              <div className="mt-6 space-y-3 border-t border-hairline pt-5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-stone">RBAC Enforcement</span>
                  <span className="text-charcoal">Super Admin → Parent (8 tiers)</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-stone">Mutation Guard</span>
                  <span className="text-charcoal">Permission-checked + Audit-logged</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-stone">Payment Adapters</span>
                  <span className="text-burgundy">eSewa · Khalti · Fonepay</span>
                </div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-stone">Callback Safety</span>
                  <span className="text-charcoal">Atomic idempotent claim</span>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* 3-Column Editorial Newspaper Breakdown */}
          <StaggerGroup
            step={0.08}
            className="mt-10 grid grid-cols-1 gap-8 border-t border-hairline-strong pt-8 md:grid-cols-3"
          >
            <StaggerItem className="md:border-r md:border-hairline md:pr-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-burgundy">
                01 / Context &amp; Role
              </p>
              <p className="mt-3 text-body text-taupe">{project.context}</p>
              <p className="mt-4 border-t border-hairline pt-3 text-xs text-stone">
                {project.role}
              </p>
            </StaggerItem>

            <StaggerItem className="md:border-r md:border-hairline md:pr-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-burgundy">
                02 / Implementation
              </p>
              <p className="mt-3 text-body text-taupe">{project.approach}</p>
            </StaggerItem>

            <StaggerItem>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-burgundy">
                03 / Verified Outcomes
              </p>
              <p className="mt-3 text-body text-taupe">{project.impact}</p>
              <div className="mt-5 border-t border-hairline pt-4">
                <p className="font-mono text-[11px] leading-relaxed text-stone">
                  {project.tech.join("  ·  ")}
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </ShowcaseReveal>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* CASE STUDY IV — WEPARK (Overlapping Gallery Composition)                   */
/* -------------------------------------------------------------------------- */
function WeParkGallerySpread({ project }: { project: Project }) {
  return (
    <article className="border-t border-hairline bg-ivory">
      <div className="shell py-20 md:py-28">
        <div className="relative grid-editorial items-center gap-y-8">
          {/* Large Moody Photographic Plate with restrained parallax */}
          <div data-cursor="PLATE IV" className="col-span-4 md:col-span-7 md:col-start-1 md:row-start-1">
            <Parallax offset={18}>
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -left-3 -top-3 hidden h-full w-full border border-rose-border lg:block"
                />
                <ImageMaskReveal>
                  <Plate project={project} className="relative aspect-[4/3.2]" />
                </ImageMaskReveal>
              </div>
            </Parallax>
          </div>

          {/* Overlapping Crisp Editorial Dossier Column */}
          <ShowcaseReveal
            delay={0.12}
            className="col-span-4 md:relative md:z-10 md:col-span-6 md:col-start-7 md:row-start-1 md:-ml-12 lg:-ml-20"
          >
            <div className="border border-hairline-strong bg-paper p-6 shadow-editorial md:p-10">
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                <span className="font-mono text-xs text-burgundy">{project.edition}</span>
                <span className="font-mono text-xs tabular text-stone">
                  {project.discipline} · {project.year}
                </span>
              </div>

              <h3 className="mt-5 display text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-none text-charcoal">
                <MaskReveal delay={0.08}>{project.name}</MaskReveal>
              </h3>
              <p className="mt-3 font-display text-lg italic text-burgundy">
                {project.tagline}
              </p>

              <div className="mt-6">
                <LightPassage label="Context" body={project.context} />
                <LightPassage label="Approach & Architecture" body={`${project.approach} ${project.architecture}`} />
                <LightPassage label="Verified Outcome" body={project.impact} />
              </div>

              <dl className="mt-6 grid grid-cols-3 border-y border-hairline py-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="pr-2">
                    <dd className="font-display text-2xl font-medium text-burgundy">{m.value}</dd>
                    <dt className="mt-0.5 text-[11px] text-stone">{m.label}</dt>
                  </div>
                ))}
              </dl>

              <p className="mt-4 font-mono text-[11px] text-stone">
                {project.tech.join("  ·  ")}
              </p>
            </div>
          </ShowcaseReveal>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* CURATED ARCHIVE LEDGER (Interactive Floating Preview + Expandable Dossier) */
/* -------------------------------------------------------------------------- */
function ArchiveLedger({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const previewX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.35 });
  const previewY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.35 });

  const visible = useMemo(
    () => projects.filter((p) => matchesFilter(p, filter)),
    [projects, filter],
  );

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: `All (${projects.length})` },
    { id: "ai", label: "AI & Vision" },
    { id: "web", label: "Platforms & Web" },
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX + 26);
    mouseY.set(e.clientY - 100);
  };

  return (
    <div
      className="relative pt-16 md:pt-24"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(null)}
    >
      {/* Floating cursor-following editorial preview plate (desktop only) */}
      <AnimatePresence>
        {hovered?.image && open !== hovered.name && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22, ease: EASE }}
            style={{ x: previewX, y: previewY }}
            className="pointer-events-none fixed left-0 top-0 z-30 hidden w-[260px] border border-hairline-strong bg-paper p-2 shadow-plate will-change-transform lg:block"
          >
            <div className="aspect-[4/3] overflow-hidden bg-parchment">
              <img
                src={hovered.image}
                alt=""
                className={`h-full w-full ${
                  hovered.imageFit === "contain" ? "bg-paper object-contain p-4" : "object-cover"
                }`}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between px-0.5 font-mono text-[10px] text-stone">
              <span>{hovered.edition}</span>
              <span className="tabular text-burgundy">{hovered.year}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-5 border-b border-hairline-strong pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <SlideLabel>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-burgundy">
              Complete Index
            </span>
          </SlideLabel>
          <h3 className="mt-1.5 display text-d2 text-charcoal">
            <MaskReveal delay={0.06}>
              Curated <span className="italic text-burgundy">archive</span>
            </MaskReveal>
          </h3>
          <FadeUp delay={0.12}>
            <p className="mt-1.5 text-meta text-taupe">
              Hover to preview · select any entry to open architecture and project details.
            </p>
          </FadeUp>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                aria-pressed={active}
                className={`h-9 cursor-pointer border px-4 font-mono text-xs transition-colors duration-200 ease-editorial ${
                  active
                    ? "border-burgundy bg-burgundy text-ivory"
                    : "border-hairline-strong bg-paper text-taupe hover:border-burgundy hover:text-charcoal"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        {visible.map((project, idx) => {
          const isOpen = open === project.name;
          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, ease: EASE, delay: Math.min(idx * 0.04, 0.24) }}
              className="border-b border-hairline"
              onMouseEnter={() => setHovered(project)}
              onMouseLeave={() => setHovered((curr) => (curr?.name === project.name ? null : curr))}
            >
              <button
                onClick={() => setOpen(isOpen ? null : project.name)}
                aria-expanded={isOpen}
                data-cursor={isOpen ? "CLOSE" : "EXPAND"}
                className="group grid min-h-[68px] w-full cursor-pointer grid-cols-4 items-center gap-x-4 py-4 text-left transition-colors duration-200 ease-editorial hover:bg-parchment/55 md:grid-cols-12 md:gap-x-6 md:px-3"
              >
                <span className="hidden font-mono text-[11px] tabular text-stone md:col-span-1 md:block">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <span className="col-span-3 display text-d3 text-charcoal transition-transform duration-200 ease-editorial group-hover:translate-x-1 group-hover:text-burgundy md:col-span-5">
                  {project.name}
                </span>

                <span className="hidden text-meta text-taupe md:col-span-3 md:block">
                  {project.discipline}
                </span>

                <span className="hidden justify-self-end font-mono text-xs tabular text-stone md:col-span-2 md:block">
                  {project.year}
                </span>

                <span className="col-span-1 justify-self-end text-stone transition-colors duration-150 group-hover:text-burgundy">
                  <Plus
                    className={`h-4 w-4 transition-transform duration-200 ease-editorial ${
                      isOpen ? "rotate-45 text-burgundy" : ""
                    }`}
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="grid-editorial bg-paper/75 pb-9 pt-6 md:px-4">
                      <div className="col-span-4 md:col-span-6 md:col-start-2">
                        <LightPassage label="Context" body={project.context} />
                        <LightPassage label="Technical Contributions" body={project.approach} />
                        <LightPassage label="Architecture" body={project.architecture} mono />
                        <LightPassage label="Verified Outcome" body={project.impact} />
                      </div>

                      <div className="col-span-4 mt-6 md:col-span-4 md:col-start-9 md:mt-0">
                        <div className="border border-hairline-strong bg-paper p-2">
                          <Plate project={project} animateReveal={false} className="aspect-[4/3] border-0" />
                        </div>

                        <p className="mt-4 font-mono text-[11px] leading-relaxed text-stone">
                          {project.tech.join("  ·  ")}
                        </p>

                        {project.links.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-3">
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
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared Editorial Passages                                                  */
/* -------------------------------------------------------------------------- */
function DarkPassage({ label, body }: { label: string; body: string }) {
  return (
    <div className="border-t border-ivory/15 py-4 first:border-t-0 first:pt-0">
      <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-rose">
        {label}
      </p>
      <p className="text-body text-ivory/85">{body}</p>
    </div>
  );
}

function LightPassage({
  label,
  body,
  mono = false,
}: {
  label: string;
  body: string;
  mono?: boolean;
}) {
  return (
    <div className="border-t border-hairline py-3.5 first:border-t-0 first:pt-0">
      <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy">
        {label}
      </p>
      <p className={mono ? "font-mono text-xs leading-relaxed text-charcoal" : "text-body text-taupe"}>
        {body}
      </p>
    </div>
  );
}
