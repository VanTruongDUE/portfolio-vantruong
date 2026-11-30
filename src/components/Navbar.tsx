import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import type { Language, LocaleContent, ThemeMode } from "../data/portfolio";
import { EASE_OUT_EXPO, TAP_SCALE } from "../lib/motion-tokens";

interface NavbarProps {
  nav: LocaleContent["nav"];
  lang: Language;
  theme: ThemeMode;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Navbar({
  nav,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const themeAriaLabel =
    theme === "light" ? nav.themeDarkLabel : nav.themeLightLabel;
  const menuAriaLabel = mobileOpen ? nav.menuCloseLabel : nav.menuOpenLabel;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--ink-solid)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--ink-on-solid)]"
      >
        {nav.skipToContent}
      </a>

      <header className="cosmic-glass sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg-surface)]">
        <div className="container-wide flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            onMouseMove={updatePointerVars}
            className="neon-interactive inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--status-dot)] shadow-[0_0_8px_var(--status-dot)]"
            />
            <span className="truncate">{nav.availabilityLabel}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {nav.links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="group relative inline-flex min-h-[36px] items-center text-sm font-medium text-[var(--text-secondary)] transition-interactive hover:text-[var(--text-primary)]"
              >
                <span>{link.label}</span>
                {link.count ? (
                  <span className="tabular-nums ml-1 text-[11px] text-[var(--text-muted)]">
                    ({link.count})
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-center scale-x-0 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-glow-cyan)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={onToggleLang}
              onMouseMove={updatePointerVars}
              aria-label={nav.langToggleLabel}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className="neon-interactive inline-flex h-9 min-w-[44px] items-center justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span
                className={
                  lang === "vi"
                    ? "font-semibold text-[var(--neon-cyan)]"
                    : "text-[var(--text-muted)]"
                }
              >
                VI
              </span>
              <span className="text-[var(--text-muted)]">/</span>
              <span
                className={
                  lang === "en"
                    ? "font-semibold text-[var(--neon-cyan)]"
                    : "text-[var(--text-muted)]"
                }
              >
                EN
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onToggleTheme}
              onMouseMove={updatePointerVars}
              aria-label={themeAriaLabel}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className="neon-interactive inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--neon-cyan)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--neon-violet)]" aria-hidden="true" />
              )}
            </motion.button>

            <motion.a
              href="#contact"
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className="neon-pill-primary hidden h-9 items-center gap-1.5 rounded-full bg-[var(--ink-solid)] px-4 py-2 text-xs font-semibold text-[var(--ink-on-solid)] sm:inline-flex"
            >
              <span>{nav.talkCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              onMouseMove={updatePointerVars}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuAriaLabel}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className="neon-interactive inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="cosmic-glass border-t border-[var(--border)] bg-[var(--bg-surface)] px-5 py-4 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {nav.links.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-medium text-[var(--text-secondary)] transition-interactive hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                  >
                    <span>{link.label}</span>
                    {link.count ? (
                      <span className="tabular-nums text-xs text-[var(--text-muted)]">
                        ({link.count})
                      </span>
                    ) : null}
                  </a>
                ))}

                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="neon-pill-primary mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--ink-solid)] px-4 text-sm font-semibold text-[var(--ink-on-solid)] sm:hidden"
                >
                  <span>{nav.talkCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
