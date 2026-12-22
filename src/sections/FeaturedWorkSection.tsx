"use client";

import React, { useMemo, useState } from "react";
import { HandArrow, SparkDoodle } from "@/components/EditorialDecor";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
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
  "Branding",
  "Video Editing",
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
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <span>[ 02 ] Portfolio Index</span>
              <SparkDoodle className="h-4 w-4" color="purple" />
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              SELECTED WORKS
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <p className="text-sm leading-relaxed text-secondary sm:text-base">
                A collection of ideas turned into visuals.
              </p>
              <HandArrow className="hidden h-5 w-8 sm:block" color="purple" />
            </div>
          </div>

          {/* Functional Category Filter */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-bg-secondary p-1"
            role="tablist"
            aria-label="Filter selected works by category"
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
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "bg-lime font-semibold text-[#080808]"
                      : "text-secondary hover:bg-surface hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial project grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featuredWide={activeFilter === "All" && index === 0}
              onSelect={onOpenProject}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
