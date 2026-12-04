import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Maximize2,
  Mouse,
  X,
} from "lucide-react";
import type {
  LocaleContent,
  ProjectId,
  ProjectItem,
  ShowcaseCredentialItem,
  ShowcaseTab,
} from "../data/portfolio";
import { EASE_OUT_EXPO, TAP_SCALE } from "../lib/motion-tokens";
import { ProjectVisual } from "./ProjectVisual";
import { TopographyBackdrop } from "./TopographyBackdrop";

export interface PortfolioShowcaseProps {
  content: LocaleContent["showcase"];
  projects: LocaleContent["projects"];
  activeTab: ShowcaseTab;
  onTabChange: (tab: ShowcaseTab) => void;
  onSelectProject: (id: ProjectId) => void;
  onScrollTo: (top: number, immediate?: boolean) => void;
  onPreviewOpenChange: (open: boolean) => void;
}

const TABS_ORDER: ShowcaseTab[] = ["projects", "certificates", "awards"];

function formatSlideNum(value: number): string {
  return String(value).padStart(2, "0");
}

interface SlideVisualLayerProps {
  progress: MotionValue<number>;
  index: number;
  total: number;
  safeIndex: number;
  itemTitle: string;
  itemBadge: string;
  onPeekClick?: () => void;
  children: ReactNode;
}

function SlideVisualLayer({
  progress,
  index,
  total,
  safeIndex,
  itemTitle,
  itemBadge,
  onPeekClick,
  children,
}: SlideVisualLayerProps) {
  const isActive = index === safeIndex;
  const isPeekClickable = index === safeIndex + 1 || index === safeIndex + 2;
  const isInteractive = isActive || isPeekClickable;
  const maxIndex = Math.max(total - 1, 0);

  const y = useTransform(progress, (p) => {
    const delta = index - p * maxIndex;
    return delta < 0 ? delta * 680 : Math.min(delta, 2.2) * 34;
  });

  const x = useTransform(progress, (p) => {
    const delta = index - p * maxIndex;
    return delta < 0 ? delta * 28 : Math.min(delta, 2.2) * 16;
  });

  const scale = useTransform(progress, (p) => {
    const delta = index - p * maxIndex;
    return delta < 0
      ? 1 + Math.max(delta, -1) * 0.03
      : 1 - Math.min(delta, 2.2) * 0.048;
  });

  const rotate = useTransform(progress, (p) => {
    const delta = index - p * maxIndex;
    return delta < 0 ? Math.max(delta, -1) * -3 : 0;
  });

  const opacity = useTransform(progress, (p) => {
    const delta = index - p * maxIndex;
    if (delta <= -0.92) return 0;
    if (delta < -0.68) return (0.92 + delta) / 0.24;
    if (delta < 0) return 1;
    if (delta <= 1) return 1 - delta * 0.05;
    if (delta <= 2) return 0.95 - (delta - 1) * 0.22;
    if (delta < 2.55) return 0.73 * (1 - (delta - 2) / 0.55);
    return 0;
  });

  const dimOpacity = useTransform(progress, (p) => {
    const delta = index - p * maxIndex;
    return delta > 0 ? Math.min(delta * 0.16, 0.34) : 0;
  });

  return (
    <motion.div
      onClick={!isActive && isPeekClickable ? onPeekClick : undefined}
      style={{
        y,
        x,
        scale,
        rotate,
        opacity,
        zIndex: total - index,
        transformOrigin: "center bottom",
      }}
      className={`group absolute inset-0 overflow-hidden rounded-[28px] border border-slate-200/90 bg-slate-950 shadow-[0_28px_68px_-18px_rgba(15,23,42,0.26)] will-change-transform ${
        isInteractive ? "pointer-events-auto" : "pointer-events-none"
      } ${!isActive && isPeekClickable ? "cursor-pointer" : ""}`}
    >
      {children}

      {/* Peeking Teaser Lip visible beneath active slide */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-25 flex items-center justify-between gap-3 bg-gradient-to-t from-slate-950/92 via-slate-950/75 to-transparent px-5 pt-8 pb-2.5 text-white transition-opacity duration-200 ${
          index <= safeIndex ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2 text-xs font-bold">
          <span className="rounded-md bg-[#2563EB] px-2 py-0.5 text-[10px] tracking-wider uppercase tabular-nums">
            {formatSlideNum(index + 1)}
          </span>
          <span className="truncate text-slate-100">{itemTitle}</span>
        </div>
        <span className="shrink-0 text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
          {itemBadge}
        </span>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: dimOpacity }}
        className="pointer-events-none absolute inset-0 z-30 bg-slate-950"
      />
    </motion.div>
  );
}

