import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import type { LocaleContent } from "../data/portfolio";
import {
  HORIZON_RISE_VARIANTS,
  SECTION_HEADING_WIPE,
  TAP_SCALE,
  VIEWPORT_ONCE,
} from "../lib/motion-tokens";

interface ContactSectionProps {
  content: LocaleContent["contact"];
}

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function ContactSection({ content }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    const email = content.info.email;
    let succeeded = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        succeeded = true;
      }
    } catch {
      succeeded = false;
    }

    if (!succeeded) {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        succeeded = document.execCommand("copy");
      } catch {
        succeeded = false;
      }
      document.body.removeChild(textarea);
    }

    if (succeeded) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  }

  return (
    <>
      <section
        id="contact"
        className="relative scroll-mt-20 overflow-hidden py-16 text-center sm:py-22"
      >
        {/* Chapter 6: Rising Dawn Horizon Arc */}
        <motion.svg
          viewBox="0 0 1440 340"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          variants={HORIZON_RISE_VARIANTS}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full sm:h-80"
        >
          <defs>
            <linearGradient id="planet-horizon-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--neon-cyan)" stopOpacity="0" />
              <stop offset="28%" stopColor="var(--neon-cyan)" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="72%" stopColor="var(--neon-violet)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--neon-violet)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="planet-horizon-fill" cx="50%" cy="100%" r="72%">
              <stop offset="0%" stopColor="var(--neon-glow-cyan)" stopOpacity="0.38" />
              <stop offset="48%" stopColor="var(--neon-glow-violet)" stopOpacity="0.20" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M0 340 Q720 68 1440 340 L1440 340 L0 340 Z"
            fill="url(#planet-horizon-fill)"
          />
          <path
            d="M0 334 Q720 72 1440 334"
            stroke="url(#planet-horizon-stroke)"
            strokeWidth="2.2"
          />
        </motion.svg>

        <motion.div
          variants={HORIZON_RISE_VARIANTS}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="container-wide relative z-10"
        >
          <span className="cosmic-glass inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--status-dot)] shadow-[0_0_8px_var(--status-dot)]"
            />
            <span>{content.availabilityLabel}</span>
          </span>

          <motion.h2
            variants={SECTION_HEADING_WIPE}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mx-auto mt-6 max-w-4xl text-3xl leading-[1.08] font-extrabold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl lg:text-6xl"
          >
            {content.heading}
          </motion.h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {content.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className="neon-pill-primary inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--ink-solid)] px-6 py-2.5 text-sm font-semibold text-[var(--ink-on-solid)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{content.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{content.primaryCta}</span>
                </>
              )}
            </motion.button>

            <motion.a
              href={content.info.cvUrl}
              download={content.info.cvFileName}
              onMouseMove={updatePointerVars}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className="neon-interactive cosmic-glass inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-medium text-[var(--text-primary)]"
            >
              <Download
                className="h-4 w-4 text-[var(--neon-cyan)]"
                aria-hidden="true"
              />
              <span>{content.downloadCvCta}</span>
            </motion.a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
            <a
              href={`tel:${content.info.phone}`}
              className="tabular-nums transition-interactive hover:text-[var(--neon-cyan)]"
            >
              {content.info.phone}
            </a>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <a
              href={`mailto:${content.info.email}`}
              className="transition-interactive hover:text-[var(--neon-cyan)]"
            >
              {content.info.email}
            </a>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <a
              href={content.info.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-interactive hover:text-[var(--neon-cyan)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <a
              href={content.info.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-interactive hover:text-[var(--neon-cyan)]"
            >
              <span>Facebook</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span>{content.info.location}</span>
          </div>
        </motion.div>
      </section>

      <footer className="cosmic-glass border-t border-[var(--border)] bg-[var(--bg-surface)] py-8">
        <div className="container-wide flex flex-col items-center justify-between gap-3 text-xs text-[var(--text-muted)] sm:flex-row sm:text-sm">
          <p>{content.footerText}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-interactive hover:text-[var(--neon-cyan)]"
          >
            <span>{content.backToTopLabel}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
