import type { ReactNode } from "react";
import { FadeUp, MaskReveal, Rule, SlideLabel } from "./Reveal";
import { SakuraNodeIcon } from "../sakura/BotanicalMotifs";

export function SectionHead({
  index,
  title,
  statement,
  note,
  bloomStage,
}: {
  index?: string;
  title: string;
  statement?: ReactNode;
  note?: ReactNode;
  bloomStage?: string;
}) {
  return (
    <header className="pt-24 md:pt-32">
      <Rule double />
      <div className="grid-editorial pt-8 md:pt-10">
        <div className="col-span-4 md:col-span-4">
          <div className="flex items-center gap-2.5">
            {index && (
              <SlideLabel delay={0.05} className="flex items-center gap-2">
                <SakuraNodeIcon className="h-3.5 w-3.5 text-cherry-muted" filled />
                <span className="font-mono text-xs font-medium tabular text-cherry">
                  §{index}
                </span>
              </SlideLabel>
            )}
            {bloomStage && (
              <SlideLabel delay={0.1}>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-rose-muted">
                  · {bloomStage}
                </span>
              </SlideLabel>
            )}
          </div>
          <h2 className="mt-2 display text-d2 text-charcoal">
            <MaskReveal delay={0.08}>{title}</MaskReveal>
          </h2>
        </div>

        {(statement || note) && (
          <div className="col-span-4 mt-4 md:col-span-8 md:mt-1">
            {statement && (
              <FadeUp delay={0.14}>
                <p className="display text-[clamp(1.65rem,2.8vw,2.45rem)] leading-[1.12] tracking-[-0.018em] text-charcoal">
                  {statement}
                </p>
              </FadeUp>
            )}
            {note && (
              <FadeUp delay={0.22}>
                <p className="mt-3.5 max-w-measure text-body text-taupe">{note}</p>
              </FadeUp>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
