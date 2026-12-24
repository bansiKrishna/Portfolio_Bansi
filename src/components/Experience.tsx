import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12A879]">
              Professional Experience
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Internships and research experience.
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-[#12A879] via-[#163B65]/40 to-transparent md:left-6"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80}>
                <article className="relative pl-14 md:pl-16">
                  {/* Timeline node */}
                  <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#12A879]/40 bg-white text-[#10233F] shadow-sm dark:bg-[#0c192d] dark:text-[#34d399] md:h-12 md:w-12">
                    <Briefcase className="h-4 w-4 md:h-5 md:w-5" />
                  </div>

                  <div className="glass rounded-2xl p-6 transition duration-200 hover:border-[#12A879]/35 sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <span className="inline-flex items-center rounded-full bg-[#12A879]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0d825d] dark:text-[#34d399]">
                          {item.type}
                        </span>
                        <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-[#163B65] dark:text-[#60a5fa]">
                          {item.company}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-subtle)] bg-white/70 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] dark:bg-white/[0.04]">
                        <Calendar className="h-3.5 w-3.5 text-[#F59E0B]" />
                        {item.period}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {item.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#12A879]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#10233F]/6 px-2.5 py-1 text-[11px] font-semibold text-[#10233F] dark:bg-white/8 dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
