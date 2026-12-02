import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ThemeMode } from "../data/portfolio";

export interface CosmicBackdropProps {
  theme: ThemeMode;
}

type StarTone = "warm" | "ice" | "silver" | "lavender" | "cyan";

interface StarNode {
  xRatio: number;
  yRatio: number;
  radius: number;
  depth: number;
  phase: number;
  speed: number;
  tone: StarTone;
  baseAlpha: number;
  isMain: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

const FINE_STAR_COUNT = 950;
const MAIN_STAR_COUNT = 52;
const MILKY_WAY_STAR_COUNT = 380;
const CONSTELLATION_RADIUS = 130;
const DEPTH_LAYERS = [0.14, 0.34, 0.62, 0.92] as const;

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickTone(roll: number): StarTone {
  if (roll < 0.24) return "warm";
  if (roll < 0.52) return "ice";
  if (roll < 0.78) return "silver";
  if (roll < 0.92) return "lavender";
  return "cyan";
}

function createStarfield(): StarNode[] {
  const rand = mulberry32(20260405);
  const stars: StarNode[] = [];

  for (let i = 0; i < FINE_STAR_COUNT; i += 1) {
    const isMilkyWay = i < MILKY_WAY_STAR_COUNT;
    let xRatio: number;
    let yRatio: number;

    if (isMilkyWay) {
      const along = rand();
      const spread = (rand() + rand() + rand() - 1.5) * 0.16;
      xRatio = Math.min(0.998, Math.max(0.002, along + spread * 0.55));
      yRatio = Math.min(0.998, Math.max(0.002, 0.08 + along * 0.84 - spread));
    } else {
      xRatio = rand();
      yRatio = rand();
    }

    const layerIdx = Math.floor(rand() * DEPTH_LAYERS.length);
    const depth = DEPTH_LAYERS[layerIdx];
    const radius = Number((0.35 + rand() * 0.75).toFixed(2));
    const baseAlpha = Number((0.28 + rand() * 0.52 + (isMilkyWay ? 0.08 : 0)).toFixed(2));

    stars.push({
      xRatio,
      yRatio,
      radius,
      depth,
      phase: rand() * Math.PI * 2,
      speed: 0.45 + rand() * 1.1,
      tone: pickTone(rand()),
      baseAlpha: Math.min(0.92, baseAlpha),
      isMain: false,
    });
  }

  for (let i = 0; i < MAIN_STAR_COUNT; i += 1) {
    const alongMilkyWay = i % 3 !== 0;
    let xRatio: number;
    let yRatio: number;
    if (alongMilkyWay) {
      const along = rand();
      const spread = (rand() + rand() - 1.0) * 0.19;
      xRatio = Math.min(0.98, Math.max(0.02, along + spread * 0.45));
      yRatio = Math.min(0.98, Math.max(0.02, 0.08 + along * 0.84 - spread));
    } else {
      xRatio = rand();
      yRatio = rand();
    }

    stars.push({
      xRatio,
      yRatio,
      radius: Number((1.2 + rand() * 0.7).toFixed(2)),
      depth: DEPTH_LAYERS[2 + (i % 2)],
      phase: rand() * Math.PI * 2,
      speed: 0.85 + rand() * 1.35,
      tone: pickTone(rand()),
      baseAlpha: Number((0.72 + rand() * 0.24).toFixed(2)),
      isMain: true,
    });
  }

  return stars;
}

const STATIC_STARS = createStarfield();
const SPINE_TICKS = [0, 20, 40, 60, 80, 100] as const;

export function CosmicBackdrop({ theme }: CosmicBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const cyanOrbX = useTransform(scrollYProgress, [0, 0.5, 1], ["-8vw", "16vw", "-4vw"]);
  const cyanOrbY = useTransform(scrollYProgress, [0, 0.5, 1], ["-10vh", "20vh", "48vh"]);
  const cyanOrbOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    theme === "dark" ? [0.36, 0.54, 0.38] : [0.24, 0.36, 0.26]
  );

