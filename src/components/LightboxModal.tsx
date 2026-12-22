"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import { PortfolioImage } from "@/components/PortfolioImage";

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
  description?: string;
  width: number;
  height: number;
  pdf?: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const item = isOpen && currentIndex !== null ? items[currentIndex] : null;
  const total = items.length;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft" && total > 1) {
        onNavigate((currentIndex - 1 + total) % total);
      } else if (e.key === "ArrowRight" && total > 1) {
        onNavigate((currentIndex + 1) % total);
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
    };
  }, [isOpen, currentIndex, total, onClose, onNavigate]);

  if (!isOpen || !item || currentIndex === null) return null;

  const handleToggleFullscreen = async () => {
    const el = containerRef.current;
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      return;
    }
    if (el && typeof el.requestFullscreen === "function") {
      await el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        ref={containerRef}
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-surface text-primary shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary sm:text-base">
              {item.title}
            </p>
            {item.subtitle && (
              <p className="truncate text-xs text-secondary">{item.subtitle}</p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {total > 1 && (
              <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-xs font-medium text-secondary">
                {currentIndex + 1} / {total}
              </span>
            )}
            {item.pdf && (
              <a
                href={item.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-lime-ink"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                View PDF
              </a>
            )}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-secondary transition-colors hover:border-lime-ink hover:text-primary"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-secondary transition-colors hover:text-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-muted/60 p-3 sm:p-5">
          <div
            className={`relative w-full ${
              isFullscreen ? "h-[78vh]" : "h-[56vh] sm:h-[64vh]"
            }`}
          >
            <PortfolioImage
              key={item.src}
              src={item.src}
              alt={item.title}
              sizes="(max-width: 1024px) 95vw, 1024px"
              className="object-contain"
              preload
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/95 text-primary shadow-md transition-colors hover:border-lime-ink sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % total)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/95 text-primary shadow-md transition-colors hover:border-lime-ink sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Multi-image Thumbnail Navigation Strip */}
        {total > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto border-t border-border bg-bg-secondary px-4 py-2.5 sm:px-6">
            {items.map((thumb, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={`${thumb.src}-${idx}`}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  aria-label={`View ${thumb.title} (${idx + 1} of ${total})`}
                  className={`relative h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${
                    active
                      ? "border-2 border-lime opacity-100"
                      : "border-border opacity-60 hover:opacity-100"
                  }`}
                >
                  <PortfolioImage
                    src={thumb.src}
                    alt={thumb.title}
                    sizes="48px"
                    className="object-cover"
                    quality={75}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Footer caption */}
        {item.description && (
          <div className="border-t border-border bg-surface px-4 py-3 text-xs leading-relaxed text-secondary sm:px-6 sm:text-sm">
            {item.description}
          </div>
        )}
      </div>
    </div>
  );
}
