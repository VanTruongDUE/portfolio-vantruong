import { useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import type { Language, LocaleContent } from "../data/portfolio";
import {
  CAPABILITY_ROW_VARIANTS,
  SECTION_HEADING_WIPE,
  VIEWPORT_ONCE,
} from "../lib/motion-tokens";

interface CapabilitiesSectionProps {
  content: LocaleContent["capabilities"];
  lang?: Language;
}

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function CapabilitiesSection({
  content,
  lang = "vi",
}: CapabilitiesSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    content.items[0]?.id ?? null
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  function markImageFailed(src: string) {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  }

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="chapter-aurora-band relative scroll-mt-20 overflow-x-clip pt-8 pb-14 sm:pt-10 sm:pb-20"
    >
      {/* Chapter 4 Aurora Borealis curtain waves (feathered top & bottom) */}
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="aurora-curtain-1" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0" />
            <stop offset="35%" stopColor="#A855F7" stopOpacity="0.22" />
            <stop offset="68%" stopColor="#14B8A6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="aurora-curtain-2" x1="1" y1="0" x2="0" y2="0.5">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="40%" stopColor="#14B8A6" stopOpacity="0.18" />
            <stop offset="75%" stopColor="#7C3AED" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 160 C260 65, 520 265, 840 145 C1120 45, 1300 205, 1480 120 L1480 310 C1240 370, 1020 215, 740 310 C450 405, 220 220, -40 320 Z"
          fill="url(#aurora-curtain-1)"
        />
        <path
          d="M-40 280 C280 375, 580 185, 920 295 C1180 375, 1340 250, 1480 295"
          stroke="url(#aurora-curtain-2)"
          strokeWidth="2"
        />
      </svg>

      <div className="container-wide relative z-10">
        <div className="relative mb-7 sm:mb-10">
          <motion.p
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: watermarkX }}
            className="text-[clamp(3.5rem,11vw,8rem)] leading-none font-extrabold tracking-tight text-[var(--watermark)] select-none"
          >
            {content.watermark}
          </motion.p>
          <motion.h2
            variants={SECTION_HEADING_WIPE}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="-mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:-mt-7 sm:text-4xl"
          >
            {content.sectionTitle}
          </motion.h2>
        </div>

        <div className="border-t border-[var(--border)]">
          {content.items.map((item, index) => {
            const isOpen = openId === item.id;
            const previewSrc = item.previewImages[0];

            return (
              <motion.div
                key={item.id}
                custom={index}
                variants={CAPABILITY_ROW_VARIANTS}
                initial={prefersReducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="border-b border-[var(--border)]"
              >
                <div
                  className={
                    isOpen
                      ? "cosmic-glass my-3 rounded-2xl border border-[var(--border-strong)] bg-[#0E1528]/90 text-[#F4F7FF] shadow-[0_0_32px_-12px_var(--neon-glow-cyan)] transition-colors duration-200"
                      : "rounded-xl transition-colors duration-200"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    onMouseMove={isOpen ? undefined : updatePointerVars}
                    aria-expanded={isOpen}
                    aria-label={
                      isOpen
                        ? lang === "vi"
                          ? `Đóng ${item.title}`
                          : `Close ${item.title}`
                        : item.title
                    }
                    className={
                      isOpen
                        ? "flex w-full items-center justify-between gap-4 px-6 pt-6 pb-2 text-left sm:px-8 sm:pt-8"
                        : "neon-interactive group relative flex w-full items-center justify-between gap-4 rounded-xl border border-transparent px-3 py-6 text-left sm:px-4 sm:py-8"
                    }
                  >
                    <h3
                      className={
                        isOpen
                          ? "text-xl font-semibold tracking-tight text-white uppercase sm:text-3xl"
                          : "text-xl font-semibold tracking-tight text-[var(--text-primary)] uppercase sm:text-3xl"
                      }
                    >
                      {item.title}
                    </h3>

                    {isOpen ? (
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-interactive hover:border-cyan-400/50 hover:bg-white/10 hover:text-white">
                        <X className="h-5 w-5" aria-hidden="true" />
                      </span>
                    ) : (
                      <>
                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--neon-cyan)] sm:h-6 sm:w-6"
                          aria-hidden="true"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)] shadow-[0_0_12px_var(--neon-glow-cyan)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                      </>
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="body"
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
                          height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.2 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="flex items-start justify-between gap-6 px-6 pb-6 sm:px-8 sm:pb-8">
                          <div className="max-w-2xl">
                            <p className="mt-1 text-sm leading-relaxed text-[#A5B4CF] sm:text-base">
                              {item.description}
                            </p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {item.techList.map((tech) => (
                                <li
                                  key={tech}
                                  className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-100"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {previewSrc ? (
                            !failedImages[previewSrc] ? (
                              <img
                                src={previewSrc}
                                alt={item.title}
                                onError={() => markImageFailed(previewSrc)}
                                className="hidden aspect-[16/10] w-52 shrink-0 -rotate-[2deg] rounded-xl border border-[var(--neon-cyan)]/45 object-cover object-top shadow-[0_0_24px_-6px_var(--neon-glow-cyan)] lg:block xl:w-60"
                              />
                            ) : (
                              <div
                                aria-hidden="true"
                                className="hidden aspect-[16/10] w-52 shrink-0 -rotate-[2deg] items-center justify-center rounded-xl border border-[var(--neon-cyan)]/40 bg-white/5 px-4 text-center text-xs font-medium text-white/75 shadow-[0_0_24px_-6px_var(--neon-glow-cyan)] lg:flex xl:w-60"
                              >
                                {item.title}
                              </div>
                            )
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
