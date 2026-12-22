import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { FeaturedProject } from "@/data/portfolio";

interface ProjectCardProps {
  project: FeaturedProject;
  onSelect: (project: FeaturedProject) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      onClick={() => onSelect(project)}
      className="surface-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted">
        <Image
          src={project.coverSrc}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
            project.coverPosition === "top" ? "object-top" : "object-center"
          }`}
        />
        {project.kind === "video" && (
          <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-md border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-secondary">
              {project.category}
            </span>
          </div>

          <h3 className="mt-3 text-base font-semibold tracking-tight text-primary">
            {project.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-secondary">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3.5">
          <span className="min-w-0 truncate text-xs text-secondary">
            {project.deliverables.slice(0, 2).join(" · ")}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-medium text-primary transition-opacity hover:opacity-75"
          >
            View Project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
