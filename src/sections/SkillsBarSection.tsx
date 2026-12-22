"use client";

import { SkillIcon } from "@/components/SkillIcon";
import { SparkDoodle } from "@/components/EditorialDecor";
import { Reveal } from "@/components/Reveal";
import {
  creativeSkills,
  creativeTools,
  type CreativeSkill,
} from "@/data/site";

interface SkillsBarSectionProps {
  onSelectSkill: (skill: CreativeSkill) => void;
}

export function SkillsBarSection({ onSelectSkill }: SkillsBarSectionProps) {
  return (
    <section
      id="skills"
      aria-label="Creative skills and tools"
      className="mx-auto max-w-6xl border-t border-border px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-lime-ink uppercase">
              <span>[ 03 ] Capabilities &amp; Craft</span>
              <SparkDoodle className="h-4 w-4" color="purple" />
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-primary uppercase sm:text-4xl">
              WHAT I DO
            </h2>
          </div>
          <p className="font-script text-xl font-semibold text-secondary">
            click any discipline to jump straight to the work
          </p>
        </div>

        {/* Disciplines grid */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {creativeSkills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              onClick={() => onSelectSkill(skill)}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-medium text-primary transition-all hover:-translate-y-0.5 hover:border-lime-ink sm:text-sm"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-border bg-bg-secondary text-lime-ink transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-[#080808]">
                <SkillIcon name={skill.icon} className="h-3.5 w-3.5" />
              </span>
              <span>{skill.label}</span>
            </button>
          ))}
        </div>

        {/* Creative Tool Logos & Labels Strip */}
        <div className="mt-8 rounded-2xl border border-border bg-bg-secondary p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium tracking-wider text-secondary uppercase">
              Production Toolkit
            </span>
            <span className="font-mono text-[11px] text-electric uppercase">
              Post · Grade · Design
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {creativeTools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-bg font-mono text-xs font-bold text-lime-ink">
                  {tool.short}
                </span>
                <div>
                  <p className="whitespace-nowrap text-xs font-semibold text-primary">
                    {tool.name.replace("Adobe ", "")}
                  </p>
                  <p className="whitespace-nowrap text-[10px] text-secondary">
                    {tool.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
