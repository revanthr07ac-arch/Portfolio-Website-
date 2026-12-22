import { ArrowDownRight } from "lucide-react";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24"
    >
      <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        {/* Left: Intro & Primary CTAs */}
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-5xl sm:leading-[1.12]">
            <span className="block">{siteConfig.hero.headingLine1}</span>
            <span className="mt-1 block text-secondary">
              {siteConfig.hero.headingLine2}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
            {siteConfig.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-btn-bg px-5 py-2.5 text-sm font-medium text-btn-text transition-opacity hover:opacity-90"
            >
              {siteConfig.hero.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex items-center rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-muted"
            >
              {siteConfig.hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Right: Circular Profile Photograph + Availability Indicator */}
        <div className="flex shrink-0 flex-col items-center self-center md:self-auto">
          <ProfileAvatar
            size="hero"
            className="h-44 w-44 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
          />
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-secondary shadow-xs">
            <span
              className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
              aria-hidden="true"
            />
            <span>{siteConfig.availabilityText}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
