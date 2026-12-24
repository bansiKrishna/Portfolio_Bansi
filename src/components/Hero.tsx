"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  FileDown,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

interface HeroProps {
  onOpenAI: () => void;
}

export function Hero({ onOpenAI }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-36 lg:pt-40"
    >
      {/* Subtle animated ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_18%,black_45%,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#12A879]/10 blur-3xl dark:bg-[#12A879]/12"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute left-[-8rem] top-28 h-[26rem] w-[26rem] rounded-full bg-[#163B65]/10 blur-3xl dark:bg-[#163B65]/22"
        style={{ animationDelay: "-4s" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#12A879]/30 bg-[#12A879]/8 px-3.5 py-1.5 text-xs font-semibold text-[#0d825d] dark:border-[#12A879]/40 dark:bg-[#12A879]/12 dark:text-[#34d399]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#12A879] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#12A879]" />
              </span>
              {PORTFOLIO_PROFILE.availability}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Building Intelligent{" "}
              <span className="text-gradient-brand">Solutions</span> Through
              Code.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PORTFOLIO_PROFILE.subheadline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="h-4 w-4 text-[#163B65] dark:text-[#60a5fa]" />
                Java · Spring Boot · Next.js
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-[#12A879]" />
                AI/ML &amp; RAG Systems
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#F59E0B]" />
                {PORTFOLIO_PROFILE.location}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10233F] to-[#163B65] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg hover:brightness-110 active:scale-[0.98]"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <Link
                href="/resume"
                className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[#12A879]/40 hover:text-[#12A879]"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[#F7F9FC] dark:hover:bg-white/5"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </div>

            {/* Socials + AI prompt */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-6">
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="hidden h-4 w-px bg-[var(--border-subtle)] sm:inline-block" />
              <button
                type="button"
                onClick={onOpenAI}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12A879] transition hover:underline"
              >
                <Sparkles className="h-4 w-4" />
                Ask Bansi AI about my work
              </button>
            </div>
          </div>

          {/* Right column: Profile & developer glass card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Soft outer halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-[#163B65]/15 via-[#12A879]/10 to-[#F59E0B]/10 blur-xl"
              />

              <div className="glass-strong relative overflow-hidden rounded-[1.75rem] p-6">
                {/* Profile photo frame */}
                <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#10233F] via-[#163B65] to-[#124b5d] text-white">
                  <div className="absolute inset-0 bg-grid opacity-25" />
                  <div className="relative flex flex-col items-center text-center px-6 pb-6">
                    <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white/25 bg-white/10 shadow-xl ring-2 ring-[#12A879]/40">
                      <Image
                        src="/bansi.png"
                        alt={PORTFOLIO_PROFILE.name}
                        fill
                        priority
                        sizes="144px"
                        className="object-cover object-top"
                      />
                    </div>
                    <p className="mt-4 text-sm font-semibold tracking-wide text-white">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-black/25 px-3 py-1.5 text-[11px] font-medium backdrop-blur-md">
                    <span className="inline-flex items-center gap-1.5 text-white/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                      PMEC · B.Tech CSE
                    </span>
                    <span className="font-mono text-white/80">2023–2027</span>
                  </div>
                </div>

                {/* Compact developer snippet */}
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[#F7F9FC]/90 p-3.5 font-mono text-xs text-[var(--text-primary)] dark:bg-[#060d1a]/80">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5 font-sans font-semibold">
                      <Terminal className="h-3.5 w-3.5 text-[#12A879]" />
                      developer-profile.ts
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#F59E0B]/70" />
                      <span className="h-2 w-2 rounded-full bg-[#12A879]/70" />
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    <span className="text-[#163B65] dark:text-[#60a5fa]">
                      const
                    </span>{" "}
                    focus = [
                  </p>
                  <p className="pl-4 text-[#0d825d] dark:text-[#34d399]">
                    &quot;Java &amp; Spring Boot&quot;,
                  </p>
                  <p className="pl-4 text-[#0d825d] dark:text-[#34d399]">
                    &quot;React / Next.js Full-Stack&quot;,
                  </p>
                  <p className="pl-4 text-[#0d825d] dark:text-[#34d399]">
                    &quot;AI/ML &amp; RAG Pipelines&quot;
                  </p>
                  <p className="text-[var(--text-secondary)]">];</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
