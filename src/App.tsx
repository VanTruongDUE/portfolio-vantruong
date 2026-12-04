import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { Check } from "lucide-react";
import {
  LANG_STORAGE_KEY,
  PORTFOLIO_DATA,
  type Language,
  type ProjectId,
  type ShowcaseTab,
} from "./data/portfolio";
import { EASE_OUT_EXPO } from "./lib/motion-tokens";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { PortfolioPortal } from "./components/PortfolioPortal";
import { PortfolioShowcase } from "./components/PortfolioShowcase";
import { EcosystemSection } from "./components/EcosystemSection";
import { GalleryStrip } from "./components/GalleryStrip";
import { ContactSection } from "./components/ContactSection";

const CaseStudyModal = lazy(() => import("./components/CaseStudyModal"));
const CommandPalette = lazy(() => import("./components/CommandPalette"));

const TRACKED_SECTION_IDS = [
  "home",
  "about",
  "portfolio",
  "ecosystem",
  "contact",
] as const;

function getInitialLanguage(): Language {
  if (typeof window === "undefined") {
    return "vi";
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "vi" || saved === "en") {
      return saved;
    }
  } catch {
    return "vi";
  }
  return "vi";
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  let succeeded = false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      succeeded = true;
    }
  } catch {
    succeeded = false;
  }

  if (!succeeded && typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.value = text;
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

  return succeeded;
}

