import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, DOMAINS, type SkillNode } from "../../lib/data";
import { EASE, VIEWPORT } from "../../lib/motion";
import { SectionHead } from "../ui/SectionHead";
import { FadeUp } from "../ui/Reveal";

type DomainKey = keyof typeof DOMAINS;

const W = 1000;
const H = 620;
const CENTER = { x: W / 2, y: H / 2 };

/** Hubs sit on a diamond around the centre — a stable, readable arrangement. */
const HUBS: Record<DomainKey, { x: number; y: number }> = {
  ai: { x: 250, y: 165 },
  frontend: { x: 750, y: 165 },
  backend: { x: 750, y: 455 },
  data: { x: 250, y: 455 },
};

type Placed = SkillNode & { x: number; y: number; anchor: "start" | "end" };

/**
 * Deterministic radial layout. A physics simulation would be heavier, less
 * stable, and no more legible — the positions here are computed once from the
 * data and never move, which means the graph reads the same on every visit.
 *
 * Weight drives distance from the hub: core skills sit close, peripheral ones
 * further out. Skills fan outward, away from the centre, so no cluster
 * overlaps its neighbour.
 */
function layout(): Placed[] {
  const out: Placed[] = [];

  for (const key of Object.keys(HUBS) as DomainKey[]) {
    const hub = HUBS[key];
    const members = SKILLS.filter((s) => s.domain === key);

    // The direction pointing away from the centre — the fan opens along it.
    const base = Math.atan2(hub.y - CENTER.y, hub.x - CENTER.x);
    const SPREAD = (250 * Math.PI) / 180;

    members.forEach((skill, i) => {
      const t = members.length === 1 ? 0.5 : i / (members.length - 1);
      const angle = base - SPREAD / 2 + SPREAD * t;
      // Alternating the radius keeps neighbouring labels from colliding.
      const radius = 58 + skill.weight * 30 + (i % 2) * 16;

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
          label="Stack"
          statement={
            <>
              What I reach for,
              <br />
              and <span className="italic text-muted">how it connects.</span>
            </>
          }
          note="Four domains that meet in the middle. Distance from a hub is how central a tool is to my work — the things nearest the centre are the ones I'd rebuild from memory."
        />

        {/* ── Domain legend. Doubles as the filter. ── */}
        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
          {(Object.keys(DOMAINS) as DomainKey[]).map((key, i) => (
            <motion.button
              key={key}
              onMouseEnter={() => setFocus(key)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(key)}
              onBlur={() => setFocus(null)}
              className="group flex items-center gap-2.5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
            >
              <span
                className={`h-1.5 w-1.5 transition-colors duration-500 ${
                  isLit(key) ? "bg-accent" : "bg-line"
                }`}
              />
              <span
                className={`font-mono text-label uppercase transition-colors duration-500 ${
                  isLit(key) ? "text-muted" : "text-faint"
                }`}
              >
                {DOMAINS[key]}
              </span>
            </motion.button>
          ))}
        </div>

        {/* ── The graph. Desktop only — it needs the room to stay legible. ── */}
        <motion.div
          className="relative mt-8 hidden md:block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <svg
            viewBox={`-90 -30 ${W + 180} ${H + 60}`}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="A graph of my technical stack, clustered into four domains."
          >
            {/* Hub-to-hub ring, through the centre. The substrate everything sits on. */}
            {(Object.keys(HUBS) as DomainKey[]).map((key) => (
              <motion.line
                key={`spine-${key}`}
                x1={CENTER.x}
                y1={CENTER.y}
                x2={HUBS[key].x}
                y2={HUBS[key].y}
                stroke="currentColor"
                strokeWidth={1}
                className={`transition-colors duration-500 ${
                  isLit(key) ? "text-line" : "text-line-soft"
                }`}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 1.2, ease: EASE }}
              />
            ))}

            {/* Edges: every skill tethered to its hub. */}
            {nodes.map((n, i) => (
              <motion.line
                key={`edge-${n.name}`}
                x1={HUBS[n.domain].x}
                y1={HUBS[n.domain].y}
                x2={n.x}
                y2={n.y}
                stroke="currentColor"
                strokeWidth={1}
                className={`transition-colors duration-500 ${
                  hovered === n.name
                    ? "text-accent"
                    : isLit(n.domain)
                      ? "text-line"
                      : "text-line-soft"
                }`}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.9, ease: EASE, delay: 0.3 + (i % 7) * 0.04 }}
              />
            ))}

            {/* The centre. Without a mark here the four spines just cross in
                empty space and the graph looks unresolved. */}
            <motion.rect
              x={CENTER.x - 4}
              y={CENTER.y - 4}
              width={8}
              height={8}
              className="fill-ink stroke-muted"
              strokeWidth={1}
              initial={{ scale: 0, rotate: 45 }}
              whileInView={{ scale: 1, rotate: 45 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
              style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
            />

            {/* Hubs. */}
            {(Object.keys(HUBS) as DomainKey[]).map((key) => (
              <g key={key} className="pointer-events-none">
                <motion.circle
                  cx={HUBS[key].x}
                  cy={HUBS[key].y}
                  r={5}
                  className={`transition-colors duration-500 ${
                    isLit(key) ? "fill-accent" : "fill-line"
                  }`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
                  style={{ transformOrigin: `${HUBS[key].x}px ${HUBS[key].y}px` }}
                />
                <text
                  x={HUBS[key].x}
                  y={HUBS[key].y - 18}
                  textAnchor="middle"
                  className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-500 ${
                    isLit(key) ? "fill-white" : "fill-faint"
                  }`}
                >
                  {DOMAINS[key]}
                </text>
              </g>
            ))}

            {/* Skill nodes. Each drifts on its own slow cycle so the graph breathes. */}
            {nodes.map((n, i) => {
              const lit = isLit(n.domain);
              const on = hovered === n.name;
              return (
                <motion.g
                  key={n.name}
                  onMouseEnter={() => setHovered(n.name)}
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-default"
                  animate={{ y: [0, -3.5, 0] }}
                  transition={{
                    duration: 5 + (i % 4),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i % 6) * 0.4,
                  }}
                >
                  {/* Generous invisible hit area — a 4px dot is not a target. */}
                  <circle cx={n.x} cy={n.y} r={16} fill="transparent" />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={on ? 5 : 3}
                    className={`transition-all duration-300 ${
                      on ? "fill-accent" : lit ? "fill-white" : "fill-faint"
                    }`}
                  />
                  <text
                    x={n.x + (n.anchor === "end" ? -11 : 11)}
                    y={n.y + 3.5}
                    textAnchor={n.anchor}
                    className={`font-mono text-[11px] transition-colors duration-300 ${
                      on ? "fill-accent" : lit ? "fill-muted" : "fill-line"
                    }`}
                  >
                    {n.name}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </motion.div>

        {/* ── Mobile: the same data as a matrix. Not a squashed graph. ── */}
        <div className="mt-12 md:hidden">
          {(Object.keys(DOMAINS) as DomainKey[]).map((key) => (
            <FadeUp key={key} className="border-t border-line py-7">
              <p className="label mb-4 block text-accent">{DOMAINS[key]}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {SKILLS.filter((s) => s.domain === key).map((s) => (
                  <li
                    key={s.name}
                    /* Weight is expressed as type colour — core skills read brighter. */
                    className={
                      s.weight === 1
                        ? "text-body text-white"
                        : s.weight === 2
                          ? "text-body text-muted"
                          : "text-body text-faint"
                    }
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
