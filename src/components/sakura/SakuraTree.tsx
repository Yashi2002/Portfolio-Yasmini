import { useId } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Sakura3DCanvas } from "./Sakura3DCanvas";

/**
 * Four distinct botanical morphologies so the cherry blossom tree reads as a
 * genuine painterly botanical illustration rather than stamped identical icons:
 *  - "front": Classic 5-petal notched sakura blossom with delicate stamens
 *  - "side":  Three-quarter angled profile blossom for natural 3D depth
 *  - "cluster": Layered pair of overlapping blossoms with soft blush depth
 *  - "bud":   Plump crimson-tipped unopened spring bud with dark calyx
 */
interface BlossomSpec {
  id: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  tone: "ivory" | "baby" | "blush" | "rose";
  kind: "front" | "side" | "cluster" | "bud";
  /** Smooth scroll progress window [start, end] over which this blossom opens in place */
  range: [number, number];
  /** Initial scale at scroll = 0 (Hero stage-1 blossoms start already softly open) */
  startScale?: number;
  startOpacity?: number;
}

const TONE_FILLS: Record<
  BlossomSpec["tone"],
  { outer: string; inner: string; stroke: string; glow: string }
> = {
  ivory: { outer: "#FFF9FA", inner: "#F9DCE5", stroke: "#D9A2B4", glow: "#FCE7EE" },
  baby: { outer: "#FCEAEF", inner: "#F4C2D3", stroke: "#C9859B", glow: "#F8D5E1" },
  blush: { outer: "#F8D6E2", inner: "#EAABC0", stroke: "#B86E87", glow: "#F3C3D4" },
  rose: { outer: "#F3C4D5", inner: "#DC8AA6", stroke: "#9F526D", glow: "#E8A6BD" },
};

/**
 * Organically distributed blossoms along the overhanging Japanese cherry bough
 * (viewBox 40 20 560 440, entering gracefully from the right edge x=600).
 * Every blossom has its own staggered scroll window so flowers unfurl
 * continuously and organically in place without sudden popping.
 */
