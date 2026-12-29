import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";
import { ExternalArrowIcon } from "./BrandIcons";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-card transition-colors hover:border-red-500/40 focus-within:border-red-500/50">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.ctaLabel} – ${project.title}`}
        className="relative block aspect-video overflow-hidden focus-visible:outline-offset-[-3px]"
      >
        <Image
          src={project.screenshot}
          alt={project.screenshotAlt}
          fill
          sizes="(max-width: 767px) 90vw, 352px"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
        />
      </a>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
          <span className="rounded-full border border-red-500/25 bg-[#7f1d1d]/30 px-2.5 py-0.5 text-xs text-red-300">
            {project.role}
          </span>
        </div>
        <p className="mb-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/10 px-3 sm:px-4 text-red-300 transition-colors hover:bg-red-500/20"
          >
            {project.ctaLabel} <ExternalArrowIcon />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.codeLabel} for ${project.title} on GitHub`}
            className="inline-flex min-h-10 items-center gap-1.5 text-foreground/85 transition-colors hover:text-red-400"
          >
            {project.codeLabel} <ExternalArrowIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
