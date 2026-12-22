"use client";

import React, { useMemo } from "react";
import { PortfolioImage } from "@/components/PortfolioImage";
import { ArrowUpRight, FileText, PenTool } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  designsCatalog,
  type DesignItem,
  type DesignSubCategory,
} from "@/data/portfolio";
import type { LightboxItem } from "@/components/LightboxModal";

export type DesignFilter = "All" | DesignSubCategory;

const DESIGN_TABS: DesignFilter[] = [
  "All",
  "Posters",
  "Thumbnails",
  "Branding & Campaigns",
];

interface GraphicDesignSectionProps {
  activeFilter: DesignFilter;
  onFilterChange: (filter: DesignFilter) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function GraphicDesignSection({
  activeFilter,
  onFilterChange,
  onOpenLightbox,
}: GraphicDesignSectionProps) {
  const filteredDesigns = useMemo(() => {
    if (activeFilter === "All") return designsCatalog;
    return designsCatalog.filter((item) => item.subCategory === activeFilter);
  }, [activeFilter]);

  const toLightboxItems = (list: DesignItem[]): LightboxItem[] =>
    list.map((d) => ({
      src: d.src,
      title: d.title,
      subtitle: `${d.subCategory} · ${d.studioTag}`,
      description: d.description,
      width: d.width,
      height: d.height,
      pdf: d.pdf,
    }));

  const countFor = (tab: DesignFilter) =>
    tab === "All"
      ? designsCatalog.length
      : designsCatalog.filter((d) => d.subCategory === tab).length;

  return (
    <section
      id="graphic-design"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discipline 04 · {designsCatalog.length} Visual Designs</span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              GRAPHIC DESIGN
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              All {designsCatalog.length} poster designs, creator thumbnails, brand campaigns, typography experiments, and print-ready layouts.
            </p>
          </div>

          {/* Sub-category filter */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-bg-secondary p-1 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter graphic designs"
          >
            {DESIGN_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(tab)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "bg-lime font-semibold text-[#080808]"
                      : "text-secondary hover:bg-surface hover:text-primary"
                  }`}
                >
                  {tab} ({countFor(tab)})
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Visual Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDesigns.map((design, idx) => {
            const isWideDesign = design.width > design.height && filteredDesigns.length > 1;

            return (
              <article
                key={design.id}
                onClick={() => onOpenLightbox(toLightboxItems(filteredDesigns), idx)}
                className={`surface-card group flex cursor-pointer flex-col overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-ink ${
                  isWideDesign ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden border-b border-border bg-bg-secondary ${
                    isWideDesign ? "aspect-[16/9]" : "aspect-[4/5]"
                  }`}
                >
                  <PortfolioImage
                    src={design.src}
                    alt={design.title}
                    sizes={
                      isWideDesign
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {design.pdf && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-lime bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-[#080808]">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      PDF
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-secondary">
                      <span>{design.subCategory}</span>
                      <span>{design.studioTag}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold tracking-tight text-primary">
                      {design.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
                      {design.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                    {design.pdf ? (
                      <a
                        href={design.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-primary hover:underline"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        Open PDF
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-secondary">
                        {design.width}×{design.height}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime-ink transition-transform group-hover:translate-x-0.5">
                      Preview
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
