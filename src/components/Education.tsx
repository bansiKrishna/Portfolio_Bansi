import { Award, Calendar, GraduationCap } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Education() {
  return (
    <section
      id="education"
      className="relative bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12A879]">
              Education
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Academic foundation.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {EDUCATION_ITEMS.map((edu, idx) => (
            <Reveal key={edu.id} delayMs={idx * 70}>
              <div className="glass flex h-full flex-col rounded-2xl p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#163B65]/30">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#10233F] to-[#163B65] text-white shadow-sm">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#12A879]/10 px-3 py-1 text-xs font-bold text-[#0d825d] dark:text-[#34d399]">
                    <Award className="h-3.5 w-3.5" />
                    {edu.scoreLabel}: {edu.scoreValue}
                  </div>
                </div>

                <h3 className="mt-5 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#163B65] dark:text-[#60a5fa]">
                  {edu.institution}
                </p>

                {edu.period && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                    <Calendar className="h-3.5 w-3.5 text-[#F59E0B]" />
                    {edu.period}
                  </p>
                )}

                <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {edu.details}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
