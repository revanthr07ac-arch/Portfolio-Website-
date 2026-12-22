import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  BrushUnderline,
  HandArrow,
  SelectionFrame,
  SparkDoodle,
} from "@/components/EditorialDecor";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-bg"
    >
      {/* Subtle hairline editorial grid backdrop */}
      <div
        aria-hidden="true"
        className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Oversized Editorial Typography + Handwritten Personality */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-secondary uppercase">
              <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
              <span>{siteConfig.hero.introLabel}</span>
            </div>

            <div className="relative mt-6">
              <h1 className="font-display text-5xl font-extrabold tracking-tight text-primary uppercase sm:text-7xl lg:text-[5.25rem] lg:leading-[0.94]">
                <span className="block">{siteConfig.hero.headingLine1}</span>
                <span className="relative mt-1 inline-block">
                  <span>{siteConfig.hero.headingLine2}</span>
                  <BrushUnderline className="mt-1 h-4 w-full" />
                </span>
              </h1>

              {/* Playful handwritten annotation + purple spark */}
              <div className="mt-3 flex items-center gap-2">
                <SparkDoodle className="h-5 w-5 shrink-0" color="purple" />
                <span className="font-script text-xl font-semibold text-purple sm:text-2xl">
                  storytelling in frames &amp; form
                </span>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
              {siteConfig.hero.supportingText}
            </p>

            <p className="mt-4 font-mono text-xs font-medium tracking-[0.22em] text-lime-ink uppercase">
              {siteConfig.hero.rolesLabel}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-btn-bg px-6 py-3 text-xs font-bold tracking-wider text-btn-text uppercase transition-transform hover:-translate-y-0.5 sm:text-sm"
              >
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 text-xs font-semibold tracking-wider text-primary uppercase transition-colors hover:border-lime-ink hover:bg-muted sm:text-sm"
              >
                <span>{siteConfig.hero.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 text-lime-ink" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Monochrome Portrait in Selection Frame + Floating Annotations */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
              {/* Top-left floating handwritten note + purple arrow */}
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-script text-lg font-semibold text-primary sm:text-xl">
                    behind the camera
                  </span>
                  <HandArrow className="h-7 w-10" color="purple" />
                </div>
                <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-electric">
                  2026 EDITION
                </span>
              </div>

              <SelectionFrame label={siteConfig.hero.portraitCaption} accent="lime">
                <ProfileAvatar
                  size="hero"
                  className="aspect-[4/5] w-full"
                />
              </SelectionFrame>

              {/* Floating creative metadata pills below portrait */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-primary">
                  <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
                  <span>{siteConfig.availabilityText}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="rounded-lg border border-border bg-bg-secondary px-2.5 py-1.5 font-mono text-[11px] text-secondary">
                    35mm &amp; Digital
                  </span>
                  <SparkDoodle className="h-4 w-4" color="blue" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
