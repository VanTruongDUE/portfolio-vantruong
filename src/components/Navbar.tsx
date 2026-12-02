import { useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, Search, X } from "lucide-react";
import type { Language, LocaleContent } from "../data/portfolio";
import { EASE_OUT_EXPO, TAP_SCALE } from "../lib/motion-tokens";

interface NavbarProps {
  nav: LocaleContent["nav"];
  lang: Language;
  activeSectionId?: string | null;
  isLightSurface?: boolean;
  commandHint?: string;
  commandOpenLabel?: string;
  onOpenPalette?: () => void;
  onNavigateSection?: (sectionId: string) => void;
  onToggleLang: () => void;
}

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

function MiniAstroVisorMascot({ reduced }: { reduced: boolean | null }) {
  return (
    <motion.span
      layoutId={reduced ? undefined : "nav-astro-mascot"}
      aria-hidden="true"
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      className="pointer-events-none absolute -top-5 right-1 z-30 flex items-end"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        className="drop-shadow-[0_4px_10px_rgba(37,99,235,0.45)]"
      >
        {/* Tiny cyan antenna star */}
        <line
          x1="14"
          y1="2"
          x2="14"
          y2="6"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="14" cy="2" r="2" fill="#00D4FF" />
        {/* Helmet dome */}
        <circle
          cx="14"
          cy="14"
          r="9"
          fill="#FFFFFF"
          stroke="#93C5FD"
          strokeWidth="1.2"
        />
        {/* Glowing cyber visor */}
        <rect x="7.5" y="10.2" width="13" height="7" rx="3.5" fill="#08142E" />
        {/* Friendly cyan visor eyes */}
        <circle cx="11.4" cy="13.7" r="1.35" fill="#00D4FF" />
        <circle cx="16.6" cy="13.7" r="1.35" fill="#00D4FF" />
        {/* Cheek shine */}
        <rect
          x="10.2"
          y="10.9"
          width="4"
          height="1"
          rx="0.5"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />
        {/* Little pointer hand tab */}
        <rect
          x="9.5"
          y="21.5"
          width="5"
          height="4.5"
          rx="1.5"
          transform="rotate(-24 9.5 21.5)"
          fill="#FFFFFF"
          stroke="#93C5FD"
          strokeWidth="0.8"
        />
      </svg>
    </motion.span>
  );
}

export function Navbar({
  nav,
  lang,
  activeSectionId,
  isLightSurface = false,
  commandHint = "Ctrl / ⌘ K",
  commandOpenLabel,
  onOpenPalette,
  onNavigateSection,
  onToggleLang,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.25,
  });

  const currentId = activeSectionId ?? nav.links[0]?.id ?? "home";
  const menuAriaLabel = mobileOpen ? nav.menuCloseLabel : nav.menuOpenLabel;

  function handleSectionClick(
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    closeMenu = false
  ) {
    if (closeMenu) {
      setMobileOpen(false);
    }
    if (onNavigateSection) {
      event.preventDefault();
      onNavigateSection(sectionId);
    }
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        {nav.skipToContent}
      </a>

      {/* Global Top Viewport 2px Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
          transformOrigin: "left",
        }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-[#2563EB] via-[#00D4FF] to-[#38BDF8] shadow-[0_0_12px_rgba(0,212,255,0.65)]"
      />

      {/* Centered Floating Frosted Capsule Navbar */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:px-6">
        <div
          className={`pointer-events-auto relative flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-all duration-300 sm:gap-1.5 ${
            isLightSurface
              ? "border-slate-200/90 bg-white/85 text-slate-700 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)]"
              : "border-white/15 bg-[#070D1F]/70 text-slate-200 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.6)]"
          }`}
        >
          {/* Compact mobile current section pill */}
          <span className="px-2.5 text-xs font-bold tracking-tight md:hidden">
            {nav.brand}
          </span>

          {/* Desktop 5-section Capsule Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {nav.links.map((link) => {
              const isActive = currentId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleSectionClick(event, link.id)}
                  className={`relative inline-flex min-h-[36px] items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors lg:px-4 lg:text-[13px] ${
                    isActive
                      ? "text-white"
                      : isLightSurface
                        ? "text-slate-600 hover:text-slate-950"
                        : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="nav-capsule-active"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.1 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] shadow-[0_4px_16px_rgba(37,99,235,0.45)]"
                      />
                      <MiniAstroVisorMascot reduced={prefersReducedMotion} />
                    </>
                  ) : null}

                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Divider */}
          <span
            aria-hidden="true"
            className={`hidden h-5 w-px md:block ${
              isLightSurface ? "bg-slate-200" : "bg-white/15"
            }`}
          />

          {/* Compact Utility Controls (Cmd+K + VI/EN + Mobile Hamburger) */}
          <div className="flex items-center gap-1">
            {onOpenPalette ? (
              <motion.button
                type="button"
                onClick={onOpenPalette}
                onMouseMove={updatePointerVars}
                aria-label={commandOpenLabel ?? commandHint}
                title={commandOpenLabel ?? commandHint}
                whileTap={
                  prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                }
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border text-xs font-medium transition-colors lg:w-auto lg:gap-1.5 lg:px-2.5 ${
                  isLightSurface
                    ? "border-slate-200 bg-slate-100/80 text-slate-700 hover:border-blue-400 hover:text-slate-950"
                    : "border-white/15 bg-white/10 text-slate-200 hover:border-cyan-400/60 hover:text-white"
                }`}
              >
                <Search
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isLightSurface ? "text-[#2563EB]" : "text-[#00D4FF]"
                  }`}
                  aria-hidden="true"
                />
                <kbd className="hidden font-sans text-[10px] font-semibold tracking-wide lg:inline">
                  {commandHint}
                </kbd>
              </motion.button>
            ) : null}

            <motion.button
              type="button"
              onClick={onToggleLang}
              aria-label={nav.langToggleLabel}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className={`inline-flex h-8 min-w-[46px] cursor-pointer items-center justify-center gap-1 rounded-full border px-2 text-[11px] font-semibold transition-colors ${
                isLightSurface
                  ? "border-slate-200 bg-slate-100/80 text-slate-700 hover:border-blue-400"
                  : "border-white/15 bg-white/10 text-slate-200 hover:border-cyan-400/60"
              }`}
            >
              <span
                className={
                  lang === "vi"
                    ? isLightSurface
                      ? "font-bold text-[#2563EB]"
                      : "font-bold text-[#00D4FF]"
                    : "opacity-55"
                }
              >
                VI
              </span>
              <span className="opacity-40">/</span>
              <span
                className={
                  lang === "en"
                    ? isLightSurface
                      ? "font-bold text-[#2563EB]"
                      : "font-bold text-[#00D4FF]"
                    : "opacity-55"
                }
              >
                EN
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuAriaLabel}
              whileTap={prefersReducedMotion ? undefined : { scale: TAP_SCALE }}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors md:hidden ${
                isLightSurface
                  ? "border-slate-200 bg-slate-100/80 text-slate-800"
                  : "border-white/15 bg-white/10 text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className={`fixed inset-x-4 top-20 z-50 rounded-2xl border p-3 backdrop-blur-xl md:hidden ${
              isLightSurface
                ? "border-slate-200 bg-white/95 text-slate-900 shadow-2xl"
                : "border-white/15 bg-[#070D1F]/95 text-white shadow-2xl"
            }`}
          >
            <div className="flex flex-col gap-1">
              {nav.links.map((link) => {
                const isActive = currentId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => handleSectionClick(event, link.id, true)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white"
                        : isLightSurface
                          ? "text-slate-700 hover:bg-slate-100"
                          : "text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
