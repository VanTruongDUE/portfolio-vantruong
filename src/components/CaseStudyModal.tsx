import { type MouseEvent, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { LocaleContent, ProjectId, ProjectItem } from "../data/portfolio";
import { PAGE_OVERLAY_VARIANTS } from "../lib/motion-tokens";
import { ProjectVisual } from "./ProjectVisual";

export interface CaseStudyModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  content: LocaleContent["projects"];
  availabilityLabel: string;
  onClose: () => void;
  onSelectProject: (id: ProjectId) => void;
  onContactClick: () => void;
}

const DETAIL_TITLE_ID = "project-detail-overlay-title";

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - rect.left}px`
  );
  event.currentTarget.style.setProperty(
    "--my",
    `${event.clientY - rect.top}px`
  );
}

function getRelatedProjects(
  currentId: ProjectId,
  allProjects: ProjectItem[]
): ProjectItem[] {
  const currentIndex = allProjects.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) {
    return allProjects.filter((item) => item.id !== currentId).slice(0, 2);
  }

  const ordered: ProjectItem[] = [];
  for (let offset = 1; offset < allProjects.length; offset += 1) {
    const candidate = allProjects[(currentIndex + offset) % allProjects.length];
    if (candidate && candidate.id !== currentId) {
      ordered.push(candidate);
    }
    if (ordered.length === 2) {
      break;
    }
  }
  return ordered;
}

export function CaseStudyModal({
  project,
  allProjects,
  content,
  availabilityLabel,
  onClose,
  onSelectProject,
  onContactClick,
}: CaseStudyModalProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const prefersReducedMotion = useReducedMotion();
  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousActive =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";

    const remainingGap =
      window.innerWidth - document.documentElement.clientWidth;
    const widthDelta =
      scrollbarWidth > 0 && remainingGap < scrollbarWidth
        ? scrollbarWidth - Math.max(0, remainingGap)
        : 0;
    if (widthDelta > 0) {
      const computedPaddingRight =
        Number.parseFloat(window.getComputedStyle(document.body).paddingRight) ||
        0;
      document.body.style.paddingRight = `${computedPaddingRight + widthDelta}px`;
    }

    const rafId = window.requestAnimationFrame(() => {
      backButtonRef.current?.focus({ preventScroll: true });
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      if (previousActive && previousActive.isConnected) {
        previousActive.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  const activeProjectId = project?.id ?? null;

  useEffect(() => {
    if (!activeProjectId || !overlayRef.current) {
      return;
    }
    overlayRef.current.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeProjectId, prefersReducedMotion]);

  const relatedProjects = project
    ? getRelatedProjects(project.id, allProjects)
    : [];

  const storySections = project
    ? [
        {
          id: "problem",
          label: content.caseStudyLabels.problem,
          body: project.caseStudy.problem,
        },
        {
          id: "architecture",
          label: content.caseStudyLabels.architecture,
          body: project.caseStudy.architecture,
        },
        {
          id: "engineering",
          label: content.caseStudyLabels.engineering,
          body: project.caseStudy.engineering,
        },
        {
          id: "outcome",
          label: content.caseStudyLabels.outcome,
          body: project.caseStudy.outcome,
        },
      ]
    : [];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-detail-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={DETAIL_TITLE_ID}
          variants={
            prefersReducedMotion
              ? {
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { duration: 0.15 } },
                  exit: { opacity: 0, transition: { duration: 0.1 } },
                }
              : PAGE_OVERLAY_VARIANTS
          }
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg-canvas)] text-[var(--text-primary)]"
        >
          {/* Ambient Cyan / Violet nebula glow at top of detail overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden"
          >
            <div
              className="absolute -top-24 left-[12%] h-72 w-72 rounded-full opacity-35 blur-3xl"
              style={{ backgroundColor: "var(--neon-glow-cyan)" }}
            />
            <div
              className="absolute -top-20 right-[14%] h-72 w-72 rounded-full opacity-30 blur-3xl"
              style={{ backgroundColor: "var(--neon-glow-violet)" }}
            />
          </div>

          {/* Sticky top bar */}
          <div className="container-wide relative z-10 flex items-center justify-between gap-4 pt-6 pb-4">
            <button
              ref={backButtonRef}
              type="button"
              onClick={onClose}
              onMouseMove={updatePointerVars}
              className="neon-interactive cosmic-glass inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 text-xs font-medium text-[var(--text-primary)]"
            >
              <ArrowLeft
                aria-hidden="true"
                className="relative z-10 h-3.5 w-3.5"
              />
              <span className="relative z-10">{content.backLabel}</span>
            </button>

            <div className="cosmic-glass inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--status-dot)] shadow-[0_0_8px_var(--status-dot)]"
              />
              <span>{availabilityLabel}</span>
            </div>
          </div>

          {/* 2-column detail header */}
          <header className="container-wide relative z-10 grid grid-cols-1 items-end gap-8 py-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1
                id={DETAIL_TITLE_ID}
                className="mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
              >
                {project.title}{" "}
                <span className="mt-2 block text-xl font-normal text-[var(--text-muted)] sm:text-2xl">
                  {content.detailSubtitle}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-pill-primary inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--ink-solid)] px-5 py-2.5 text-sm font-medium text-[var(--ink-on-solid)]"
                  >
                    <span>{content.liveCtaLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                ) : null}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={updatePointerVars}
                  className="neon-interactive cosmic-glass inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <span className="relative z-10">{content.githubCtaLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="relative z-10 h-4 w-4"
                  />
                </a>
              </div>
            </div>

            <dl className="space-y-4 border-t border-[var(--border)] pt-6 lg:col-span-5 lg:border-t-0 lg:pt-0 lg:text-right">
              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)]">
                  {content.roleLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)]">
                  {content.serviceLabel}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.services}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)]">
                  {content.durationLabel}
                </dt>
                <dd className="tabular-nums mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {project.period}
                </dd>
              </div>
              <div>
                <dd className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.techStack.join(" · ")}
                </dd>
              </div>
            </dl>
          </header>

          {/* Hero visual */}
          <div className="container-wide relative z-10">
            <ProjectVisual
              project={project}
              className="rounded-2xl"
              sizes="(min-width: 1280px) 1440px, 100vw"
            />
          </div>

          {/* Editorial Case Study story (max-w-4xl, rule-separated, zero nested cards) */}
          <div className="container-wide relative z-10 py-14">
            <div className="mx-auto max-w-4xl space-y-10">
              {storySections.map((section) => (
                <section
                  key={section.id}
                  className="border-t border-[var(--border)] pt-6"
                >
                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {section.label}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                    {section.body}
                  </p>
                </section>
              ))}

              {project.caseStudy.highlights.length > 0 ? (
                <section className="border-t border-[var(--border)] pt-6">
                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {content.caseStudyLabels.highlights}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {project.caseStudy.highlights.map((item) => (
                      <li
                        key={item}
                        className="tabular-nums flex items-baseline gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[var(--neon-cyan)]"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          </div>

          {/* More Projects + bottom Contact CTA */}
          {relatedProjects.length > 0 ? (
            <section
              aria-labelledby="more-projects-heading"
              className="container-wide relative z-10 border-t border-[var(--border)] py-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2
                  id="more-projects-heading"
                  className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {content.moreProjectsTitle}
                </h2>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="neon-pill-primary inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[var(--ink-solid)] px-4 py-2 text-xs font-medium text-[var(--ink-on-solid)]"
                >
                  <span>{availabilityLabel}</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
                {relatedProjects.map((other) => (
                  <article
                    key={other.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${other.title} — ${content.openCaseStudyLabel}`}
                    onClick={() => onSelectProject(other.id)}
                    onMouseMove={updatePointerVars}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSelectProject(other.id);
                      }
                    }}
                    className="neon-interactive cosmic-glass group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 text-left sm:p-5"
                  >
                    <div className="relative z-10">
                      <ProjectVisual project={other} />
                      <h3 className="mt-4 line-clamp-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                        {other.title}
                      </h3>
                    </div>

                    <div className="relative z-10 mt-4 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {other.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span
                        aria-hidden="true"
                        className="transition-interactive inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] group-hover:border-[var(--neon-cyan)] group-hover:bg-gradient-to-br group-hover:from-[var(--neon-cyan)] group-hover:to-[var(--neon-violet)] group-hover:text-[#05070F] group-hover:shadow-[0_0_14px_var(--neon-glow-cyan)]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
