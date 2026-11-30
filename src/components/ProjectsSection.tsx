import { type KeyboardEvent, type MouseEvent, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type {
  LocaleContent,
  ProjectCategory,
  ProjectId,
  ProjectItem,
} from "../data/portfolio";
import {
  ORBITAL_CARD_VARIANTS,
  SECTION_HEADING_WIPE,
  TILT_SPRING,
  VIEWPORT_ONCE,
} from "../lib/motion-tokens";
import { ProjectVisual } from "./ProjectVisual";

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

interface OrbitalProjectCardProps {
  project: ProjectItem;
  index: number;
  openCaseStudyLabel: string;
  prefersReducedMotion: boolean | null;
  onSelectProject: (id: ProjectId) => void;
}

function OrbitalProjectCard({
  project,
  index,
  openCaseStudyLabel,
  prefersReducedMotion,
  onSelectProject,
}: OrbitalProjectCardProps) {
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, TILT_SPRING);
  const rotateY = useSpring(rawTiltY, TILT_SPRING);

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    event.currentTarget.style.setProperty("--mx", `${offsetX}px`);
    event.currentTarget.style.setProperty("--my", `${offsetY}px`);

    if (prefersReducedMotion || rect.width === 0 || rect.height === 0) {
      return;
    }

    const normX = offsetX / rect.width - 0.5;
    const normY = offsetY / rect.height - 0.5;
    rawTiltY.set(normX * 5);
    rawTiltX.set(-normY * 5);
  }

  function handleMouseLeave() {
    rawTiltX.set(0);
    rawTiltY.set(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectProject(project.id);
    }
  }

  return (
    <motion.article
      custom={index}
      variants={ORBITAL_CARD_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} — ${openCaseStudyLabel}`}
      onClick={() => onSelectProject(project.id)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1100,
              transitionProperty:
                "border-color, box-shadow, background-color, color",
            }
      }
      className="neon-interactive cosmic-glass group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 text-left sm:p-5"
    >
      <div className="relative z-10">
        <ProjectVisual project={project} />

        <h3 className="mt-5 line-clamp-2 text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-sm text-[var(--text-secondary)]">
          {project.subtitle}
        </p>
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <span
          role="img"
          aria-label={openCaseStudyLabel}
          className="transition-interactive inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] group-hover:border-[var(--neon-cyan)] group-hover:bg-gradient-to-br group-hover:from-[var(--neon-cyan)] group-hover:to-[var(--neon-violet)] group-hover:text-[#05070F] group-hover:shadow-[0_0_18px_var(--neon-glow-cyan)]"
        >
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
          />
        </span>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({
  content,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [-36, 36]);

  const visibleProjects = content.items.filter((project) =>
    matchesCategory(project, activeCategory)
  );

  return (
    <section
      ref={sectionRef}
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
        {/* Concentric observatory meridian / parallel arcs */}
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
        {/* Observatory compass axes & corner reticles */}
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
        {/* Compass corner markers */}
        <path
          d="M96 96 L96 64 L128 64 M1344 96 L1344 64 L1312 64 M96 724 L96 756 L128 756 M1344 724 L1344 756 L1312 756"
          stroke="var(--neon-cyan)"
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />
        {/* Constellation coordinate nodes */}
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
        {/* Centered header with scroll-parallax watermark */}
        <div className="relative flex flex-col items-center text-center">
          <motion.span
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: watermarkX }}
            className="text-[var(--watermark)] text-[clamp(3.5rem,11vw,8.5rem)] leading-none font-extrabold tracking-tight select-none"
          >
            {content.watermark}
          </motion.span>
          <motion.h2
            id="projects-section-heading"
            variants={SECTION_HEADING_WIPE}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="-mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:-mt-8 sm:text-4xl"
          >
            {content.sectionTitle}
          </motion.h2>
        </div>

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
                  className={`transition-interactive relative min-h-[40px] cursor-pointer pb-2 text-sm font-medium ${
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
            className="neon-interactive cosmic-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)]"
          >
            <span className="relative z-10">{content.viewAllLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="relative z-10 h-3.5 w-3.5"
            />
          </a>
        </div>

        {/* Wide 2-column Constellation grid */}
        {visibleProjects.length === 0 ? (
          <div className="cosmic-glass mt-12 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-10 text-center text-sm text-[var(--text-secondary)]">
            {content.emptyState}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
            {visibleProjects.map((project, index) => (
              <OrbitalProjectCard
                key={project.id}
                project={project}
                index={index}
                openCaseStudyLabel={content.openCaseStudyLabel}
                prefersReducedMotion={prefersReducedMotion}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
