import { SelectionFrame, SparkDoodle } from "@/components/EditorialDecor";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <span>[ 04 ] About Me</span>
              <SparkDoodle className="h-4 w-4" color="purple" />
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              {siteConfig.about.heading}
            </h2>
          </div>
          <span className="hidden font-script text-2xl font-semibold text-purple sm:inline">
            craft &amp; perspective
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Monochrome Portrait with Selection Frame */}
          <div className="lg:col-span-5">
            <SelectionFrame label="REVANTH_PORTRAIT" accent="purple">
              <ProfileAvatar
                size="about"
                className="aspect-[4/5] w-full"
              />
            </SelectionFrame>
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-secondary">
              <span>{siteConfig.location}</span>
              <span className="font-script text-base font-semibold text-lime-ink">
                always shooting
              </span>
            </div>
          </div>

          {/* Right: Editorial Panel with Bio, Philosophy, & Skills */}
          <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <p className="text-base leading-relaxed font-medium text-primary sm:text-xl">
              {siteConfig.about.description}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
              {siteConfig.about.extendedBio}
            </p>

            {/* Personal Creative Philosophy */}
            <div className="mt-6 rounded-xl border border-border bg-bg-secondary p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-lime-ink uppercase">
                  Creative Philosophy
                </span>
                <SparkDoodle className="h-4 w-4" color="purple" />
              </div>
              <p className="mt-2 font-script text-xl leading-snug font-semibold text-primary sm:text-2xl">
                &ldquo;{siteConfig.about.philosophy}&rdquo;
              </p>
            </div>

            {/* Interests & Focus */}
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="font-mono text-[11px] font-medium tracking-wider text-secondary uppercase">
                Disciplines &amp; Focus Areas
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {siteConfig.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-border bg-bg-secondary px-3 py-1.5 text-xs font-medium text-primary"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
