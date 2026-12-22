import { ProfileAvatar } from "@/components/ProfileAvatar";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <ProfileAvatar
            size="about"
            className="mx-auto aspect-square w-full max-w-[260px] md:mx-0 md:max-w-none"
          />
        </div>

        <div className="md:col-span-8">
          <p className="text-xs font-medium tracking-wider text-secondary uppercase">
            Background
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            {siteConfig.about.heading}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-primary sm:text-lg">
            {siteConfig.about.description}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
            {siteConfig.about.extendedBio}
          </p>

          <div className="mt-6">
            <h3 className="text-xs font-medium tracking-wider text-secondary uppercase">
              Creative Focus &amp; Interests
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {siteConfig.about.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-primary sm:text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
