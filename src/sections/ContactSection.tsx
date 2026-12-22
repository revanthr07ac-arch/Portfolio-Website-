"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/BrandIcons";
import { BrushUnderline, SparkDoodle } from "@/components/EditorialDecor";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

interface ContactSectionProps {
  prefilledSubject?: string;
  subjectCounter?: number;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  prefilledSubject = "",
  subjectCounter = 0,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: prefilledSubject,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const nameInputRef = useRef<HTMLInputElement>(null);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    if (prefilledSubject && subjectCounter > 0) {
      setForm((prev) => ({ ...prev, subject: prefilledSubject }));
      setStatus({ type: "idle" });
      setErrors((prev) => ({ ...prev, subject: undefined }));
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [prefilledSubject, subjectCounter]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please provide a brief subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please include a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || status.type === "submitting") {
      return;
    }

    const fieldErrors = validate();
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    isSubmittingRef.current = true;
    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            payload.error ||
            "Unable to deliver your message right now. Please reach out directly via Instagram or email.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          payload.message || "Your message has been delivered. Thank you for reaching out!",
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please try again or reach out via Instagram or email.",
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Oversized Closing Heading & Social Links */}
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

            <div className="mt-7 space-y-3">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-4 transition-colors hover:border-lime-ink"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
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
                className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-4 transition-colors hover:border-lime-ink"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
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
                  className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-4 transition-colors hover:border-lime-ink"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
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
                className="surface-card group flex items-center justify-between gap-3.5 rounded-xl p-4 transition-colors hover:border-lime-ink"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink">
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

              <div className="flex items-center gap-2 px-1 pt-1 text-xs text-secondary">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-lime-ink" aria-hidden="true" />
                <span>Based in {siteConfig.location} · Open to opportunities</span>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs font-medium text-secondary uppercase">
                  Direct Project Brief
                </span>
                <span className="font-script text-lg font-semibold text-purple">
                  replies within 24h
                </span>
              </div>

              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-secondary uppercase"
                  >
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/60 focus:border-lime-ink focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-secondary uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/60 focus:border-lime-ink focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium text-secondary uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Shoot, edit, poster design, or branding brief"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/60 focus:border-lime-ink focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-secondary uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project, timeline, and creative goals..."
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-border bg-bg-secondary px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/60 focus:border-lime-ink focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {status.type === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-lime/40 bg-lime/10 p-3.5 text-xs text-primary sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-ink" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === "error" && status.message && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-600 dark:text-red-300 sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-btn-bg px-6 py-3 text-xs font-bold tracking-wider text-btn-text uppercase transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status.type === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
