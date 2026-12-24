"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  Droplets,
  ExternalLink,
  GraduationCap,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { PROJECT_ITEMS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const FILTERS = ["All", "Full-Stack", "AI & ML"] as const;
type FilterValue = (typeof FILTERS)[number];

const THEME_CONFIG: Record<
  ProjectItem["previewTheme"],
  {
    bg: string;
    icon: typeof GraduationCap;
    badge: string;
    accent: string;
  }
> = {
  portal: {
    bg: "from-[#10233F] via-[#163B65] to-[#125573]",
    icon: GraduationCap,
    badge: "Campus Platform",
    accent: "text-[#34d399]",
  },
  rag: {
    bg: "from-[#0b1b30] via-[#12314a] to-[#0f5c52]",
    icon: Bot,
    badge: "RAG Pipeline",
    accent: "text-[#34d399]",
  },
  "pet-ai": {
    bg: "from-[#0f2940] via-[#154556] to-[#127a66]",
    icon: Activity,
    badge: "DL Assessment",
    accent: "text-[#F59E0B]",
  },
  blood: {
    bg: "from-[#162742] via-[#1e3a5f] to-[#3f2c3e]",
    icon: Droplets,
    badge: "Emergency Match",
    accent: "text-[#F59E0B]",
  },
};

function ProjectArchitecturePreview({ project }: { project: ProjectItem }) {
  const cfg = THEME_CONFIG[project.previewTheme];
  const Icon = cfg.icon;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${cfg.bg} p-5 text-white shadow-inner sm:p-6`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold backdrop-blur-md">
          <Icon className={`h-3.5 w-3.5 ${cfg.accent}`} />
          {cfg.badge}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/65">
          Architecture Preview
        </span>
      </div>

      {/* System flow diagram */}
      <div className="relative my-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-2">
        {project.architectureNodes.map((node, index) => (
          <div key={node} className="relative flex items-center">
            <div className="flex w-full flex-col justify-center rounded-xl border border-white/15 bg-white/10 px-2.5 py-3 text-center backdrop-blur-md transition hover:bg-white/15">
              <span className="font-mono text-[10px] text-white/55">
                0{index + 1}
              </span>
              <span className="mt-1 text-[11px] font-semibold leading-tight text-white">
                {node}
              </span>
            </div>
            {index < project.architectureNodes.length - 1 && (
              <ArrowRight className="absolute -right-2.5 z-10 hidden h-3.5 w-3.5 text-white/50 sm:block" />
            )}
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/80">
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-[#34d399]" />
          {project.metricsLabel}
        </span>
        <span className="font-mono text-white/60">{project.category}</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterValue>("All");

  const visibleProjects =
    filter === "All"
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12A879]">
                Featured Projects
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Selected systems built end-to-end.
              </h2>
            </div>

            {/* Category filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="glass inline-flex self-start rounded-xl p-1"
            >
              {FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#10233F] text-white shadow-sm dark:bg-[#12A879]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <article className="glass group flex h-full flex-col rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-[#12A879]/40 sm:p-6">
                <ProjectArchitecturePreview project={project} />

                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#163B65]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#163B65] dark:bg-white/10 dark:text-[#60a5fa]">
                      {project.status}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {project.features.slice(0, 5).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#12A879]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] dark:bg-white/[0.04]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action links — only real, verified URLs */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#10233F] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#163B65] dark:bg-white/15 dark:hover:bg-white/25"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)]">
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Repository URL not published
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#12A879]/40 bg-[#12A879]/10 px-3.5 py-2 text-xs font-semibold text-[#0d825d] transition hover:bg-[#12A879]/20 dark:text-[#34d399]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                        Demo link available on request
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
