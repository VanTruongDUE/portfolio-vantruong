import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { PortalContent } from "../data/portfolio";
import { StarryNightBackdrop } from "./StarryNightBackdrop";

export interface PortfolioPortalProps {
  content: PortalContent;
}

export function PortfolioPortal({ content }: PortfolioPortalProps) {
  const letters = Array.from(content.word);
  // Default select middle-right letter ('F' in PORTFOLIO, index 4)
  const [selectedIndex, setSelectedIndex] = useState(Math.min(4, letters.length - 1));
  const portalRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: portalRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.2,
  });

  const letterOriginX = `${(((selectedIndex + 0.5) / Math.max(letters.length, 1)) * 100).toFixed(2)}%`;

  // Wordmark scales smoothly into the chosen letter, then hands off to a sharp vector portal bloom before any bitmap pixelation
  const portalScale = useTransform(smoothProgress, [0.1, 0.66], [1, 4.8]);
  const portalFade = useTransform(smoothProgress, [0.1, 0.44, 0.64], [1, 1, 0]);
  const orbScale = useTransform(smoothProgress, [0.22, 0.78], [0.05, 16]);
  const orbOpacity = useTransform(smoothProgress, [0.22, 0.46, 0.84], [0, 0.96, 1]);
  const floodOpacity = useTransform(smoothProgress, [0.48, 0.82], [0, 1]);
  const hintOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0]);

  if (prefersReducedMotion) {
    return (
      <section
        id="portfolio-portal"
        aria-label={content.ariaGroupLabel}
        className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#0F172A] to-white py-20 text-center"
      >
        <div className="container-wide relative z-10 flex flex-col items-center">
          <p className="mb-4 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-cyan-200">
            {content.instruction}
          </p>
          <div
            role="radiogroup"
            aria-label={content.ariaGroupLabel}
            className="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
          >
            {letters.map((char, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={`${char}-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${content.letterAriaPrefix} ${char}`}
                  onClick={() => setSelectedIndex(idx)}
                  className={`cursor-pointer rounded-xl px-1.5 text-[clamp(2.5rem,9vw,7.5rem)] leading-none font-black tracking-tight transition-transform ${
                    isSelected
                      ? "text-[#00D4FF] ring-2 ring-[#00D4FF]/60"
                      : "text-white hover:text-cyan-300"
                  }`}
                >
                  {char}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={portalRef}
      id="portfolio-portal"
      aria-label={content.ariaGroupLabel}
      className="relative h-[165vh] bg-[#02040B]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden">
        <StarryNightBackdrop mode="full" />

        {/* Subtle radial portal aura behind wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(37,99,235,0.22),rgba(0,212,255,0.08)_45%,transparent_75%)]"
        />

        <motion.p
          style={{ opacity: hintOpacity }}
          className="relative z-20 mb-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-200/90 backdrop-blur-md"
        >
          {content.instruction}
        </motion.p>

        {/* Interactive PORTFOLIO wordmark Zoom Gate */}
        <motion.div
          role="radiogroup"
          aria-label={content.ariaGroupLabel}
          style={{
            scale: portalScale,
            opacity: portalFade,
            transformOrigin: `${letterOriginX} 50%`,
          }}
          className="relative z-20 flex items-center justify-center select-none will-change-transform"
        >
          {letters.map((char, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={`${char}-${idx}`}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${content.letterAriaPrefix} ${char}`}
                onClick={() => setSelectedIndex(idx)}
                className={`cursor-pointer rounded-xl px-0.5 text-[clamp(2.5rem,9.8vw,8.5rem)] leading-none font-black tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF] sm:px-1.5 ${
                  isSelected
                    ? "scale-110 text-[#00D4FF] drop-shadow-[0_0_26px_rgba(0,212,255,0.65)] ring-1 ring-[#00D4FF]/50"
                    : "text-white/90 hover:text-cyan-300"
                }`}
              >
                {char}
              </button>
            );
          })}
        </motion.div>

        {/* Optical Portal Core Orb anchored to the selected letter (crisp vector zoom into white) */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: orbScale,
            opacity: orbOpacity,
            left: letterOriginX,
            top: "52%",
          }}
          className="pointer-events-none absolute z-25 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#f8fafc_55%,rgba(0,212,255,0.45)_82%,transparent_100%)] shadow-[0_0_90px_rgba(0,212,255,0.65)] will-change-transform"
        />

        {/* Smooth full-screen Light-Half White Polarity Flood at portal exit */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: floodOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-white"
        />
      </div>
    </section>
  );
}