const BOUGH_BLOSSOMS: BlossomSpec[] = [
  // ── Stage I: Hero Early Bloom (already softly open at scroll 0) ──
  { id: "b1-1", x: 392, y: 156, scale: 1.04, rotate: -14, tone: "ivory", kind: "cluster", range: [0, 0.08], startScale: 0.94, startOpacity: 0.96 },
  { id: "b1-2", x: 326, y: 194, scale: 0.96, rotate: 18, tone: "baby", kind: "front", range: [0, 0.1], startScale: 0.92, startOpacity: 0.95 },
  { id: "b1-3", x: 258, y: 222, scale: 0.86, rotate: -24, tone: "ivory", kind: "side", range: [0, 0.12], startScale: 0.9, startOpacity: 0.94 },
  { id: "b1-4", x: 468, y: 126, scale: 0.94, rotate: 12, tone: "baby", kind: "cluster", range: [0, 0.09], startScale: 0.95, startOpacity: 0.96 },
  { id: "b1-5", x: 196, y: 254, scale: 0.82, rotate: -12, tone: "blush", kind: "front", range: [0, 0.12], startScale: 0.88, startOpacity: 0.92 },
  { id: "b1-6", x: 432, y: 212, scale: 0.84, rotate: 32, tone: "blush", kind: "side", range: [0, 0.12], startScale: 0.9, startOpacity: 0.92 },
  { id: "b1-7", x: 522, y: 174, scale: 0.92, rotate: -18, tone: "ivory", kind: "front", range: [0, 0.1], startScale: 0.94, startOpacity: 0.95 },
  { id: "b1-8", x: 146, y: 280, scale: 0.78, rotate: 22, tone: "rose", kind: "bud", range: [0, 0.1], startScale: 0.95, startOpacity: 0.92 },
  { id: "b1-9", x: 356, y: 118, scale: 0.74, rotate: -22, tone: "rose", kind: "bud", range: [0, 0.1], startScale: 0.95, startOpacity: 0.92 },
  { id: "b1-10", x: 286, y: 162, scale: 0.72, rotate: 26, tone: "blush", kind: "bud", range: [0, 0.1], startScale: 0.95, startOpacity: 0.92 },
  { id: "b1-11", x: 496, y: 90, scale: 0.82, rotate: -8, tone: "baby", kind: "side", range: [0, 0.1], startScale: 0.92, startOpacity: 0.94 },

  // ── Stage II: Selected Work (Awakening — staggered 0.06 → 0.34) ──
  { id: "b2-1", x: 358, y: 178, scale: 1.06, rotate: 14, tone: "blush", kind: "cluster", range: [0.06, 0.24] },
  { id: "b2-2", x: 292, y: 212, scale: 0.94, rotate: -20, tone: "ivory", kind: "front", range: [0.09, 0.27] },
  { id: "b2-3", x: 444, y: 158, scale: 1.02, rotate: 26, tone: "baby", kind: "front", range: [0.11, 0.29] },
  { id: "b2-4", x: 226, y: 238, scale: 0.9, rotate: -30, tone: "baby", kind: "side", range: [0.13, 0.31] },
  { id: "b2-5", x: 382, y: 122, scale: 0.88, rotate: 8, tone: "ivory", kind: "side", range: [0.15, 0.33] },
  { id: "b2-6", x: 504, y: 214, scale: 0.92, rotate: -14, tone: "rose", kind: "front", range: [0.16, 0.34] },
  { id: "b2-7", x: 172, y: 232, scale: 0.78, rotate: 16, tone: "ivory", kind: "side", range: [0.18, 0.36] },

  // ── Stage III: Research (Mid-Bloom — staggered 0.24 → 0.56) ──
  { id: "b3-1", x: 414, y: 132, scale: 1.1, rotate: -10, tone: "baby", kind: "cluster", range: [0.24, 0.44] },
  { id: "b3-2", x: 318, y: 236, scale: 0.98, rotate: 22, tone: "blush", kind: "front", range: [0.27, 0.47] },
  { id: "b3-3", x: 472, y: 184, scale: 1.04, rotate: -26, tone: "rose", kind: "cluster", range: [0.3, 0.5] },
  { id: "b3-4", x: 242, y: 196, scale: 0.88, rotate: 14, tone: "ivory", kind: "front", range: [0.33, 0.52] },
  { id: "b3-5", x: 350, y: 254, scale: 0.84, rotate: -34, tone: "baby", kind: "side", range: [0.35, 0.54] },
  { id: "b3-6", x: 534, y: 134, scale: 0.96, rotate: 20, tone: "blush", kind: "front", range: [0.37, 0.56] },
  { id: "b3-7", x: 132, y: 266, scale: 0.82, rotate: -16, tone: "blush", kind: "side", range: [0.39, 0.58] },

  // ── Stage IV: Leadership & Experience (Vibrant — staggered 0.46 → 0.78) ──
  { id: "b4-1", x: 404, y: 184, scale: 1.12, rotate: 18, tone: "blush", kind: "cluster", range: [0.46, 0.66] },
  { id: "b4-2", x: 274, y: 182, scale: 1.0, rotate: -12, tone: "rose", kind: "front", range: [0.49, 0.69] },
  { id: "b4-3", x: 454, y: 102, scale: 0.98, rotate: 28, tone: "ivory", kind: "front", range: [0.52, 0.71] },
  { id: "b4-4", x: 206, y: 278, scale: 0.9, rotate: -22, tone: "baby", kind: "side", range: [0.55, 0.74] },
  { id: "b4-5", x: 492, y: 152, scale: 1.08, rotate: 10, tone: "ivory", kind: "cluster", range: [0.57, 0.76] },
  { id: "b4-6", x: 334, y: 150, scale: 0.92, rotate: -28, tone: "rose", kind: "side", range: [0.6, 0.78] },
  { id: "b4-7", x: 158, y: 294, scale: 0.84, rotate: 16, tone: "baby", kind: "front", range: [0.62, 0.8] },

  // ── Stage V: Contact Mankai (Full Lush Canopy — staggered 0.68 → 0.95) ──
  { id: "b5-1", x: 374, y: 146, scale: 1.14, rotate: -8, tone: "ivory", kind: "cluster", range: [0.68, 0.86] },
  { id: "b5-2", x: 438, y: 196, scale: 1.06, rotate: 22, tone: "rose", kind: "front", range: [0.71, 0.89] },
  { id: "b5-3", x: 298, y: 224, scale: 1.04, rotate: -18, tone: "baby", kind: "cluster", range: [0.74, 0.91] },
  { id: "b5-4", x: 518, y: 108, scale: 1.0, rotate: 14, tone: "blush", kind: "front", range: [0.77, 0.93] },
  { id: "b5-5", x: 248, y: 254, scale: 0.96, rotate: 30, tone: "ivory", kind: "side", range: [0.79, 0.94] },
  { id: "b5-6", x: 468, y: 228, scale: 0.98, rotate: -24, tone: "baby", kind: "front", range: [0.81, 0.96] },
  { id: "b5-7", x: 184, y: 266, scale: 0.92, rotate: 12, tone: "rose", kind: "side", range: [0.83, 0.97] },
];

