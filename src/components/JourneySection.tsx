import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import type { LocaleContent } from "../data/portfolio";
import {
  JOURNEY_ROW_VARIANTS,
  VIEWPORT_ONCE,
} from "../lib/motion-tokens";
import { KineticSectionHeading } from "./KineticSectionHeading";

interface JourneySectionProps {
  content: LocaleContent["journey"];
}

export function JourneySection({ content }: JourneySectionProps) {
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [activeRowId, setActiveRowId] = useState<string | null>(
    content.rows[0]?.id ?? null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const previewRowId =
    hoveredRowId ?? activeRowId ?? content.rows[0]?.id ?? null;
  const activeIndex = Math.max(
    0,
    content.rows.findIndex((row) => row.id === previewRowId)
  );
  const previewRow =
    content.rows.find((row) => row.id === previewRowId) ?? null;

  return (
    <section
      id="journey"
      className="relative scroll-mt-20 overflow-x-clip py-16 text-[#F4F7FF] sm:py-22"
    >
      {/* Chapter 5 Feathered Indigo Valley Backdrop (high contrast for white text in both Light & Dark) */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(49,27,107,0.44),rgba(9,11,28,0.94)_74%)]"
      />

      {/* Chapter 5 deep-space shooting star streak accents */}
      <svg
        viewBox="0 0 800 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 z-0 w-[420px] opacity-40 sm:w-[640px]"
      >
        <defs>
          <linearGradient id="journey-streak-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--neon-cyan)" stopOpacity="0" />
            <stop offset="70%" stopColor="var(--neon-cyan)" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="journey-streak-violet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--neon-violet)" stopOpacity="0" />
            <stop offset="75%" stopColor="var(--neon-violet)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--neon-cyan)" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <line
          x1="140"
          y1="145"
          x2="680"
          y2="34"
          stroke="url(#journey-streak-cyan)"
          strokeWidth="1.4"
        />
        <circle cx="680" cy="34" r="2.5" fill="var(--neon-cyan)" />
        <line
          x1="310"
          y1="195"
          x2="740"
          y2="112"
          stroke="url(#journey-streak-violet)"
          strokeWidth="1"
        />
        <circle cx="740" cy="112" r="2" fill="var(--neon-violet)" />
      </svg>

      {/* Countryside Mountain Ridge Silhouette along bottom edge */}
      <svg
        viewBox="0 0 1440 170"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 w-full opacity-55 sm:h-36"
      >
        <defs>
          <linearGradient id="valley-ridge-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1B4B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#05070F" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="valley-ridge-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--neon-cyan)" stopOpacity="0" />
            <stop offset="35%" stopColor="var(--neon-cyan)" stopOpacity="0.28" />
            <stop offset="70%" stopColor="var(--neon-violet)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--neon-violet)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 135 L165 82 L310 112 L495 54 L680 105 L895 42 L1090 96 L1275 64 L1440 110 L1440 170 L0 170 Z"
          fill="url(#valley-ridge-grad)"
        />
        <path
          d="M0 135 L165 82 L310 112 L495 54 L680 105 L895 42 L1090 96 L1275 64 L1440 110"
          stroke="url(#valley-ridge-rim)"
          strokeWidth="1.2"
        />
      </svg>

      <div className="container-wide relative z-10">
        <div className="relative mb-12 flex flex-col justify-between gap-4 sm:mb-16 lg:flex-row lg:items-end">
          <KineticSectionHeading
            watermark={content.watermark}
            title={content.sectionTitle}
            align="left"
            variant="from-right"
            darkSurface
          />

          <p className="tabular-nums text-sm font-medium text-cyan-300/85">
            {content.summaryStat}
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div
            className="relative sm:pl-7 lg:col-span-8"
            onMouseLeave={() => setHoveredRowId(null)}
          >
            {/* Glowing vertical timeline rail (sm+) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-8 bottom-8 left-[9px] hidden w-[2px] rounded-full bg-gradient-to-b from-[var(--neon-cyan)]/60 via-[var(--neon-violet)]/45 to-white/10 shadow-[0_0_12px_var(--neon-glow-cyan)] sm:block"
            />

            <div className="border-t border-white/10">
              {content.rows.map((row, index) => {
                const isHighlighted = index === activeIndex;
                const isDimmed =
                  hoveredRowId !== null && hoveredRowId !== row.id;
                const isSelected = activeRowId === row.id;

                return (
                  <motion.div
                    key={row.id}
                    custom={index}
                    variants={JOURNEY_ROW_VARIANTS}
                    initial={prefersReducedMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    onMouseEnter={() => setHoveredRowId(row.id)}
                    className={`relative border-b border-white/10 transition-opacity duration-200 ${
                      isDimmed ? "opacity-45" : "opacity-100"
                    }`}
                  >
                    {/* Glowing rail node aligned with the vertical timeline rail (sm+) */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-[35px] -left-[23px] hidden h-2.5 w-2.5 rounded-full transition-interactive sm:block ${
                        isHighlighted
                          ? "scale-125 bg-[var(--neon-cyan)] ring-4 ring-cyan-400/25 shadow-[0_0_14px_var(--neon-cyan)]"
                          : "bg-white/30 ring-2 ring-white/10"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setActiveRowId((prev) =>
                          prev === row.id ? null : row.id
                        )
                      }
                      onFocus={() => setHoveredRowId(row.id)}
                      aria-expanded={isSelected}
                      className="flex w-full flex-col justify-between gap-2 py-6 text-left sm:flex-row sm:items-baseline sm:gap-6 sm:py-7"
                    >
                      <div className="flex items-baseline gap-3.5 sm:gap-0">
                        <span
                          aria-hidden="true"
                          className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-interactive sm:hidden ${
                            isHighlighted
                              ? "bg-[var(--neon-cyan)] shadow-[0_0_12px_var(--neon-cyan)]"
                              : "bg-white/25"
                          }`}
                        />
                        <div>
                          <h3 className="text-lg font-medium tracking-tight text-white sm:text-xl">
                            {row.organization}
                          </h3>
                          <p className="mt-1 text-sm text-[#A5B4CF]">
                            {row.role}
                          </p>
                        </div>
                      </div>
                      <span className="tabular-nums shrink-0 pl-5 text-sm text-cyan-200/75 sm:pl-0">
                        {row.period}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected ? (
                        <motion.div
                          key="detail"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            height: {
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.18 },
                          }}
                          className="overflow-hidden lg:hidden"
                        >
                          <p className="pb-5 pl-5 text-sm leading-relaxed text-[#A5B4CF] sm:pl-0">
                            {row.detail}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            {previewRow ? (
              <motion.div
                key={previewRow.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 6, rotate: 4 }
                }
                animate={{ opacity: 1, y: 0, rotate: 4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="cosmic-glass glass-bevel rounded-2xl border border-cyan-400/45 bg-[#0D1222]/85 p-4 shadow-[0_0_36px_-10px_var(--neon-glow-cyan),0_0_28px_-12px_var(--neon-glow-violet)]"
              >
                {previewRow.previewImage &&
                !failedImages[previewRow.previewImage] ? (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-cyan-400/25 bg-black/50">
                    <img
                      src={previewRow.previewImage}
                      alt={previewRow.organization}
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [previewRow.previewImage as string]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/5 px-4 text-center">
                    <span className="text-sm font-semibold tracking-wide text-cyan-100 uppercase">
                      {previewRow.previewTag}
                    </span>
                  </div>
                )}

                <div className="mt-4">
                  <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-cyan-200 uppercase">
                    {previewRow.previewTag}
                  </span>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A5B4CF]">
                    {previewRow.detail}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
