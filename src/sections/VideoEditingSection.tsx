"use client";

import { PortfolioImage } from "@/components/PortfolioImage";
import { Clock, Play, Scissors, Volume2 } from "lucide-react";
import { SparkDoodle } from "@/components/EditorialDecor";
import { Reveal } from "@/components/Reveal";
import { videosCatalog, type VideoItem } from "@/data/portfolio";

interface VideoEditingSectionProps {
  onOpenVideo: (video: VideoItem) => void;
}

const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "Assembly & Pacing",
    detail: "Story-first rough cuts, hook timing, and rhythmic frame selection.",
  },
  {
    step: "02",
    title: "Sound & Beat Sync",
    detail: "AAC-LC audio mastering, transient-locked transitions, and ambience.",
  },
  {
    step: "03",
    title: "Color & Motion Titles",
    detail: "Mood-driven grading, speed ramps, and kinetic caption overlays.",
  },
  {
    step: "04",
    title: "Multi-Format Delivery",
    detail: "16:9 cinema masters alongside crisp 60fps 9:16 vertical cuts.",
  },
];

export function VideoEditingSection({ onOpenVideo }: VideoEditingSectionProps) {
  const editedCuts = videosCatalog.filter((v) => v.discipline === "Video Editing");

  return (
    <section
      id="video-editing"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discipline 03 · Post-Production &amp; Motion</span>
              <SparkDoodle className="h-4 w-4" color="purple" />
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              VIDEO EDITING
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              Beat-synced concert reels, festival launch cuts, and narrative documentary edits built in Premiere Pro, After Effects, and DaVinci Resolve.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            {["Premiere Pro", "After Effects", "DaVinci Resolve", "60FPS Master"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-border bg-bg-secondary px-2.5 py-1 text-secondary"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* Edited cuts grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {editedCuts.map((video) => (
            <article
              key={video.id}
              className="surface-card group flex flex-col overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-ink"
            >
              <button
                type="button"
                onClick={() => onOpenVideo(video)}
                aria-label={`Play edited cut: ${video.title}`}
                className="relative block aspect-video w-full cursor-pointer overflow-hidden border-b border-border bg-black text-left"
              >
                <PortfolioImage
                  src={video.poster}
                  alt={video.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lime text-[#080808] shadow-md transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between font-mono text-[11px] font-medium text-white">
                  <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5">
                    <Volume2 className="h-3 w-3 text-[#C8FF00]" aria-hidden="true" />
                    Audio
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {video.durationSec.toFixed(1)}s
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="font-mono text-[11px] font-medium text-lime-ink">
                    {video.categoryTag}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold tracking-tight text-primary">
                    {video.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
                    {video.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-end border-t border-border pt-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenVideo(video)}
                    className="cursor-pointer text-xs font-semibold text-lime-ink hover:underline"
                  >
                    Play Cut
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Editing & Workflow Pipeline */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-border bg-bg-secondary p-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <span className="font-mono text-xs font-bold text-lime-ink">
                STEP {stage.step}
              </span>
              <h3 className="mt-1.5 font-display text-sm font-bold text-primary">
                {stage.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-secondary">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
