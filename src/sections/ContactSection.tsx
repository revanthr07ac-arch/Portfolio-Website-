"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/BrandIcons";
import { BrushUnderline, SparkDoodle } from "@/components/EditorialDecor";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Oversized Closing Heading */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <span>[ 07 ] Get In Touch</span>
              <SparkDoodle className="h-4 w-4" color="purple" />
            </div>

            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl lg:text-[2.15rem] xl:text-[2.5rem] lg:leading-[1.02]">
              <span className="block">{siteConfig.contact.headingLine1}</span>
              <span className="block">{siteConfig.contact.headingLine2}</span>
              <span className="relative mt-1 inline-block max-w-full text-lime-ink">
                <span>{siteConfig.contact.headingLine3}</span>
                <BrushUnderline className="mt-1 h-3.5 w-full" />
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
              {siteConfig.contact.subtitle}
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-secondary">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-lime-ink" aria-hidden="true" />
              <span>Based in {siteConfig.location} · Open to opportunities</span>
            </div>
          </div>

          {/* Right: Direct Contact Channels */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-5 transition-colors hover:border-lime-ink"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-secondary uppercase">
                    Instagram
                  </p>
                  <p className="truncate text-sm font-medium text-primary">
                    {siteConfig.contact.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-secondary group-hover:text-lime-ink" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-5 transition-colors hover:border-lime-ink"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-secondary uppercase">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-primary">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-secondary group-hover:text-lime-ink" aria-hidden="true" />
            </a>

            {siteConfig.contact.linkedinUrl && (
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-5 transition-colors hover:border-lime-ink"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-secondary uppercase">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-primary">
                      Revanth Poojary
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-secondary group-hover:text-lime-ink" aria-hidden="true" />
              </a>
            )}

            <a
              href={siteConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`surface-card group flex items-center justify-between gap-3.5 rounded-xl p-5 transition-colors hover:border-lime-ink ${
                !siteConfig.contact.linkedinUrl ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
                  <GitHubIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-secondary uppercase">
                    GitHub
                  </p>
                  <p className="truncate text-sm font-medium text-primary">
                    {siteConfig.contact.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-secondary group-hover:text-lime-ink" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
