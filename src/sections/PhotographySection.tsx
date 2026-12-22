"use client";

import React, { useMemo, useState } from "react";
import { PortfolioImage } from "@/components/PortfolioImage";
import { ArrowUpRight, Camera } from "lucide-react";
import { SelectionFrame } from "@/components/EditorialDecor";
import { Reveal } from "@/components/Reveal";
import { photosCatalog, type PhotoItem } from "@/data/portfolio";
import type { LightboxItem } from "@/components/LightboxModal";

interface PhotographySectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function PhotographySection({ onOpenLightbox }: PhotographySectionProps) {
  const seriesOptions = useMemo(() => {
    const unique = Array.from(new Set(photosCatalog.map((p) => p.series)));
    return ["All", ...unique];
  }, []);

  const [activeSeries, setActiveSeries] = useState<string>("All");

  const visiblePhotos = useMemo(() => {
    if (activeSeries === "All") return photosCatalog;
    return photosCatalog.filter((p) => p.series === activeSeries);
  }, [activeSeries]);

  const toLightboxItems = (list: PhotoItem[]): LightboxItem[] =>
    list.map((p) => ({
      src: p.src,
      title: p.title,
      subtitle: `${p.series} · ${p.location}`,
      description: p.description,
      width: p.width,
      height: p.height,
    }));

  return (
    <section
      id="photography"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discipline 01 · {photosCatalog.length} Photographs</span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              PHOTOGRAPHY
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              Editorial street, architectural nightscapes, botanical studies, and sculptural series—each frame presented individually inside an asymmetric gallery.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-bg-secondary p-1 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter photographs by series"
          >
            {seriesOptions.map((series) => {
              const active = activeSeries === series;
              const count =
                series === "All"
                  ? photosCatalog.length
                  : photosCatalog.filter((p) => p.series === series).length;
              return (
                <button
                  key={series}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSeries(series)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-lime font-semibold text-[#080808]"
                      : "text-secondary hover:bg-surface hover:text-primary"
                  }`}
                >
                  {series} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, index) => {
            const isLandscape = photo.width > photo.height;
            const spanWide = isLandscape && visiblePhotos.length > 2;
            const isUltraWideOrEditorial =
              photo.id === "storm-clouds-sunbeams" ||
              photo.id === "pink-lotus-editorial";
            const imgClass = `${
              isUltraWideOrEditorial ? "object-contain p-2" : "object-cover"
            } transition-transform duration-300 group-hover:scale-[1.02]`;

            return (
              <article
                key={photo.id}
                onClick={() => onOpenLightbox(toLightboxItems(visiblePhotos), index)}
                className={`surface-card group flex cursor-pointer flex-col overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-ink ${
                  spanWide ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden border-b border-border bg-bg-secondary ${
                    spanWide ? "aspect-[16/9]" : "aspect-[4/5]"
                  }`}
                >
                  {index === 0 && activeSeries === "All" ? (
                    <SelectionFrame label="FEATURED FRAME" accent="lime" className="h-full w-full !border-0 !p-0">
                      <PortfolioImage
                        src={photo.src}
                        alt={photo.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={imgClass}
                      />
                    </SelectionFrame>
                  ) : (
                    <PortfolioImage
                      src={photo.src}
                      alt={photo.title}
                      sizes={
                        spanWide
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      className={imgClass}
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-secondary">
                      <span>{photo.series}</span>
                      <span>{photo.location}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold tracking-tight text-primary">
                      {photo.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
                      {photo.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-lime-ink transition-transform group-hover:translate-x-0.5">
                      Inspect Frame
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
