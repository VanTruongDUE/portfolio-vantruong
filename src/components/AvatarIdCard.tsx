import { type MouseEvent, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { GraduationCap, RotateCw } from "lucide-react";
import { AVATAR_ROTATION_SPRING } from "../lib/motion-tokens";

export interface AvatarIdCardProps {
  portraitUrl: string;
  portraitAlt: string;
  lang: "vi" | "en";
}

export function AvatarIdCard({
  portraitUrl,
  portraitAlt,
  lang,
}: AvatarIdCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const rotationX = useMotionValue(0);
  const rotationY = useMotionValue(0);
  const smoothRotationX = useSpring(rotationX, AVATAR_ROTATION_SPRING);
  const smoothRotationY = useSpring(rotationY, AVATAR_ROTATION_SPRING);
  const prefersReducedMotion = useReducedMotion();

  const isVi = lang === "vi";

  function handlePointerMove(event: MouseEvent<HTMLButtonElement>) {
    if (!isFlipped || prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    rotationX.set(Math.round(-ny * 11 * 10) / 10);
    rotationY.set(180 + Math.round(nx * 12 * 10) / 10);
  }

  function handlePointerLeave() {
    rotationX.set(0);
    rotationY.set(isFlipped ? 180 : 0);
  }

  function handleToggle() {
    setIsFlipped(!isFlipped);
    rotationX.set(0);
    rotationY.set(isFlipped ? 0 : 180);
  }

  const frontHint = isVi
    ? "Nhấn để lật ảnh thẻ"
    : "Click to flip ID card";
  const backHint = isVi
    ? "Nhấn lần nữa để quay lại chân dung"
    : "Click again for portrait";
  const buttonAriaLabel = isFlipped
    ? isVi
      ? "Quay lại ảnh chân dung Hồ Văn Trường"
      : "Flip back to portrait of Ho Van Truong"
    : isVi
      ? "Lật xem ảnh thẻ Developer của Hồ Văn Trường"
      : "Flip to view Ho Van Truong Developer ID card";

  const frontFaceContent = (
    <div className="group relative flex flex-col items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D4FF]/22 blur-3xl"
      />
      <img
        src={portraitUrl}
        alt={portraitAlt}
        width={709}
        height={877}
        loading="lazy"
        decoding="async"
        className="relative z-10 h-[340px] w-auto object-contain drop-shadow-[0_0_32px_rgba(0,212,255,0.28)] transition-transform duration-500 group-hover:scale-[1.03] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] sm:h-[385px] lg:h-[420px]"
      />
      <span className="relative z-20 -mt-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#07112B]/85 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-cyan-200 shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors group-hover:border-[#00D4FF] group-hover:text-white">
        <RotateCw className="h-3 w-3 text-[#00D4FF]" aria-hidden="true" />
        <span>{frontHint}</span>
      </span>
    </div>
  );

  const backFaceContent = (
    <div className="flex flex-col items-center">
      {/* Lanyard Strap + Brushed Metal Clip */}
      <div
        aria-hidden="true"
        className="relative z-20 flex flex-col items-center select-none"
      >
        <div className="flex h-16 w-9 items-center justify-center overflow-hidden rounded-t-sm border-x border-white/15 bg-gradient-to-b from-[#090D18] to-[#141A29] pb-2 shadow-md">
          <span className="[writing-mode:vertical-rl] rotate-180 text-[6.5px] font-bold tracking-[0.12em] whitespace-nowrap text-slate-200/90 uppercase">
            VAN TRUONG
          </span>
        </div>
        {/* Silver Clamp */}
        <div className="h-4 w-10 rounded-[4px] border border-white/40 bg-gradient-to-b from-slate-100 via-slate-300 to-slate-500 shadow-[0_3px_8px_rgba(0,0,0,0.6)]" />
        {/* Oval Keyhole Ring */}
        <div className="-mt-1.5 h-5 w-6 rounded-full border-[2.5px] border-slate-300 shadow-sm" />
      </div>

      {/* Physical Dark Bezel Badge Holder */}
      <div className="relative -mt-2 w-[320px] rounded-[22px] border border-white/15 bg-[#121620] p-[8px] shadow-[0_28px_64px_-16px_rgba(0,0,0,0.88),0_0_38px_-10px_rgba(0,212,255,0.34)] sm:w-[356px] lg:w-[372px]">
        {/* Keyhole Slot Punch */}
        <div
          aria-hidden="true"
          className="mx-auto mb-1.5 h-2.5 w-12 rounded-full border border-white/10 bg-[#050811] shadow-inner"
        />

        {/* Printed Inner Editorial ID Card */}
        <div className="relative overflow-hidden rounded-[14px] bg-[#ECE8DD] text-left text-[#141D35]">
          {/* Subtle Topographic Motif Texture */}
          <svg
            viewBox="0 0 300 420"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
          >
            <path
              d="M-20 40 C60 10, 140 75, 220 35 C270 10, 310 45, 330 65 M-10 95 C75 65, 130 135, 215 95 C270 70, 305 105, 330 120 M-20 155 C60 120, 155 190, 230 150 C275 125, 310 155, 330 175 M-20 225 C70 190, 145 255, 235 215 C280 195, 310 225, 330 245 M-20 295 C75 265, 160 325, 240 285 C285 260, 310 295, 330 315"
              stroke="#141D35"
              strokeWidth="1.2"
            />
            <ellipse
              cx="150"
              cy="200"
              rx="105"
              ry="145"
              stroke="#141D35"
              strokeWidth="0.9"
            />
            <ellipse
              cx="150"
              cy="200"
              rx="68"
              ry="96"
              stroke="#141D35"
              strokeWidth="0.9"
            />
          </svg>

          {/* Header Strip: Role Block + Crest + Bold DEVELOPER Title */}
          <div className="relative z-10 px-3.5 pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block bg-[#141D35] px-3 py-0.5 text-[10px] font-black tracking-[0.14em] text-[#F1EFEA] uppercase">
                WEB &amp; BA
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-[#141D35]/35"
              />
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 text-[#2563EB]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="leading-[1.08]">
                  <div className="text-[8.5px] font-black tracking-wide text-[#141D35] uppercase">
                    DUE · MIS
                  </div>
                  <div className="text-[7.5px] font-bold text-slate-600">
                    GPA 3.70
                  </div>
                </div>
              </div>
            </div>

            {/* Framed Condensed Wordmark behind Avatar */}
            <div className="relative mt-2 border border-[#141D35]/35 px-2 py-1 text-center">
              <span
                aria-hidden="true"
                className="absolute -top-1 -left-1 h-1.5 w-1.5 rounded-full bg-[#141D35]"
              />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-[#141D35]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 h-1.5 w-1.5 rounded-full bg-[#141D35]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-1 -bottom-1 h-1.5 w-1.5 rounded-full bg-[#141D35]"
              />

              <div className="font-black tracking-tighter text-[40px] leading-[0.92] text-[#141D35] select-none sm:text-[46px] lg:text-[48px]">
                DEVELOPER
              </div>

              {/* Playful Tilted Mini Patch */}
              <span className="pointer-events-none absolute top-4 left-[24%] z-30 -rotate-12 bg-[#141D35] px-2 py-0.5 text-[8px] font-extrabold tracking-widest text-[#ECE8DD] shadow-sm">
                DUE·26
              </span>
            </div>
          </div>

          {/* Middle Layered Composition: Left Cosmic Panel | Center Cutout Portrait | Right Vertical Specialty */}
          <div className="relative h-[256px] px-3.5 sm:h-[290px] lg:h-[304px]">
            {/* Left Textured Inset Photo Behind Shoulder */}
            <div
              aria-hidden="true"
              className="absolute top-3.5 left-3.5 h-[206px] w-[132px] overflow-hidden border border-[#141D35]/25 bg-[#08132B] sm:h-[236px] sm:w-[152px]"
            >
              <img
                src="/images/hero-mountain-moon.jpg"
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-bottom brightness-90 contrast-115"
              />
              <div className="absolute inset-0 bg-[#1E3A8A]/25 mix-blend-multiply" />
            </div>

            {/* Right Vertical Specialty Strip */}
            <div className="absolute top-4 right-3 bottom-3 z-10 flex w-[40px] items-center justify-center border-l border-[#141D35]/30 sm:w-[44px]">
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -left-1 h-1.5 w-1.5 rounded-full bg-[#141D35]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -left-1 h-1.5 w-1.5 rounded-full bg-[#141D35]"
              />
              <span className="[writing-mode:vertical-rl] rotate-180 text-[15px] font-black tracking-[0.08em] whitespace-nowrap text-[#141D35] uppercase select-none sm:text-[16.5px]">
                BUSINESS ANALYST
              </span>
            </div>

            {/* Real Portrait Cutout Rising Over DEVELOPER Wordmark */}
            <img
              src={portraitUrl}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none relative z-20 mx-auto -mt-7 h-[284px] w-auto pr-6 object-contain object-bottom drop-shadow-[0_6px_16px_rgba(20,29,53,0.38)] sm:-mt-8 sm:h-[320px] lg:h-[336px]"
            />

            {/* Cream Tilted Name Banner */}
            <div className="pointer-events-none absolute bottom-4 left-4 z-30 -rotate-[1.8deg] border border-[#141D35]/25 bg-[#F4F0E6] px-3.5 py-1.5 shadow-[0_4px_12px_rgba(20,29,53,0.22)]">
              <span className="block text-[12.5px] font-black tracking-[0.12em] text-[#141D35] uppercase sm:text-[14px]">
                HỒ VĂN TRƯỜNG
              </span>
            </div>
          </div>

          {/* Decorative Chrome Ring Accents Frame Bottom Corners */}
          <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-0 z-30 h-16 w-16 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <linearGradient id="id-chrome-l" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="45%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>
            <path
              d="M6 12 C22 10, 28 28, 16 42 C10 49, 2 52, -2 54"
              stroke="url(#id-chrome-l)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-6 z-30 h-16 w-16 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <linearGradient id="id-chrome-r" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="45%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>
            <path
              d="M58 52 C42 46, 36 28, 48 16 C54 10, 62 12, 66 16"
              stroke="url(#id-chrome-r)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Bottom Dark Navy Footer Band */}
          <div className="relative z-20 flex items-center justify-between gap-2 bg-[#141D35] px-4 py-3 text-[#ECE8DD]">
            <span className="text-[16px] font-black tracking-[0.06em] uppercase sm:text-[17px]">
              PORTFOLIO
            </span>

            {/* Wireframe Orbit Rings */}
            <svg
              viewBox="0 0 44 18"
              fill="none"
              aria-hidden="true"
              className="h-4.5 w-10 opacity-65"
            >
              {[10, 16, 22, 28, 34].map((cx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy="9"
                  r="6.5"
                  stroke="#94A3B8"
                  strokeWidth="0.8"
                />
              ))}
            </svg>

            <span className="text-right text-[8.5px] leading-tight font-medium text-slate-300">
              {isVi ? (
                <>
                  Phân tích sâu,
                  <br />
                  code tinh gọn
                </>
              ) : (
                <>
                  Think deep,
                  <br />
                  ship clean
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Flip-back hint */}
      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#07112B]/85 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-cyan-200 backdrop-blur-md">
        <RotateCw className="h-3 w-3 text-[#00D4FF]" aria-hidden="true" />
        <span>{backHint}</span>
      </span>
    </div>
  );

  return (
    <button
      type="button"
      onClick={handleToggle}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-pressed={isFlipped}
      aria-label={buttonAriaLabel}
      className="relative flex min-h-[500px] w-full max-w-[385px] cursor-pointer items-center justify-center rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF] sm:min-h-[565px] lg:min-h-[590px]"
      style={prefersReducedMotion ? undefined : { perspective: "1200px" }}
    >
      {prefersReducedMotion ? (
        isFlipped ? (
          backFaceContent
        ) : (
          frontFaceContent
        )
      ) : (
        <motion.div
          style={{
            rotateX: smoothRotationX,
            rotateY: smoothRotationY,
            transformStyle: "preserve-3d",
          }}
          className="relative flex w-full items-center justify-center"
        >
          {/* Front Face: Frameless Cutout Portrait */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={
              isFlipped
                ? "pointer-events-none flex w-full items-center justify-center"
                : "flex w-full items-center justify-center"
            }
          >
            {frontFaceContent}
          </div>

          {/* Back Face: Hanging Developer Lanyard ID Card */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className={`absolute inset-0 flex items-center justify-center ${
              isFlipped ? "" : "pointer-events-none"
            }`}
          >
            {backFaceContent}
          </div>
        </motion.div>
      )}
    </button>
  );
}
