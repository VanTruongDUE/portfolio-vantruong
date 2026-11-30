import { useId } from "react";

export interface TitanLogoMarkProps {
  className?: string;
}

const COMPASS_TICKS = Array.from({ length: 24 }, (_, idx) => idx * 15);

export function TitanLogoMark({ className = "" }: TitanLogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `titan-vt-grad-${uid}`;
  const orbitGradId = `titan-orbit-grad-${uid}`;
  const glowId = `titan-vt-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="90" y1="115" x2="410" y2="385" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--neon-cyan)" />
          <stop offset="55%" stopColor="var(--neon-cyan)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--neon-violet)" />
        </linearGradient>

        <linearGradient id={orbitGradId} x1="40" y1="120" x2="460" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--neon-cyan)" stopOpacity="0.85" />
          <stop offset="50%" stopColor="var(--neon-violet)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--neon-cyan)" stopOpacity="0.85" />
        </linearGradient>

        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="var(--neon-cyan)" floodOpacity="0.35" />
          <feDropShadow dx="0" dy="0" stdDeviation="14" floodColor="var(--neon-violet)" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* Outer compass coordinate ring */}
      <g className="titan-orbit-spin" opacity="0.58">
        <circle
          cx="250"
          cy="250"
          r="214"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="1.25"
          strokeDasharray="6 10"
        />
        {COMPASS_TICKS.map((deg) => {
          const major = deg % 90 === 0;
          const rInner = major ? 196 : 204;
          const rOuter = 214;
          return (
            <line
              key={deg}
              x1="250"
              y1={250 - rInner}
              x2="250"
              y2={250 - rOuter}
              stroke={major ? "var(--neon-cyan)" : "var(--neon-violet)"}
              strokeWidth={major ? "2" : "1"}
              strokeOpacity={major ? "0.85" : "0.48"}
              transform={`rotate(${deg} 250 250)`}
            />
          );
        })}
      </g>

      {/* Tilted orbital ellipses */}
      <g className="titan-orbit-spin-reverse" opacity="0.68">
        <ellipse
          cx="250"
          cy="250"
          rx="228"
          ry="88"
          transform="rotate(-24 250 250)"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="222"
          ry="82"
          transform="rotate(28 250 250)"
          stroke="var(--neon-violet)"
          strokeOpacity="0.48"
          strokeWidth="1.15"
          strokeDasharray="3 9"
        />
        <circle cx="458" cy="158" r="4.5" fill="var(--neon-cyan)" />
        <circle cx="52" cy="346" r="4" fill="var(--neon-violet)" />
      </g>

      {/* Inner octagonal technical frame */}
      <polygon
        points="162,92 338,92 408,162 408,338 338,408 162,408 92,338 92,162"
        stroke={`url(#${orbitGradId})`}
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />

      {/* Bold interlocking geometric VT monogram */}
      <g filter={`url(#${glowId})`}>
        {/* V structural left-to-center chevron */}
        <path
          d="M104 148 H158 L216 296 L262 178 H210 L226 148 H318 L234 364 H188 L104 148 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.9"
        />
        {/* Interlocking T top bar & bevel stem */}
        <path
          d="M236 148 H398 L382 186 H334 V364 H284 V186 H236 V148 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.95"
        />
        {/* Crisp interior bevel accent */}
        <path
          d="M126 162 L198 340 M320 162 H374"
          stroke="var(--ink-on-solid)"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </g>
    </svg>
  );
}
