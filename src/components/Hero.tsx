import { useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  ArrowUpRight,
  Download,
  Facebook,
  FileText,
  Github,
  Mail,
} from "lucide-react";
import type { HeroSocialItem, LocaleContent } from "../data/portfolio";
import {
  HERO_TEXT_VARIANTS,
  PORTRAIT_REVEAL,
  TAP_SCALE,
  TILT_SPRING,
} from "../lib/motion-tokens";

interface HeroProps {
  content: LocaleContent["hero"];
}

function getSocialIcon(id: HeroSocialItem["id"]) {
  switch (id) {
    case "github":
      return Github;
    case "facebook":
      return Facebook;
    case "email":
      return Mail;
    default:
      return FileText;
  }
}

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Hero({ content }: HeroProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const rawPortraitX = useMotionValue(0);
  const rawPortraitY = useMotionValue(0);

  const portraitX = useSpring(rawPortraitX, TILT_SPRING);
  const portraitY = useSpring(rawPortraitY, TILT_SPRING);

  function handleStageMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rawPortraitX.set(nx * 12);
    rawPortraitY.set(ny * 8);
  }

  function handleStageLeave() {
    rawPortraitX.set(0);
    rawPortraitY.set(0);
  }

  return (
    <section
      id="top"
      className="relative overflow-x-clip pt-3 pb-16 sm:pt-5 sm:pb-20"
    >
      {/* Gentle bottom transition gradient guiding into Chapter 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-b from-transparent to-[var(--bg-canvas)]/45"
      />

      <div className="container-wide relative z-10">
        <div
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className="group/stage relative mx-auto flex h-[390px] w-full items-end justify-center overflow-visible sm:h-[500px] lg:h-[580px]"
        >
          {/* Enlarged real portrait anchored at bottom, upper half keeps face & collar unobstructed */}
          {!portraitFailed ? (
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: portraitX, y: portraitY }
              }
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
            >
              <motion.img
                src={content.portraitUrl}
                alt={content.portraitAlt}
                variants={PORTRAIT_REVEAL}
                initial={prefersReducedMotion ? false : "hidden"}
                animate="visible"
                onError={() => setPortraitFailed(true)}
                className="pointer-events-auto h-[370px] w-auto object-contain grayscale contrast-[1.06] drop-shadow-[0_-10px_28px_var(--neon-glow-cyan)] transition-[filter,transform] duration-500 ease-out group-hover/stage:grayscale-0 sm:h-[470px] lg:h-[545px]"
              />
            </motion.div>
          ) : null}

          {/* Foreground Display Typography positioned low at lower chest/jacket level */}
          <h1 className="pointer-events-none relative z-30 mb-[2%] flex w-full items-baseline justify-center gap-2.5 text-center text-[clamp(1.85rem,6.1vw,6.2rem)] leading-[0.94] font-extrabold tracking-[-0.03em] whitespace-nowrap select-none sm:mb-[3%] sm:gap-4 lg:mb-[3.5%]">
            <motion.span
              custom={0}
              variants={HERO_TEXT_VARIANTS}
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
              className="text-outline-neon pointer-events-auto block"
            >
              {content.outlineName}
            </motion.span>
            <motion.span
              custom={1}
              variants={HERO_TEXT_VARIANTS}
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
              className="hero-solid-titan pointer-events-auto block text-[var(--text-primary)] drop-shadow-[0_2px_14px_rgba(242,246,252,0.85)] transition-[filter,text-shadow] duration-300 group-hover/stage:drop-shadow-[0_0_22px_var(--neon-glow-violet)] dark:drop-shadow-[0_4px_20px_rgba(5,7,15,0.9)]"
            >
              {content.solidName}
            </motion.span>
          </h1>
        </div>

        {/* Bottom wings: Role/Pitch/CTAs left & Neon interactive social links right */}
        <div className="relative z-40 mt-6 grid grid-cols-1 items-end gap-8 lg:-mt-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {content.role}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {content.pitch}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.a
                href="#projects"
                whileTap={
                  prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                }
                className="neon-pill-primary inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--ink-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-on-solid)]"
              >
                <span>{content.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href="/HoVanTruong-CV.pdf"
                download="HoVanTruong-CV.pdf"
                onMouseMove={updatePointerVars}
                whileTap={
                  prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                }
                className="neon-interactive cosmic-glass inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <Download
                  className="h-4 w-4 text-[var(--neon-cyan)]"
                  aria-hidden="true"
                />
                <span>{content.secondaryCta}</span>
              </motion.a>
            </div>
          </div>

          <ul className="space-y-2 lg:col-span-4 lg:col-start-9">
            {content.socials.map((social) => {
              const Icon = getSocialIcon(social.id);
              return (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    download={social.download}
                    onMouseMove={updatePointerVars}
                    className="neon-interactive cosmic-glass group flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-chip)] text-[var(--neon-cyan)]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{social.label}</span>
                    </span>

                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--neon-cyan)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
