import { useId } from "react";

export interface SpinningEarthCoreProps {
  activeLabel?: string;
  paused?: boolean;
  ariaLabel?: string;
}

export function SpinningEarthCore({
  activeLabel,
  paused = false,
  ariaLabel = "Planet Earth",
}: SpinningEarthCoreProps) {
  const uid = useId().replace(/:/g, "");
  const landGradId = `earth-land-${uid}`;
  const highlandGradId = `earth-highland-${uid}`;
  const continentsGroupId = `earth-continents-${uid}`;
  const cloudsGroupId = `earth-clouds-${uid}`;

  return (
    <div
      role="img"
      aria-label={activeLabel ? `${ariaLabel} · ${activeLabel}` : ariaLabel}
      className={`pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 select-none ${
        paused ? "earth-paused" : ""
      }`}
    >
      {/* Subtle outer cosmic halo & atmospheric scatter */}
      <div className="relative h-[84px] w-[84px] rounded-full shadow-[0_0_40px_rgba(56,189,248,0.45),0_0_88px_rgba(34,211,238,0.22)] sm:h-[164px] sm:w-[164px] lg:h-[198px] lg:w-[198px]">
        {/* Circular clipped 3D sphere */}
        <div
          style={{
            background:
              "radial-gradient(circle at 32% 28%, #38BDF8 0%, #1D6FE8 28%, #0C3A8A 58%, #05163B 84%, #020818 100%)",
          }}
          className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-cyan-300/45"
        >
          {/* Tilted planetary axis frame (23.4 deg look) */}
          <div className="relative h-full w-full -rotate-[18deg] scale-[1.14]">
            {/* Faint latitude / longitude orbital coordinate lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(186,230,253,0.45) 0 1px, transparent 1px 22px)",
              }}
            />

            {/* Layer 1: Seamless 200%-wide World Continents SVG rotating Eastward */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1600 400"
              preserveAspectRatio="none"
              className="earth-spin-surface absolute inset-y-0 left-0 h-full w-[200%]"
            >
              <defs>
                <linearGradient id={landGradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6EE7B7" />
                  <stop offset="45%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id={highlandGradId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#D9F99D" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#D4B46A" stopOpacity="0.55" />
                </linearGradient>

                <g id={continentsGroupId}>
                  {/* Arctic ice cap silhouette */}
                  <path
                    d="M0 0 H800 V24 C720 34, 640 20, 560 28 C470 36, 390 18, 310 28 C210 38, 110 20, 0 26 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.72"
                  />

                  {/* North & Central America */}
                  <path
                    d="M68 78 C88 64, 134 58, 168 68 C194 76, 214 94, 206 116 C198 134, 180 144, 174 162 C166 184, 184 198, 198 210 C186 218, 166 210, 154 196 C138 178, 118 166, 102 148 C84 128, 52 94, 68 78 Z"
                    fill={`url(#${landGradId})`}
                  />
                  {/* Greenland */}
                  <path
                    d="M222 44 C244 36, 272 42, 276 58 C278 72, 254 84, 236 78 C220 72, 212 52, 222 44 Z"
                    fill="#BAE6FD"
                    fillOpacity="0.88"
                  />
                  {/* South America */}
                  <path
                    d="M192 214 C214 204, 246 214, 260 236 C272 256, 266 286, 248 312 C234 334, 218 352, 206 350 C196 348, 194 322, 188 296 C182 268, 172 226, 192 214 Z"
                    fill={`url(#${landGradId})`}
                  />

                  {/* Europe */}
                  <path
                    d="M362 84 C384 68, 422 66, 444 80 C456 88, 452 108, 434 118 C416 128, 392 128, 372 122 C354 116, 348 96, 362 84 Z"
                    fill={`url(#${landGradId})`}
                  />

                  {/* Africa & Madagascar */}
                  <path
                    d="M368 142 C398 130, 446 138, 466 164 C484 188, 474 220, 456 248 C444 268, 430 296, 414 294 C398 292, 392 258, 382 230 C372 204, 346 154, 368 142 Z"
                    fill={`url(#${landGradId})`}
                  />
                  {/* Sahara warm desert tint */}
                  <path
                    d="M376 154 C402 146, 436 152, 448 168 C438 182, 396 184, 374 170 Z"
                    fill={`url(#${highlandGradId})`}
                  />
                  {/* Madagascar */}
                  <path
                    d="M474 248 C482 246, 486 262, 480 278 C474 282, 468 264, 474 248 Z"
                    fill="#10B981"
                  />

                  {/* Asia (Eurasia through India, Southeast Asia, Vietnam, Japan) */}
                  <path
                    d="M448 72 C504 54, 596 58, 668 74 C702 82, 728 102, 718 124 C706 144, 676 146, 654 162 C638 174, 624 198, 608 194 C598 190, 604 172, 594 164 C582 154, 562 178, 548 176 C534 174, 526 152, 508 150 C486 148, 470 132, 456 116 C442 100, 432 78, 448 72 Z"
                    fill={`url(#${landGradId})`}
                  />
                  {/* Central Asian steppe highland tint */}
                  <path
                    d="M510 92 C548 84, 592 90, 616 108 C596 124, 544 124, 514 110 Z"
                    fill={`url(#${highlandGradId})`}
                  />
                  {/* Southeast Asia / Maritime Islands & Japan */}
                  <path
                    d="M708 118 C716 114, 722 124, 714 136 C706 138, 704 126, 708 118 Z"
                    fill="#34D399"
                  />
                  <path
                    d="M618 202 C636 198, 656 206, 664 218 C648 224, 624 216, 618 202 Z"
                    fill="#10B981"
                  />

                  {/* Australia & New Zealand */}
                  <path
                    d="M626 244 C652 232, 688 242, 696 266 C702 286, 682 308, 656 306 C632 304, 610 282, 616 260 C618 252, 620 246, 626 244 Z"
                    fill={`url(#${landGradId})`}
                  />
                  <path
                    d="M638 258 C656 254, 678 260, 682 276 C672 288, 646 286, 636 272 Z"
                    fill={`url(#${highlandGradId})`}
                  />
                  <path
                    d="M724 294 C732 290, 738 304, 730 318 C722 320, 718 304, 724 294 Z"
                    fill="#34D399"
                  />

                  {/* Antarctic rim */}
                  <path
                    d="M0 374 C120 364, 240 378, 360 366 C480 356, 610 376, 800 368 V400 H0 Z"
                    fill="#E0F2FE"
                    fillOpacity="0.82"
                  />
                </g>
              </defs>

              <use href={`#${continentsGroupId}`} x="0" y="0" />
              <use href={`#${continentsGroupId}`} x="800" y="0" />
            </svg>

            {/* Layer 2: Seamless 200%-wide Cloud Bands drifting faster */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1600 400"
              preserveAspectRatio="none"
              className="earth-spin-clouds absolute inset-y-0 left-0 h-full w-[200%] opacity-40"
            >
              <defs>
                <g id={cloudsGroupId}>
                  <path
                    d="M40 94 C95 82, 165 92, 224 84 C248 80, 260 98, 232 104 C172 114, 92 106, 40 94 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.85"
                  />
                  <path
                    d="M310 156 C380 142, 460 154, 535 144 C562 140, 568 162, 538 168 C462 180, 364 170, 310 156 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.72"
                  />
                  <path
                    d="M128 242 C210 228, 305 238, 382 228 C412 224, 418 246, 386 254 C298 266, 184 256, 128 242 Z"
                    fill="#F0F9FF"
                    fillOpacity="0.76"
                  />
                  <path
                    d="M578 86 C642 74, 718 84, 772 78 C790 76, 794 94, 768 100 C708 110, 622 100, 578 86 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.74"
                  />
                  <path
                    d="M522 276 C605 262, 695 274, 770 264 C792 260, 796 280, 766 286 C688 298, 580 288, 522 276 Z"
                    fill="#F8FAFC"
                    fillOpacity="0.68"
                  />
                  <path
                    d="M20 318 C82 308, 152 316, 210 308 C230 305, 234 322, 208 326 C146 334, 68 328, 20 318 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.65"
                  />
                </g>
              </defs>

              <use href={`#${cloudsGroupId}`} x="0" y="0" />
              <use href={`#${cloudsGroupId}`} x="800" y="0" />
            </svg>
          </div>

          {/* Fixed 3D Spherical Lighting, Specular Glint & Night Crescent Terminator */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 28% 24%, rgba(255,255,255,0.28) 0%, rgba(125,211,252,0.08) 26%, transparent 54%, rgba(2,6,23,0.52) 78%, rgba(2,6,20,0.92) 100%)",
              boxShadow:
                "inset 6px 6px 18px rgba(186,230,253,0.52), inset -18px -14px 36px rgba(2,6,20,0.92)",
            }}
            className="pointer-events-none absolute inset-0 z-10 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
