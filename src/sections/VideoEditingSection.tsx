"use client";

import Image from "next/image";
import { Clock, Play, Scissors, Volume2 } from "lucide-react";
import { videosCatalog, type VideoItem } from "@/data/portfolio";

interface VideoEditingSectionProps {
  onOpenVideo: (video: VideoItem) => void;
}

export function VideoEditingSection({ onOpenVideo }: VideoEditingSectionProps) {
  const editedCuts = videosCatalog.filter((v) => v.discipline === "Video Editing");

  return (
    <section
      id="video-editing"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-secondary uppercase">
          <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Discipline 03 · Post-Production</span>
        </div>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          Video Editing
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          Rhythmic pacing, beat-synced concert aftermovies, festival launch cuts, and narrative documentary edits—click any edit to play with sound.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {editedCuts.map((video) => (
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
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/75 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                </span>
              </div>
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-medium text-white">
                <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5">
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                  Audio
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {video.durationSec.toFixed(1)}s
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <span className="text-[11px] font-medium text-secondary">
                  {video.categoryTag}
                </span>
                <h3 className="mt-1 text-sm font-semibold tracking-tight text-primary">
                  {video.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
                  {video.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
