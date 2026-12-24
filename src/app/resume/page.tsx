import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECT_ITEMS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: `Resume | ${PORTFOLIO_PROFILE.name}`,
  description: `Printable resume for ${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-secondary)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#12A879]/40 hover:text-[#12A879]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
        <PrintResumeButton />
      </div>

      <article className="print-sheet mx-auto max-w-4xl rounded-3xl border border-[var(--border-subtle)] bg-white p-6 text-[#172033] shadow-lg sm:p-10">
        {/* Header */}
        <header className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#10233F]">
            {PORTFOLIO_PROFILE.name}
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#163B65]">
            {PORTFOLIO_PROFILE.title}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#12A879]" />
              {PORTFOLIO_PROFILE.location}
            </span>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#10233F]"
            >
              <Mail className="h-3.5 w-3.5 text-[#12A879]" />
              {PORTFOLIO_PROFILE.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#12A879]" />
              {PORTFOLIO_PROFILE.phone}
            </span>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#10233F]"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[#12A879]" />
              github.com/bansiKrishna
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#10233F]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[#12A879]" />
              linkedin.com/in/s-bansi-krishna-achary
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#12A879]">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#334155]">
            {PORTFOLIO_PROFILE.positioning}
          </p>
        </section>

        {/* Education */}
        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#12A879]">
            Education
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#10233F]">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-[#475569]">{edu.institution}</p>
                </div>
                <p className="text-xs font-semibold text-[#163B65]">
                  {edu.period ? `${edu.period} · ` : ""}
                  {edu.scoreLabel}: {edu.scoreValue}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#12A879]">
            Technical Skills
          </h2>
          <div className="mt-2.5 grid gap-2 text-xs text-[#334155] sm:grid-cols-2">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id}>
                <strong className="text-[#10233F]">{cat.title}:</strong>{" "}
                {cat.skills.join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#12A879]">
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {EXPERIENCE_ITEMS.map((item) => (
              <div key={item.id}>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="text-sm font-bold text-[#10233F]">
                    {item.role} —{" "}
                    <span className="font-semibold text-[#163B65]">
                      {item.company}
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-[#64748b]">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#334155]">
                  {item.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#12A879]">
            Featured Projects
          </h2>
          <div className="mt-3 space-y-4">
            {PROJECT_ITEMS.map((project) => (
              <div key={project.id}>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="text-sm font-bold text-[#10233F]">
                    {project.title}
                  </h3>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium text-[#163B65] underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                  {project.summary}
                </p>
                <p className="mt-1 text-[11px] text-[#475569]">
                  <strong className="text-[#10233F]">Tech:</strong>{" "}
                  {project.tech.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
