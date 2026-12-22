import Image from "next/image";
import { siteConfig } from "@/data/site";

interface ProfileAvatarProps {
  size?: "hero" | "about";
  className?: string;
}

export function ProfileAvatar({ size = "hero", className = "" }: ProfileAvatarProps) {
  const isHero = size === "hero";

  return (
    <div
      className={`relative overflow-hidden border border-border bg-surface select-none ${
        isHero ? "rounded-xl" : "rounded-xl"
      } ${className}`}
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <Image
        src={siteConfig.profileImage}
        alt={`${siteConfig.fullName} monochrome portrait`}
        fill
        sizes={
          isHero
            ? "(max-width: 768px) 280px, 360px"
            : "(max-width: 768px) 320px, 420px"
        }
        className="object-cover object-bottom grayscale contrast-110"
        priority={isHero}
      />
    </div>
  );
}
