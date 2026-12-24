import {
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ABOUT_PARAGRAPHS,
  VERIFIABLE_HIGHLIGHTS,
} from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const PILLARS = [
  {
    icon: Layers,
    title: "Full-Stack Architecture",
    desc: "End-to-end systems connecting React, Next.js, and TypeScript UIs to Spring Boot and Node.js services.",
  },
  {
    icon: ShieldCheck,
    title: "REST APIs & Security",
    desc: "Role-based workflows, JWT authentication, Spring Security, and structured CRUD endpoint design.",
  },
  {
    icon: Database,
    title: "Database Design",
    desc: "Relational modeling and integration with PostgreSQL and MySQL, plus MongoDB, Redis, and Supabase.",
  },
  {
    icon: Sparkles,
    title: "Applied AI & Deep Learning",
    desc: "Python ML/DL pipelines with TensorFlow, PyTorch, Scikit-learn, and RAG-based codebase retrieval.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12A879]">
              About Me
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineering practical software from backend to interface.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-6" delayMs={60}>
            <div className="glass rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {ABOUT_PARAGRAPHS.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              {/* Verifiable highlights */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-6">
                {VERIFIABLE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-white/60 p-4 dark:bg-white/[0.03]"
                  >
                    <p className="text-2xl font-extrabold tracking-tight text-[#10233F] dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      {item.subtext}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Engineering pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={90 + idx * 60}>
                  <div className="glass group h-full rounded-2xl p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#12A879]/35">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#10233F]/10 to-[#12A879]/10 text-[#163B65] transition-colors group-hover:from-[#10233F] group-hover:to-[#163B65] group-hover:text-white dark:bg-white/10 dark:text-[#34d399]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {pillar.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
