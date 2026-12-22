"use client";

import React, { useState } from "react";
import { PortfolioImage } from "@/components/PortfolioImage";
import { Clapperboard, Clock, Play, Volume2 } from "lucide-react";
import { HandArrow, SparkDoodle } from "@/components/EditorialDecor";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";
import { videosCatalog, type VideoItem } from "@/data/portfolio";

interface ShowreelSectionProps {
  onOpenVideo: (video: VideoItem) => void;
}

const SHOWREEL_OPTIONS = [
  { id: "moments-movie-dandiya", label: "Dandiya Cinema" },
  { id: "reason-aerial-drift", label: "Aerial Drift" },
  { id: "acharya-habba-launch", label: "Habba Launch" },
];

export function ShowreelSection({ onOpenVideo }: ShowreelSectionProps) {
  const [selectedId, setSelectedId] = useState(siteConfig.showreel.defaultVideoId);

  const activeReel =
    videosCatalog.find((v) => v.id === selectedId) || videosCatalog[0];

  return (
    <section
      id="showreel"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-secondary p-6 sm:p-10">
          {/* Subtle top-right purple doodle accent */}
          <SparkDoodle
            className="pointer-events-none absolute right-6 top-6 h-6 w-6 opacity-80"
            color="purple"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Showreel Info + Reel Selector */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
                <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>[ 01 ] Motion Reel</span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
                {siteConfig.showreel.heading}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                {siteConfig.showreel.description}
              </p>

              {/* Quick reel switchers */}
              <div className="mt-6">
                <p className="mb-2 font-mono text-[11px] text-secondary uppercase">
                  Select Featured Cut
                </p>
                <div className="flex flex-wrap gap-2">
                  {SHOWREEL_OPTIONS.map((opt) => {
                    const isSelected = opt.id === activeReel.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedId(opt.id)}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? "border-lime bg-lime text-[#080808]"
                            : "border-border bg-surface text-secondary hover:border-primary/40 hover:text-primary"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenVideo(activeReel)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-lime px-5 py-2.5 text-xs font-bold tracking-wider text-[#080808] uppercase transition-transform hover:-translate-y-0.5"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Watch With Audio</span>
                </button>
                <HandArrow className="hidden h-9 w-12 sm:block" color="purple" />
              </div>
            </div>

            {/* Right: Large Playable Showreel Preview */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onOpenVideo(activeReel)}
                aria-label={`Play showreel: ${activeReel.title}`}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-border bg-black text-left transition-colors hover:border-lime"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <PortfolioImage
                    src={activeReel.poster}
                    alt={activeReel.title}
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />

                  {/* Neon-Lime Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lime text-[#080808] shadow-xl transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Overlay metadata strip */}
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                    <div className="rounded-md border border-white/20 bg-black/75 px-3 py-1 backdrop-blur-sm">
                      <span className="font-semibold">{activeReel.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2.5 py-1 backdrop-blur-sm">
                        <Volume2 className="h-3 w-3 text-[#C8FF00]" aria-hidden="true" />
                        AAC Audio
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2.5 py-1 backdrop-blur-sm">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {activeReel.durationSec.toFixed(1)}s
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
