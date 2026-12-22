"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, FileText, X } from "lucide-react";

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
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const item = isOpen && currentIndex !== null ? items[currentIndex] : null;
  const total = items.length;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && total > 1) {
        onNavigate((currentIndex - 1 + total) % total);
      } else if (e.key === "ArrowRight" && total > 1) {
        onNavigate((currentIndex + 1) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, total, onClose, onNavigate]);

  if (!isOpen || !item || currentIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-surface text-primary shadow-2xl"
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
              <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-secondary">
                {currentIndex + 1} / {total}
              </span>
            )}
            {item.pdf && (
              <a
                href={item.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-muted"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                View PDF
              </a>
            )}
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
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-muted/60 p-3 sm:p-6">
          <div className="relative h-[60vh] w-full sm:h-[68vh]">
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 95vw, 960px"
              className="object-contain"
              priority
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/95 text-primary shadow-md transition-colors hover:bg-muted sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % total)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/95 text-primary shadow-md transition-colors hover:bg-muted sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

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
