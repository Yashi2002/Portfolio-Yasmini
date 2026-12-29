import { useMemo, useState } from "react";
import { SKILLS, DOMAINS, type SkillNode } from "../../lib/data";
import { SectionHead } from "../ui/SectionHead";
import { FadeUp, ShowcaseReveal, StaggerGroup, StaggerItem } from "../ui/Reveal";

type DomainKey = keyof typeof DOMAINS;

const W = 1000;
const H = 580;
const CENTER = { x: W / 2, y: H / 2 };

const HUBS: Record<DomainKey, { x: number; y: number }> = {
  ai: { x: 255, y: 155 },
  frontend: { x: 745, y: 155 },
  backend: { x: 745, y: 425 },
  data: { x: 255, y: 425 },
};

type Placed = SkillNode & { x: number; y: number; anchor: "start" | "end" };

function layout(): Placed[] {
  const out: Placed[] = [];

  for (const key of Object.keys(HUBS) as DomainKey[]) {
    const hub = HUBS[key];
    const members = SKILLS.filter((s) => s.domain === key);

    const base = Math.atan2(hub.y - CENTER.y, hub.x - CENTER.x);
    const SPREAD = (245 * Math.PI) / 180;

    members.forEach((skill, i) => {
      const t = members.length === 1 ? 0.5 : i / (members.length - 1);
      const angle = base - SPREAD / 2 + SPREAD * t;
      const radius = 56 + skill.weight * 28 + (i % 2) * 14;

      const x = hub.x + Math.cos(angle) * radius;
      const y = hub.y + Math.sin(angle) * radius;
      out.push({ ...skill, x, y, anchor: x < hub.x ? "end" : "start" });
    });
  }

  return out;
}

