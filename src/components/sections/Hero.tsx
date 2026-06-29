import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, FileDown, Mail, Terminal, BrainCircuit } from "lucide-react";
import { PROFILE } from "../../lib/data";
import { Button } from "../ui/Button";
import portrait from "../../assets/yasmini.webp";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // smoothed mouse parallax for the portrait card
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section id="top" className="relative flex min-h-[92vh] items-center pt-28 md:pt-20">
      <div className="container-max grid w-full items-center gap-12 md:grid-cols-2 lg:gap-16">
        {/* Left: copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="label mb-5 text-cyan-light"
          >
            Engineer • Researcher • Leader
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
            className="font-sans text-display-lg text-white"
          >
            {PROFILE.firstName}
            <br />
            <span className="text-gradient">{PROFILE.lastName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-muted"
          >
            {PROFILE.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-violet" />}
                <span>{role}</span>
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.28 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.38 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="#projects" variant="primary">
              View Projects <ArrowDown className="h-4 w-4" />
            </Button>
            <Button href={PROFILE.resumeUrl} variant="secondary" download>
              Download Resume <FileDown className="h-4 w-4" />
            </Button>
            <Button href="#contact" variant="ghost" className="px-4">
              Contact Me <Mail className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>

        {/* Right: portrait with parallax */}
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          style={{ perspective: 1000 }}
          className="relative mx-auto w-full max-w-sm md:max-w-md"
        >
          <motion.div
            style={{ rotateX: rx, rotateY: ry, x: tx, y: ty, transformStyle: "preserve-3d" }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
          >
            <img
              src={portrait}
              alt="Portrait of Yasmini Gyawali"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </motion.div>

          {/* floating accent chips */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-10 flex flex-col gap-3"
          >
            <span className="glass flex h-11 w-11 items-center justify-center rounded-full text-violet-light">
              <Terminal className="h-5 w-5" />
            </span>
            <span className="glass flex h-11 w-11 items-center justify-center rounded-full text-cyan-light">
              <BrainCircuit className="h-5 w-5" />
            </span>
          </motion.div>

          <div className="absolute -bottom-8 -right-8 -z-10 h-40 w-40 rounded-full bg-violet/30 blur-3xl" />
          <div className="absolute -left-8 -top-8 -z-10 h-32 w-32 rounded-full bg-cyan/20 blur-3xl" />
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
