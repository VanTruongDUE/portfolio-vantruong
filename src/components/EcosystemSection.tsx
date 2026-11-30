import { useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Box,
  Container,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Pause,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import type {
  EcosystemCategory,
  EcosystemIconKey,
  EcosystemNodeItem,
  LocaleContent,
  ProjectId,
} from "../data/portfolio";
import {
  ORBIT_STAGE_REVEAL,
  SECTION_HEADING_WIPE,
  SECTION_REVEAL,
  TAP_SCALE,
  VIEWPORT_ONCE,
} from "../lib/motion-tokens";

interface EcosystemSectionProps {
  content: LocaleContent["ecosystem"];
  onSelectProject: (id: ProjectId) => void;
}

const OUTER_PARTICLE_DEGREES = [0, 120, 240] as const;
const INNER_PARTICLE_DEGREES = [45, 225] as const;

function updatePointerVars(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

function EcosystemIcon({ iconKey }: { iconKey: EcosystemIconKey }) {
  switch (iconKey) {
    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5 sm:h-6 sm:w-6"
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "typescript":
      return (
        <span className="font-mono text-[11px] font-extrabold tracking-tight sm:text-xs">
          TS
        </span>
      );
    case "csharp":
      return (
        <span className="font-mono text-[11px] font-extrabold tracking-tight sm:text-xs">
          C#
        </span>
      );
    case "bpmn":
      return <Workflow className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "postgresql":
      return <Database className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "srs":
      return <Layers className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "tsql":
      return <Server className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "nestjs":
      return <GitBranch className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "threejs":
      return <Box className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "tailwind":
      return <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "python":
      return <Terminal className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    case "docker":
      return <Container className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
    default:
      return <FileCode2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />;
  }
}

interface OrbitSatelliteProps {
  node: EcosystemNodeItem;
  isSelected: boolean;
  isDimmed: boolean;
  counterClass: "orbit-counter-cw" | "orbit-counter-ccw";
  onHoverStart: (id: string) => void;
  onHoverEnd: () => void;
  onSelect: (id: string) => void;
}

function OrbitSatellite({
  node,
  isSelected,
  isDimmed,
  counterClass,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: OrbitSatelliteProps) {
  return (
    <div
      className="absolute"
      style={{ left: `${node.leftPercent}%`, top: `${node.topPercent}%` }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className={counterClass}>
          <div className="orbit-unscale">
            <button
              type="button"
              data-orbit-node={node.id}
              aria-pressed={isSelected}
              aria-label={node.name}
              onMouseEnter={() => onHoverStart(node.id)}
              onMouseLeave={onHoverEnd}
              onFocus={() => onSelect(node.id)}
              onClick={() => onSelect(node.id)}
              className={`group relative flex flex-col items-center gap-1.5 transition-opacity duration-300 focus:outline-none ${
                isDimmed ? "opacity-30" : "opacity-100"
              }`}
            >
              <span
                data-orbit-tile="true"
                className={`cosmic-glass inline-flex h-9 w-9 items-center justify-center rounded-full border transition-interactive sm:h-[52px] sm:w-[52px] sm:rounded-2xl ${
                  isSelected
                    ? "scale-110 border-[var(--neon-cyan)] bg-[var(--orbit-node-bg)] text-[var(--neon-cyan)] shadow-[0_0_24px_var(--neon-glow-cyan)]"
                    : "border-[var(--orbit-node-border)] bg-[var(--orbit-node-bg)] text-[var(--text-primary)] group-hover:scale-110 group-hover:border-[var(--neon-cyan)] group-hover:text-[var(--neon-cyan)] group-hover:shadow-[0_0_24px_var(--neon-glow-cyan)]"
                }`}
              >
                <EcosystemIcon iconKey={node.iconKey} />
              </span>

              <span
                className={`cosmic-glass rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-interactive sm:text-[12px] ${
                  isSelected
                    ? "inline-flex border-[var(--neon-cyan)] bg-[var(--orbit-node-bg)] text-[var(--text-primary)] shadow-[0_0_14px_var(--neon-glow-cyan)]"
                    : "hidden border-[var(--orbit-node-border)] bg-[var(--orbit-node-bg)] text-[var(--text-secondary)] group-hover:border-[var(--neon-cyan)] group-hover:text-[var(--text-primary)] sm:inline-flex"
                }`}
              >
                {node.name}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EcosystemSection({
  content,
  onSelectProject,
}: EcosystemSectionProps) {
  const [activeFilter, setActiveFilter] = useState<EcosystemCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(
    content.nodes[0]?.id ?? "react-next"
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [stageFocused, setStageFocused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  const innerNodes = content.nodes.filter((node) => node.ring === "inner");
  const outerNodes = content.nodes.filter((node) => node.ring === "outer");

  const activeNodeId = hoveredId ?? selectedId;
  const activeNode =
    content.nodes.find((node) => node.id === activeNodeId) ?? content.nodes[0];

  const isOrbitPaused = hoveredId !== null || stageFocused;

  function handleFilterChange(category: EcosystemCategory) {
    setActiveFilter(category);
    if (category === "all") return;
    const currentStillMatches = content.nodes.some(
      (n) => n.id === selectedId && n.category === category
    );
    if (!currentStillMatches) {
      const firstMatch = content.nodes.find((n) => n.category === category);
      if (firstMatch) {
        setSelectedId(firstMatch.id);
      }
    }
  }

  return (
    <section
      ref={sectionRef}
      id="ecosystem"
      className="relative scroll-mt-20 overflow-hidden pt-12 pb-8 sm:pt-16 sm:pb-10"
    >
      {/* Chapter 3 Planetary Core Nebula backdrop — feathered top & bottom */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_52%,rgba(14,165,233,0.14),rgba(99,102,241,0.06)_52%,transparent_78%)] dark:bg-[radial-gradient(ellipse_78%_56%_at_50%_52%,rgba(11,34,112,0.58),rgba(8,22,74,0.28)_52%,transparent_78%)]"
      />

      <div className="container-wide relative z-10">
        {/* Centered Header with Watermark */}
        <div className="relative text-center">
          <motion.p
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: watermarkX }}
            className="text-[clamp(2.8rem,10vw,7.5rem)] leading-none font-extrabold tracking-tight text-[var(--watermark)] select-none"
          >
            {content.watermark}
          </motion.p>

          <p className="-mt-3 text-xs font-extrabold tracking-[0.28em] text-[var(--neon-cyan)] uppercase sm:-mt-5">
            {content.eyebrow}
          </p>

          <motion.h2
            variants={SECTION_HEADING_WIPE}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {content.sectionTitle}
          </motion.h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {content.subtitle}
          </p>
        </div>

        {/* 4 Category Filter Pills */}
        <div
          role="tablist"
          aria-label={content.sectionTitle}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {content.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(filter.id)}
                className={`relative min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-medium transition-interactive sm:text-sm ${
                  isActive
                    ? "border-transparent text-[#05070F]"
                    : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="ecosystem-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-violet)] shadow-[0_0_16px_var(--neon-glow-cyan)]"
                  />
                ) : null}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Elliptical Orbit Stage */}
        <motion.div
          variants={ORBIT_STAGE_REVEAL}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          onFocus={() => setStageFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setStageFocused(false);
            }
          }}
          className={`relative mx-auto mt-8 h-[230px] w-full max-w-[1040px] sm:mt-10 sm:h-[440px] lg:h-[540px] ${
            isOrbitPaused ? "orbit-paused" : ""
          }`}
        >
          {/* Central VT Core (outside .orbit-plane so it stays sharp & undistorted) */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-[68px] w-[112px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[50%] border border-cyan-300/50 bg-[radial-gradient(ellipse_at_center,#245BFF_0%,#0E2375_54%,#070D2C_100%)] px-2 text-center shadow-[0_0_48px_var(--orbit-core-glow),inset_0_0_24px_rgba(34,211,238,0.28)] sm:h-[164px] sm:w-[270px] sm:px-4 lg:h-[192px] lg:w-[320px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-[50%] border border-cyan-300/30 sm:inset-2"
            />
            <span className="text-lg font-extrabold tracking-tight text-white drop-shadow-[0_0_12px_rgba(34,211,238,0.65)] sm:text-3xl">
              VT
            </span>
            <span className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] text-cyan-200/85 uppercase sm:text-[11px] sm:tracking-[0.2em]">
              {content.coreLabel}
            </span>
            {activeNode ? (
              <span className="mt-1 hidden max-w-[230px] truncate rounded-full border border-cyan-300/35 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white sm:inline-block">
                {activeNode.name}
              </span>
            ) : null}
          </div>

          {/* Foreshortened Orbital Plane */}
          <div className="orbit-plane pointer-events-none absolute top-1/2 left-1/2 z-20 h-[326px] w-[326px] sm:h-[740px] sm:w-[740px] lg:h-[920px] lg:w-[920px]">
            {/* 1. Outer dashed orbit ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-[var(--orbit-line-dashed)]" />

            {/* 2. Outer solid orbit ring (CCW 72s) with 7 satellites */}
            <div className="orbit-spin-ccw pointer-events-auto absolute inset-[2%] rounded-full border border-[var(--orbit-line)]">
              {outerNodes.map((node) => {
                const isSelected = activeNode?.id === node.id;
                const isDimmed =
                  activeFilter !== "all" && node.category !== activeFilter;
                return (
                  <OrbitSatellite
                    key={node.id}
                    node={node}
                    isSelected={isSelected}
                    isDimmed={isDimmed}
                    counterClass="orbit-counter-cw"
                    onHoverStart={setHoveredId}
                    onHoverEnd={() => setHoveredId(null)}
                    onSelect={setSelectedId}
                  />
                );
              })}
            </div>

            {/* 3. Particle ring A (CW 26s) */}
            <div className="orbit-particles-cw pointer-events-none absolute inset-[8%] rounded-full">
              {OUTER_PARTICLE_DEGREES.map((deg, idx) => (
                <span
                  key={deg}
                  aria-hidden="true"
                  style={{ transform: `rotate(${deg}deg)` }}
                  className="absolute inset-0"
                >
                  <span
                    className={`orbit-unscale absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full ${
                      idx === 1
                        ? "bg-[#A855F7] shadow-[0_0_12px_#A855F7]"
                        : idx === 2
                          ? "bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]"
                          : "bg-[#22D3EE] shadow-[0_0_12px_#22D3EE]"
                    }`}
                  />
                </span>
              ))}
            </div>

            {/* 4. Middle dashed orbit ring */}
            <div className="absolute inset-[13%] rounded-full border border-dashed border-[var(--orbit-line-dashed)]" />

            {/* 5. Particle ring B (CCW 19s) */}
            <div className="orbit-particles-ccw pointer-events-none absolute inset-[17%] rounded-full">
              {INNER_PARTICLE_DEGREES.map((deg, idx) => (
                <span
                  key={deg}
                  aria-hidden="true"
                  style={{ transform: `rotate(${deg}deg)` }}
                  className="absolute inset-0"
                >
                  <span
                    className={`orbit-unscale absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full ${
                      idx === 0
                        ? "bg-[#22D3EE] shadow-[0_0_12px_#22D3EE]"
                        : "bg-[#A855F7] shadow-[0_0_12px_#A855F7]"
                    }`}
                  />
                </span>
              ))}
            </div>

            {/* 6. Inner solid orbit ring (CW 48s) with 5 satellites */}
            <div className="orbit-spin-cw pointer-events-auto absolute inset-[22%] rounded-full border border-[var(--orbit-line)]">
              {innerNodes.map((node) => {
                const isSelected = activeNode?.id === node.id;
                const isDimmed =
                  activeFilter !== "all" && node.category !== activeFilter;
                return (
                  <OrbitSatellite
                    key={node.id}
                    node={node}
                    isSelected={isSelected}
                    isDimmed={isDimmed}
                    counterClass="orbit-counter-ccw"
                    onHoverStart={setHoveredId}
                    onHoverEnd={() => setHoveredId(null)}
                    onSelect={setSelectedId}
                  />
                );
              })}
            </div>

            {/* 7. Inner dashed orbit ring */}
            <div className="absolute inset-[31%] rounded-full border border-dashed border-[var(--orbit-line-dashed)]" />
          </div>
        </motion.div>

        {/* Pause Hint */}
        <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-xs text-[var(--text-muted)]">
          <Pause className="h-3.5 w-3.5 text-[var(--neon-cyan)]" aria-hidden="true" />
          <span>{content.pauseHint}</span>
        </p>

        {/* Mobile Quick Skill Selector (< sm) so all 12 skills are effortless to tap */}
        <div className="mt-4 flex flex-wrap justify-center gap-1.5 sm:hidden">
          {content.nodes.map((node) => {
            const isSelected = activeNode?.id === node.id;
            const isDimmed =
              activeFilter !== "all" && node.category !== activeFilter;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-interactive ${
                  isSelected
                    ? "border-[var(--neon-cyan)] bg-[var(--bg-chip)] text-[var(--text-primary)] shadow-[0_0_12px_var(--neon-glow-cyan)]"
                    : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                } ${isDimmed ? "opacity-35" : "opacity-100"}`}
              >
                {node.name}
              </button>
            );
          })}
        </div>

        {/* Telemetry Detail Card */}
        <motion.div
          variants={SECTION_REVEAL}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          onMouseMove={updatePointerVars}
          className="cosmic-glass neon-interactive mx-auto mt-6 min-h-[340px] max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:min-h-[268px] sm:p-7"
        >
          {activeNode ? (
            <motion.div
              key={activeNode.id}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
              className="flex min-h-[298px] flex-col justify-between sm:min-h-[212px]"
            >
              <div>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--neon-cyan)]/50 bg-[var(--bg-chip)] text-[var(--neon-cyan)] shadow-[0_0_16px_var(--neon-glow-cyan)]">
                      <EcosystemIcon iconKey={activeNode.iconKey} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                        {activeNode.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold tracking-wide text-[var(--neon-cyan)] uppercase">
                        {activeNode.roleTag}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                  {activeNode.description}
                </p>
              </div>

              {activeNode.relatedProjects.length > 0 ? (
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                  <span className="mr-1 text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                    {content.relatedLabel}:
                  </span>
                  {activeNode.relatedProjects.map((project) => (
                    <motion.button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                      }
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-interactive hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] hover:shadow-[0_0_12px_var(--neon-glow-cyan)]"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.button>
                  ))}
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