function PetalShape({
  colors,
  scaleX = 1,
  scaleY = 1,
}: {
  colors: { outer: string; inner: string; stroke: string };
  scaleX?: number;
  scaleY?: number;
}) {
  return (
    <g transform={`scale(${scaleX} ${scaleY})`}>
      <path
        d="M0 0 C-5.4 -4.1 -7.1 -12.2 -3.1 -15.4 C-1.6 -16.6 -0.6 -14.6 0 -13 C0.6 -14.6 1.6 -16.6 3.1 -15.4 C7.1 -12.2 5.4 -4.1 0 0 Z"
        fill={colors.outer}
        stroke={colors.stroke}
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      <path
        d="M0 -1.2 C-2.5 -3.7 -3.1 -7.6 -1.1 -10 C0 -9 0 -9 1.1 -10 C3.1 -7.6 2.5 -3.7 0 -1.2 Z"
        fill={colors.inner}
        opacity="0.56"
      />
    </g>
  );
}

function BlossomBody({ spec }: { spec: BlossomSpec }) {
  const colors = TONE_FILLS[spec.tone];

  if (spec.kind === "bud") {
    return (
      <g>
        <path d="M-2.2 7L0 1.8L2.2 7Z" fill="#763A4E" opacity="0.88" />
        <path
          d="M0 3C-4.8 1 -5.8 -5.8 0 -10.2C5.8 -5.8 4.8 1 0 3Z"
          fill={colors.inner}
          stroke={colors.stroke}
          strokeWidth="0.65"
        />
        <path d="M0 -9.2C-1.4 -5.2 -1.4 -1.2 0 2" stroke="#FFFDFC" strokeWidth="0.7" opacity="0.65" />
      </g>
    );
  }

  if (spec.kind === "side") {
    // Organic 3/4 profile sakura blossom with subtle calyx stem
    return (
      <g>
        <circle cx="0" cy="-2" r="11" fill={colors.glow} opacity="0.22" />
        <path d="M-2.5 5.5 Q0 2 2.5 5.5 L0 0 Z" fill="#6E3649" opacity="0.75" />
        {[-58, -22, 18, 54].map((deg, i) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <PetalShape
              colors={colors}
              scaleX={i === 0 || i === 3 ? 0.8 : 0.96}
              scaleY={i === 1 || i === 2 ? 0.95 : 0.82}
            />
          </g>
        ))}
        {/* Delicate angled stamens */}
        {[-24, -8, 8, 24].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <line x1="0" y1="0" x2="0" y2="-6.5" stroke="#8C3553" strokeWidth="0.55" opacity="0.75" />
            <circle cx="0" cy="-7" r="0.85" fill="#DF95AE" />
          </g>
        ))}
      </g>
    );
  }

  if (spec.kind === "cluster") {
    // Layered double blossom pair for painterly botanical richness
    return (
      <g>
        <circle cx="3" cy="-2" r="19" fill={colors.glow} opacity="0.2" />
        {/* Back companion blossom, slightly smaller & softer */}
        <g transform="translate(8 -6) rotate(28) scale(0.76)" opacity="0.88">
          {[0, 72, 144, 216, 288].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <PetalShape colors={colors} />
            </g>
          ))}
          <circle cx="0" cy="0" r="1.9" fill="#8C3553" opacity="0.75" />
        </g>
        {/* Front primary blossom */}
        <g>
          {[0, 72, 144, 216, 288].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <PetalShape colors={colors} />
            </g>
          ))}
          {[16, 68, 120, 174, 228, 282, 334].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line x1="0" y1="0" x2="0" y2="-5.4" stroke="#8C3553" strokeWidth="0.55" opacity="0.72" />
              <circle cx="0" cy="-5.8" r="0.8" fill="#DF95AE" />
            </g>
          ))}
          <circle cx="0" cy="0" r="2" fill="#7A2643" opacity="0.82" />
          <circle cx="0" cy="0" r="0.9" fill="#FFF9FA" />
        </g>
      </g>
    );
  }

  // Classic front-facing 5-petal sakura blossom
  return (
    <g>
      <circle cx="0" cy="0" r="13.5" fill={colors.glow} opacity="0.18" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <PetalShape colors={colors} />
        </g>
      ))}
      {[20, 72, 124, 176, 228, 280, 332].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <line x1="0" y1="0" x2="0" y2="-5.2" stroke="#8C3553" strokeWidth="0.55" opacity="0.72" />
          <circle cx="0" cy="-5.6" r="0.8" fill="#DF95AE" />
        </g>
      ))}
      <circle cx="0" cy="0" r="2" fill="#7A2643" opacity="0.82" />
      <circle cx="0" cy="0" r="0.9" fill="#FFF9FA" />
    </g>
  );
}

