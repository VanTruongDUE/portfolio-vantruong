import {
  type CSSProperties,
  type MouseEvent,
  useRef,
} from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
} from "lucide-react";
import type {
  LocaleContent,
  ProjectCategory,
  ProjectId,
  ProjectItem,
} from "../data/portfolio";
import {
  EASE_OUT_EXPO,
  TAP_SCALE,
} from "../lib/motion-tokens";
import { ProjectVisual } from "./ProjectVisual";
import { KineticSectionHeading } from "./KineticSectionHeading";

export interface ProjectsSectionProps {
  content: LocaleContent["projects"];
  activeCategory: ProjectCategory;
  onCategoryChange: (c: ProjectCategory) => void;
  onSelectProject: (id: ProjectId) => void;
}

function matchesCategory(
  project: ProjectItem,
  category: ProjectCategory
): boolean {
  if (category === "all") {
    return true;
  }
  return project.domain === "both" || project.domain === category;
}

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

function formatLayerNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

function scrollToProjectLayer(
  projectId: ProjectId,
  index: number,
  prefersReducedMotion: boolean | null
) {
  if (typeof window === "undefined") {
    return;
  }
  const anchor = document.getElementById(`project-layer-${projectId}`);
  if (!anchor) {
    return;
  }
  const stickyOffset = window.innerWidth >= 1024 ? 74 + index * 10 : 88;
  const targetY = Math.max(
    0,
    anchor.getBoundingClientRect().top + window.scrollY - stickyOffset
  );
  window.scrollTo({
    top: targetY,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

interface ProjectLayerCardProps {
  project: ProjectItem;
  allVisible: ProjectItem[];
  index: number;
  total: number;
  content: LocaleContent["projects"];
  deckProgress: MotionValue<number>;
  prefersReducedMotion: boolean | null;
  onSelectProject: (id: ProjectId) => void;
}

function ProjectLayerCard({
  project,
  allVisible,
  index,
  total,
  content,
  deckProgress,
  prefersReducedMotion,
  onSelectProject,
}: ProjectLayerCardProps) {
  const isLast = index === total - 1;
  const stickyTopPx = 74 + index * 10;

  // Each covered layer subtly scales down & dims only while the next layer slides over it
  const transitionSpan = total > 1 ? 1 / (total - 1) : 1;
  const startProgress = index * transitionSpan;
  const endProgress = Math.min(1, (index + 1) * transitionSpan);

  const scale = useTransform(
    deckProgress,
    [startProgress, endProgress],
    prefersReducedMotion || isLast ? [1, 1] : [1, 0.945]
  );
  const depthVeilOpacity = useTransform(
    deckProgress,
    [startProgress, endProgress],
    prefersReducedMotion || isLast ? [0, 0] : [0, 0.24]
  );

  const layerNumber = formatLayerNumber(index);
  const totalNumber = String(total).padStart(2, "0");
  const topHighlights = project.caseStudy.highlights.slice(0, 3);

  return (
    <>
      {/* Non-sticky anchor marker ensures deterministic jump-to-layer coordinates up or down */}
      <span
        id={`project-layer-${project.id}`}
        aria-hidden="true"
        className="pointer-events-none block h-0 scroll-mt-24"
      />

      <motion.article
        aria-label={`${content.layerPrefix} ${layerNumber}: ${project.title}`}
        onMouseMove={updatePointerVars}
        style={
          {
            "--layer-top": `${stickyTopPx}px`,
            zIndex: index + 1,
            scale: prefersReducedMotion || isLast ? undefined : scale,
            transformOrigin: "center top",
          } as CSSProperties & {
            scale?: MotionValue<number>;
          }
        }
        className={`project-layer-neon-${index % 6} glass-bevel neon-interactive relative rounded-2xl border border-[var(--border)] bg-white/[0.98] p-4 shadow-[0_-16px_42px_-16px_rgba(15,23,42,0.16),0_0_30px_-18px_var(--neon-glow-cyan)] backdrop-blur-xl transition-colors duration-300 sm:p-5 lg:sticky lg:top-[var(--layer-top)] lg:p-6 dark:bg-[#091022]/[0.97] dark:shadow-[0_-20px_50px_-14px_rgba(0,0,0,0.85),0_0_38px_-16px_var(--neon-glow-cyan)] ${
          isLast ? "mb-0" : "mb-7 lg:mb-20 xl:mb-24"
        }`}
      >
        {/* Top cyan-violet luminous hairline differentiating stacked edges */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-90 shadow-[0_0_12px_var(--neon-glow-cyan)]"
        />

        {/* Depth veil darkened gently as subsequent layers rise above this card */}
        {!prefersReducedMotion && !isLast ? (
          <motion.div
            aria-hidden="true"
            style={{ opacity: depthVeilOpacity }}
            className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] bg-[#04060E]"
          />
        ) : null}

        {/* Card Top Layer Bar */}
        <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="tabular-nums inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-chip)] px-3 py-1 text-xs font-semibold tracking-wider text-[var(--neon-cyan)] uppercase shadow-[0_0_14px_-4px_var(--neon-glow-cyan)]">
              <Layers aria-hidden="true" className="h-3.5 w-3.5" />
              <span>
                {content.layerPrefix} {layerNumber} / {totalNumber}
              </span>
            </span>

            <span className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
              {project.period}
            </span>

            <span className="hidden rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[var(--text-muted)] uppercase sm:inline-flex">
              {project.badge}
            </span>
          </div>

          {/* 6-Layer quick-jump progress dots */}
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={content.scrollLayersHint}
          >
            {allVisible.map((item, dotIdx) => {
              const isCurrent = dotIdx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    scrollToProjectLayer(item.id, dotIdx, prefersReducedMotion)
                  }
                  aria-label={`${content.layerPrefix} ${formatLayerNumber(dotIdx)}: ${item.title}`}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex min-h-[28px] cursor-pointer items-center justify-center rounded-full px-1 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neon-cyan)] ${
                    isCurrent
                      ? "bg-[var(--bg-chip)] px-2 text-[var(--neon-cyan)]"
                      : "hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "w-6 bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)] shadow-[0_0_10px_var(--neon-glow-cyan)]"
                        : "w-2 bg-[var(--border)] hover:bg-[var(--text-muted)]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Content: Left (Visual + Story) | Right (Technical & Domain Specs) */}
        <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* LEFT COLUMN: Project Image + Core Content & Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <button
                type="button"
                onClick={() => onSelectProject(project.id)}
                aria-label={`${project.title} — ${content.openCaseStudyLabel}`}
                className="group block w-full cursor-pointer rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--neon-cyan)]"
              >
                <ProjectVisual
                  project={project}
                  className="max-h-[230px] sm:max-h-[270px] lg:max-h-[245px] xl:max-h-[285px]"
                />
              </button>

              <div className="mt-4">
                <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--neon-cyan)]">
                  {project.subtitle}
                </p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-3.5">
              <motion.button
                type="button"
                onClick={() => onSelectProject(project.id)}
                whileTap={
                  prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                }
                className="neon-pill-primary inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--ink-solid)] px-4.5 py-2 text-xs font-semibold text-[var(--ink-on-solid)] sm:text-sm"
              >
                <span>{content.openCaseStudyLabel}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </motion.button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-interactive inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] sm:text-sm"
              >
                <Github aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{content.githubCtaLabel}</span>
              </a>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-interactive inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] sm:text-sm"
                >
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{content.liveCtaLabel}</span>
                </a>
              ) : null}
            </div>
          </div>

          {/* RIGHT COLUMN: Technical & Domain Specifications ("Thông tin chuyên môn") */}
          <aside
            aria-label={`${content.specPanelTitle} — ${project.title}`}
            className="flex flex-col justify-between gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]/90 p-4 sm:p-5 lg:col-span-5"
          >
            <div className="space-y-3.5">
              {/* Eyebrow Header */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_8px_var(--neon-glow-cyan)]"
                  />
                  <span className="text-xs font-bold tracking-wider text-[var(--neon-cyan)] uppercase">
                    {content.specPanelTitle}
                  </span>
                </div>
                <span className="tabular-nums text-[11px] font-medium text-[var(--text-muted)]">
                  #{layerNumber}
                </span>
              </div>

              {/* Role & Scope Metadata */}
              <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2">
                  <dt className="text-[11px] font-medium text-[var(--text-muted)] uppercase">
                    {content.roleLabel}
                  </dt>
                  <dd className="mt-0.5 line-clamp-1 text-xs font-semibold text-[var(--text-primary)]">
                    {project.role}
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2">
                  <dt className="text-[11px] font-medium text-[var(--text-muted)] uppercase">
                    {content.serviceLabel}
                  </dt>
                  <dd className="mt-0.5 line-clamp-1 text-xs font-semibold text-[var(--text-primary)]">
                    {project.services}
                  </dd>
                </div>
              </dl>

              {/* Architecture / BA System Design */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {content.caseStudyLabels.architecture}
                </h4>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                  {project.caseStudy.architecture}
                </p>
              </div>

              {/* Verified Highlights */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {content.caseStudyLabels.highlights}
                </h4>
                <ul className="mt-1.5 space-y-1.5">
                  {topHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-snug text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--neon-cyan)]"
                      />
                      <span className="line-clamp-1">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {content.techStackLabel}
                </h4>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Outcome Strip */}
            <div className="border-t border-[var(--border)] pt-2.5">
              <div className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                {content.caseStudyLabels.outcome}
              </div>
              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-primary)]">
                {project.caseStudy.outcome}
              </p>
            </div>
          </aside>
        </div>
      </motion.article>
    </>
  );
}

