import { useCallback, useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const MAGNETIC_SPRING = {
  stiffness: 260,
  damping: 22,
  mass: 0.4,
} as const;

export function MagneticButton({
  children,
  className = "",
  strength = 0.24,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const finePointerRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }
    const media = window.matchMedia("(pointer: fine)");
    finePointerRef.current = media.matches;
    const handleChange = (event: MediaQueryListEvent) => {
      finePointerRef.current = event.matches;
      if (!event.matches) {
        rawX.set(0);
        rawY.set(0);
      }
    };
    media.addEventListener("change", handleChange);
    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, [rawX, rawY]);

  const reset = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (prefersReduced || !finePointerRef.current || event.pointerType !== "mouse") {
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      const maxOffset = Math.min(14, Math.max(6, Math.min(rect.width, rect.height) * 0.22));
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

      rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)));
      rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)));
    },
    [prefersReduced, rawX, rawY, strength]
  );

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={`inline-flex ${className}`}
    >
      <motion.div
        style={prefersReduced ? undefined : { x, y }}
        className="inline-flex w-full items-center justify-center will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