  const violetOrbX = useTransform(scrollYProgress, [0, 0.5, 1], ["6vw", "-18vw", "8vw"]);
  const violetOrbY = useTransform(scrollYProgress, [0, 0.5, 1], ["12vh", "-6vh", "-22vh"]);
  const violetOrbOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    theme === "dark" ? [0.34, 0.52, 0.4] : [0.22, 0.34, 0.28]
  );

  const spineDotTransform = useTransform(
    scrollYProgress,
    (progress) => `translate3d(-50%, calc(${(progress * 42).toFixed(3)}vh - 50%), 0)`
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return undefined;
    }

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const isReduced = Boolean(prefersReduced) || reduceMotionQuery.matches;
    const hasFinePointer = finePointerQuery.matches;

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

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      active: false,
    };

    const getToneColor = (tone: StarTone, alpha: number) => {
      if (theme === "dark") {
        switch (tone) {
          case "warm":
            return `rgba(255, 244, 229, ${alpha})`;
          case "ice":
            return `rgba(219, 234, 254, ${alpha})`;
          case "silver":
            return `rgba(241, 245, 249, ${alpha})`;
          case "lavender":
            return `rgba(221, 214, 254, ${alpha})`;
          case "cyan":
            return `rgba(165, 243, 252, ${alpha})`;
        }
      }
      switch (tone) {
        case "warm":
          return `rgba(51, 65, 85, ${(alpha * 0.45).toFixed(3)})`;
        case "ice":
          return `rgba(14, 116, 144, ${(alpha * 0.65).toFixed(3)})`;
        case "silver":
          return `rgba(37, 99, 235, ${(alpha * 0.56).toFixed(3)})`;
        case "lavender":
          return `rgba(109, 40, 217, ${(alpha * 0.58).toFixed(3)})`;
        case "cyan":
          return `rgba(6, 182, 212, ${(alpha * 0.68).toFixed(3)})`;
      }
    };

    const drawMilkyWayBand = (scrollOffset: number) => {
      const diag = Math.hypot(width, height);
      const angle = Math.atan2(height * 0.84, width);
      const bandShiftY = isReduced ? 0 : -(scrollOffset * 0.03) % (height * 0.25);

      ctx.save();
      ctx.translate(width * 0.5, height * 0.52 + bandShiftY);
      ctx.rotate(angle);

      const bandHalfWidth = Math.max(width, height) * 0.34;
      const bandGrad = ctx.createLinearGradient(0, -bandHalfWidth, 0, bandHalfWidth);
      if (theme === "dark") {
        bandGrad.addColorStop(0, "rgba(15, 23, 42, 0)");
        bandGrad.addColorStop(0.28, "rgba(30, 41, 82, 0.14)");
        bandGrad.addColorStop(0.5, "rgba(67, 56, 140, 0.16)");
        bandGrad.addColorStop(0.72, "rgba(30, 58, 95, 0.12)");
        bandGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
      } else {
        bandGrad.addColorStop(0, "rgba(186, 230, 253, 0)");
        bandGrad.addColorStop(0.32, "rgba(186, 230, 253, 0.20)");
        bandGrad.addColorStop(0.5, "rgba(196, 181, 253, 0.18)");
        bandGrad.addColorStop(0.72, "rgba(186, 230, 253, 0.16)");
        bandGrad.addColorStop(1, "rgba(186, 230, 253, 0)");
      }

      ctx.fillStyle = bandGrad;
      ctx.fillRect(-diag * 0.75, -bandHalfWidth, diag * 1.5, bandHalfWidth * 2);

      const coreGlow = ctx.createRadialGradient(
        -diag * 0.08,
        0,
        12,
        -diag * 0.08,
        0,
        bandHalfWidth * 0.9
      );
      if (theme === "dark") {
        coreGlow.addColorStop(0, "rgba(56, 189, 248, 0.07)");
        coreGlow.addColorStop(0.5, "rgba(168, 85, 247, 0.05)");
        coreGlow.addColorStop(1, "rgba(15, 23, 42, 0)");
      } else {
        coreGlow.addColorStop(0, "rgba(6, 182, 212, 0.08)");
        coreGlow.addColorStop(0.5, "rgba(124, 58, 237, 0.05)");
        coreGlow.addColorStop(1, "rgba(242, 246, 252, 0)");
      }
      ctx.fillStyle = coreGlow;
      ctx.fillRect(-diag * 0.75, -bandHalfWidth, diag * 1.5, bandHalfWidth * 2);

      ctx.restore();
    };

    const drawFrame = (timeSec: number, shootingStar: ShootingStar | null) => {
      ctx.clearRect(0, 0, width, height);

      const scrollOffset = isReduced ? 0 : window.scrollY;
      drawMilkyWayBand(scrollOffset);

      const pointerOffsetX =
        !isReduced && pointer.active ? (pointer.x / width - 0.5) * 20 : 0;
      const pointerOffsetY =
        !isReduced && pointer.active ? (pointer.y / height - 0.5) * 18 : 0;

      const nearbyStars: { x: number; y: number; tone: StarTone }[] = [];

      for (let i = 0; i < STATIC_STARS.length; i += 1) {
        const star = STATIC_STARS[i];
        const rawX = star.xRatio * width - pointerOffsetX * star.depth;
        const rawY =
          star.yRatio * height -
          scrollOffset * 0.11 * star.depth -
          pointerOffsetY * star.depth;

        const x = ((rawX % width) + width) % width;
        const y = ((rawY % height) + height) % height;

        const twinkle = isReduced
          ? 1
          : star.isMain
            ? 0.56 + 0.44 * Math.sin(timeSec * star.speed + star.phase)
            : 0.74 + 0.26 * Math.sin(timeSec * star.speed + star.phase);
        const alpha = Number((star.baseAlpha * twinkle).toFixed(3));

        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = getToneColor(star.tone, alpha);
        ctx.fill();

        if (star.isMain && theme === "dark" && star.radius >= 1.5) {
          ctx.beginPath();
          ctx.arc(x, y, star.radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = getToneColor(star.tone, Number((alpha * 0.16).toFixed(3)));
          ctx.fill();
        }

        if (
          !isReduced &&
          pointer.active &&
          (star.isMain || star.radius >= 0.95) &&
          nearbyStars.length < 18
        ) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          if (dx * dx + dy * dy <= CONSTELLATION_RADIUS * CONSTELLATION_RADIUS) {
            nearbyStars.push({ x, y, tone: star.tone });
          }
        }
      }

      if (!isReduced && pointer.active && nearbyStars.length > 1) {
        ctx.lineWidth = 0.75;
        for (let i = 0; i < nearbyStars.length; i += 1) {
          const a = nearbyStars[i];
          for (let j = i + 1; j < nearbyStars.length; j += 1) {
            const b = nearbyStars[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 100) {
              const lineAlpha = Number(
                ((1 - dist / 100) * (theme === "dark" ? 0.28 : 0.2)).toFixed(3)
              );
              ctx.strokeStyle =
                a.tone === "lavender" || b.tone === "lavender"
                  ? `rgba(168, 85, 247, ${lineAlpha})`
                  : `rgba(34, 211, 238, ${lineAlpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      if (shootingStar && !isReduced) {
        const progress = shootingStar.life / shootingStar.maxLife;
        const fade = Math.sin(progress * Math.PI);
        const tailX = shootingStar.x - shootingStar.vx * shootingStar.length;
        const tailY = shootingStar.y - shootingStar.vy * shootingStar.length;

        const gradient = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          tailX,
          tailY
        );
        gradient.addColorStop(
          0,
          theme === "dark"
            ? `rgba(224, 242, 254, ${(0.88 * fade).toFixed(3)})`
            : `rgba(6, 182, 212, ${(0.62 * fade).toFixed(3)})`
        );
        gradient.addColorStop(
          0.45,
          theme === "dark"
            ? `rgba(56, 189, 248, ${(0.42 * fade).toFixed(3)})`
            : `rgba(124, 58, 237, ${(0.28 * fade).toFixed(3)})`
        );
        gradient.addColorStop(1, "rgba(168, 85, 247, 0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    };

    if (isReduced) {
      drawFrame(0, null);
      if (auraRef.current) {
        auraRef.current.style.opacity = "0";
      }
      const handleReducedResize = () => {
        resize();
        drawFrame(0, null);
      };
      window.addEventListener("resize", handleReducedResize);
      return () => {
        window.removeEventListener("resize", handleReducedResize);
      };
    }

    let rafId = 0;
    let lastTime = performance.now();
    let nextMeteorAt = lastTime + 5200;
    let shootingStar: ShootingStar | null = null;
    let auraX = width * 0.5;
    let auraY = height * 0.35;

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      if (hasFinePointer && auraRef.current) {
        auraRef.current.style.opacity = theme === "dark" ? "0.26" : "0.16";
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (auraRef.current) {
        auraRef.current.style.opacity = "0";
      }
    };

    const renderLoop = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!shootingStar && now >= nextMeteorAt) {
        shootingStar = {
          x: width * (0.14 + Math.random() * 0.56),
          y: height * (0.06 + Math.random() * 0.28),
          vx: 1,
          vy: 0.44,
          life: 0,
          maxLife: 0.78,
          length: 88,
        };
        nextMeteorAt = now + 7600 + Math.random() * 6400;
      }

      if (shootingStar) {
        shootingStar.life += dt;
        const speed = 820;
        shootingStar.x += shootingStar.vx * speed * dt;
        shootingStar.y += shootingStar.vy * speed * dt;
        if (shootingStar.life >= shootingStar.maxLife) {
          shootingStar = null;
        }
      }

      if (hasFinePointer && auraRef.current && pointer.active) {
        const lerp = Math.min(1, dt * 10);
        auraX += (pointer.x - auraX) * lerp;
        auraY += (pointer.y - auraY) * lerp;
        auraRef.current.style.transform = `translate3d(${(auraX - 180).toFixed(1)}px, ${(auraY - 180).toFixed(1)}px, 0)`;
      }

      drawFrame(now / 1000, shootingStar);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!document.hidden) {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [theme, prefersReduced]);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Ambient cursor aura (fine pointer only, 0 React re-render) */}
        {!prefersReduced ? (
          <div
            ref={auraRef}
            style={{
              opacity: 0,
              background:
                "radial-gradient(circle, var(--neon-glow-cyan) 0%, var(--neon-glow-violet) 42%, transparent 72%)",
              transitionProperty: "opacity",
              transitionDuration: "260ms",
              transitionTimingFunction: "ease-out",
            }}
            className="hidden pointer-fine:block fixed top-0 left-0 h-[360px] w-[360px] rounded-full blur-3xl will-change-transform pointer-events-none"
          />
        ) : null}

        <motion.div
          style={{
            x: prefersReduced ? 0 : cyanOrbX,
            y: prefersReduced ? 0 : cyanOrbY,
            opacity: prefersReduced ? 0.24 : cyanOrbOpacity,
            background:
              "radial-gradient(circle, var(--neon-glow-cyan) 0%, transparent 72%)",
          }}
          className="absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full blur-3xl will-change-transform"
        />

        <motion.div
          style={{
            x: prefersReduced ? 0 : violetOrbX,
            y: prefersReduced ? 0 : violetOrbY,
            opacity: prefersReduced ? 0.2 : violetOrbOpacity,
            background:
              "radial-gradient(circle, var(--neon-glow-violet) 0%, transparent 74%)",
          }}
          className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full blur-3xl will-change-transform"
        />
      </div>

      {/* Astral Meridian Scroll Spine connecting all 6 chapters */}
      <div
        className="hidden xl:block fixed left-5 top-1/2 -translate-y-1/2 h-[42vh] w-[2px] z-30 pointer-events-none"
        aria-hidden="true"
      >
        <div className="relative h-full w-full rounded-full bg-[var(--border)]">
          <motion.div
            style={{
              scaleY: prefersReduced ? 1 : scrollYProgress,
              transformOrigin: "top",
              background:
                "linear-gradient(to bottom, var(--neon-cyan), var(--neon-violet))",
            }}
            className="h-full w-full rounded-full will-change-transform"
          />

          {SPINE_TICKS.map((pct) => (
            <span
              key={pct}
              style={{ top: `${pct}%` }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-[var(--text-muted)] opacity-55"
            />
          ))}

          {!prefersReduced ? (
            <motion.span
              style={{ transform: spineDotTransform }}
              className="absolute top-0 left-1/2 h-2.5 w-2.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_12px_var(--neon-cyan)] will-change-transform"
            />
          ) : null}
        </div>
      </div>
    </>
  );
}
