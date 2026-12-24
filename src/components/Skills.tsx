import {
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const ICON_MAP: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  brain: Brain,
  database: Database,
  wrench: Wrench,
};

const ACCENT_MAP: Record<SkillCategory["icon"], string> = {
  code: "from-[#10233F] to-[#163B65]",
  layout: "from-[#163B65] to-[#12A879]",
  server: "from-[#10233F] to-[#1d4b7a]",
  brain: "from-[#12A879] to-[#0f766e]",
  database: "from-[#163B65] to-[#1e3a5f]",
  wrench: "from-[#d97706] to-[#F59E0B]",
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12A879]">
                Technical Skills
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Tools and technologies across the stack.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--text-secondary)]">
              Organized by domain—focused on capabilities applied in internships, research, and shipped projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            const gradient = ACCENT_MAP[category.icon];

            return (
              <Reveal key={category.id} delayMs={idx * 55}>
                <div className="glass group flex h-full flex-col rounded-2xl p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#163B65]/25 dark:hover:border-white/20">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition group-hover:border-[#12A879]/30 dark:bg-white/[0.04]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
