import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  download?: boolean;
  external?: boolean;
  type?: "button" | "submit";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-light/60";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet text-white shadow-[0_0_0_0_rgba(124,58,237,0)] hover:shadow-[0_10px_40px_-8px_rgba(124,58,237,0.6)]",
  secondary:
    "glass text-white hover:bg-white/[0.06] hover:border-white/20",
  ghost: "text-muted hover:text-white",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  download,
  external,
  type = "button",
}: Props) {
  const classes = cn(base, variants[variant], className);
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        className={classes}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} type={type} onClick={onClick} className={classes}>
      {children}
    </motion.button>
  );
}
