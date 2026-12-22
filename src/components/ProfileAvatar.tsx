import { PortfolioImage } from "@/components/PortfolioImage";
import { siteConfig } from "@/data/site";

interface ProfileAvatarProps {
  size?: "hero" | "about";
  className?: string;
}

export function ProfileAvatar({ size = "hero", className = "" }: ProfileAvatarProps) {
  const isHero = size === "hero";

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-border bg-surface select-none ${className}`}
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <PortfolioImage
        src={siteConfig.profileImage}
        alt={`${siteConfig.fullName} monochrome portrait`}
        sizes={
          isHero
            ? "(max-width: 768px) 320px, 360px"
            : "(max-width: 768px) 360px, 440px"
        }
        className="object-cover object-bottom grayscale contrast-110"
        preload={isHero}
      />
    </div>
  );
}
