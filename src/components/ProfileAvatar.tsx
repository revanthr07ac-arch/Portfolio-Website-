import Image from "next/image";
import { siteConfig } from "@/data/site";

interface ProfileAvatarProps {
  size?: "hero" | "about";
  className?: string;
}

/**
 * Renders the circular/rounded profile frame.
 * Displays the user's real portrait image when supplied via siteConfig.profileImage,
 * or a clean monochrome studio viewfinder portrait emblem matching the theme palette.
 */
export function ProfileAvatar({ size = "hero", className = "" }: ProfileAvatarProps) {
  const isHero = size === "hero";
  const shapeClass = isHero ? "rounded-full" : "rounded-2xl";

  return (
    <div
      className={`relative overflow-hidden border border-border bg-muted select-none ${shapeClass} ${className}`}
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      {siteConfig.profileImage ? (
        <Image
          src={siteConfig.profileImage}
          alt={`${siteConfig.fullName} portrait`}
          fill
          sizes={isHero ? "(max-width: 768px) 192px, 240px" : "(max-width: 768px) 240px, 320px"}
          className="object-cover object-bottom"
          priority={isHero}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-surface text-primary"
          role="img"
          aria-label={`${siteConfig.fullName} creative studio portrait emblem`}
        >
          {/* Minimalist monochrome silhouette & lens ring */}
          <svg
            viewBox="0 0 240 240"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="240" height="240" className="fill-muted" />
            <circle
              cx="120"
              cy="120"
              r="98"
              className="stroke-border"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <circle cx="120" cy="120" r="82" className="stroke-border" strokeWidth="1" />
            {/* Minimalist bust silhouette */}
            <circle cx="120" cy="94" r="30" className="fill-primary/85" />
            <path
              d="M66 192C66 158 90 138 120 138C150 138 174 158 174 192"
              className="fill-primary/85"
            />
            {/* Minimal camera viewfinder corner ticks */}
            <path d="M44 58V44H58" className="stroke-secondary" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M182 44H196V58" className="stroke-secondary" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M44 182V196H58" className="stroke-secondary" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M182 196H196V182" className="stroke-secondary" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="pointer-events-none absolute bottom-3 rounded-full border border-border bg-surface/95 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-secondary">
            @revanth.poojaryyy
          </span>
        </div>
      )}
    </div>
  );
}
