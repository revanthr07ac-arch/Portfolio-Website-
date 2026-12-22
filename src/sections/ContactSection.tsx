"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/site";

interface ContactSectionProps {
  selectedEnquiry?: string;
}

export function ContactSection({ selectedEnquiry = "" }: ContactSectionProps) {
  const mailtoHref = selectedEnquiry
    ? `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(selectedEnquiry)}`
    : `mailto:${siteConfig.contact.email}`;

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-secondary uppercase">
          Contact
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          {siteConfig.contact.heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
          {siteConfig.contact.subtitle}
        </p>

        {selectedEnquiry && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-primary">
            <span>Selected topic:</span>
            <span className="text-secondary">{selectedEnquiry}</span>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <a
          href={siteConfig.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-primary">
              <InstagramIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-secondary">
                Instagram · Direct DM
              </p>
              <p className="mt-0.5 truncate text-base font-semibold text-primary">
                {siteConfig.contact.instagramHandle}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-btn-bg px-3.5 py-2 text-xs font-medium text-btn-text transition-opacity group-hover:opacity-90">
            <span>Message</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>

        <a
          href={mailtoHref}
          className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-primary">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-secondary">Email</p>
              <p className="mt-0.5 truncate text-base font-semibold text-primary">
                {siteConfig.contact.email}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-border bg-bg px-3.5 py-2 text-xs font-medium text-primary transition-colors group-hover:bg-muted">
            <span>Send Email</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs text-secondary">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Based in {siteConfig.location} · Available for projects</span>
      </div>
    </section>
  );
}
