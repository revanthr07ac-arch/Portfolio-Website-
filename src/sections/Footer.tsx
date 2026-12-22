"use client";

import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, InstagramIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <span className="font-display text-base font-extrabold tracking-tight text-primary">
            REVANTH<span className="text-lime-ink">.</span>
          </span>
          <span className="text-xs text-secondary">
            © {currentYear} {siteConfig.fullName}. All rights reserved.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${siteConfig.contact.instagramHandle}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:border-lime-ink hover:text-primary"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>{siteConfig.contact.instagramHandle}</span>
          </a>

          <a
            href={`mailto:${siteConfig.contact.email}`}
            aria-label={`Email ${siteConfig.contact.email}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:border-lime-ink hover:text-primary"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={siteConfig.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:border-lime-ink hover:text-primary"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-lime px-3.5 text-xs font-bold text-[#080808] transition-opacity hover:opacity-90"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
