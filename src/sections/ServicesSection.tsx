"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SkillIcon } from "@/components/SkillIcon";
import { servicesList, type ServiceItem } from "@/data/site";

interface ServicesSectionProps {
  onEnquire: (subject: string) => void;
}

export function ServicesSection({ onEnquire }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-lime-ink uppercase">
              [ 06 ] Services
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              HOW I CAN HELP
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
              Visual production and design services for creators, events, and brands. Select any service to start an enquiry.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="surface-card group flex flex-col justify-between rounded-xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-ink"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg-secondary text-lime-ink transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-[#080808]">
                    <SkillIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-secondary">
                    {service.index}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => onEnquire(service.enquirySubject)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-lime-ink transition-transform group-hover:translate-x-0.5 sm:text-sm"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