export function PortfolioShowcase({
  content,
  projects,
  activeTab,
  onTabChange,
  onSelectProject,
  onScrollTo,
  onPreviewOpenChange,
}: PortfolioShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const closeLightboxRef = useRef<HTMLButtonElement | null>(null);
  const prevIndexRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [selectedCredential, setSelectedCredential] =
    useState<ShowcaseCredentialItem | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const items: Array<ProjectItem | ShowcaseCredentialItem> =
    activeTab === "projects"
      ? projects.items
      : activeTab === "certificates"
        ? content.certificates
        : content.awards;

  const itemCountRef = useRef(items.length);
  itemCountRef.current = items.length;

  const safeIndex = Math.min(activeIndex, Math.max(items.length - 1, 0));
  const currentItem = items[safeIndex];

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.2,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const count = itemCountRef.current;
    if (count <= 1) return;
    const nextIdx = Math.min(
      count - 1,
      Math.max(0, Math.round(latest * (count - 1)))
    );
    if (nextIdx !== prevIndexRef.current) {
      setSlideDirection(nextIdx > prevIndexRef.current ? 1 : -1);
      prevIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  });

  useEffect(() => {
    if (!selectedCredential) return undefined;
    const previousActive = document.activeElement instanceof HTMLElement
      ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    onPreviewOpenChange(true);
    closeLightboxRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCredential(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      onPreviewOpenChange(false);
      if (previousActive?.isConnected) previousActive.focus({ preventScroll: true });
    };
  }, [selectedCredential, onPreviewOpenChange]);

  function scrollToSlide(targetIdx: number) {
    const clamped = Math.min(Math.max(0, targetIdx), Math.max(items.length - 1, 0));
    setSlideDirection(clamped >= safeIndex ? 1 : -1);
    prevIndexRef.current = clamped;
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const docTop = rect.top + window.scrollY;
    const travel = Math.max(rect.height - window.innerHeight, 0);
    const ratio = items.length > 1 ? clamped / (items.length - 1) : 0;
    onScrollTo(docTop + travel * ratio);
  }

  function handleTabSelect(tab: ShowcaseTab) {
    if (tab === activeTab) return;
    onTabChange(tab);
    prevIndexRef.current = 0;
    setActiveIndex(0);
    setSlideDirection(1);

    const sec = sectionRef.current;
    if (sec && typeof window !== "undefined") {
      const top = sec.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top + 4) {
        onScrollTo(top, true);
      }
    }
  }

  function renderTabs(compact = false) {
    return (
      <div
        role="tablist"
        aria-label={content.sectionTitle}
        className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.12)]"
      >
        {TABS_ORDER.map((tabKey) => {
          const isActive = activeTab === tabKey;
          const Icon =
            tabKey === "projects"
              ? Code2
              : tabKey === "certificates"
                ? BadgeCheck
                : Award;

          return (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabSelect(tabKey)}
              className={`relative inline-flex cursor-pointer items-center gap-2 rounded-xl font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                compact
                  ? "min-h-[38px] px-4 py-1.5 text-xs sm:px-5 sm:text-sm"
                  : "min-h-[42px] px-5 py-2 text-xs sm:px-7 sm:text-sm"
              } ${isActive ? "text-white" : "text-slate-600 hover:text-slate-950"}`}
            >
              {isActive ? (
                <motion.span
                  layoutId={compact ? "showcase-tab-bg-desk" : "showcase-tab-bg-mob"}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 360, damping: 32 }
                  }
                  aria-hidden="true"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] shadow-[0_6px_18px_rgba(37,99,235,0.4)]"
                />
              ) : null}
              <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
              <span className="relative z-10">{content.tabs[tabKey]}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const isVi = content.layerLabel === "Lớp";
  const nextItem =
    safeIndex < items.length - 1 ? items[safeIndex + 1] : undefined;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-labelledby="portfolio-showcase-heading"
      className="relative overflow-x-clip bg-white text-slate-900"
    >
      {/* 1. DESKTOP: Wide Scroll-Driven Overlapping Peeking Slide Deck */}
      <div
        ref={trackRef}
        style={{
          height: `calc(100svh + ${Math.max(items.length - 1, 0) * 72}vh)`,
        }}
        className={prefersReducedMotion ? "hidden" : "relative hidden lg:block"}
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pb-3 2xl:pb-4">
          <TopographyBackdrop tone="light" />

          {/* Top Bar: Seamless Full-Width Curtain + Heading + 3 Tabs + Layer Progress */}
          <div className="relative z-30 w-full bg-white/95 pt-[64px] pb-2 backdrop-blur-sm 2xl:pt-[74px] 2xl:pb-2.5">
            <div className="mx-auto flex w-full max-w-[1860px] items-center justify-between gap-6 px-4 lg:px-6 xl:px-8">
              <div className="max-w-md">
                <h2
                  id="portfolio-showcase-heading"
                  className="text-3xl font-black tracking-tight text-slate-950 xl:text-4xl"
                >
                  {content.sectionTitle}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs font-medium text-slate-500 xl:text-sm">
                  {content.subtitle}
                </p>
              </div>

              {renderTabs(true)}

              <div className="flex min-w-[168px] flex-col items-end gap-1.5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase tabular-nums">
                  <span className="text-slate-400">{content.layerLabel}</span>
                  <span className="text-[#2563EB]">{formatSlideNum(safeIndex + 1)}</span>
                  <span className="text-slate-300">/</span>
                  <span>{formatSlideNum(items.length)}</span>
                </div>
                <div className="h-1.5 w-36 overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                    className="h-full w-full bg-[#2563EB]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Middle Wide Split Stage: Left Peeking Visual Stack | Right Large Synced Details */}
          <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1860px] grid-cols-12 items-center gap-5 px-4 lg:px-6 xl:gap-7 xl:px-8">
            {/* LEFT: Peeking Layered Visual Stack */}
            <div className="col-span-7 pb-10 pr-4 xl:pb-12 xl:pr-5">
              <div className="relative aspect-[16/10] max-h-[65vh] w-full">
                {items.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  const isProject = activeTab === "projects";

                  return (
                    <SlideVisualLayer
                      key={`${activeTab}-${item.id}`}
                      progress={smoothProgress}
                      index={idx}
                      total={items.length}
                      safeIndex={safeIndex}
                      itemTitle={item.title}
                      itemBadge={item.badge}
                      onPeekClick={() => scrollToSlide(idx)}
                    >
                      {isProject ? (
                        <>
                          <ProjectVisual
                            project={item as ProjectItem}
                            className="h-full w-full rounded-none"
                          />
                          {isActive ? (
                            <button
                              type="button"
                              onClick={() =>
                                onSelectProject((item as ProjectItem).id)
                              }
                              aria-label={`${content.detailsCta}: ${item.title}`}
                              className="absolute inset-0 z-25 flex cursor-pointer items-end justify-end p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
                            >
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{content.detailsCta}</span>
                              </span>
                            </button>
                          ) : null}
                        </>
                      ) : (
                        <>
                          <span className="absolute top-4 left-4 z-20 rounded-md bg-slate-950/85 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                            {(item as ShowcaseCredentialItem).badge}
                          </span>
                          <img
                            src={(item as ShowcaseCredentialItem).imageUrl}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          {isActive ? (
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedCredential(
                                  item as ShowcaseCredentialItem
                                )
                              }
                              aria-label={`${content.viewCertLabel}: ${item.title}`}
                              className="absolute inset-0 z-25 flex cursor-pointer items-center justify-center bg-slate-950/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
                            >
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-lg">
                                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{content.viewCertLabel}</span>
                              </span>
                            </button>
                          ) : null}
                        </>
                      )}
                    </SlideVisualLayer>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Larger Synced Full Detail Panel */}
            <div className="col-span-5">
              {currentItem ? (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${activeTab}-${currentItem.id}`}
                    initial={{ opacity: 0, y: slideDirection * 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: slideDirection * -14 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="flex min-h-[480px] max-h-[74vh] flex-col justify-between overflow-y-auto rounded-[28px] border border-slate-200/90 bg-white/95 p-5 shadow-[0_24px_58px_-18px_rgba(15,23,42,0.14)] backdrop-blur-sm xl:min-h-[520px] xl:p-5 2xl:min-h-[620px] 2xl:p-8"
                  >
                    <div>
                      {activeTab === "projects" ? (
                        (() => {
                          const project = currentItem as ProjectItem;
                          return (
                            <>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-[#2563EB] px-3 py-0.5 text-xs font-bold tracking-wider text-white uppercase tabular-nums 2xl:px-3.5 2xl:py-1">
                                  {formatSlideNum(safeIndex + 1)} /{" "}
                                  {formatSlideNum(items.length)}
                                </span>
                                <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-bold text-[#2563EB] uppercase 2xl:px-3.5 2xl:py-1">
                                  {project.badge}
                                </span>
                                <span className="text-xs font-semibold text-slate-400">
                                  {project.period}
                                </span>
                                {project.services ? (
                                  <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-[11px] font-semibold text-slate-500 2xl:inline-flex">
                                    {project.services}
                                  </span>
                                ) : null}
                              </div>

                              <h3 className="mt-2.5 text-[23px] leading-[1.15] font-black tracking-tight text-slate-950 xl:text-[25px] 2xl:mt-3.5 2xl:text-[34px]">
                                {project.title}
                              </h3>
                              <p className="mt-1 text-[13px] font-bold text-[#2563EB] 2xl:mt-1.5 2xl:text-[15px]">
                                {project.role} · {project.subtitle}
                              </p>

                              <p className="mt-2 text-[13.5px] leading-snug text-slate-600 2xl:mt-3 2xl:text-base 2xl:leading-relaxed">
                                {project.summary}
                              </p>

                              <div className="mt-2.5 grid grid-cols-1 gap-2 xl:grid-cols-2 2xl:mt-3.5 2xl:gap-2.5">
                                <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-2.5 2xl:p-3.5">
                                  <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                                    {projects.caseStudyLabels.problem}
                                  </p>
                                  <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-slate-600 2xl:mt-1 2xl:line-clamp-4 2xl:text-[13.5px] 2xl:leading-relaxed">
                                    {project.caseStudy.problem}
                                  </p>
                                </div>
                                <div className="rounded-xl border border-blue-100 bg-blue-50/45 p-2.5 2xl:p-3.5">
                                  <p className="text-[11px] font-bold tracking-wider text-[#2563EB] uppercase">
                                    {projects.caseStudyLabels.outcome}
                                  </p>
                                  <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-slate-700 2xl:mt-1 2xl:line-clamp-4 2xl:text-[13.5px] 2xl:leading-relaxed">
                                    {project.caseStudy.outcome}
                                  </p>
                                </div>
                              </div>

                              <ul className="mt-2.5 grid grid-cols-1 gap-x-3.5 gap-y-1.5 rounded-2xl border border-slate-200/80 bg-slate-50/85 p-3 xl:grid-cols-2 2xl:mt-3 2xl:gap-x-4 2xl:gap-y-2 2xl:p-4">
                                {project.caseStudy.highlights.map(
                                  (highlight) => (
                                    <li
                                      key={highlight}
                                      className="flex items-start gap-2 text-[12px] leading-snug font-medium text-slate-700 2xl:text-[13.5px]"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                                      />
                                      <span>{highlight}</span>
                                    </li>
                                  ),
                                )}
                              </ul>

                              <div className="mt-2.5 flex flex-wrap gap-1.5 2xl:mt-3.5 2xl:gap-2">
                                {project.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-700 2xl:py-1 2xl:text-xs"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>

                              <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-3 2xl:mt-4 2xl:gap-3 2xl:pt-4">
                                <motion.button
                                  type="button"
                                  onClick={() => onSelectProject(project.id)}
                                  whileTap={{ scale: TAP_SCALE }}
                                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2 text-sm font-bold text-white shadow-[0_6px_18px_rgba(37,99,235,0.36)] transition-colors hover:bg-[#1D4ED8] 2xl:min-h-[44px] 2xl:px-5.5 2xl:py-2.5"
                                >
                                  <span>{content.detailsCta}</span>
                                  <ArrowRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                </motion.button>

                                {project.liveUrl ? (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-[#2563EB] 2xl:min-h-[44px] 2xl:px-4.5 2xl:py-2.5"
                                  >
                                    <ExternalLink
                                      className="h-4 w-4"
                                      aria-hidden="true"
                                    />
                                    <span>{content.liveDemoLabel}</span>
                                  </a>
                                ) : null}

                                {project.githubUrl ? (
                                  <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-[#2563EB] 2xl:min-h-[44px] 2xl:px-4.5 2xl:py-2.5"
                                  >
                                    <Github
                                      className="h-4 w-4"
                                      aria-hidden="true"
                                    />
                                    <span>{content.sourceCodeLabel}</span>
                                  </a>
                                ) : null}
                              </div>
                            </>
                          );
                        })()
                      ) : (
                        (() => {
                          const cred = currentItem as ShowcaseCredentialItem;
                          return (
                            <>
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="rounded-full bg-[#2563EB] px-3 py-0.5 text-xs font-bold tracking-wider text-white uppercase tabular-nums 2xl:px-3.5 2xl:py-1">
                                  {formatSlideNum(safeIndex + 1)} /{" "}
                                  {formatSlideNum(items.length)}
                                </span>
                                <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-bold text-[#2563EB] uppercase 2xl:px-3.5 2xl:py-1">
                                  {cred.badge}
                                </span>
                                <span className="text-xs font-semibold text-slate-400">
                                  {cred.period}
                                </span>
                              </div>

                              <h3 className="mt-2.5 text-[23px] leading-[1.15] font-black tracking-tight text-slate-950 xl:text-[25px] 2xl:mt-3.5 2xl:text-[34px]">
                                {cred.title}
                              </h3>
                              <p className="mt-1.5 text-[13px] font-bold text-[#2563EB] 2xl:mt-2 2xl:text-[15px]">
                                {cred.issuer}
                              </p>

                              <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3 2xl:mt-4 2xl:gap-3 2xl:p-4">
                                <div>
                                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                    {isVi ? "Đơn vị cấp" : "Issuer"}
                                  </p>
                                  <p className="mt-1 text-xs font-semibold text-slate-800 xl:text-sm">
                                    {cred.issuer}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                    {isVi ? "Thời gian" : "Period"}
                                  </p>
                                  <p className="mt-1 text-xs font-semibold text-slate-800 xl:text-sm">
                                    {cred.period}
                                  </p>
                                </div>
                              </div>

                              <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600 2xl:mt-4 2xl:text-base">
                                {cred.summary}
                              </p>

                              <div className="mt-4 border-t border-slate-100 pt-4 2xl:mt-6 2xl:pt-5">
                                <motion.button
                                  type="button"
                                  onClick={() => setSelectedCredential(cred)}
                                  whileTap={{ scale: TAP_SCALE }}
                                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5.5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(37,99,235,0.36)] transition-colors hover:bg-[#1D4ED8] 2xl:min-h-[46px]"
                                >
                                  <Maximize2
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                  <span>{content.viewCertLabel}</span>
                                </motion.button>
                              </div>
                            </>
                          );
                        })()
                      )}
                    </div>

                    {nextItem ? (
                      <button
                        type="button"
                        onClick={() => scrollToSlide(safeIndex + 1)}
                        className="mt-2.5 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/50 2xl:mt-4 2xl:px-4 2xl:py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2 text-xs">
                          <span className="shrink-0 font-bold text-[#2563EB]">
                            {isVi ? "Tiếp theo:" : "Up next:"}
                          </span>
                          <span className="truncate font-semibold text-slate-700">
                            {formatSlideNum(safeIndex + 2)} · {nextItem.title}
                          </span>
                        </div>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                      </button>
                    ) : null}
                  </motion.div>
                </AnimatePresence>
              ) : null}
            </div>
          </div>

          {/* Bottom Interactive Slide Stepper & Scroll Cue */}
          <div className="relative z-30 mx-auto flex w-full max-w-[1860px] items-center justify-between gap-4 px-4 lg:px-6 xl:px-8">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(safeIndex - 1)}
                disabled={safeIndex === 0}
                aria-label={content.prevLabel}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5">
                {items.map((item, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={`dot-${activeTab}-${item.id}`}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`${content.layerLabel} ${formatSlideNum(idx + 1)}: ${item.title}`}
                      className={`h-8 cursor-pointer rounded-full px-3 text-xs font-bold tabular-nums transition-all ${
                        isCurrent
                          ? "bg-[#2563EB] text-white shadow-[0_4px_14px_rgba(37,99,235,0.4)]"
                          : "border border-slate-200 bg-white text-slate-500 hover:border-blue-300 hover:text-slate-900"
                      }`}
                    >
                      {formatSlideNum(idx + 1)}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToSlide(safeIndex + 1)}
                disabled={safeIndex >= items.length - 1}
                aria-label={content.nextLabel}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-500">
              <Mouse className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>{content.slideHint}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MOBILE & REDUCED-MOTION VIEW: Clean 2-Part Split Cards Stack */}
      <div
        className={`relative py-16 sm:py-20 ${
          prefersReducedMotion ? "block" : "block lg:hidden"
        }`}
      >
        <TopographyBackdrop tone="light" />

        <div className="container-wide relative z-10">
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
              {content.sectionTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {content.subtitle}
            </p>
          </div>

          <div className="mt-7 flex justify-center">{renderTabs(false)}</div>

          <div className="mt-8 grid gap-6">
            {activeTab === "projects"
              ? projects.items.map((project, idx) => (
                  <article
                    key={project.id}
                    className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.14)] sm:grid sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-5"
                  >
                    <div className="sm:col-span-6">
                      <ProjectVisual project={project} />
                    </div>

                    <div className="mt-4 sm:col-span-6 sm:mt-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                          {formatSlideNum(idx + 1)} /{" "}
                          {formatSlideNum(projects.items.length)}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          {project.period}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
                        {project.role}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {project.summary}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project.id)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                        >
                          <span>{content.detailsCta}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{content.liveDemoLabel}</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))
              : (activeTab === "certificates"
                  ? content.certificates
                  : content.awards
                ).map((cred, idx, list) => (
                  <article
                    key={cred.id}
                    className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.14)] sm:grid sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-5"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:col-span-6">
                      <span className="absolute top-3 left-3 z-10 rounded-md bg-slate-900/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                        {cred.badge}
                      </span>
                      <img
                        src={cred.imageUrl}
                        alt={cred.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="mt-4 sm:col-span-6 sm:mt-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
                          {formatSlideNum(idx + 1)} / {formatSlideNum(list.length)}
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          {cred.period}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                        {cred.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
                        {cred.issuer}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {cred.summary}
                      </p>
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCredential(cred)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{content.viewCertLabel}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
          </div>
        </div>
      </div>

      {/* Credential Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedCredential ? (
          <motion.div
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-label={selectedCredential.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedCredential(null);
              }
            }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6"
            >
              <button
                ref={closeLightboxRef}
                type="button"
                aria-label={content.closeModalLabel}
                onClick={() => setSelectedCredential(null)}
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-slate-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <img
                  src={selectedCredential.imageUrl}
                  alt={selectedCredential.title}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-4">
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#2563EB] uppercase">
                  {selectedCredential.badge} · {selectedCredential.period}
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {selectedCredential.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  {selectedCredential.issuer}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {selectedCredential.summary}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
