import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";
import { ExternalArrowIcon } from "./BrandIcons";

function ProjectArtworkPlaceholder({
  kind,
  label,
}: {
  kind: ProjectItem["placeholderKind"];
  label: string;
}) {
  if (kind === "skydrop") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
        <div className="flex size-44 flex-col items-center justify-center rounded-[28px] border border-red-500/25 bg-gradient-to-br from-[#1b0c0d] via-[#120a0b] to-[#080607] p-4 shadow-[0_18px_50px_-14px_rgba(220,38,38,0.35)] transition-transform duration-700 ease-out group-hover/cutout:scale-105">
          <svg viewBox="0 0 120 100" className="h-24 w-28 text-red-400" fill="none" aria-hidden="true">
            {/* Perspective ground grid */}
            <path
              d="M15 84 L40 66 H80 L105 84 Z"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx="60" cy="75" r="7" stroke="#ef4444" strokeWidth="1.5" />
            {/* Drone frame */}
            <line x1="34" y1="32" x2="86" y2="32" stroke="#f1eded" strokeWidth="1.8" />
            <line x1="60" y1="22" x2="60" y2="42" stroke="#f1eded" strokeWidth="1.8" />
            <ellipse cx="30" cy="28" rx="12" ry="3.5" stroke="#f87171" strokeWidth="1.4" />
            <ellipse cx="90" cy="28" rx="12" ry="3.5" stroke="#f87171" strokeWidth="1.4" />
            <rect x="52" y="27" width="16" height="10" rx="3" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.2" />
            {/* Drop parcel */}
            <line x1="60" y1="37" x2="60" y2="52" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="2 2" />
            <rect x="54" y="52" width="12" height="10" rx="2" fill="#dc2626" fillOpacity="0.35" stroke="#f87171" strokeWidth="1.3" />
          </svg>
          <span className="mt-1 font-mono text-[10px] tracking-widest text-white/55 uppercase">
            Screenshot Placeholder
          </span>
        </div>
      </div>
    );
  }

  if (kind === "agentbus-pr") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
        <div className="flex size-44 flex-col items-center justify-center rounded-[28px] border border-white/15 bg-gradient-to-br from-[#141114] via-[#0e0b0c] to-[#080607] p-4 shadow-[0_18px_50px_-14px_rgba(127,29,29,0.35)] transition-transform duration-700 ease-out group-hover/cutout:scale-105">
          <svg viewBox="0 0 120 100" className="h-24 w-28" fill="none" aria-hidden="true">
            {/* Stream timeline track */}
            <line x1="18" y1="42" x2="102" y2="42" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            {/* Fake timer ticks */}
            {[24, 42, 60, 78, 96].map((x, idx) => (
              <g key={x}>
                <line
                  x1={x}
                  y1="36"
                  x2={x}
                  y2="48"
                  stroke={idx === 2 ? "#ef4444" : "rgba(255,255,255,0.4)"}
                  strokeWidth="1.5"
                />
                <circle
                  cx={x}
                  cy="42"
                  r={idx === 2 ? "4" : "2.5"}
                  fill={idx === 2 ? "#ef4444" : "#f1eded"}
                />
              </g>
            ))}
            {/* PR branch icon */}
            <circle cx="38" cy="68" r="4.5" stroke="#f87171" strokeWidth="1.5" />
            <circle cx="38" cy="84" r="4.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <circle cx="82" cy="76" r="4.5" stroke="#ef4444" strokeWidth="1.5" />
            <path
              d="M38 72.5V79.5M42.5 68H66C74 68 77.5 72 80 74.5"
              stroke="#f87171"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <rect x="46" y="18" width="28" height="12" rx="4" fill="#7f1d1d" fillOpacity="0.6" stroke="#f87171" strokeWidth="1" />
          </svg>
          <span className="mt-1 font-mono text-[10px] tracking-widest text-white/55 uppercase">
            Open PR #16 · Tests
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex size-44 items-center justify-center rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] px-4 text-center">
        <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  const hasUrl = project.repoUrl.trim().length > 0;
  const hasScreenshot = project.screenshot.trim().length > 0;

  return (
    <article className="group/cutout relative flex h-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#0e0b0b] transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-red-500/35 hover:shadow-[0_20px_50px_-24px_rgba(220,38,38,0.4)]">
      {/* Media / Screenshot area */}
      <div className="card-dot-grid relative h-64 w-full overflow-hidden sm:h-72">
        {hasScreenshot ? (
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 360px"
            className="scale-105 object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/cutout:scale-100"
          />
        ) : (
          <ProjectArtworkPlaceholder
            kind={project.placeholderKind}
            label={project.screenshotAlt}
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b0b]/55 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Signature bottom-left cutout notch */}
        <div className="absolute bottom-0 left-0 rounded-tr-[20px] bg-[#0e0b0b] px-5 py-2.5">
          {/* Top-left inner fillet */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="pointer-events-none absolute -top-4 left-0 text-[#0e0b0b]"
            aria-hidden="true"
          >
            <path d="M0 16V0C0 8.83656 7.16344 16 16 16H0Z" fill="currentColor" />
          </svg>
          {/* Bottom-right inner fillet */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="pointer-events-none absolute right-[-16px] bottom-0 text-[#0e0b0b]"
            aria-hidden="true"
          >
            <path d="M0 16V0C0 8.83656 7.16344 16 16 16H0Z" fill="currentColor" />
          </svg>
          <span className="text-[11px] font-semibold tracking-widest text-red-400/90 uppercase">
            {project.notchLabel}
          </span>
        </div>
      </div>

      {/* Card copy & footer */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-medium tracking-tight text-foreground">
              {project.title}
            </h3>
            {project.roleBadge && (
              <span className="rounded-full border border-red-500/25 bg-[#7f1d1d]/30 px-2.5 py-0.5 text-[11px] font-medium text-red-300">
                {project.roleBadge}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="flex min-h-9 flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-xs leading-snug text-[#8a7f7f]">{project.statusLabel}</span>

          {hasUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0a0808] px-3.5 py-1.5 text-xs font-medium text-foreground transition-all duration-300 hover:border-red-500/50 hover:bg-[#7f1d1d]/35 sm:opacity-75 sm:group-hover/cutout:opacity-100 sm:focus-visible:opacity-100"
            >
              <span>{project.ctaLabel}</span>
              <ExternalArrowIcon className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
