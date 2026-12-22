"use client";

import React, { useMemo, useState } from "react";
import { PortfolioImage } from "@/components/PortfolioImage";
import { Clapperboard, Clock, Play, Volume2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { videosCatalog, type VideoItem } from "@/data/portfolio";

type OrientationFilter = "all" | "landscape" | "portrait";

interface VideographySectionProps {
  onOpenVideo: (video: VideoItem) => void;
}

export function VideographySection({ onOpenVideo }: VideographySectionProps) {
  const [orientation, setOrientation] = useState<OrientationFilter>("all");

  const filteredVideos = useMemo(() => {
    if (orientation === "all") return videosCatalog;
    return videosCatalog.filter((v) => v.orientation === orientation);
  }, [orientation]);

  return (
    <section
      id="videography"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discipline 02 · Cinematography &amp; Videography</span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              CINEMATOGRAPHY &amp; VIDEO
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              All {videosCatalog.length} widescreen films, aerial motorsport sequences, concert stage reels, and festival teasers—click any frame to watch with full audio.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg-secondary p-1 self-start sm:self-auto"
            role="tablist"
            aria-label="Filter videos by aspect format"
          >
            {[
              { id: "all", label: `All (${videosCatalog.length})` },
              { id: "landscape", label: "Widescreen" },
              { id: "portrait", label: "Vertical Reels" },
            ].map((tab) => {
              const active = orientation === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setOrientation(tab.id as OrientationFilter)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "bg-lime font-semibold text-[#080808]"
                      : "text-secondary hover:bg-surface hover:text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video, idx) => {
            const isHeroWide =
              orientation === "all" && idx === 0 && video.orientation === "landscape";

            return (
              <article
                key={video.id}
                className={`surface-card group flex flex-col overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-ink ${
                  isHeroWide ? "sm:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenVideo(video)}
                  aria-label={`Play ${video.title}`}
                  className="relative block aspect-video w-full cursor-pointer overflow-hidden border-b border-border bg-black text-left"
                >
                  <PortfolioImage
                    src={video.poster}
                    alt={video.title}
                    sizes={
                      isHeroWide
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-[#080808] shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between font-mono text-[11px] font-medium text-white">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-black/75 px-2 py-0.5 backdrop-blur-sm">
                        {video.orientation === "portrait" ? "9:16 REEL" : "16:9 FILM"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5 backdrop-blur-sm">
                        <Volume2 className="h-3 w-3 text-[#C8FF00]" aria-hidden="true" />
                        AUDIO
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5 backdrop-blur-sm">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {video.durationSec.toFixed(1)}s
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="rounded-md border border-border bg-bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-secondary">
                      {video.categoryTag}
                    </span>
                    <h3 className="mt-2.5 font-display text-base font-bold tracking-tight text-primary">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary sm:text-sm">
                      {video.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                    <span className="truncate font-mono text-[11px] text-secondary">
                      {video.details}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenVideo(video)}
                      className="ml-2 shrink-0 cursor-pointer font-semibold text-lime-ink hover:underline"
                    >
                      Play
                    </button>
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
