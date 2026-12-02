import { useState } from "react";
import type { ProjectItem } from "../data/portfolio";

export interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  sizes?: string;
}

function TasohaArchitectureMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-4 sm:p-5">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_8px_var(--neon-glow-cyan)]" />
          <span className="text-xs font-semibold tracking-tight text-[var(--text-primary)]">
            TASOHA Coffee · Dual-Client Platform
          </span>
        </div>
        <span className="tabular-nums rounded-md border border-[var(--border)] bg-[var(--bg-chip)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
          SQL Server T-SQL
        </span>
      </div>

      {/* 3-module architecture */}
      <div className="my-auto grid grid-cols-1 gap-3 py-3 sm:grid-cols-3">
        <div className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-3">
          <div>
            <p className="text-[11px] font-medium text-[var(--text-muted)]">
              Desktop Client
            </p>
            <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
              WinForms POS Billing
            </p>
          </div>
          <div className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-2">
            <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
              <span>C# OOP</span>
              <span className="tabular-nums font-medium text-[var(--text-primary)]">
                Counter
              </span>
            </div>
            <div className="h-1.5 w-4/5 rounded-full bg-[var(--border)]" />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--ink-solid)] p-3 text-[var(--ink-on-solid)] shadow-[0_0_18px_-6px_var(--neon-glow-cyan)]">
          <div>
            <p className="text-[11px] opacity-75">Shared Core</p>
            <p className="mt-1 text-xs font-semibold">
              SQL Server 3-Tier Schema
            </p>
          </div>
          <div className="mt-3 space-y-1 border-t border-white/15 pt-2 text-[11px] opacity-85 dark:border-black/15">
            <div>Orders · Menu · Inventory</div>
            <div>Normalized T-SQL Sync</div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-3">
          <div>
            <p className="text-[11px] font-medium text-[var(--text-muted)]">
              Web Portal
            </p>
            <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
              ASP.NET Core Analytics
            </p>
          </div>
          <div className="mt-3 flex items-end gap-1.5 border-t border-[var(--border)] pt-2">
            <span className="h-3 w-2 rounded-sm bg-[var(--border)]" />
            <span className="h-5 w-2 rounded-sm bg-[var(--border)]" />
            <span className="h-4 w-2 rounded-sm bg-[var(--neon-violet)]/60" />
            <span className="h-6 w-2 rounded-sm bg-[var(--neon-cyan)]" />
            <span className="ml-auto text-[11px] font-medium text-[var(--text-secondary)]">
              Revenue
            </span>
          </div>
        </div>
      </div>

      {/* Bottom status strip */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-[11px] text-[var(--text-muted)]">
        <span>QTCSDL_R5 · Single Source of Truth</span>
        <span className="font-medium text-[var(--neon-cyan)]">
          POS ↔ Web Sync
        </span>
      </div>
    </div>
  );
}

function EditorialFallback({ project }: { project: ProjectItem }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-surface)] p-5">
      <div className="text-xs font-medium text-[var(--text-muted)]">
        {project.period}
      </div>
      <div>
        <div className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </div>
        <div className="mt-1 text-xs text-[var(--text-secondary)]">
          {project.subtitle}
        </div>
      </div>
      <div className="text-xs text-[var(--text-muted)]">
        {project.tags.join(" · ")}
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  className = "",
  sizes = "(min-width: 1024px) 680px, 100vw",
}: ProjectVisualProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasRealImage =
    Boolean(project.imageUrl) && failedSrc !== project.imageUrl;

  return (
    <div
      className={`glass-bevel relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-surface)] ${className}`}
    >
      {/* Badge with high contrast in both Light and Dark themes */}
      <span className="absolute top-3 left-3 z-20 rounded-md border border-cyan-400/55 bg-[#0B1120]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#F8FAFC] uppercase shadow-[0_2px_12px_rgba(6,182,212,0.28)] backdrop-blur-md dark:border-[var(--neon-cyan)]/55 dark:bg-[#05070F]/85 dark:shadow-[0_0_14px_var(--neon-glow-cyan)]">
        {project.badge}
      </span>

      {/* Subtle inner bevel hairline & top specular sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-black/8 ring-inset dark:ring-white/12"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-65 dark:via-cyan-200/35"
      />

      {/* Diagonal sheen sweep on card hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-transform duration-700 ease-out group-hover:translate-x-[340%] group-hover:opacity-100 motion-reduce:hidden"
      />

      {hasRealImage && project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt ?? project.title}
          sizes={sizes}
          loading="eager"
          decoding="async"
          onError={() => setFailedSrc(project.imageUrl ?? null)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      ) : project.id === "tasoha" ? (
        <TasohaArchitectureMockup />
      ) : (
        <EditorialFallback project={project} />
      )}
    </div>
  );
}
