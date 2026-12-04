import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { METEOR_MOTION, STARFIELD_FRAME_INTERVAL_MS } from "../lib/motion-tokens";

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
  const meteorLayerRef = useRef<HTMLDivElement | null>(null);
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
    let lastDrawMs = 0;
    let meteorTimer: number | null = null;
    const activeMeteors = new Set<HTMLSpanElement>();

    const randomBetween = ([min, max]: readonly [number, number]) =>
      min + Math.random() * (max - min);

    const clearMeteor = () => {
      if (meteorTimer !== null) {
        window.clearTimeout(meteorTimer);
        meteorTimer = null;
      }
      activeMeteors.forEach((meteor) => {
        meteor.getAnimations({ subtree: true }).forEach((flight) => flight.cancel());
        meteor.remove();
      });
      activeMeteors.clear();
    };

    const scheduleMeteor = () => {
      if (prefersReducedMotion || !isVisible || document.hidden) return;
      // Exponential waits allow close arrivals and quiet gaps, without a repeating beat.
      const delayMs = Math.max(METEOR_MOTION.minimumIntervalMs,
        -Math.log(1 - Math.random()) * METEOR_MOTION.meanIntervalMs);
      meteorTimer = window.setTimeout(() => {
        meteorTimer = null;
        const layer = meteorLayerRef.current;
        if (!layer || !isVisible || document.hidden) return;
        if (activeMeteors.size >= METEOR_MOTION.maxConcurrent) {
          scheduleMeteor();
          return;
        }

        // Use the visible slice even when the About background spans several screens.
        const rect = container.getBoundingClientRect();
        const visibleTop = Math.max(0, -rect.top);
        const visibleHeight = Math.min(rect.bottom, window.innerHeight) -
          Math.max(rect.top, 0);
        if (visibleHeight <= 0) {
          scheduleMeteor();
          return;
        }

        const depth = randomBetween(METEOR_MOTION.depth);
        const angle = randomBetween(METEOR_MOTION.angleDegrees);
        const radians = angle * Math.PI / 180;
        const direction = Math.random() < 0.5 ? -1 : 1;
        const startY = visibleHeight * (0.04 + Math.random() * (mode === "overlay" ? 0.4 : 0.65));
        const distance = Math.min(
          width * 0.85,
          randomBetween(METEOR_MOTION.travelDistance),
          (visibleHeight * (mode === "overlay" ? 0.68 : 0.95) - startY) / Math.sin(radians)
        );
        const travelX = direction * distance * Math.cos(radians);
        const travelY = distance * Math.sin(radians);
        const duration = randomBetween(METEOR_MOTION.duration) * 1000;
        const brightness = 0.35 + depth * 0.6;
        const meteor = document.createElement("span");
        meteor.className = "sky-meteor";
        meteor.style.setProperty("--meteor-depth", String(depth));
        meteor.style.left = `${width * (0.05 + Math.random() * 0.9)}px`;
        meteor.style.top = `${visibleTop + startY}px`;
        const trail = document.createElement("span");
        trail.className = "sky-meteor-trail";
        trail.style.width = `${Math.min(width * 0.5, randomBetween(METEOR_MOTION.trailLength) * depth)}px`;
        trail.style.height = `${0.7 + depth * 1.4}px`;
        const rotation = direction < 0 ? -angle : 180 + angle;
        trail.style.transform = `rotate(${rotation}deg)`;
        meteor.appendChild(trail);
        layer.appendChild(meteor);

        const flight = meteor.animate([
          { offset: 0, opacity: 0 },
          { offset: 0.12, opacity: brightness },
          { offset: 0.65, opacity: brightness * 0.65 },
          { offset: 1, opacity: 0 },
        ].map(({ offset, opacity }) => ({
          offset,
          opacity,
          transform: `translate3d(${travelX * offset}px, ${travelY * offset}px, 0)`,
        })), { duration, easing: "linear", fill: "both" });
        trail.animate({
          transform: [0.15, 1, 0.8, 0].map((scale) => `rotate(${rotation}deg) scaleX(${scale})`),
        }, { duration, easing: "linear", fill: "both" });
        flight.onfinish = () => {
          meteor.remove();
          activeMeteors.delete(meteor);
        };
        activeMeteors.add(meteor);
        scheduleMeteor();
      }, delayMs);
    };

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
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      // Slow twinkling does not need a full canvas redraw at 120–240 Hz.
      const elapsedMs = nowMs - lastDrawMs;
      if (elapsedMs >= STARFIELD_FRAME_INTERVAL_MS) {
        drawFrame(nowMs * 0.001);
        lastDrawMs = nowMs - elapsedMs % STARFIELD_FRAME_INTERVAL_MS;
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (rafId === null && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!isVisible) return;
      resize();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          resize();
          drawFrame(0);
          startLoop();
          if (meteorTimer === null && activeMeteors.size === 0) scheduleMeteor();
        } else {
          stopLoop();
          clearMeteor();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
        clearMeteor();
      } else {
        startLoop();
        if (meteorTimer === null && activeMeteors.size === 0) scheduleMeteor();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopLoop();
      clearMeteor();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [prefersReducedMotion, mode]);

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
      <div ref={meteorLayerRef} className="absolute inset-0 overflow-hidden" />
    </div>
  );
}