interface ProjectLayerDeckProps {
  visibleProjects: ProjectItem[];
  content: LocaleContent["projects"];
  prefersReducedMotion: boolean | null;
  onSelectProject: (id: ProjectId) => void;
}

function ProjectLayerDeck({
  visibleProjects,
  content,
  prefersReducedMotion,
  onSelectProject,
}: ProjectLayerDeckProps) {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: deckProgress } = useScroll({
    target: deckRef,
    offset: ["start 80px", "end end"],
  });

  return (
    <motion.div
      ref={deckRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="relative mt-6 lg:pb-24"
    >
      {visibleProjects.map((project, index) => (
        <ProjectLayerCard
          key={project.id}
          project={project}
          allVisible={visibleProjects}
          index={index}
          total={visibleProjects.length}
          content={content}
          deckProgress={deckProgress}
          prefersReducedMotion={prefersReducedMotion}
          onSelectProject={onSelectProject}
        />
      ))}
    </motion.div>
  );
}

export function ProjectsSection({
  content,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects = content.items.filter((project) =>
    matchesCategory(project, activeCategory)
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-section-heading"
      className="chapter-observatory relative scroll-mt-20 overflow-x-clip py-14 sm:py-20"
    >
      {/* Chapter 2 Astronomical Observatory meridian rings & compass reticle SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-4 z-0 mx-auto h-auto w-full max-w-[1600px] opacity-40"
      >
        <circle
          cx="720"
          cy="410"
          r="260"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <circle
          cx="720"
          cy="410"
          r="420"
          stroke="var(--neon-violet)"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <ellipse
          cx="720"
          cy="410"
          rx="580"
          ry="210"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <ellipse
          cx="720"
          cy="410"
          rx="210"
          ry="580"
          transform="rotate(-18 720 410)"
          stroke="var(--neon-violet)"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <line
          x1="80"
          y1="410"
          x2="1360"
          y2="410"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
        <line
          x1="720"
          y1="30"
          x2="720"
          y2="790"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
        <path
          d="M96 96 L96 64 L128 64 M1344 96 L1344 64 L1312 64 M96 724 L96 756 L128 756 M1344 724 L1344 756 L1312 756"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />
        <path
          d="M140 160 L360 235 L620 140 L940 250 L1290 155"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.26"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="140" cy="160" r="3" fill="var(--neon-cyan)" fillOpacity="0.6" />
        <circle cx="360" cy="235" r="3.5" fill="var(--neon-violet)" fillOpacity="0.55" />
        <circle cx="620" cy="140" r="2.5" fill="var(--neon-cyan)" fillOpacity="0.6" />
        <circle cx="940" cy="250" r="3" fill="var(--neon-cyan)" fillOpacity="0.5" />
        <circle cx="1290" cy="155" r="3.5" fill="var(--neon-violet)" fillOpacity="0.6" />
        <circle cx="720" cy="150" r="2.5" fill="var(--neon-cyan)" fillOpacity="0.5" />
        <circle cx="720" cy="670" r="2.5" fill="var(--neon-violet)" fillOpacity="0.5" />
      </svg>

      <div className="container-wide relative z-10">
        {/* Centered scroll-linked kinetic header */}
        <KineticSectionHeading
          watermark={content.watermark}
          title={content.sectionTitle}
          headingId="projects-section-heading"
          align="center"
          variant="from-right"
        />

        {/* Horizontal filter + view-all bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-3">
          <div
            role="tablist"
            aria-label={content.sectionTitle}
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {content.filters.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(filter.id)}
                  className={`transition-interactive relative min-h-[40px] cursor-pointer rounded-md pb-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--neon-cyan)] ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{filter.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)] shadow-[0_0_14px_var(--neon-glow-cyan)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <a
            href="https://github.com/VanTruongDUE"
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={updatePointerVars}
            className="glass-bevel neon-interactive cosmic-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neon-cyan)]"
          >
            <span className="relative z-10">{content.viewAllLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="relative z-10 h-3.5 w-3.5"
            />
          </a>
        </div>

        {/* Scroll guidance strip & quick layer pills */}
        {visibleProjects.length > 0 ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[var(--neon-cyan)]"
              />
              <span>{content.scrollLayersHint}</span>
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              {visibleProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() =>
                    scrollToProjectLayer(project.id, index, prefersReducedMotion)
                  }
                  className="tabular-nums inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neon-cyan)]"
                >
                  <span className="text-[var(--neon-cyan)]">
                    {formatLayerNumber(index)}
                  </span>
                  <span className="hidden max-w-[110px] truncate xl:inline">
                    {project.title.split(":")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* 6-Layer Sticky Scroll-Stacked Showcase */}
        {visibleProjects.length === 0 ? (
          <div className="glass-bevel cosmic-glass mt-10 rounded-2xl bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-secondary)]">
            {content.emptyState}
          </div>
        ) : (
          <ProjectLayerDeck
            key={activeCategory}
            visibleProjects={visibleProjects}
            content={content}
            prefersReducedMotion={prefersReducedMotion}
            onSelectProject={onSelectProject}
          />
        )}
      </div>
    </section>
  );
}
