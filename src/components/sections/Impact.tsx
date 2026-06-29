import { IMPACT } from "../../lib/data";
import { AnimatedNumber } from "../ui/AnimatedNumber";
import { StaggerGroup, StaggerItem } from "../ui/Reveal";
import { cn } from "../../lib/utils";

export function Impact() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container-max">
        <StaggerGroup
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
          stagger={0.08}
        >
          {IMPACT.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="glass group h-full rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <div
                  className={cn(
                    "mb-2 text-3xl font-bold tracking-tight",
                    stat.accent === "violet" ? "text-violet-light" : "text-cyan-light"
                  )}
                >
                  {stat.value !== null ? (
                    <AnimatedNumber
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  ) : (
                    stat.display
                  )}
                </div>
                <div className="label text-[10px] leading-tight text-subtle">{stat.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
