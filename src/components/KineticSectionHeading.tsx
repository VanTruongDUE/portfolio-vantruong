import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export type HeadingMotionVariant =
  | "from-left"
  | "from-right"
  | "split"
  | "zoom-rise";

export interface KineticSectionHeadingProps {
  watermark?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  headingId?: string;
  align?: "center" | "left";
  variant?: HeadingMotionVariant;
  darkSurface?: boolean;
  watermarkClassName?: string;
  titleClassName?: string;
  className?: string;
}

const HEADING_SPRING = {
  stiffness: 140,
  damping: 26,
  mass: 0.2,
};

function splitTitleIntoHalves(title: string): [string, string] | null {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) {
    return null;
  }
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function KineticSectionHeading({
  watermark,
  eyebrow,
  title,
  subtitle,
  headingId,
  align = "center",
  variant = "from-left",
  darkSurface = false,
  watermarkClassName,
  titleClassName,
  className = "",
}: KineticSectionHeadingProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, HEADING_SPRING);

  const isRightAlignedEntry = variant === "from-right";
  const isZoomRise = variant === "zoom-rise";

  // Giant background watermark glides smoothly in opposition across full scroll window
  const watermarkX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion
      ? [0, 0]
      : variant === "from-left"
        ? [115, -115]
        : [-115, 115]
  );
  const watermarkOpacity = useTransform(
    smoothProgress,
    [0, 0.24, 0.82, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.25, 1, 1, 0.35]
  );

  // Horizontal directional sweep for single-block headings (plateau [0.24..0.82])
  const headingX = useTransform(
    smoothProgress,
    [0, 0.24, 0.82, 1],
    prefersReducedMotion || variant === "split" || isZoomRise
      ? [0, 0, 0, 0]
      : isRightAlignedEntry
        ? [72, 0, 0, -56]
        : [-72, 0, 0, 56]
  );

  // Split halves converge smoothly toward center over plateau then drift apart cleanly on exit
  const splitLeftX = useTransform(
    smoothProgress,
    [0, 0.24, 0.82, 1],
    prefersReducedMotion || variant !== "split" ? [0, 0, 0, 0] : [-54, 0, 0, -44]
  );
  const splitRightX = useTransform(
    smoothProgress,
    [0, 0.24, 0.82, 1],
    prefersReducedMotion || variant !== "split" ? [0, 0, 0, 0] : [54, 0, 0, 44]
  );

  // Rise + subtle scale expand for zoom-rise (never dims at page bottom)
  const headingY = useTransform(
    smoothProgress,
    [0, 0.34, 1],
    prefersReducedMotion ? [0, 0, 0] : isZoomRise ? [38, 0, 0] : [18, 0, 0]
  );
  const headingScale = useTransform(
    smoothProgress,
    [0, 0.34, 1],
    prefersReducedMotion ? [1, 1, 1] : isZoomRise ? [0.92, 1, 1] : [0.97, 1, 1]
  );

  const zoomOpacity = useTransform(
    smoothProgress,
    [0, 0.34, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.2, 1, 1]
  );
  const standardOpacity = useTransform(
    smoothProgress,
    [0, 0.24, 0.82, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.15, 1, 1, 0.22]
  );
  const headingOpacity = isZoomRise ? zoomOpacity : standardOpacity;

  const underlineScaleX = useTransform(
    smoothProgress,
    isZoomRise ? [0, 0.34, 1] : [0, 0.24, 0.82, 1],
    prefersReducedMotion
      ? isZoomRise
        ? [1, 1, 1]
        : [1, 1, 1, 1]
      : isZoomRise
        ? [0.15, 1, 1]
        : [0.15, 1, 1, 0.2]
  );

  const isCentered = align === "center";
  const halves = variant === "split" ? splitTitleIntoHalves(title) : null;

  const resolvedWatermarkClass =
    watermarkClassName ??
    `block leading-none font-extrabold tracking-tight select-none text-[clamp(3rem,10.5vw,8rem)] ${
      darkSurface ? "text-white/[0.06]" : "text-[var(--watermark)]"
    }`;

  const resolvedTitleClass =
    titleClassName ??
    `${watermark && !eyebrow ? "-mt-3 sm:-mt-7" : ""} text-2xl font-bold tracking-tight sm:text-4xl ${
      darkSurface ? "text-white" : "text-[var(--text-primary)]"
    }`;

  return (
    <div
      ref={headerRef}
      className={`relative flex flex-col ${
        isCentered ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {watermark ? (
        <motion.span
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { x: watermarkX, opacity: watermarkOpacity }
          }
          className={`${resolvedWatermarkClass} will-change-transform`}
        >
          {watermark}
        </motion.span>
      ) : null}

      {eyebrow ? (
        <motion.p
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: headingOpacity,
                  y: isZoomRise ? headingY : undefined,
                }
          }
          className={`relative z-10 text-xs font-extrabold tracking-[0.28em] text-[var(--neon-cyan)] uppercase will-change-transform ${
            watermark ? "-mt-3 sm:-mt-5" : ""
          }`}
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <motion.h2
        id={headingId}
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: variant === "split" ? 0 : headingX,
                y: headingY,
                scale: headingScale,
                opacity: headingOpacity,
              }
        }
        className={`relative z-10 will-change-transform ${resolvedTitleClass} ${
          eyebrow ? "mt-2" : ""
        }`}
      >
        {halves ? (
          <span
            className={`inline-flex flex-wrap items-baseline gap-x-2.5 ${
              isCentered ? "justify-center" : "justify-start"
            }`}
          >
            <motion.span
              style={prefersReducedMotion ? undefined : { x: splitLeftX }}
              className="inline-block will-change-transform"
            >
              {halves[0]}
            </motion.span>
            <motion.span
              style={prefersReducedMotion ? undefined : { x: splitRightX }}
              className="inline-block will-change-transform"
            >
              {halves[1]}
            </motion.span>
          </span>
        ) : (
          title
        )}
      </motion.h2>

      {/* Kinetic Cyan-Violet Accent Underline */}
      <motion.span
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : {
                scaleX: underlineScaleX,
                transformOrigin: isCentered ? "center" : "left",
              }
        }
        className="mt-3 block h-[2px] w-14 rounded-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)] shadow-[0_0_12px_var(--neon-glow-cyan)] will-change-transform"
      />

      {subtitle ? (
        <motion.p
          style={
            prefersReducedMotion ? undefined : { opacity: headingOpacity }
          }
          className={`mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
