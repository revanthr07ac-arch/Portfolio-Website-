"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Clapperboard, Clock, Play, Volume2 } from "lucide-react";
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
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-secondary uppercase">
            <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Discipline 02 · Videography &amp; Cinematography</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Videography
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
            All {videosCatalog.length} cinematography films, aerial sequences, live concert coverage, and festival teaser reels—click any video to watch with full audio.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface p-1 self-start sm:self-auto"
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
                    ? "bg-btn-bg text-btn-text"
                    : "text-secondary hover:bg-muted hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => (
          <article
            key={video.id}
            onClick={() => onOpenVideo(video)}
            className="surface-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-neutral-900">
              <Image
                src={video.poster}
                alt={video.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/75 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-medium text-white">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-black/70 px-2 py-0.5 backdrop-blur-sm">
                    {video.orientation === "portrait" ? "9:16 Reel" : "16:9 Film"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 backdrop-blur-sm">
                    <Volume2 className="h-3 w-3" aria-hidden="true" />
                    Audio
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 backdrop-blur-sm">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {video.durationSec.toFixed(1)}s
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-secondary">
                    {video.categoryTag}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold tracking-tight text-primary">
                  {video.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary sm:text-sm">
                  {video.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                <span className="truncate text-secondary">{video.details}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenVideo(video);
                  }}
                  className="ml-2 shrink-0 cursor-pointer font-medium text-primary hover:underline"
                >
                  Play
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
