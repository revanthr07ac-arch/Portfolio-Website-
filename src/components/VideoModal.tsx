"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Clock,
  Film,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { VideoItem } from "@/data/portfolio";

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const releaseVideoElement = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    try {
      el.pause();
      el.currentTime = 0;
      el.removeAttribute("src");
      const sources = el.querySelectorAll("source");
      sources.forEach((s) => s.removeAttribute("src"));
      el.load();
    } catch {
      // Ignore cleanup errors on already-detached nodes
    }
  }, []);

  const handleClose = useCallback(() => {
    releaseVideoElement();
    onClose();
  }, [onClose, releaseVideoElement]);

  // Body scroll lock, Escape handling, and clean unmount release
  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => {});
        } else {
          handleClose();
        }
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      releaseVideoElement();
    };
  }, [video, handleClose, releaseVideoElement]);

  // Reset player state whenever the selected video changes (no forced autoplay)
  useEffect(() => {
    if (!video) return;
    setIsPlaying(false);
    setIsBuffering(false);
    setErrorMessage(null);
    setCurrentTime(0);
    setDuration(video.durationSec);

    const el = videoRef.current;
    if (el) {
      el.muted = isMuted;
      el.volume = volume;
      if (el.readyState >= 1) {
        setIsBuffering(false);
      }
    }
  }, [video]);

  if (!video) return null;

  const isPortrait = video.orientation === "portrait";

  const handlePlayPause = async () => {
    const el = videoRef.current;
    if (!el || errorMessage) return;

    if (el.paused || el.ended) {
      try {
        el.muted = isMuted;
        el.volume = isMuted ? 0 : volume;
        if (el.readyState < 3) {
          setIsBuffering(true);
        }
        await el.play();
      } catch (err) {
        setIsBuffering(false);
        const msg =
          err instanceof Error && err.name === "NotAllowedError"
            ? "Playback was blocked by browser autoplay settings. Tap the Play button directly to start with audio."
            : "Unable to start playback for this video. Please try again.";
        setErrorMessage(msg);
      }
    } else {
      el.pause();
    }
  };

  const handleToggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    if (!nextMuted && el.volume === 0) {
      el.volume = 1;
      setVolume(1);
    }
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    const el = videoRef.current;
    setVolume(nextVol);
    if (el) {
      el.volume = nextVol;
      el.muted = nextVol === 0;
    }
    setIsMuted(nextVol === 0);
  };

  const handleToggleFullscreen = async () => {
    const container = playerContainerRef.current;
    const el = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;

    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      return;
    }

    if (container && typeof container.requestFullscreen === "function") {
      try {
        await container.requestFullscreen();
        return;
      } catch {
        // Fallback below
      }
    }

    if (el && typeof el.webkitEnterFullscreen === "function") {
      el.webkitEnterFullscreen();
    }
  };

  const handleRetry = () => {
    const el = videoRef.current;
    if (!el) return;
    setErrorMessage(null);
    setIsBuffering(true);
    el.load();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={handleClose}
    >
      <div
        className={`relative flex max-h-[94vh] w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-primary shadow-2xl ${
          isPortrait ? "max-w-lg" : "max-w-4xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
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

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close video player"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-secondary transition-colors hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Video Viewport + Custom Overlay Play & Fullscreen Wrapper */}
        <div
          ref={playerContainerRef}
          className="relative flex flex-col items-center justify-center bg-black"
        >
          <div className="relative flex w-full items-center justify-center p-2 sm:p-4">
            <video
              ref={videoRef}
              key={video.id}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              muted={false}
              onLoadStart={() => setIsBuffering(true)}
              onLoadedMetadata={() => {
                const el = videoRef.current;
                setIsBuffering(false);
                if (el && Number.isFinite(el.duration) && el.duration > 0) {
                  setDuration(el.duration);
                }
              }}
              onCanPlay={() => setIsBuffering(false)}
              onWaiting={() => setIsBuffering(true)}
              onPlaying={() => {
                setIsPlaying(true);
                setIsBuffering(false);
                setErrorMessage(null);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onTimeUpdate={() => {
                const el = videoRef.current;
                if (el) setCurrentTime(el.currentTime);
              }}
              onVolumeChange={() => {
                const el = videoRef.current;
                if (!el) return;
                setIsMuted(el.muted || el.volume === 0);
                setVolume(el.muted ? 0 : el.volume);
              }}
              onError={() => {
                setIsBuffering(false);
                setIsPlaying(false);
                setErrorMessage(
                  "Failed to load this video file. Please check your connection and try again."
                );
              }}
              className={`w-full rounded-lg bg-black object-contain ${
                isFullscreen
                  ? "max-h-[85vh]"
                  : isPortrait
                    ? "max-h-[58vh]"
                    : "max-h-[62vh]"
              }`}
            >
              <source src={video.src} type="video/mp4" />
              Your browser does not support HTML5 MP4 video playback.
            </video>

            {/* Centered Explicit Play Trigger (does not block bottom native controls) */}
            {!isPlaying && !isBuffering && !errorMessage && (
              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={`Play ${video.title} with audio`}
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-lime text-[#080808] shadow-2xl transition-transform hover:scale-110"
              >
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </button>
            )}

            {/* Buffering / Loading Indicator */}
            {isBuffering && !errorMessage && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/20 bg-black/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin text-[#C8FF00]" aria-hidden="true" />
                <span>Loading video...</span>
              </div>
            )}

            {/* Error State + Retry */}
            {errorMessage && (
              <div
                role="alert"
                className="absolute inset-4 flex flex-col items-center justify-center gap-3 rounded-xl border border-red-500/40 bg-black/90 p-6 text-center text-white"
              >
                <AlertCircle className="h-7 w-7 text-red-400" aria-hidden="true" />
                <p className="max-w-sm text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {errorMessage}
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-lime px-4 py-2 text-xs font-bold text-[#080808]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry Video</span>
                </button>
              </div>
            )}
          </div>

          {/* Dedicated Play/Pause, Volume & Fullscreen Control Strip */}
          <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111114] px-4 py-2.5 text-xs text-white sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-lime px-3 py-1.5 font-semibold text-[#080808] transition-opacity hover:opacity-90"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <span className="font-mono text-[11px] text-neutral-300">
                {formatTime(currentTime)} / {formatTime(duration || video.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={
                    isMuted ? "Muted — click to unmute" : "Sound On — click to mute"
                  }
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs font-medium text-white transition-colors hover:border-lime"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                      <span>Muted</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[#C8FF00]" aria-hidden="true" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  aria-label="Adjust video volume"
                  className="hidden h-1.5 w-20 cursor-pointer accent-[#C8FF00] sm:block"
                />
              </div>

              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white transition-colors hover:border-lime"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="border-t border-border bg-surface px-4 py-3 sm:px-6">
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
