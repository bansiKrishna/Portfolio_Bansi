"use client";

import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-[var(--text-primary)]">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {PORTFOLIO_PROFILE.educationSummary}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            &copy; 2026 {PORTFOLIO_PROFILE.shortName}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PORTFOLIO_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="glass flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="glass flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            aria-label="Email Bansi Krishna"
            className="glass flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="glass ml-1 inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#12A879]/40 hover:text-[#12A879]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
