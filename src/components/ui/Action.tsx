import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

export function Action({
  href,
  children,
  variant = "ghost",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "ivory";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      className={cn(
        "group inline-flex h-11 cursor-pointer items-center justify-center gap-2 border px-5 text-xs font-medium uppercase tracking-[0.1em] transition-colors duration-200 ease-editorial",
        variant === "solid" &&
          "border-burgundy bg-burgundy text-ivory hover:border-burgundy-dark hover:bg-burgundy-dark",
        variant === "ivory" &&
          "border-ivory bg-ivory text-burgundy-dark hover:bg-rose-blush",
        variant === "ghost" &&
          "border-hairline-strong bg-paper text-charcoal hover:border-burgundy hover:text-burgundy",
        className,
      )}
    >
      <span>{children}</span>
      {external && (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.5}
          aria-hidden
        />
      )}
    </a>
  );
}
