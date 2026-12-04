import type { Variants } from "motion/react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
} as const;

export const HERO_TEXT_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    filter: "blur(4px)",
  },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      delay: index * 0.08,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const PORTRAIT_REVEAL: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 1.03,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const ACCORDION_TRANSITION = {
  duration: 0.36,
  ease: [0.22, 1, 0.36, 1],
} as const;

export const FLOATING_PREVIEW_SPRING = {
  type: "spring",
  stiffness: 280,
  damping: 26,
  mass: 0.65,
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

export const ORBITAL_CARD_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.97,
  },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.56,
      delay: Math.min(index * 0.06, 0.36),
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const SECTION_HEADING_WIPE: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const TILT_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.6,
} as const;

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

export const CAPABILITY_ROW_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
  },
  visible: (index: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      delay: Math.min(index * 0.08, 0.36),
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const JOURNEY_ROW_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: Math.min(index * 0.09, 0.4),
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const HORIZON_RISE_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const TAP_SCALE = 0.97;

export const METEOR_MOTION = {
  firstDelayMs: [250, 550],
  intervalMs: [1200, 1900],
  duration: [0.55, 0.85],
  batchCount: [6, 6],
  stagger: [0.04, 0.07],
  angleDegrees: [24, 36],
  trailLength: [210, 380],
  travelDistance: [400, 760],
} as const;