/**
 * Individual scroll-linked blossom anchored at its exact branch attachment point
 * so it blooms smoothly in place (never slides across the branch or pops).
 */
function AnimatedBlossom({
  spec,
  progress,
  forceFull = false,
}: {
  spec: BlossomSpec;
  progress: MotionValue<number>;
  forceFull?: boolean;
}) {
  const reduced = useReducedMotion();
  const s0 = spec.startScale ?? 0.08;
  const o0 = spec.startOpacity ?? 0;

  const opacity = useTransform(progress, spec.range, [o0, 1]);
  const scale = useTransform(progress, spec.range, [s0 * spec.scale, spec.scale]);
  const rotate = useTransform(progress, spec.range, [spec.rotate - 12, spec.rotate]);

  if (forceFull || reduced) {
    return (
      <g transform={`translate(${spec.x} ${spec.y}) rotate(${spec.rotate}) scale(${spec.scale})`}>
        <BlossomBody spec={spec} />
      </g>
    );
  }

  return (
    <g transform={`translate(${spec.x} ${spec.y})`}>
      <motion.g style={{ opacity, scale, rotate }}>
        <BlossomBody spec={spec} />
      </motion.g>
    </g>
  );
}

/**
 * Bespoke overhanging Japanese cherry blossom bough entering organically from
 * the right viewport margin (zero floating cut-off trunk), with painterly bark
 * knots, tapering fine twigs, soft watercolor blush clouds, and 38 individually
 * scroll-linked botanical blossoms across 4 distinct morphologies.
 */