export function Stack() {
  const nodes = useMemo(layout, []);
  const [focus, setFocus] = useState<DomainKey | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const isLit = (domain: DomainKey) => focus === null || focus === domain;

  return (
    <section id="stack" className="relative">
      <div className="shell">
        <SectionHead
          index="06"
          title="Capabilities"
          statement={
            <>
              Four technical domains,{" "}
              <span className="italic text-burgundy">structured as one system</span>.
            </>
          }
          note="From Vision Transformers and OpenCV pipelines to multi-tenant TypeScript services and relational databases."
        />

        {/* Domain Filter Controls */}
        <FadeUp
          delay={0.08}
          className="mt-10 flex flex-wrap gap-2"
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical domains">
            <button
              onClick={() => setFocus(null)}
              aria-pressed={focus === null}
              className={`h-9 cursor-pointer border px-4 font-mono text-xs transition-colors duration-200 ease-editorial ${
                focus === null
                  ? "border-burgundy bg-burgundy text-ivory"
                  : "border-hairline-strong bg-paper text-taupe hover:border-burgundy hover:text-charcoal"
              }`}
            >
              All Systems
            </button>
            {(Object.keys(DOMAINS) as DomainKey[]).map((key) => {
              const active = focus === key;
              return (
                <button
                  key={key}
                  onClick={() => setFocus(active ? null : key)}
                  onMouseEnter={() => setFocus(key)}
                  onMouseLeave={() => setFocus(null)}
                  aria-pressed={active}
                  className={`h-9 cursor-pointer border px-4 font-mono text-xs transition-colors duration-200 ease-editorial ${
                    active
                      ? "border-burgundy bg-rose-blush text-burgundy"
                      : "border-hairline-strong bg-paper text-taupe hover:border-burgundy hover:text-charcoal"
                  }`}
                >
                  {DOMAINS[key].label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Architectural System Map (Desktop) */}
        <ShowcaseReveal className="relative mt-6 hidden border border-hairline-strong bg-paper p-6 md:block">
          <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            <span>Technical Architecture Map</span>
            <span>Core Nodes (Solid) · Supporting Stack (Hairline)</span>
          </div>

          <svg
            viewBox={`-135 -30 ${W + 270} ${H + 60}`}
            className="mt-2 h-auto w-full"
            role="img"
            aria-label="Architectural map of Yasmini Gyawali's technical capabilities across AI, Frontend, Backend, and Data"
          >
            {(Object.keys(HUBS) as DomainKey[]).map((key) => (
              <line
                key={`spine-${key}`}
                x1={CENTER.x}
                y1={CENTER.y}
                x2={HUBS[key].x}
                y2={HUBS[key].y}
                stroke="currentColor"
                strokeWidth={1.25}
                className={`transition-colors duration-200 ${
                  isLit(key) ? "text-rose" : "text-hairline"
                }`}
              />
            ))}

            {nodes.map((n) => (
              <line
                key={`edge-${n.name}`}
                x1={HUBS[n.domain].x}
                y1={HUBS[n.domain].y}
                x2={n.x}
                y2={n.y}
                stroke="currentColor"
                strokeWidth={hovered === n.name ? 1.5 : 1}
                className={`transition-colors duration-150 ${
                  hovered === n.name
                    ? "text-burgundy"
                    : isLit(n.domain)
                      ? "text-hairline-strong"
                      : "text-hairline"
                }`}
              />
            ))}

            {/* Center diamond */}
            <rect
              x={CENTER.x - 6}
              y={CENTER.y - 6}
              width={12}
              height={12}
              transform={`rotate(45 ${CENTER.x} ${CENTER.y})`}
              className="fill-ivory stroke-burgundy"
              strokeWidth={1.5}
            />

            {(Object.keys(HUBS) as DomainKey[]).map((key) => (
              <g key={key} className="pointer-events-none">
                <circle
                  cx={HUBS[key].x}
                  cy={HUBS[key].y}
                  r={6.5}
                  className={`transition-colors duration-200 ${
                    isLit(key) ? "fill-burgundy" : "fill-hairline-strong"
                  }`}
                />
                <text
                  x={HUBS[key].x}
                  y={HUBS[key].y - 18}
                  textAnchor="middle"
                  style={{ paintOrder: "stroke", stroke: "#FFFDFC", strokeWidth: 6, strokeLinejoin: "round" }}
                  className={`font-display text-[18px] font-medium transition-colors duration-200 ${
                    isLit(key) ? "fill-charcoal" : "fill-stone/45"
                  }`}
                >
                  {DOMAINS[key].label}
                </text>
              </g>
            ))}

            {nodes.map((n) => {
              const lit = isLit(n.domain);
              const on = hovered === n.name;
              return (
                <g
                  key={n.name}
                  onMouseEnter={() => setHovered(n.name)}
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-default"
                >
                  <circle cx={n.x} cy={n.y} r={16} fill="transparent" />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={on ? 5.5 : n.weight === 1 ? 4.5 : 3}
                    className={`transition-colors duration-150 ${
                      on
                        ? "fill-burgundy"
                        : lit
                          ? n.weight === 1
                            ? "fill-charcoal"
                            : "fill-taupe"
                          : "fill-hairline-strong"
                    }`}
                  />
                  <text
                    x={n.x + (n.anchor === "end" ? -11 : 11)}
                    y={n.y + 4}
                    textAnchor={n.anchor}
                    className={`font-mono text-[12px] transition-colors duration-150 ${
                      on
                        ? "fill-burgundy font-medium"
                        : lit
                          ? n.weight === 1
                            ? "fill-charcoal font-medium"
                            : "fill-taupe"
                          : "fill-stone/35"
                    }`}
                  >
                    {n.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </ShowcaseReveal>

        {/* Organized 4-Column Typographic Capability Matrix */}
        <StaggerGroup
          step={0.07}
          className="mt-6 grid grid-cols-1 border border-hairline-strong sm:grid-cols-2 lg:grid-cols-4"
        >
          {(Object.keys(DOMAINS) as DomainKey[]).map((key, idx) => {
            const items = SKILLS.filter((s) => s.domain === key);
            const active = focus === key;
            return (
              <StaggerItem
                key={key}
                className={`border-b border-hairline p-6 transition-colors duration-200 sm:border-r lg:border-b-0 ${
                  idx === 3 ? "lg:border-r-0" : ""
                } ${active ? "bg-rose-blush/55" : "bg-paper/75"}`}
              >
                <div
                  onMouseEnter={() => setFocus(key)}
                  onMouseLeave={() => setFocus(null)}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                    0{idx + 1} / {DOMAINS[key].short}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-charcoal">
                    {DOMAINS[key].label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone">
                    {DOMAINS[key].summary}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4">
                    {items.map((s) => (
                      <li
                        key={s.name}
                        className={`flex items-center justify-between text-sm ${
                          s.weight === 1
                            ? "font-medium text-charcoal"
                            : "text-taupe"
                        }`}
                      >
                        <span>{s.name}</span>
                        {s.weight === 1 && (
                          <span className="font-mono text-[10px] text-burgundy">core</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
