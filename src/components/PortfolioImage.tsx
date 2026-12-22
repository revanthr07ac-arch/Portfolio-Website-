"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageOff, RotateCcw } from "lucide-react";

interface PortfolioImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  preload?: boolean;
  quality?: number;
}

export function PortfolioImage({
  src,
  alt,
  sizes,
  className = "object-cover",
  fill = true,
  width,
  height,
  preload = false,
  quality = 92,
}: PortfolioImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image failed to load)`}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg-secondary p-4 text-center text-secondary"
      >
        <ImageOff className="h-6 w-6 text-secondary/75" aria-hidden="true" />
        <p className="max-w-[200px] text-xs font-medium text-primary">
          Image unavailable
        </p>
        <p className="max-w-[220px] truncate text-[11px] text-secondary">
          {alt}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setFailed(false);
            setLoaded(false);
            setAttempt((a) => a + 1);
          }}
          className="mt-1 inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-primary hover:border-lime-ink"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-bg-secondary"
        />
      )}
      <Image
        key={`${src}-${attempt}`}
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes}
        quality={quality}
        preload={preload}
        loading={preload ? undefined : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(true);
          setFailed(true);
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
