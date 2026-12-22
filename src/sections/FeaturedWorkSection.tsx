"use client";

import React, { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  featuredProjects,
  type FeaturedProject,
  type WorkCategory,
} from "@/data/portfolio";

type FilterOption = "All" | WorkCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Photography",
  "Videography",
  "Graphic Design",
];

interface FeaturedWorkSectionProps {
  onOpenProject: (project: FeaturedProject) => void;
}

export function FeaturedWorkSection({ onOpenProject }: FeaturedWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return featuredProjects;
    return featuredProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-secondary uppercase">
            Selected Works
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Featured Work
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary">
            Curated projects spanning photography, videography &amp; film, and graphic design.
          </p>
        </div>

        {/* Functional Category Filter */}
        <div
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface p-1"
          role="tablist"
          aria-label="Filter featured work by category"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? "bg-btn-bg text-btn-text"
                    : "text-secondary hover:bg-muted hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Three-column project grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onOpenProject}
          />
        ))}
      </div>
    </section>
  );
}
