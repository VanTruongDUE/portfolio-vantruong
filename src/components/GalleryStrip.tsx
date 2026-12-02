import { motion, useReducedMotion } from "motion/react";
import type { GalleryContent } from "../data/portfolio";
import { VIEWPORT_ONCE } from "../lib/motion-tokens";
import { TopographyBackdrop } from "./TopographyBackdrop";

export interface GalleryStripProps {
  content: GalleryContent;
}

export function GalleryStrip({ content }: GalleryStripProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label={content.title}
      className="relative overflow-x-clip bg-white py-14 text-slate-900 sm:py-20"
    >
      <TopographyBackdrop tone="light" />

      <div className="container-wide relative z-10">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-[0.26em] text-[#2563EB] uppercase">
            {content.eyebrow}
          </p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {content.title}
          </h3>
        </div>

        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-5 sm:gap-6 lg:gap-7">
          {content.items.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 20, rotate: item.rotateDeg }
              }
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: prefersReducedMotion ? 0 : item.rotateDeg,
              }}
              whileHover={
                prefersReducedMotion ? undefined : { rotate: 0, y: -6, scale: 1.03 }
              }
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="w-[240px] rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.18)] sm:w-[220px] lg:w-[215px]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 px-1 text-center text-xs font-semibold text-slate-700">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
