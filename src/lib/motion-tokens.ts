import type { Variants } from "motion/react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
} as const;

export const PAGE_OVERLAY_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE_OUT_EXPO,
    },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: {
      duration: 0.28,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const SECTION_REVEAL: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const ORBIT_STAGE_REVEAL: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 26,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const TAP_SCALE = 0.97;

export const AVATAR_ROTATION_SPRING = {
  stiffness: 170,
  damping: 20,
  mass: 0.9,
} as const;

export const STARFIELD_FRAME_INTERVAL_MS = 1000 / 30;

export const METEOR_MOTION = {
  meanIntervalMs: 550,
  minimumIntervalMs: 90,
  maxConcurrent: 6,
  duration: [0.55, 1.15],
  angleDegrees: [18, 48],
  trailLength: [180, 380],
  travelDistance: [300, 760],
  depth: [0.5, 1],
} as const;
