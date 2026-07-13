import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "../../hooks/useMagnetic";
import { cn } from "../../lib/utils";

/**
 * The site's only button. It leans toward the cursor, and the arrow slides out
 * on hover while a replacement slides in behind it — a morph rather than a
 * bounce. Renders as <a> so it stays a real, keyboard-reachable link.
 */
export function Action({
  href,
  children,
  variant = "ghost",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const magnet = useMagnetic(0.22);

  return (
    <motion.a
      ref={magnet.ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      style={{ x: magnet.x, y: magnet.y }}
      onMouseMove={magnet.onMouseMove}
      onMouseLeave={magnet.onMouseLeave}
      className={cn(
        "group inline-flex items-center gap-3 border px-5 py-3 font-mono text-label uppercase transition-colors duration-500 ease-editorial",
        variant === "solid"
          ? "border-accent bg-accent text-ink hover:bg-transparent hover:text-accent"
          : "border-line text-muted hover:border-accent hover:text-accent",
        className,
      )}
    >
      {children}
      <span className="relative block h-3 w-3 overflow-hidden">
        <Arrow className="absolute inset-0 transition-transform duration-500 ease-editorial group-hover:translate-x-4 group-hover:-translate-y-4" />
        <Arrow className="absolute inset-0 -translate-x-4 translate-y-4 transition-transform duration-500 ease-editorial group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </motion.a>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d="M2 10 10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
