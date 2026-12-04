import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Download,
  FolderOpen,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import type {
  AboutContent,
  FolderSummaryItem,
  ShowcaseTab,
  TimelineContent,
} from "../data/portfolio";
import { EASE_OUT_EXPO, TAP_SCALE, VIEWPORT_ONCE } from "../lib/motion-tokens";
import { StarryNightBackdrop } from "./StarryNightBackdrop";
import { AvatarIdCard } from "./AvatarIdCard";

export interface AboutSectionProps {
  about: AboutContent;
  heroRole: string;
  portraitUrl: string;
  portraitAlt: string;
  cvUrl: string;
  cvFileName: string;
  timeline: TimelineContent;
  folders: FolderSummaryItem[];
  lang: "vi" | "en";
  onNavigateSection?: (sectionId: string) => void;
  onSelectFolder?: (tab: ShowcaseTab) => void;
}

const FAN_ANGLES = [-13, -4.5, 4.5, 13] as const;
const FAN_OFFSETS_X = [-54, -18, 18, 54] as const;
const FAN_OFFSETS_Y = [-58, -74, -74, -58] as const;

export function AboutSection({
  about,
  heroRole,
  portraitUrl,
  portraitAlt,
  cvUrl,
  cvFileName,
  timeline,
  folders,
  lang,
  onNavigateSection,
  onSelectFolder,
}: AboutSectionProps) {
  const [activeEduId, setActiveEduId] = useState(
    timeline.education[0]?.id ?? ""
  );
  const [activeExpId, setActiveExpId] = useState(
    timeline.experience[0]?.id ?? ""
  );
  const [showAllExp, setShowAllExp] = useState(false);
  const [openFolderId, setOpenFolderId] = useState<string | null>(
    folders[0]?.id ?? null
  );
  const prefersReducedMotion = useReducedMotion();

  const visibleExperience = showAllExp
    ? timeline.experience
    : timeline.experience.slice(0, 3);

  const greetingHeading =
    lang === "vi"
      ? "Xin chào, mình là Hồ Văn Trường"
      : "Hi, I'm Ho Van Truong";

  return (
    <section
      id="about"
      aria-labelledby="about-section-heading"
      className="relative overflow-x-clip bg-[#02040B] py-20 text-white sm:py-28"
    >
      <StarryNightBackdrop mode="full" />

      {/* Subtle Midnight Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(65% 45% at 50% 14%, rgba(30, 58, 138, 0.09), transparent 72%), radial-gradient(50% 40% at 85% 75%, rgba(14, 165, 233, 0.06), transparent 72%)",
        }}
      />

      <div className="container-wide relative z-10">
        {/* 2A. Centered Title + 3-Column Editorial Intro */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <p className="text-xs font-bold tracking-[0.28em] text-[#00D4FF] uppercase">
            {about.eyebrow}
          </p>
          <h2
            id="about-section-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {about.sectionTitle}
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Greeting + Role + View CV Button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center lg:col-span-4 lg:text-left"
          >
            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              {greetingHeading}
            </h3>
            <p className="mt-2 text-sm font-semibold text-cyan-300">
              {heroRole} · DUE GPA 3.70
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {about.headline}
            </p>

            <div className="mt-6 flex justify-center lg:justify-start">
              <motion.a
                href={cvUrl}
                download={cvFileName}
                whileTap={
                  prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                }
                className="neon-pill-primary inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.45)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{about.readinessCard.cvCta}</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Center Column: Interactive 3D Flippable Portrait <-> Developer ID Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="relative flex justify-center lg:col-span-4"
          >
            <AvatarIdCard
              portraitUrl={portraitUrl}
              portraitAlt={portraitAlt}
              lang={lang}
            />
          </motion.div>

          {/* Right Column: Concise Bio Paragraphs + View Portfolio Button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center lg:col-span-4 lg:text-left"
          >
            <div className="space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              <p>{about.paragraphs[0]}</p>
              <p>{about.paragraphs[1]}</p>
            </div>

            <div className="mt-6 flex justify-center lg:justify-start">
              <motion.a
                href="#portfolio"
                onClick={(event) => {
                  if (onNavigateSection) {
                    event.preventDefault();
                    onNavigateSection("portfolio");
                  }
                }}
                whileTap={
                  prefersReducedMotion ? undefined : { scale: TAP_SCALE }
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cyan-400/45 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#00D4FF] hover:bg-[#2563EB]/20 hover:shadow-[0_0_24px_rgba(0,212,255,0.3)]"
              >
                <span>{about.readinessCard.projectsCta}</span>
                <ArrowDown className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* 2B. Dual Vertical Numbered Timeline (Education | Experience & Activities) */}
        <div className="mt-20 grid grid-cols-1 items-start gap-10 lg:mt-24 lg:grid-cols-2 lg:gap-12">
          {/* Education Column */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#2563EB]/20 text-[#00D4FF]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-white">
                {timeline.educationTitle}
              </h3>
            </div>

            <div className="relative space-y-4 border-l border-white/15 pl-6">
              {timeline.education.map((entry) => {
                const isActive = activeEduId === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveEduId(entry.id)}
                    onMouseEnter={() => setActiveEduId(entry.id)}
                    className={`relative block w-full cursor-pointer rounded-2xl border p-4 text-left transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF] sm:p-5 ${
                      isActive
                        ? "border-[#2563EB] bg-[#0A132A] opacity-100 shadow-[0_12px_34px_-12px_rgba(37,99,235,0.5)] ring-1 ring-cyan-400/35"
                        : "border-white/10 bg-[#081024]/60 opacity-60 hover:border-white/25 hover:opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`tabular-nums absolute -left-[37px] top-5 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#2563EB] to-[#00D4FF] text-white shadow-[0_0_16px_rgba(0,212,255,0.7)]"
                          : "border border-white/25 bg-[#070E21] text-slate-400"
                      }`}
                    >
                      {entry.index}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white sm:text-base">
                        {entry.organization}
                      </span>
                      <span className="tabular-nums rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                        {entry.period}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-blue-300">
                        {entry.role}
                      </span>
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-200 uppercase">
                        {entry.category}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {entry.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Experience & Activities Column */}
          <div>
            <div className="mb-6 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#2563EB]/20 text-[#00D4FF]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-white">
                  {timeline.experienceTitle}
                </h3>
              </div>

              {timeline.experience.length > 3 ? (
                <button
                  type="button"
                  aria-expanded={showAllExp}
                  aria-controls="experience-timeline"
                  onClick={() => setShowAllExp((prev) => !prev)}
                  className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-white/10"
                >
                  <span className="grid">
                    <span aria-hidden="true" className="invisible col-start-1 row-start-1">
                      {timeline.showMoreLabel}
                    </span>
                    <span className="col-start-1 row-start-1">
                      {showAllExp
                        ? timeline.showLessLabel
                        : timeline.showMoreLabel}
                    </span>
                  </span>
                  {showAllExp ? (
                    <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              ) : null}
            </div>

            <div id="experience-timeline" className="relative space-y-4 border-l border-white/15 pl-6">
              {visibleExperience.map((entry) => {
                const isActive = activeExpId === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveExpId(entry.id)}
                    onMouseEnter={() => setActiveExpId(entry.id)}
                    className={`relative block w-full cursor-pointer rounded-2xl border p-4 text-left transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF] sm:p-5 ${
                      isActive
                        ? "border-[#2563EB] bg-[#0A132A] opacity-100 shadow-[0_12px_34px_-12px_rgba(37,99,235,0.5)] ring-1 ring-cyan-400/35"
                        : "border-white/10 bg-[#081024]/60 opacity-60 hover:border-white/25 hover:opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`tabular-nums absolute -left-[37px] top-5 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#2563EB] to-[#00D4FF] text-white shadow-[0_0_16px_rgba(0,212,255,0.7)]"
                          : "border border-white/25 bg-[#070E21] text-slate-400"
                      }`}
                    >
                      {entry.index}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white sm:text-base">
                        {entry.organization}
                      </span>
                      <span className="tabular-nums rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                        {entry.period}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-blue-300">
                        {entry.role}
                      </span>
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-200 uppercase">
                        {entry.category}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {entry.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2C. 3 Interactive 3D Glassmorphic Summary Folders */}
        <div className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {folders.map((folder) => {
            const isOpen = openFolderId === folder.id;
            return (
              <div
                key={folder.id}
                className="flex flex-col items-center rounded-3xl border border-white/10 bg-[#070E21]/80 px-5 pt-7 pb-6 text-center shadow-[0_20px_50px_-16px_rgba(0,0,0,0.65)]"
              >
                <div className="tabular-nums text-4xl font-black tracking-tight text-white">
                  {folder.count}
                </div>
                <h4 className="mt-1 text-base font-bold tracking-wide text-cyan-300 uppercase">
                  {folder.title}
                </h4>

                {/* Interactive 3D Folder Stage */}
                <div className="folder-3d-stage relative mt-14 mb-6 flex h-36 w-52 items-end justify-center">
                  {/* Back folder plate */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-2 top-3 bottom-0 rounded-2xl border border-blue-400/30 bg-[#0E1E44]"
                  >
                    <span className="absolute -top-3 left-3 h-4 w-20 rounded-t-xl border-t border-r border-l border-blue-400/30 bg-[#0E1E44]" />
                  </div>

                  {/* Fanned out thumbnail preview cards */}
                  <AnimatePresence initial={false}>
                    {folder.previewImages.map((imgSrc, imgIdx) => (
                      <motion.div
                        key={`${folder.id}-card-${imgIdx}`}
                        initial={false}
                        animate={
                          isOpen
                            ? {
                                y: prefersReducedMotion ? -34 : FAN_OFFSETS_Y[imgIdx],
                                x: prefersReducedMotion ? (imgIdx - 1.5) * 24 : FAN_OFFSETS_X[imgIdx],
                                rotate: prefersReducedMotion ? 0 : FAN_ANGLES[imgIdx],
                                scale: 1,
                                opacity: 1,
                              }
                            : {
                                y: -6 + imgIdx * 2,
                                x: (imgIdx - 1.5) * 4,
                                rotate: 0,
                                scale: 0.9,
                                opacity: 0.75,
                              }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 22,
                        }}
                        className="pointer-events-none absolute bottom-5 z-10 h-20 w-28 overflow-hidden rounded-xl border border-white/30 bg-slate-900 shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                      >
                        <img
                          src={imgSrc}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Translucent 3D Front Flap Button */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? folder.closeLabel : folder.openLabel}
                    onClick={() =>
                      setOpenFolderId((prev) =>
                        prev === folder.id ? null : folder.id
                      )
                    }
                    style={{
                      transformOrigin: "bottom center",
                      transform: isOpen
                        ? "rotateX(-28deg)"
                        : "rotateX(0deg)",
                    }}
                    className="relative z-20 flex h-24 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-cyan-300/40 bg-gradient-to-br from-[#2563EB]/65 via-[#1D4ED8]/55 to-[#0EA5E9]/45 px-4 text-xs font-bold tracking-wide text-white shadow-[0_12px_30px_rgba(37,99,235,0.45)] backdrop-blur-md transition-transform duration-300 hover:border-cyan-300/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF]"
                  >
                    <FolderOpen className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                    <span>{isOpen ? folder.closeLabel : folder.openLabel}</span>
                  </button>
                </div>

                {/* Jump to Matching Light Showcase Tab CTA */}
                <button
                  type="button"
                  onClick={() => onSelectFolder?.(folder.targetTab)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#00D4FF] hover:bg-[#2563EB]/25"
                >
                  <span>{folder.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
