"use client";

import { SkillIcon } from "@/components/SkillIcon";
import { creativeSkills, type CreativeSkill } from "@/data/site";
import type { DesignSubCategory } from "@/data/portfolio";

interface SkillsBarSectionProps {
  onSelectSkill: (skill: CreativeSkill) => void;
  onSelectDesignFilter?: (filter: "All" | DesignSubCategory) => void;
}

export function SkillsBarSection({
  onSelectSkill,
}: SkillsBarSectionProps) {
  return (
    <section
      aria-label="Creative skills"
      className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="border-y border-border py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="shrink-0 text-xs font-medium tracking-wider text-secondary uppercase">
            Disciplines
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {creativeSkills.map((skill) => (
              <button
                key={skill.id}
                type="button"
                onClick={() => onSelectSkill(skill)}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-primary/35 hover:bg-muted sm:text-[13px]"
              >
                <SkillIcon name={skill.icon} className="h-3.5 w-3.5 text-secondary" />
                <span>{skill.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
