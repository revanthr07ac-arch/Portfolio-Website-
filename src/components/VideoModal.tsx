"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Clock,
  ExternalLink,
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

interface VideoErrorState {
  message: string;
  diagnostic: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function detectInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Instagram|FBAN|FBAV|FB_IAB|Line|MicroMessenger|Snapchat|TikTok|BytedanceWebview|; wv\)/i.test(
    navigator.userAgent
  );
}

function mapMediaErrorCode(code?: number): string {
  switch (code) {
    case 1:
      return "MEDIA_ERR_ABORTED (1)";
    case 2:
      return "MEDIA_ERR_NETWORK (2)";
    case 3:
      return "MEDIA_ERR_DECODE (3)";
    case 4:
      return "MEDIA_ERR_SRC_NOT_SUPPORTED (4)";
    default:
      return "UNKNOWN_MEDIA_ERROR";
  }
}

async function diagnoseVideoError(
  src: string,
  mediaError: MediaError | null
): Promise<VideoErrorState> {
  const mediaLabel = mapMediaErrorCode(mediaError?.code);

  try {
    let response = await fetch(src, { method: "HEAD", cache: "no-store" });
    if (response.status === 405 || response.status === 501) {
      response = await fetch(src, {
        method: "GET",
        headers: { Range: "bytes=0-1" },
        cache: "no-store",
      });
    }

    const contentType = response.headers.get("content-type") || "unknown";
    const diagnostic = `HTTP ${response.status} · ${contentType.split(";")[0]} · ${mediaLabel}`;

    if (response.status >= 400) {
      return {
        message: `Video asset was not served by the host (HTTP ${response.status}). Open it directly in your browser or retry.`,
        diagnostic,
      };
    }

    if (contentType.toLowerCase().includes("text/html")) {
      return {
        message:
          "Server returned an HTML page instead of an MP4 video stream. Open in external browser or contact host.",
        diagnostic,
      };
    }
  } catch {
    return {
      message:
        "Unable to reach the video stream URL. Verify network access or open the video in your external browser.",
      diagnostic: `NETWORK_FETCH_FAILED · ${mediaLabel}`,
    };
  }

  if (mediaError?.code === 3) {
    return {
      message:
        "This browser could not decode the H.264/AAC video stream cleanly. Try opening the video in your external browser.",
      diagnostic: mediaError.message ? `${mediaLabel} · ${mediaError.message}` : mediaLabel,
    };
  }

  if (mediaError?.code === 2) {
    return {
      message:
        "Video streaming was interrupted mid-transfer. Tap Retry Video or open in your external browser.",
      diagnostic: mediaLabel,
    };
  }

  return {
    message:
      "This browser or in-app WebView could not play this MP4 stream inline. Try opening the video in your external browser.",
    diagnostic: mediaError?.message ? `${mediaLabel} · ${mediaError.message}` : mediaLabel,
  };
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const playRequestedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [errorState, setErrorState] = useState<VideoErrorState | null>(null);

  useEffect(() => {
    setIsInAppBrowser(detectInAppBrowser());
  }, []);

  const releaseVideoElement = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    closingRef.current = true;
    playRequestedRef.current = false;
    try {
      el.pause();
      el.currentTime = 0;
      el.removeAttribute("src");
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

  // Reset player state cleanly whenever a video is selected
  useEffect(() => {
    if (!video) return;
    closingRef.current = false;
    playRequestedRef.current = false;
    setIsPlaying(false);
    setIsBuffering(false);
    setErrorState(null);
    setCurrentTime(0);
    setDuration(video.durationSec);

    const el = videoRef.current;
    if (el) {
      el.muted = isMuted;
      el.volume = volume;
      // Ensure Instagram / Android / iOS WebViews permit inline playback without hijacking fullscreen
      el.setAttribute("webkit-playsinline", "true");
      el.setAttribute("x5-playsinline", "true");
    }
  }, [video]);

  if (!video) return null;

  const isPortrait = video.orientation === "portrait";
  const effectiveDuration = duration > 0 ? duration : video.durationSec;

  const handlePlayPause = async () => {
    const el = videoRef.current;
    if (!el || errorState) return;

    if (el.paused || el.ended) {
      playRequestedRef.current = true;
      try {
        el.muted = isMuted;
        el.volume = isMuted ? 0 : volume;
        if (el.readyState < 3) {
          setIsBuffering(true);
        }
        await el.play();
      } catch (err) {
        setIsBuffering(false);
        playRequestedRef.current = false;
        const isNotAllowed = err instanceof Error && err.name === "NotAllowedError";
        setErrorState({
          message: isNotAllowed
            ? "Playback with audio was blocked by browser policy. Tap Play on the video controls or open in your external browser."
            : "Unable to start inline playback in this browser. Tap Retry or open in your external browser.",
          diagnostic:
            err instanceof Error ? `${err.name}: ${err.message}` : "PLAY_REJECTED",
        });
      }
    } else {
      playRequestedRef.current = false;
      el.pause();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    const el = videoRef.current;
    setCurrentTime(nextTime);
    if (el && Number.isFinite(nextTime)) {
      el.currentTime = nextTime;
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
        // Fallback for iOS Safari / WebViews
      }
    }

    if (el && typeof el.webkitEnterFullscreen === "function") {
      el.webkitEnterFullscreen();
    }
  };

  const handleRetry = () => {
    const el = videoRef.current;
    if (!el) return;
    closingRef.current = false;
    playRequestedRef.current = true;
    setErrorState(null);
    setIsBuffering(true);
    el.src = video.src;
    el.load();
    void el
      .play()
      .then(() => {
        setIsBuffering(false);
      })
      .catch(() => {
        setIsBuffering(false);
        playRequestedRef.current = false;
      });
  };

  const handleVideoError = () => {
    const el = videoRef.current;
    if (!el || closingRef.current || !el.getAttribute("src")) return;

    const currentVideoSrc = video.src;
    const mediaErr = el.error;
    playRequestedRef.current = false;
    setIsBuffering(false);
    setIsPlaying(false);

    void diagnoseVideoError(currentVideoSrc, mediaErr).then((diagnostic) => {
      if (!closingRef.current) {
        setErrorState(diagnostic);
      }
    });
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
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              muted={false}
              onLoadStart={() => {
                if (playRequestedRef.current) setIsBuffering(true);
              }}
              onLoadedMetadata={() => {
                const el = videoRef.current;
                setIsBuffering(false);
                if (el && Number.isFinite(el.duration) && el.duration > 0) {
                  setDuration(el.duration);
                }
              }}
              onDurationChange={() => {
                const el = videoRef.current;
                if (el && Number.isFinite(el.duration) && el.duration > 0) {
                  setDuration(el.duration);
                }
              }}
              onLoadedData={() => setIsBuffering(false)}
              onCanPlay={() => setIsBuffering(false)}
              onSuspend={() => setIsBuffering(false)}
              onWaiting={() => {
                if (playRequestedRef.current || isPlaying) {
                  setIsBuffering(true);
                }
              }}
              onPlaying={() => {
                playRequestedRef.current = false;
                setIsPlaying(true);
                setIsBuffering(false);
                setErrorState(null);
              }}
              onPause={() => {
                playRequestedRef.current = false;
                setIsPlaying(false);
                setIsBuffering(false);
              }}
              onEnded={() => {
                playRequestedRef.current = false;
                setIsPlaying(false);
                setIsBuffering(false);
              }}
              onTimeUpdate={() => {
                const el = videoRef.current;
                if (el) setCurrentTime(el.currentTime);
              }}
              onSeeked={() => {
                const el = videoRef.current;
                if (el) setCurrentTime(el.currentTime);
                setIsBuffering(false);
              }}
              onVolumeChange={() => {
                const el = videoRef.current;
                if (!el) return;
                setIsMuted(el.muted || el.volume === 0);
                setVolume(el.muted ? 0 : el.volume);
              }}
              onError={handleVideoError}
              className={`w-full rounded-lg bg-black object-contain ${
                isFullscreen
                  ? "max-h-[85vh]"
                  : isPortrait
                    ? "max-h-[55vh]"
                    : "max-h-[60vh]"
              }`}
            >
              Your browser does not support HTML5 MP4 video playback.
            </video>

            {/* Centered Explicit Play Trigger (does not block bottom native controls) */}
            {!isPlaying && !isBuffering && !errorState && (
              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={`Play ${video.title} with audio`}
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-lime text-[#080808] shadow-2xl transition-transform hover:scale-110 sm:h-16 sm:w-16"
              >
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </button>
            )}

            {/* Buffering / Loading Indicator */}
            {isBuffering && !errorState && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/20 bg-black/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin text-[#C8FF00]" aria-hidden="true" />
                <span>Loading video...</span>
              </div>
            )}

            {/* Diagnostic Error State + Retry + External Browser Fallback */}
            {errorState && (
              <div
                role="alert"
                className="absolute inset-3 flex flex-col items-center justify-center gap-3 rounded-xl border border-red-500/40 bg-black/92 p-5 text-center text-white sm:inset-4 sm:p-6"
              >
                <AlertCircle className="h-7 w-7 text-red-400" aria-hidden="true" />
                <p className="max-w-md text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {errorState.message}
                </p>
                <p className="max-w-md font-mono text-[11px] text-neutral-400">
                  {errorState.diagnostic}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-lime px-4 py-2 text-xs font-bold text-[#080808]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry Video</span>
                  </button>
                  <a
                    href={video.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-lime hover:text-[#C8FF00]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Browser</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Seek Scrubber */}
          <div className="w-full border-t border-white/10 bg-[#111114] px-4 pt-2 sm:px-6">
            <input
              type="range"
              min={0}
              max={effectiveDuration}
              step={0.1}
              value={Math.min(currentTime, effectiveDuration)}
              onChange={handleSeek}
              aria-label="Seek video position"
              className="h-1.5 w-full cursor-pointer accent-[#C8FF00]"
            />
          </div>

          {/* Dedicated Play/Pause, Volume, Fullscreen & External Browser Control Strip */}
          <div className="flex w-full flex-wrap items-center justify-between gap-2.5 bg-[#111114] px-4 py-2.5 text-xs text-white sm:px-6">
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
                {formatTime(currentTime)} / {formatTime(effectiveDuration)}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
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

              <a
                href={video.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${video.title} directly in external browser`}
                title="Open video in browser"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs font-medium text-white transition-colors hover:border-lime hover:text-[#C8FF00]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Open</span>
              </a>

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

        {/* Footer Info (+ In-App Browser Guidance when inside Instagram/WebView) */}
        <div className="border-t border-border bg-surface px-4 py-3 sm:px-6">
          <p className="text-xs leading-relaxed text-secondary sm:text-sm">
            {video.description}
          </p>
          <p className="mt-1 text-[11px] font-medium text-secondary/80">
            {video.details}
          </p>
          {isInAppBrowser && (
            <p className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-bg-secondary px-3 py-1.5 text-[11px] text-secondary">
              <span>
                In-app browser detected — if playback or sound stalls, tap{" "}
                <strong className="text-primary">Open</strong> or open this page in Chrome/Safari.
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
