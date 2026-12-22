import React from "react";

/**
 * Hand-drawn neon-lime marker brush stroke underline.
 */
export function BrushUnderline({ className = "w-full h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 12.5C68 5.2 192 2.8 296 9.5"
        stroke="var(--accent-lime)"
        strokeWidth="5"
        strokeLinecap="round"
        className="animate-draw-stroke"
      />
      <path
        d="M18 15C96 10.5 212 9.5 280 13"
        stroke="var(--accent-purple)"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Hand-drawn curved doodle arrow in electric purple or neon lime.
 */
export function HandArrow({
  className = "w-14 h-10",
  color = "purple",
  flip = false,
}: {
  className?: string;
  color?: "purple" | "lime" | "blue";
  flip?: boolean;
}) {
  const stroke =
    color === "lime"
      ? "var(--accent-lime)"
      : color === "blue"
        ? "var(--accent-blue)"
        : "var(--accent-purple)";

  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M8 10C18 32 42 42 70 36"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M58 27L72 36L60 46"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn star / spark accent doodle.
 */
export function SparkDoodle({
  className = "w-6 h-6",
  color = "purple",
}: {
  className?: string;
  color?: "purple" | "lime" | "blue";
}) {
  const stroke =
    color === "lime"
      ? "var(--accent-lime)"
      : color === "blue"
        ? "var(--accent-blue)"
        : "var(--accent-purple)";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L20.5 14.5L32 18L20.5 21.5L18 33L15.5 21.5L4 18L15.5 14.5L18 3Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Thin Figma-inspired editorial selection frame with corner anchor squares.
 */
export function SelectionFrame({
  label,
  accent = "lime",
  className = "",
  children,
}: {
  label?: string;
  accent?: "lime" | "purple";
  className?: string;
  children: React.ReactNode;
}) {
  const borderColor =
    accent === "purple" ? "border-purple/80" : "border-lime/80";
  const handleBorder =
    accent === "purple" ? "border-purple" : "border-lime";
  const labelBg =
    accent === "purple"
      ? "bg-purple text-white"
      : "bg-lime text-[#080808]";

  return (
    <div className={`relative border ${borderColor} p-1.5 ${className}`}>
      {label && (
        <span
          className={`absolute -top-3 left-3 z-10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${labelBg}`}
        >
          {label}
        </span>
      )}
      {/* Four selection corner handles */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-1 -top-1 h-2 w-2 border ${handleBorder} bg-bg`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-1 -top-1 h-2 w-2 border ${handleBorder} bg-bg`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border ${handleBorder} bg-bg`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border ${handleBorder} bg-bg`}
      />
      {children}
    </div>
  );
}