function SakuraBoughArtwork({
  progress,
  forceFull = false,
  darkMode = false,
  className = "",
}: {
  progress: MotionValue<number>;
  forceFull?: boolean;
  darkMode?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const haloId = `sakura-halo-${uid}`;
  const mistId = `sakura-mist-${uid}`;
  const barkId = `sakura-bark-${uid}`;

  const reduced = useReducedMotion();
  const canopyMistOpacity = useTransform(progress, [0, 0.9], [0.22, 0.72]);

  const barkMain = darkMode ? "#5E3645" : "#442631";
  const barkMid = darkMode ? "#744456" : "#5B3644";
  const barkHighlight = darkMode ? "#8D596C" : "#764B5B";

  return (
    <svg
      viewBox="60 30 540 360"
      fill="none"
      className={className}
      role="img"
      aria-label="Illustrated Japanese cherry blossom bough"
    >
      <defs>
        <radialGradient id={haloId} cx="62%" cy="42%" r="52%">
          <stop offset="0%" stopColor={darkMode ? "#ECB3C6" : "#F8D5E1"} stopOpacity={darkMode ? "0.24" : "0.52"} />
          <stop offset="58%" stopColor={darkMode ? "#B87287" : "#F9E6EC"} stopOpacity={darkMode ? "0.08" : "0.22"} />
          <stop offset="100%" stopColor={darkMode ? "#240F18" : "#FBF6F4"} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={mistId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={darkMode ? "#F4C2D3" : "#F4C2D3"} stopOpacity="0.45" />
          <stop offset="100%" stopColor={darkMode ? "#F4C2D3" : "#F9E6EC"} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={barkId} x1="1" y1="0.8" x2="0" y2="0.2">
          <stop offset="0%" stopColor={barkMain} />
          <stop offset="55%" stopColor={barkMid} />
          <stop offset="100%" stopColor={barkHighlight} />
        </linearGradient>
      </defs>

      {/* Soft spring sunlight glow */}
      <circle cx="385" cy="185" r="205" fill={`url(#${haloId})`} />

      {/* Watercolor blush canopy depth clouds that deepen smoothly with bloom */}
      <motion.g style={{ opacity: forceFull || reduced ? 0.62 : canopyMistOpacity }}>
        <ellipse cx="420" cy="155" rx="95" ry="62" fill={`url(#${mistId})`} />
        <ellipse cx="295" cy="215" rx="85" ry="52" fill={`url(#${mistId})`} />
        <ellipse cx="495" cy="185" rx="75" ry="58" fill={`url(#${mistId})`} />
      </motion.g>

      {/* Primary overhanging cherry bough entering organically from the right edge (x=600) */}
      <path
        d="M604 342 C568 298 532 254 486 218 C444 185 398 168 344 176 C286 185 234 216 178 256 C154 273 132 288 114 298 L118 303 C140 293 164 279 188 263 C244 226 294 198 348 190 C396 183 438 200 476 232 C518 267 552 312 582 362 L604 362 Z"
        fill={`url(#${barkId})`}
      />

      {/* Fine bark grain & organic knot highlight */}
      <path
        d="M588 336 C552 292 518 252 476 220 C438 191 398 178 352 183"
        stroke={barkHighlight}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M562 326 C534 290 506 258 472 232"
        stroke={darkMode ? "#351723" : "#2A151D"}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Upper crown branch arching gracefully upward */}
      <path
        d="M466 206 C482 164 504 128 536 96 C556 76 576 62 598 52 L595 47 C571 58 548 73 526 94 C494 125 469 162 452 200 Z"
        fill={`url(#${barkId})`}
      />

      {/* Graceful secondary twigs & gentle breeze sway */}
      <g className="animate-gentle-sway" style={{ transformOrigin: "475px 210px" }}>
        <path
          d="M424 182 C402 146 378 122 346 102"
          stroke={barkMid}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M394 146 C366 136 334 138 302 150"
          stroke={barkMid}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M334 186 C306 164 274 156 238 164"
          stroke={barkMid}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M276 212 C244 198 206 202 172 220"
          stroke={barkMid}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M294 206 C312 228 334 246 364 256"
          stroke={barkMid}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M484 166 C512 158 542 164 568 178"
          stroke={barkMid}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M446 204 C462 224 484 238 514 244"
          stroke={barkMid}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M212 246 C194 268 176 286 156 302"
          stroke={barkMid}
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Delicate sage-green spring leaves tucked sparingly */}
        <path
          d="M342 108 C334 98 326 94 318 96 C322 106 332 112 342 108 Z"
          fill="#7D8C75"
          opacity="0.44"
        />
        <path
          d="M232 168 C222 158 212 155 204 158 C210 168 220 173 232 168 Z"
          fill="#7D8C75"
          opacity="0.4"
        />
        <path
          d="M526 164 C538 158 548 160 554 166 C544 172 534 171 526 164 Z"
          fill="#7D8C75"
          opacity="0.42"
        />

        {/* 38 individually scroll-linked botanical blossoms blooming in place */}
        {BOUGH_BLOSSOMS.map((spec) => (
          <AnimatedBlossom
            key={spec.id}
            spec={spec}
            progress={progress}
            forceFull={forceFull}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Prominent signature interactive 3D WebGL Sakura bough for the Hero section.
 * Features realistic sculpted 3D blossoms, procedural cherry bark, dynamic
 * slow/fast wind gusts, cursor breeze response, and 3D petal shedding, with
 * seamless SVG fallback if WebGL is unavailable.
 */
export function HeroSakuraTree({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <Sakura3DCanvas
      className={`aspect-[16/10] w-full ${className}`}
      fallback={<SakuraBoughArtwork progress={smoothProgress} className={className} />}
    />
  );
}

/**
 * Full-bloom (Mankai) 3D Sakura canopy arching over the dark plum Contact section.
 */
export function MankaiSakuraTree({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  return (
    <Sakura3DCanvas
      forceFull
      darkMode
      className={`aspect-[16/10] w-full ${className}`}
      fallback={<SakuraBoughArtwork progress={scrollYProgress} forceFull darkMode className={className} />}
    />
  );
}

const BLOOM_PHASES = [
  { at: 0, jp: "蕾", label: "Early Bloom" },
  { at: 0.22, jp: "三分咲", label: "Awakening" },
  { at: 0.46, jp: "五分咲", label: "Mid-Bloom" },
  { at: 0.7, jp: "八分咲", label: "Vibrant" },
  { at: 0.9, jp: "満開", label: "Mankai" },
] as const;

/**
 * Unified, single persistent 3D WebGL Cherry Blossom Bough that accompanies the
 * visitor continuously from Hero (Early Bloom) → Selected Work → Research →
 * Leadership & Experience → Writing → Contact (Full Mankai Bloom).
 *
 * Uses ONE WebGL context for the entire page, smoothly scaling from prominent
 * Hero framing into an unobtrusive upper-right canopy while reading, and
 * expanding back into full Mankai bloom at Contact — with seamless SVG fallback
 * if WebGL is unavailable.
 */
export function SakuraScrollCanopy() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 28,
    restDelta: 0.001,
  });

  // Keep the 3D WebGL canvas at a constant DOM size (never CSS-scaled, which
  // would trigger R3F's ResizeObserver and shift alignment). Only animate soft
  // opacity so the bough stays 100% locked to the right viewport edge.
  const canopyOpacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.84, 0.96],
    [0.98, 0.86, 0.86, 0.96],
  );

  const s2Fill = useTransform(smoothProgress, [0.16, 0.26], [0.22, 1]);
  const s3Fill = useTransform(smoothProgress, [0.4, 0.5], [0.22, 1]);
  const s4Fill = useTransform(smoothProgress, [0.64, 0.74], [0.22, 1]);
  const s5Fill = useTransform(smoothProgress, [0.84, 0.94], [0.22, 1]);
  const lineScaleY = useTransform(smoothProgress, [0, 1], [0.08, 1]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{
          opacity: reduced ? 0.9 : canopyOpacity,
        }}
        className="pointer-events-none fixed right-0 top-12 z-[18] w-[185px] sm:w-[250px] md:top-14 md:w-[340px] lg:w-[480px] xl:w-[540px]"
      >
        <div className="opacity-35 sm:opacity-45 md:opacity-65 lg:opacity-100">
          <Sakura3DCanvas
            className="aspect-[16/10] w-full"
            fallback={<SakuraBoughArtwork progress={smoothProgress} className="h-auto w-full" />}
          />
        </div>
      </motion.div>

      {!reduced && (
        <aside
          aria-label="Cherry blossom bloom progression"
          className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
        >
          <div className="relative flex flex-col items-center gap-4 py-2">
            <div className="absolute bottom-2 top-2 w-px bg-hairline-strong/70" />
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute bottom-2 top-2 w-[1.5px] origin-top bg-cherry/80"
            />

            {BLOOM_PHASES.map((phase, idx) => {
              const dotOpacity =
                idx === 0
                  ? 1
                  : idx === 1
                    ? s2Fill
                    : idx === 2
                      ? s3Fill
                      : idx === 3
                        ? s4Fill
                        : s5Fill;
              return (
                <motion.div
                  key={phase.label}
                  style={{ opacity: dotOpacity }}
                  className="relative z-10 flex items-center"
                  title={`${phase.label} (${phase.jp})`}
                >
                  <span className="block h-2.5 w-2.5 rounded-full border border-cherry bg-blossom-200 shadow-subtle" />
                </motion.div>
              );
            })}
          </div>
          <span className="vertical-label font-mono text-[9px] uppercase tracking-[0.2em] text-rose-muted">
            Bloom
          </span>
        </aside>
      )}
    </>
  );
}