function PortfolioShell() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeShowcaseTab, setActiveShowcaseTab] =
    useState<ShowcaseTab>("projects");
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId | null>(
    null
  );
  const [hasLoadedModal, setHasLoadedModal] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isCredentialPreviewOpen, setIsCredentialPreviewOpen] = useState(false);
  const [hasLoadedPalette, setHasLoadedPalette] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>("home");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const content = PORTFOLIO_DATA[lang];
  const selectedProject =
    selectedProjectId !== null
      ? (content.projects.items.find((item) => item.id === selectedProjectId) ??
        null)
      : null;

  const isOverlayOpen = Boolean(selectedProjectId || isPaletteOpen || isCredentialPreviewOpen);
  const isLightSurface =
    activeSectionId === "portfolio" ||
    activeSectionId === "ecosystem" ||
    activeSectionId === "contact";

  // Sync language & document metadata
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;

    const descMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (descMeta) {
      descMeta.content = content.meta.description;
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang, content.meta.title, content.meta.description]);

  // Lenis smooth scrolling (disabled on reduced motion)
  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  // Pause Lenis while modal/palette overlay is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOverlayOpen]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setHasLoadedPalette(true);
        setIsPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Scroll-Spy tracking active chapter + Dark/Light navbar glass polarity
  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    let rafId = 0;

    const resolveActiveSection = () => {
      rafId = 0;
      const pivot = window.innerHeight * 0.36;
      let containingId: string | null = null;
      let lastPassedId: string = "home";

      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= pivot && rect.bottom >= pivot) {
          containingId = id;
          break;
        }
        if (rect.top <= pivot) {
          lastPassedId = id;
        }
      }

      const nextId = containingId ?? lastPassedId;
      setActiveSectionId((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleResolve = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(resolveActiveSection);
    };

    resolveActiveSection();
    window.addEventListener("scroll", scheduleResolve, { passive: true });
    window.addEventListener("resize", scheduleResolve, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleResolve);
      window.removeEventListener("resize", scheduleResolve);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === "vi" ? "en" : "vi"));
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleScrollTo = useCallback(
    (top: number | (() => number), immediate = false) => {
      if (lenisRef.current && !prefersReducedMotion) {
        const lenis = lenisRef.current;
        lenis.start();
        // Focus or native scrolling may have moved the page since Lenis last updated.
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        lenis.scrollTo(typeof top === "function" ? top() : top, {
          immediate,
          force: true,
          onComplete: typeof top === "function" ? () => {
            // Fonts can reflow earlier sections while navigation is animating.
            const finalTop = top();
            if (Math.abs(window.scrollY - finalTop) > 2) {
              lenis.scrollTo(finalTop, { immediate: true, force: true });
            }
          } : undefined,
        });
      } else {
        window.scrollTo({
          top: typeof top === "function" ? top() : top,
          behavior: prefersReducedMotion || immediate ? "instant" : "smooth",
        });
      }
    },
    [prefersReducedMotion]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (sectionId === "home" || sectionId === "top") {
        handleScrollTo(0);
        return;
      }
      const target = document.getElementById(sectionId);
      if (!target) return;
      handleScrollTo(() => target.getBoundingClientRect().top + window.scrollY - 16);
    },
    [handleScrollTo]
  );

  const handleSelectFolder = useCallback(
    (tab: ShowcaseTab) => {
      setActiveShowcaseTab(tab);
      handleNavigateSection("portfolio");
    },
    [handleNavigateSection]
  );

  const handleSelectProject = useCallback((id: ProjectId) => {
    setHasLoadedModal(true);
    setSelectedProjectId(id);
  }, []);

  const handleOpenPalette = useCallback(() => {
    setHasLoadedPalette(true);
    setIsPaletteOpen(true);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(content.contact.info.email);
    if (ok) {
      showToast(`${content.contact.copiedLabel} · ${content.contact.info.email}`);
    }
    return ok;
  }, [content.contact.copiedLabel, content.contact.info.email, showToast]);

  const handleContactFromModal = useCallback(() => {
    setSelectedProjectId(null);
    window.setTimeout(() => {
      handleNavigateSection("contact");
    }, 80);
  }, [handleNavigateSection]);

  return (
    <>
      <div className="relative min-h-screen bg-[#030712]">
        <Navbar
          nav={content.nav}
          lang={lang}
          activeSectionId={activeSectionId}
          isLightSurface={isLightSurface}
          commandHint={content.commandPalette.shortcutHint}
          commandOpenLabel={content.commandPalette.openLabel}
          onOpenPalette={handleOpenPalette}
          onNavigateSection={handleNavigateSection}
          onToggleLang={handleToggleLang}
        />

        <main id="main-content">
          <Hero
            content={content.hero}
            onNavigateSection={handleNavigateSection}
          />
          <AboutSection
            about={content.about}
            heroRole={content.hero.role}
            portraitUrl={content.hero.portraitUrl}
            portraitAlt={content.hero.portraitAlt}
            cvUrl={content.contact.info.cvUrl}
            cvFileName={content.contact.info.cvFileName}
            timeline={content.timeline}
            folders={content.folders}
            lang={lang}
            onNavigateSection={handleNavigateSection}
            onSelectFolder={handleSelectFolder}
          />
          <PortfolioPortal content={content.portal} />
          <PortfolioShowcase
            content={content.showcase}
            projects={content.projects}
            activeTab={activeShowcaseTab}
            onTabChange={setActiveShowcaseTab}
            onSelectProject={handleSelectProject}
            onScrollTo={handleScrollTo}
            onPreviewOpenChange={setIsCredentialPreviewOpen}
          />
          <EcosystemSection
            content={content.ecosystem}
            onSelectProject={handleSelectProject}
          />
          <GalleryStrip content={content.gallery} />
        </main>

        <ContactSection
          content={content.contact}
          guestbook={content.guestbook}
          onCopyEmail={handleCopyEmail}
          onNavigateSection={handleNavigateSection}
        />

        <Suspense fallback={null}>
          {hasLoadedModal || selectedProject !== null ? (
            <CaseStudyModal
              project={selectedProject}
              allProjects={content.projects.items}
              content={content.projects}
              availabilityLabel={content.nav.availabilityLabel}
              contactEmail={content.contact.info.email}
              onClose={() => setSelectedProjectId(null)}
              onSelectProject={handleSelectProject}
              onContactClick={handleContactFromModal}
              onCopyEmail={() => {
                void handleCopyEmail();
              }}
            />
          ) : null}
        </Suspense>

        <Suspense fallback={null}>
          {hasLoadedPalette || isPaletteOpen ? (
            <CommandPalette
              open={isPaletteOpen}
              onClose={() => setIsPaletteOpen(false)}
              content={content}
              lang={lang}
              onSelectProject={handleSelectProject}
              onNavigateSection={handleNavigateSection}
              onToggleLang={handleToggleLang}
              onCopyEmail={() => {
                void handleCopyEmail();
              }}
            />
          ) : null}
        </Suspense>
      </div>

      {/* Global Copy-Email Toast Notification */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
      >
        <AnimatePresence>
          {toastMessage ? (
            <motion.div
              key={toastMessage}
              role="status"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 8, scale: 0.96 }
              }
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 shadow-[0_14px_36px_-10px_rgba(37,99,235,0.45)] sm:text-sm"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{toastMessage}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioShell />
    </MotionConfig>
  );
}

export default App;
