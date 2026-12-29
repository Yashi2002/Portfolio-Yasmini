import { useEffect, useRef } from "react";
import { sampleWindField } from "./windField";

interface Petal {
  x: number;
  y: number;
  size: number;
  depth: number; // 0.55 (distant/soft) to 1.0 (near)
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
  color: string;
  innerColor: string;
}

const PETAL_PALETTE = [
  { color: "#FBDCE6", innerColor: "#F2B6C9" },
  { color: "#FFF7F9", innerColor: "#F7CEDB" },
  { color: "#F7C9D8", innerColor: "#E49AB2" },
  { color: "#FCEBF1", innerColor: "#F0B9CB" },
];

function createPetal(width: number, height: number, randomY: boolean): Petal {
  const palette = PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];
  const depth = 0.55 + Math.random() * 0.45;
  return {
    x: Math.random() * (width + 120) - 60,
    y: randomY ? 72 + Math.random() * Math.max(200, height - 72) : -18 - Math.random() * 50,
    size: (5.8 + Math.random() * 5.8) * depth,
    depth,
    speedY: (0.34 + Math.random() * 0.52) * depth,
    speedX: (-0.22 + Math.random() * 0.62) * depth,
    swayAmp: (0.3 + Math.random() * 0.72) * depth,
    swayFreq: 0.007 + Math.random() * 0.011,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.02,
    tilt: Math.random() * Math.PI,
    tiltSpeed: 0.01 + Math.random() * 0.018,
    opacity: (0.2 + Math.random() * 0.34) * depth,
    color: palette.color,
    innerColor: palette.innerColor,
  };
}

function drawNotchedPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  // Gently fade petals in the top 76px navbar zone so they never obstruct nav links
  const navFade = p.y < 76 ? Math.max(0, (p.y - 16) / 60) : 1;
  const alpha = p.opacity * navFade;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  const tumble = 0.42 + 0.58 * Math.abs(Math.cos(p.tilt));
  ctx.scale(1, tumble);
  ctx.globalAlpha = alpha;

  const s = p.size;
  const grad = ctx.createLinearGradient(0, -s, 0, s);
  grad.addColorStop(0, p.color);
  grad.addColorStop(1, p.innerColor);

  ctx.beginPath();
  ctx.moveTo(0, s * 0.72);
  ctx.bezierCurveTo(-s * 0.74, s * 0.28, -s * 0.78, -s * 0.65, -s * 0.24, -s * 0.92);
  ctx.quadraticCurveTo(-s * 0.08, -s * 0.72, 0, -s * 0.64);
  ctx.quadraticCurveTo(s * 0.08, -s * 0.72, s * 0.24, -s * 0.92);
  ctx.bezierCurveTo(s * 0.78, -s * 0.65, s * 0.74, s * 0.28, 0, s * 0.72);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

/**
 * Restrained, natural Canvas falling sakura petal system.
 * - Multi-depth drifting petals (14 on desktop, 10 tablet, 6 mobile)
 * - Soft alpha fade across the sticky navbar so nav links stay 100% clear
 * - Subtle organic wind gusts & scroll-breeze response
 * - Automatically pauses when tab is hidden; disabled for prefers-reduced-motion
 */
export function SakuraPetals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const targetCount = width < 640 ? 6 : width < 1024 ? 10 : 14;
    const petals: Petal[] = Array.from({ length: targetCount }, () =>
      createPetal(width, height, true),
    );

    let lastScrollY = window.scrollY;
    let scrollBreeze = 0;
    let frame = 0;
    let rafId = 0;
    let paused = document.hidden;

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBreeze = Math.max(-1.8, Math.min(1.8, scrollBreeze + delta * 0.006));
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (paused) return;

      frame += 1;
      scrollBreeze *= 0.94;

      // Sync with the unified slow/fast spring wind-field engine
      const wind = sampleWindField(performance.now() * 0.001);
      const globalWind = -wind.force * 0.85 - wind.flutter * 0.35;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += p.swayFreq * (1 + wind.gust * 1.45);
        p.rotation += p.rotSpeed * (1 + wind.gust * 1.8) + globalWind * 0.008;
        p.tilt += p.tiltSpeed * (1 + wind.gust * 1.3);

        p.x += p.speedX + Math.sin(p.phase) * p.swayAmp + globalWind * p.depth + scrollBreeze * 0.28;
        p.y += p.speedY * (1 + wind.gust * 0.35) + Math.abs(scrollBreeze) * 0.1;

        if (p.y > height + 24 || p.x > width + 70 || p.x < -70) {
          petals[i] = createPetal(width, height, false);
          if (globalWind < -0.35 && Math.random() < 0.45) {
            petals[i].x = width + 18;
            petals[i].y = 84 + Math.random() * (height * 0.55);
          }
        }

        drawNotchedPetal(ctx, p);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[15]"
    />
  );
}
