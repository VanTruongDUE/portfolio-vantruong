import { useId } from "react";

export interface TopographyBackdropProps {
  tone: "dark" | "light";
  className?: string;
}

export function TopographyBackdrop({
  tone,
  className = "",
}: TopographyBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const patternId = `topo-pattern-${tone}-${uid}`;
  const isDark = tone === "dark";

  return (
    <div
      data-slot="topography-background"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="480"
            height="480"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke={isDark ? "rgba(148, 163, 184, 0.08)" : "rgba(15, 23, 42, 0.055)"}
              strokeWidth="1.1"
            >
              <path d="M-40 70 C70 20, 150 110, 260 64 C360 22, 430 96, 520 62" />
              <path d="M-30 138 C85 95, 165 178, 285 128 C382 88, 442 152, 520 124" />
              <path d="M-40 225 C65 172, 182 260, 294 205 C392 156, 445 232, 520 198" />
              <path d="M-20 315 C92 276, 178 352, 298 302 C398 260, 448 334, 520 296" />
              <path d="M-40 408 C75 362, 195 446, 310 392 C405 348, 452 418, 520 388" />
              <ellipse
                cx="148"
                cy="252"
                rx="78"
                ry="44"
                transform="rotate(-14 148 252)"
                stroke={
                  isDark
                    ? "rgba(0, 212, 255, 0.085)"
                    : "rgba(37, 99, 235, 0.065)"
                }
              />
              <ellipse
                cx="148"
                cy="252"
                rx="42"
                ry="22"
                transform="rotate(-14 148 252)"
                stroke={
                  isDark
                    ? "rgba(0, 212, 255, 0.095)"
                    : "rgba(37, 99, 235, 0.075)"
                }
              />
              <ellipse
                cx="372"
                cy="126"
                rx="64"
                ry="34"
                transform="rotate(18 372 126)"
                stroke={
                  isDark
                    ? "rgba(37, 99, 235, 0.1)"
                    : "rgba(15, 23, 42, 0.06)"
                }
              />
              <ellipse
                cx="360"
                cy="374"
                rx="86"
                ry="42"
                transform="rotate(-8 360 374)"
              />
              <ellipse
                cx="360"
                cy="374"
                rx="46"
                ry="20"
                transform="rotate(-8 360 374)"
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
