import { useState } from "react";
import { skillCategories, marqueeSkills } from "../data/skills";
import { SectionHeader } from "../components/SectionHeader";
import { Marquee } from "../components/Marquee";

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].title);

  const currentCategory =
    skillCategories.find((cat) => cat.title === activeCategory) || skillCategories[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-28 md:py-36 border-b border-line theme-surface"
    >
      <div className="editorial-container">
        <SectionHeader
          number="02"
          label="Skills"
          title="Tools I reach for."
          emphasis="reach"
          headingId="skills-heading"
        />

        {/* Category text tabs with counts */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8"
        >
          {skillCategories.map((cat) => {
            const isActive = cat.title === activeCategory;
            return (
              <button
                key={cat.title}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.title)}
                className={`font-mono text-[13px] min-h-[44px] inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? "text-ink underline underline-offset-8 decoration-1"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <span>{cat.title}</span>
                <span className="text-[11px] text-ink-muted">({cat.skills.length})</span>
              </button>
            );
          })}
        </div>

        {/* Bordered skills ledger grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-line mb-16 theme-surface">
          {currentCategory.skills.map((skill) => (
            <div
              key={skill.name}
              className="group border-r border-b border-line bg-paper hover:bg-paper-sunk p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-150 theme-surface"
            >
              <div className="flex items-start justify-between gap-3">
                <img
                  src={skill.logo}
                  alt={skill.name}
                  loading="lazy"
                  decoding="async"
                  width={28}
                  height={28}
                  className="w-7 h-7 object-contain grayscale group-hover:grayscale-0 transition-[filter] duration-200"
                />

                {/* 5-dot proficiency meter */}
                <div
                  className="flex items-center gap-1 pt-1"
                  aria-label={`${skill.level} proficiency (${skill.dots} of 5)`}
                >
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${
                        dot <= skill.dots ? "bg-ink" : "bg-line"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-[15px] font-medium text-ink leading-snug">
                  {skill.name}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted mt-0.5">
                  {skill.level}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial serif marquee */}
        <div className="border-y border-line py-5">
          <Marquee
            items={marqueeSkills}
            renderItem={(name, key) => (
              <span
                key={key}
                className="font-serif italic text-[2rem] sm:text-[2.5rem] leading-none text-ink-muted px-6 whitespace-nowrap"
              >
                {name}
              </span>
            )}
          />
        </div>
      </div>
    </section>
  );
};
