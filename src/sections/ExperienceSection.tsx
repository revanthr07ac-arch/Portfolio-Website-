import { experienceTimeline } from "@/data/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-secondary uppercase">
          Journey
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          Experience &amp; Milestones
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          An evolving creative practice across photography, live filmmaking, editing, and visual design.
        </p>
      </div>

      <div className="relative mt-10 ml-3 border-l border-border pl-6 sm:pl-8">
        <div className="space-y-8">
          {experienceTimeline.map((item) => (
            <div key={item.id} className="relative">
              {/* Timeline marker dot */}
              <span
                className="absolute -left-[31px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-primary bg-bg sm:-left-[39px]"
                aria-hidden="true"
              />

              <div className="surface-card rounded-2xl p-5 sm:p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-primary">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-secondary">
                      {item.context}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-lg border border-border bg-muted px-2.5 py-1 text-xs font-medium text-secondary">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-md border border-border bg-bg px-2.5 py-1 text-xs font-medium text-secondary"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
