import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface StarryNightBackdropProps {
  mode?: "full" | "overlay";
  className?: string;
}

interface RuralStar {
  nx: number;
  ny: number;
  radius: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  color: string;
  hasHalo: boolean;
}

const STAR_PALETTE = [
  "#FFFFFF",
  "#DBEAFE",
  "#BAE6FD",
  "#FEF3C7",
] as const;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildRuralStars(count: number, seed: number): RuralStar[] {
  const rand = mulberry32(seed);
  const stars: RuralStar[] = [];
  for (let i = 0; i < count; i++) {
    const brightnessRoll = rand();
    const isBright = brightnessRoll > 0.93;
    const radius = isBright
      ? 1.05 + rand() * 0.3
      : 0.45 + Math.pow(rand(), 1.8) * 0.65;
    const baseAlpha = isBright ? 0.68 + rand() * 0.27 : 0.25 + rand() * 0.48;
    stars.push({
      nx: rand(),
      ny: rand(),
      radius,
      baseAlpha,
      speed: 0.55 + rand() * 1.45,
      phase: rand() * Math.PI * 2,
      color: STAR_PALETTE[Math.floor(rand() * STAR_PALETTE.length)],
      hasHalo: isBright,
    });
  }
  return stars;
}

const RURAL_STARS = buildRuralStars(155, 202605);

export function StarryNightBackdrop({
  mode = "full",
  className = "",
}: StarryNightBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = false;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < RURAL_STARS.length; i++) {
        const star = RURAL_STARS[i];
        const x = star.nx * width;
        const y = star.ny * height;
        const twinkle = prefersReducedMotion
          ? 1
          : 0.68 + 0.32 * Math.sin(timeSec * star.speed + star.phase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        if (star.hasHalo) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.24;
          ctx.fillStyle = star.color;
          ctx.beginPath();
          ctx.arc(x, y, star.radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (nowMs: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      drawFrame(nowMs * 0.001);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (rafId === null && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion || !isVisible) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  const maskClass =
    mode === "overlay"
      ? "[mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_72%)]"
      : "";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${maskClass} ${className}`}
    >
      {mode === "full" ? (
        <>
          <div
            style={{
              backgroundImage: "url('/images/starry-sky-rural.jpg')",
            }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.68]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#02040B]/75 via-[#02040B]/35 to-[#02040B]/85" />
        </>
      ) : null}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
