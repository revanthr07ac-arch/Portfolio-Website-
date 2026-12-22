"use client";

import { ArrowRight } from "lucide-react";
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
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-secondary uppercase">
          Capabilities
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          Services
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          Focused creative services built for creators, events, and emerging brands. Select any service to start an enquiry.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {servicesList.map((service: ServiceItem) => (
          <div
            key={service.id}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-primary">
                <SkillIcon name={service.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-primary">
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
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-primary transition-opacity hover:opacity-75 sm:text-sm"
              >
                <span>Enquire</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
