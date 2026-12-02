import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Compass,
  Copy,
  Download,
  FolderKanban,
  Languages,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import type { Language, LocaleContent, ProjectId, ThemeMode } from "../data/portfolio";
import { EASE_OUT_EXPO } from "../lib/motion-tokens";

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: LocaleContent;
  theme?: ThemeMode;
  lang: Language;
  onSelectProject: (id: ProjectId) => void;
  onNavigateSection?: (sectionId: string) => void;
  onToggleTheme?: () => void;
  onToggleLang: () => void;
  onCopyEmail: () => void;
}

type CommandGroupKey = "navigation" | "projects" | "actions";

interface CommandOption {
  id: string;
  group: CommandGroupKey;
  label: string;
  sublabel?: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

const SECTION_IDS = ["home", "about", "portfolio", "ecosystem", "contact"] as const;

function normalizeVietnamese(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

export function CommandPalette({
  open,
  onClose,
  content,
  theme,
  lang,
  onSelectProject,
  onNavigateSection,
  onToggleTheme,
  onToggleLang,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const listboxId = useId();

  const navigateToSection = useCallback(
    (sectionId: string) => {
      onClose();
      if (onNavigateSection) {
        onNavigateSection(sectionId);
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    },
    [onClose, onNavigateSection, prefersReduced]
  );

  const triggerCvDownload = useCallback(() => {
    const link = document.createElement("a");
    link.href = content.contact.info.cvUrl;
    link.download = content.contact.info.cvFileName;
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
  }, [content.contact.info.cvFileName, content.contact.info.cvUrl, onClose]);

  const allOptions = useMemo<CommandOption[]>(() => {
    const navOptions: CommandOption[] = SECTION_IDS.map((sectionId) => {
      const link = content.nav.links.find((item) => item.id === sectionId);
      const label = link ? link.label : sectionId;
      return {
        id: `nav-${sectionId}`,
        group: "navigation",
        label,
        sublabel: `#${sectionId}`,
        keywords: `${label} ${sectionId} section menu`,
        icon: <Compass className="h-4 w-4" aria-hidden="true" />,
        run: () => navigateToSection(sectionId),
      };
    });

    const projectOptions: CommandOption[] = content.projects.items.map((project) => ({
      id: `project-${project.id}`,
      group: "projects",
      label: project.title,
      sublabel: `${project.badge} · ${project.tags.join(" · ")}`,
      keywords: `${project.title} ${project.subtitle} ${project.badge} ${project.techStack.join(" ")} ${project.summary}`,
      icon: <FolderKanban className="h-4 w-4" aria-hidden="true" />,
      run: () => {
        onClose();
        onSelectProject(project.id);
      },
    }));

    const cpActions = content.commandPalette.actions;
    const actionOptions: CommandOption[] = [
      ...(onToggleTheme
        ? [
            {
              id: "action-theme",
              group: "actions" as const,
              label: cpActions.toggleTheme,
              sublabel: theme === "dark" ? "Dark → Light" : "Light → Dark",
              keywords: `${cpActions.toggleTheme} theme dark light sang toi giao dien`,
              icon:
                theme === "dark" ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                ),
              run: () => {
                onToggleTheme();
                onClose();
              },
            },
          ]
        : []),
      {
        id: "action-lang",
        group: "actions",
        label: cpActions.toggleLang,
        sublabel: lang === "vi" ? "VI → EN" : "EN → VI",
        keywords: `${cpActions.toggleLang} language ngon ngu vietnamese english vi en`,
        icon: <Languages className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: "action-email",
        group: "actions",
        label: cpActions.copyEmail,
        sublabel: content.contact.info.email,
        keywords: `${cpActions.copyEmail} email mail contact lien he copy sao chep ${content.contact.info.email}`,
        icon: <Copy className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "action-cv",
        group: "actions",
        label: cpActions.downloadCv,
        sublabel: content.contact.info.cvFileName,
        keywords: `${cpActions.downloadCv} cv resume pdf download tai`,
        icon: <Download className="h-4 w-4" aria-hidden="true" />,
        run: triggerCvDownload,
      },
    ];

    return [...navOptions, ...projectOptions, ...actionOptions];
  }, [
    content,
    lang,
    navigateToSection,
    onClose,
    onCopyEmail,
    onSelectProject,
    onToggleLang,
    onToggleTheme,
    theme,
    triggerCvDownload,
  ]);

  const filteredOptions = useMemo(() => {
    const normalizedQuery = normalizeVietnamese(query);
    if (!normalizedQuery) {
      return allOptions;
    }
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return allOptions.filter((option) => {
      const haystack = normalizeVietnamese(
        `${option.label} ${option.sublabel ?? ""} ${option.keywords}`
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [allOptions, query]);

  const groupedOptions = useMemo(() => {
    const groups: { key: CommandGroupKey; label: string; items: { option: CommandOption; flatIndex: number }[] }[] = [
      { key: "navigation", label: content.commandPalette.groups.navigation, items: [] },
      { key: "projects", label: content.commandPalette.groups.projects, items: [] },
      { key: "actions", label: content.commandPalette.groups.actions, items: [] },
    ];

    const groupMap = new Map(groups.map((g) => [g.key, g]));
    filteredOptions.forEach((option, flatIndex) => {
      groupMap.get(option.group)?.items.push({ option, flatIndex });
    });

    return groups.filter((g) => g.items.length > 0);
  }, [content.commandPalette.groups, filteredOptions]);

  const safeActiveIndex =
    filteredOptions.length === 0 ? -1 : Math.min(activeIndex, filteredOptions.length - 1);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    setQuery("");
    setActiveIndex(0);

    const previousActive =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      const computedPaddingRight =
        Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`;
    }

    const focusFrame = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      if (previousActive && document.contains(previousActive)) {
        previousActive.focus({ preventScroll: true });
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (filteredOptions.length === 0) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredOptions.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length);
      } else if (event.key === "Enter") {
        const selected = filteredOptions[Math.min(activeIndex, filteredOptions.length - 1)];
        if (selected) {
          event.preventDefault();
          selected.run();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, filteredOptions, onClose, open]);

  useEffect(() => {
    if (!open || safeActiveIndex < 0) {
      return;
    }
    const activeOption = filteredOptions[safeActiveIndex];
    if (!activeOption || !listRef.current) {
      return;
    }
    const element = listRef.current.querySelector<HTMLElement>(
      `[data-command-id="${activeOption.id}"]`
    );
    element?.scrollIntoView({ block: "nearest" });
  }, [filteredOptions, open, safeActiveIndex]);

  const activeOptionId =
    safeActiveIndex >= 0 && filteredOptions[safeActiveIndex]
      ? `${listboxId}-${filteredOptions[safeActiveIndex].id}`
      : undefined;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="command-palette-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={content.commandPalette.openLabel}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/55 px-4 pt-[12vh] pb-6 backdrop-blur-sm sm:pt-[15vh]"
        >
          <motion.div
            key="command-palette-panel"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={(event) => event.stopPropagation()}
            className="cosmic-glass glass-bevel w-full max-w-xl overflow-hidden rounded-2xl bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {/* Search header */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--neon-cyan)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder={content.commandPalette.placeholder}
                aria-label={content.commandPalette.placeholder}
                aria-controls={listboxId}
                aria-activedescendant={activeOptionId}
                aria-autocomplete="list"
                role="combobox"
                aria-expanded="true"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-[15px]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={content.nav.menuCloseLabel}
                className="transition-interactive inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results list */}
            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              data-lenis-prevent
              className="max-h-[56vh] overflow-y-auto px-2 py-2.5"
            >
              {groupedOptions.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
                  {content.commandPalette.emptyText}
                </div>
              ) : (
                groupedOptions.map((group) => (
                  <div key={group.key} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {group.label}
                    </div>
                    <div className="space-y-0.5">
                      {group.items.map(({ option, flatIndex }) => {
                        const isActive = flatIndex === safeActiveIndex;
                        return (
                          <button
                            key={option.id}
                            id={`${listboxId}-${option.id}`}
                            data-command-id={option.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={option.run}
                            className={`transition-interactive flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left ${
                              isActive
                                ? "bg-[var(--bg-chip)] text-[var(--text-primary)] ring-1 ring-[var(--border-strong)]"
                                : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                  isActive
                                    ? "border-[var(--border-strong)] text-[var(--neon-cyan)]"
                                    : "border-[var(--border)] text-[var(--text-muted)]"
                                }`}
                              >
                                {option.icon}
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-medium text-[var(--text-primary)]">
                                  {option.label}
                                </span>
                                {option.sublabel ? (
                                  <span className="block truncate text-xs text-[var(--text-muted)]">
                                    {option.sublabel}
                                  </span>
                                ) : null}
                              </span>
                            </span>
                            <ArrowUpRight
                              className={`h-4 w-4 shrink-0 ${
                                isActive
                                  ? "text-[var(--neon-cyan)] opacity-100"
                                  : "text-[var(--text-muted)] opacity-50"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer keyboard hints */}
            <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 text-[11px] text-[var(--text-muted)]">
              <span className="flex items-center gap-2">
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-sans">↑↓</kbd>
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-sans">Enter</kbd>
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-sans">Esc</kbd>
              </span>
              <span className="font-medium text-[var(--text-secondary)]">
                {content.commandPalette.shortcutHint}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default CommandPalette;
