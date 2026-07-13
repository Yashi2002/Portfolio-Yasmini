import type { ReactNode } from "react";
import { FadeUp, Rule } from "./Reveal";

/**
 * Every section opens the same way: a drawn hairline, a numbered mono label on
 * the left, and an optional editorial statement occupying the right columns.
 * The repetition is the point — it's what turns eight sections into one document.
 */
export function SectionHead({
  index,
  label,
  statement,
  note,
}: {
  index: string;
  label: string;
  statement?: ReactNode;
  note?: ReactNode;
}) {
  return (
    <header className="pt-[clamp(5rem,12vh,9rem)]">
      <Rule />
      <div className="grid-editorial pt-6">
        <div className="col-span-4 md:col-span-3">
          <FadeUp className="flex items-baseline gap-3">
            <span className="font-mono text-label text-accent">{index}</span>
            <span className="label text-muted">{label}</span>
          </FadeUp>
        </div>

        {statement && (
          <div className="col-span-4 mt-8 md:col-span-8 md:col-start-5 md:mt-0">
            <h2 className="display text-d3 text-white">{statement}</h2>
            {note && (
              <FadeUp delay={0.1} className="mt-6 max-w-measure text-body text-muted">
                {note}
              </FadeUp>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
