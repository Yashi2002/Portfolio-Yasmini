import { FileText, CheckCircle2 } from "lucide-react";
import { RESEARCH } from "../../lib/data";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

/** Stylised Vision Transformer architecture illustration (placeholder). */
function ViTDiagram() {
  return (
    <svg viewBox="0 0 360 240" className="h-auto w-full" role="img" aria-label="Vision Transformer architecture">
      <defs>
        <linearGradient id="vit-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      {/* patch grid */}
      <g opacity="0.9">
        {Array.from({ length: 9 }).map((_, i) => (
          <rect
            key={i}
            x={16 + (i % 3) * 26}
            y={70 + Math.floor(i / 3) * 26}
            width="22"
            height="22"
            rx="3"
            fill="none"
            stroke="url(#vit-grad)"
            strokeWidth="1.2"
          />
        ))}
      </g>
      <text x="50" y="160" fill="#A1A1AA" fontSize="9" fontFamily="monospace" textAnchor="middle">
        Patch Embeddings
      </text>

      {/* arrows */}
      <line x1="98" y1="96" x2="140" y2="96" stroke="url(#vit-grad)" strokeWidth="1.4" />
      <polygon points="140,93 146,96 140,99" fill="#22D3EE" />

      {/* transformer encoder stack */}
      <g>
        {Array.from({ length: 4 }).map((_, i) => (
          <rect
            key={i}
            x={152 + i * 4}
            y={62 + i * 4}
            width="120"
            height="68"
            rx="8"
            fill="rgba(124,58,237,0.08)"
            stroke="url(#vit-grad)"
            strokeWidth="1"
          />
        ))}
        <text x="212" y="100" fill="#fff" fontSize="10" fontFamily="monospace" textAnchor="middle">
          Transformer
        </text>
        <text x="212" y="114" fill="#A1A1AA" fontSize="9" fontFamily="monospace" textAnchor="middle">
          Encoder ×N
        </text>
      </g>

      <line x1="280" y1="96" x2="312" y2="96" stroke="url(#vit-grad)" strokeWidth="1.4" />
      <polygon points="312,93 318,96 312,99" fill="#22D3EE" />

      {/* MLP head */}
      <rect x="318" y="76" width="30" height="40" rx="6" fill="url(#vit-grad)" opacity="0.85" />
      <text x="333" y="132" fill="#A1A1AA" fontSize="8" fontFamily="monospace" textAnchor="middle">
        MLP
      </text>

      {/* nodes pulse */}
      <circle cx="333" cy="96" r="3" fill="#fff">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function Research() {
  return (
    <Section id="research">
      <Reveal>
        <div className="overflow-hidden rounded-2xl glass p-8 md:p-12 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Text */}
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/30 bg-violet/10 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-violet-light">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {RESEARCH.status}
                </span>
                <span className="label text-subtle">{RESEARCH.venue}</span>
              </div>

              <h2 className="font-sans text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                {RESEARCH.title}
              </h2>

              <p className="mt-6 text-base leading-relaxed text-muted">{RESEARCH.summary}</p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {RESEARCH.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-white/80"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="mt-9">
                <Button href="#" variant="secondary">
                  <FileText className="h-4 w-4" />
                  Read Publication
                </Button>
              </div>
            </div>

            {/* Architecture illustration */}
            <div className="relative">
              <div className="rounded-2xl glass-strong p-6">
                <p className="label mb-4 text-[10px] text-cyan-light">Model Architecture</p>
                <ViTDiagram />
                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4">
                  <div>
                    <div className="text-2xl font-bold text-violet-light">92.4%</div>
                    <div className="label text-[10px] text-subtle">Letter Accuracy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cyan-light">98%</div>
                    <div className="label text-[10px] text-subtle">Word Accuracy</div>
                  </div>
                </div>
              </div>
              <div className="absolute -right-8 -top-8 -z-10 h-40 w-40 rounded-full bg-violet/20 blur-3xl" />
              <div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
