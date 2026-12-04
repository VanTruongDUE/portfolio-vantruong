import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import type { LocaleContent } from "../data/portfolio";
import { StarryNightBackdrop } from "./StarryNightBackdrop";

interface HeroProps {
  content: LocaleContent["hero"];
  onNavigateSection?: (sectionId: string) => void;
}

interface HeroImageErrors {
  mountain?: boolean;
  explorer?: boolean;
  forestLeft?: boolean;
  forestRight?: boolean;
}

export function Hero({ content, onNavigateSection }: HeroProps) {
  const [imgErrors, setImgErrors] = useState<HeroImageErrors>({});
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.2,
  });

  // Parallax layers driven by vertical scroll
  const bgY = useTransform(smoothScroll, [0, 1], [0, 48]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1, 1.07]);

  const titleY = useTransform(smoothScroll, [0, 0.55], [0, -46]);
  const titleScale = useTransform(smoothScroll, [0, 0.55], [1, 1.06]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.2, 0.88], [1, 1, 0.25]);
  const outlineX = useTransform(smoothScroll, [0, 0.65], [0, -36]);
  const solidX = useTransform(smoothScroll, [0, 0.65], [0, 36]);

  const outlineChars = Array.from(content.outlineName.normalize("NFC"));
  const solidChars = Array.from(content.solidName.normalize("NFC"));

  const explorerScale = useTransform(smoothScroll, [0, 0.65], [1, 1.08]);
  const leftCanopyX = useTransform(smoothScroll, [0, 0.65], ["0vw", "-18vw"]);
  const rightCanopyX = useTransform(smoothScroll, [0, 0.65], ["0vw", "18vw"]);
  const canopyScale = useTransform(smoothScroll, [0, 0.65], [1, 1.08]);
  const bottomBarOpacity = useTransform(smoothScroll, [0, 0.28], [1, 0]);

  const markImgError = (key: keyof HeroImageErrors) => {
    setImgErrors((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative h-[155svh] bg-[#02040B] text-white md:h-[185vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#02040B]">
        {/* Layer 1: Full-Bleed Moonlit Alpine Mountain & Midnight Starry Sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 90% 65% at 50% 24%, #0E234E 0%, #07112B 45%, #02040B 88%)",
          }}
        >
          {!imgErrors.mountain ? (
            <motion.img
              src="/images/hero-mountain-moon.jpg"
              fetchPriority="high"
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="async"
              onError={() => markImgError("mountain")}
              style={
                prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }
              }
              className="h-full w-full object-cover object-center will-change-transform"
            />
          ) : null}

          <StarryNightBackdrop mode="overlay" />

          {/* Atmospheric top & bottom vignette keeping Navbar and #about seam clean */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#02040B]/45 via-transparent to-[#02040B]" />
        </div>

        {/* Layer 2: Midground Giant Display Typography Positioned in Open Upper Night Sky */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: titleY, scale: titleScale, opacity: titleOpacity }
          }
          className="pointer-events-none absolute inset-x-0 top-[9.5%] z-10 flex flex-col items-center px-4 text-center will-change-transform sm:top-[10%]"
        >
          <div className="mb-5 flex items-center gap-3 sm:mb-7 sm:gap-4">
            <span
              aria-hidden="true"
              className="hero-glint-line hidden h-px w-10 bg-gradient-to-r from-transparent to-cyan-300/80 sm:block"
            />
            <p className="text-[10px] font-bold tracking-[0.34em] text-cyan-200/90 uppercase sm:text-xs">
              {content.welcomeKicker}
            </p>
            <span
              aria-hidden="true"
              className="hero-glint-line hidden h-px w-10 bg-gradient-to-l from-transparent to-cyan-300/80 sm:block"
            />
          </div>

          <h1
            aria-label={`${content.outlineName} ${content.solidName}`}
            style={{ perspective: "900px" }}
            className="flex flex-wrap items-baseline justify-center gap-x-3 pt-1 text-[clamp(1.5rem,5.2vw,4.65rem)] leading-[1.2] font-black tracking-[-0.02em] select-none sm:gap-x-5"
          >
            {prefersReducedMotion ? (
              <>
                <span aria-hidden="true" className="hero-wordmark-outline">
                  {content.outlineName}
                </span>
                <span aria-hidden="true" className="hero-wordmark-solid">
                  {content.solidName}
                </span>
              </>
            ) : (
              <>
                <motion.span
                  aria-hidden="true"
                  style={{ x: outlineX }}
                  className="hero-wordmark-outline inline-flex items-baseline will-change-transform"
                >
                  {outlineChars.map((ch, idx) => (
                    <motion.span
                      key={`out-${idx}`}
                      initial={{ opacity: 0, y: 24, rotateX: -36, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.65,
                        delay: 0.08 + idx * 0.036,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block will-change-transform"
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </motion.span>
                  ))}
                </motion.span>

                <motion.span
                  aria-hidden="true"
                  style={{ x: solidX }}
                  className="hero-wordmark-solid inline-flex items-baseline will-change-transform"
                >
                  {solidChars.map((ch, idx) => (
                    <motion.span
                      key={`sol-${idx}`}
                      initial={{ opacity: 0, y: 24, rotateX: -36, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.65,
                        delay: 0.08 + (outlineChars.length + idx) * 0.036,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block will-change-transform"
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </motion.span>
                  ))}
                </motion.span>
              </>
            )}
          </h1>
        </motion.div>

        {/* Layer 3: Foreground Full-Body Mountaineer Grounded on Dark Summit Ridge */}
        <div className="relative z-20 -mb-3 flex w-full flex-col items-center sm:-mb-4">
          {!imgErrors.explorer ? (
            <motion.div
              style={
                prefersReducedMotion ? undefined : { scale: explorerScale }
              }
              className="pointer-events-none relative flex justify-center will-change-transform"
            >
              <img
                src="/images/hero-explorer-lantern.webp"
                alt={content.portraitAlt}
                loading="eager"
                decoding="async"
                onError={() => markImgError("explorer")}
                className="relative z-10 h-[44vh] max-h-[415px] w-auto object-contain object-bottom drop-shadow-[0_-2px_14px_rgba(147,197,253,0.12)] sm:h-[49vh] lg:h-[53vh] lg:max-h-[480px]"
              />

              {/* Grounded elliptical contact shadow under boots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 z-15 h-5 w-52 -translate-x-1/2 rounded-full bg-[#010308]/95 blur-[6px] sm:w-64"
              />
            </motion.div>
          ) : null}

          {/* Organic Asymmetric Obsidian Rocky Summit Ridge Grounding Both Boots */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="pointer-events-none relative z-20 -mt-7 h-10 w-full sm:-mt-8 sm:h-12"
          >
            <path
              fill="#02040B"
              d="M0,96 L0,64 L130,58 L260,66 L410,54 L535,42 L615,36 L675,44 L735,40 L815,48 L920,60 L1080,55 L1250,65 L1440,58 L1440,96 Z"
            />
          </svg>

          {/* Subtle Rocky Base Shadow Blending into Bottom Horizon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#02040B] via-[#02040B]/80 to-transparent"
          />
        </div>

        {/* Layer 4: Foreground Botanical Forest Silhouettes Framing Outer Edges */}
        {!imgErrors.forestLeft ? (
          <motion.img
            src="/images/hero-forest-left.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            onError={() => markImgError("forestLeft")}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: leftCanopyX,
                    scale: canopyScale,
                    transformOrigin: "left bottom",
                  }
            }
            className="pointer-events-none absolute bottom-0 left-0 z-30 hidden h-[100svh] w-[22vw] max-w-[310px] object-cover object-left-bottom opacity-95 will-change-transform sm:block"
          />
        ) : null}

        {!imgErrors.forestRight ? (
          <motion.img
            src="/images/hero-forest-right.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            onError={() => markImgError("forestRight")}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: rightCanopyX,
                    scale: canopyScale,
                    transformOrigin: "right bottom",
                  }
            }
            className="pointer-events-none absolute right-0 bottom-0 z-30 hidden h-[100svh] w-[22vw] max-w-[310px] object-cover object-right-bottom opacity-95 will-change-transform sm:block"
          />
        ) : null}

        {/* Unified Bottom Obsidian Cliff Seam below Role Pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] h-28 bg-gradient-to-t from-[#02040B] via-[#02040B]/80 to-transparent"
        />

        {/* Layer 5: Bottom Role Pill & Scroll-Down Guidance */}
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: bottomBarOpacity }}
          className="relative z-40 mb-7 flex flex-col items-center gap-3 px-4 text-center sm:mb-9"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#070D1F]/80 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
            <span className="font-semibold text-white">{content.role}</span>
            <span className="text-slate-400">·</span>
            <span className="text-cyan-300">{content.identityBadge}</span>
          </div>

          <a
            href="#about"
            onClick={(event) => {
              if (onNavigateSection) {
                event.preventDefault();
                onNavigateSection("about");
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300"
          >
            <span>{content.scrollHint}</span>
            <ArrowDown
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#00D4FF]"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
