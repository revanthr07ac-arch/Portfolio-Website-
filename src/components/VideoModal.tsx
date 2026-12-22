"use client";

import React, { useEffect, useRef, useState } from "react";
import { Clock, Film, Play, Volume2, VolumeX, X } from "lucide-react";
import type { VideoItem } from "@/data/portfolio";

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [needsAudioUnlock, setNeedsAudioUnlock] = useState(false);

  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [video, onClose]);

  useEffect(() => {
    if (!video) return;
    const el = videoRef.current;
    if (!el) return;

    setNeedsAudioUnlock(false);
    el.muted = false;
    el.volume = 1;
    setIsMuted(false);

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setNeedsAudioUnlock(true);
      });
    }
  }, [video]);

  if (!video) return null;

  const isPortrait = video.orientation === "portrait";

  const handleToggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    if (!nextMuted) {
      el.volume = 1;
    }
    setIsMuted(nextMuted);
    setNeedsAudioUnlock(false);
  };

  const handlePlayWithSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.volume = 1;
    setIsMuted(false);
    setNeedsAudioUnlock(false);
    void el.play();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-primary shadow-2xl ${
          isPortrait ? "max-w-lg" : "max-w-4xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary sm:text-base">
              {video.title}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-secondary">
              <span className="inline-flex items-center gap-1">
                <Film className="h-3 w-3" aria-hidden="true" />
                {video.categoryTag}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {video.durationSec.toFixed(1)}s
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={
                isMuted ? "Muted — click to unmute" : "Sound On — click to mute"
              }
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-bg px-2.5 text-xs font-medium text-primary transition-colors hover:bg-muted"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-lime-ink" aria-hidden="true" />
                  <span>Sound On</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-secondary transition-colors hover:text-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center bg-black p-2 sm:p-4">
          <video
            ref={videoRef}
            key={video.src}
            src={video.src}
            poster={video.poster}
            controls
            playsInline
            preload="auto"
            onVolumeChange={() => {
              const el = videoRef.current;
              if (el) setIsMuted(el.muted || el.volume === 0);
            }}
            className={`w-full rounded-lg bg-black object-contain ${
              isPortrait ? "max-h-[65vh]" : "max-h-[68vh]"
            }`}
          />

          {needsAudioUnlock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/55">
              <button
                type="button"
                onClick={handlePlayWithSound}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg transition-transform hover:scale-105"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Play with Audio</span>
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-border bg-surface px-4 py-3.5 sm:px-6">
          <p className="text-xs leading-relaxed text-secondary sm:text-sm">
            {video.description}
          </p>
          <p className="mt-1 text-[11px] font-medium text-secondary/80">
            {video.details}
          </p>
        </div>
      </div>
    </div>
  );
}
