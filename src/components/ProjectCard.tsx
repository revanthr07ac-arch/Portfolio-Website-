import { PortfolioImage } from "@/components/PortfolioImage";
import { ArrowUpRight, Play } from "lucide-react";
import type { FeaturedProject } from "@/data/portfolio";

interface ProjectCardProps {
  project: FeaturedProject;
  featuredWide?: boolean;
  onSelect: (project: FeaturedProject) => void;
}

export function ProjectCard({
  project,
  featuredWide = false,
  onSelect,
}: ProjectCardProps) {
  return (
    <article
      className={`surface-card group flex flex-col overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-ink ${
        featuredWide ? "lg:col-span-2" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open project: ${project.title}`}
        className={`relative block w-full cursor-pointer overflow-hidden border-b border-border bg-bg-secondary text-left ${
          featuredWide ? "aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        <PortfolioImage
          src={project.coverSrc}
          alt={project.title}
          sizes={
            featuredWide
              ? "(max-width: 1024px) 100vw, 66vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
            project.coverPosition === "top" ? "object-top" : "object-center"
          }`}
        />

        {project.kind === "video" && (
          <div className="pointer-events-none absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-lime text-[#080808] shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-md border border-border bg-bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary">
              {project.category}
            </span>
            <span className="font-mono text-[11px] text-secondary">
              {project.year}
            </span>
          </div>

          <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-primary">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-secondary">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3.5">
          <span className="min-w-0 truncate font-mono text-[11px] text-secondary">
            {project.deliverables.slice(0, 2).join(" · ")}
          </span>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-lime-ink transition-transform group-hover:translate-x-0.5"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
