import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import {
  LANG_STORAGE_KEY,
  PORTFOLIO_DATA,
  THEME_STORAGE_KEY,
  type Language,
  type ProjectCategory,
  type ProjectId,
  type ThemeMode,
} from "./data/portfolio";
import { CosmicBackdrop } from "./components/CosmicBackdrop";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import { JourneySection } from "./components/JourneySection";
import { ContactSection } from "./components/ContactSection";
import { CaseStudyModal } from "./components/CaseStudyModal";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "dark";
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    return "dark";
  }
  return "dark";
}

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

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId | null>(
    null
  );

  const content = PORTFOLIO_DATA[lang];
  const selectedProject =
    selectedProjectId !== null
      ? (content.projects.items.find((item) => item.id === selectedProjectId) ??
        null)
      : null;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    const themeColorMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    if (themeColorMeta) {
      themeColorMeta.content = theme === "dark" ? "#05070F" : "#F2F6FC";
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browser modes
    }
  }, [theme]);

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
      // Ignore storage failures in restricted browser modes
    }
  }, [lang, content.meta.title, content.meta.description]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === "vi" ? "en" : "vi"));
  }, []);

  const handleContactFromModal = useCallback(() => {
    setSelectedProjectId(null);
    window.setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CosmicBackdrop theme={theme} />

      <div className="relative z-10 min-h-screen text-[var(--text-primary)]">
        <Navbar
          nav={content.nav}
          lang={lang}
          theme={theme}
          onToggleLang={handleToggleLang}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content">
          <Hero content={content.hero} />
          <ProjectsSection
            content={content.projects}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProject={setSelectedProjectId}
          />
          <EcosystemSection
            content={content.ecosystem}
            onSelectProject={setSelectedProjectId}
          />
          <CapabilitiesSection content={content.capabilities} lang={lang} />
          <JourneySection content={content.journey} />
          <ContactSection content={content.contact} />
        </main>

        <CaseStudyModal
          project={selectedProject}
          allProjects={content.projects.items}
          content={content.projects}
          availabilityLabel={content.nav.availabilityLabel}
          onClose={() => setSelectedProjectId(null)}
          onSelectProject={setSelectedProjectId}
          onContactClick={handleContactFromModal}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
