"use client";

import { ArrowUp, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <span className="text-sm font-semibold text-primary">
            {siteConfig.fullName}
          </span>
          <span className="text-xs text-secondary">
            © {currentYear} {siteConfig.fullName}. All rights reserved.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${siteConfig.contact.instagramHandle}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:text-primary"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>{siteConfig.contact.instagramHandle}</span>
          </a>

          <a
            href={`mailto:${siteConfig.contact.email}`}
            aria-label={`Email ${siteConfig.contact.email}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:text-primary"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-primary transition-colors hover:bg-muted"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
