import { Reveal } from "@/components/Reveal";
import { experienceTimeline } from "@/data/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-lime-ink uppercase">
            [ 05 ] Creative Journey
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
            EXPERIENCE &amp; MILESTONES
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
            Key creative chapters spanning photography, live event cinematography, video editing, and visual design.
          </p>
        </div>

        <div className="relative mt-10 ml-3 border-l border-border pl-6 sm:pl-8">
          <div className="space-y-6">
            {experienceTimeline.map((item) => (
              <div key={item.id} className="relative">
                {/* Neon-lime timeline node */}
                <span
                  className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-lime bg-bg sm:-left-[39px]"
                  aria-hidden="true"
                />

                <div className="surface-card rounded-xl p-5 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-base font-bold tracking-tight text-primary sm:text-lg">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-secondary">
                        {item.context}
                      </p>
                    </div>
                    <span className="inline-flex w-fit rounded-md border border-border bg-bg-secondary px-2.5 py-1 font-mono text-xs font-medium text-lime-ink">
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
                        className="rounded-md border border-border bg-bg-secondary px-2.5 py-1 font-mono text-[11px] font-medium text-secondary"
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
      </Reveal>
    </section>
  );
}
