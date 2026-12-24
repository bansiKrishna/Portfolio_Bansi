"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileDown,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

interface NavbarProps {
  onOpenAI: () => void;
}

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ onOpenAI }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      const sections = NAV_LINKS.map((link) => link.href.slice(1));
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "glass-strong"
              : "bg-white/65 dark:bg-[#07101f]/65 backdrop-blur-md border border-[var(--border-subtle)]"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#10233F] to-[#163B65] text-sm font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              {PORTFOLIO_PROFILE.brandMark}
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#12A879] ring-2 ring-white dark:ring-[#07101f]" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                {PORTFOLIO_PROFILE.shortName}
              </span>
              <span className="hidden text-[11px] font-medium text-[var(--text-secondary)] sm:block">
                Software Engineer
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isActive
                      ? "bg-[#10233F]/8 text-[#10233F] dark:bg-white/10 dark:text-white"
                      : "text-[var(--text-secondary)] hover:bg-[#10233F]/5 hover:text-[var(--text-primary)] dark:hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/70 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#12A879]/50 hover:text-[#12A879] dark:bg-white/5 dark:hover:bg-white/10 sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Resume</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/70 text-[var(--text-primary)] transition hover:border-[#163B65]/30 hover:bg-[#F7F9FC] dark:bg-white/5 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#F59E0B]" />
              ) : (
                <Moon className="h-4 w-4 text-[#163B65]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenAI}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10233F] to-[#163B65] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
              <span className="hidden sm:inline">Bansi AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/70 text-[var(--text-primary)] dark:bg-white/5 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="glass-strong mt-2 rounded-2xl p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#10233F]/10 text-[#10233F] dark:bg-white/10 dark:text-white"
                        : "text-[var(--text-secondary)] hover:bg-[#10233F]/5 hover:text-[var(--text-primary)] dark:hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-2 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-2">
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-white/80 px-3 py-2 text-xs font-semibold text-[var(--text-primary)] dark:bg-white/5"
              >
                <FileDown className="h-3.5 w-3.5" />
                View / Download Resume
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAI();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#10233F] to-[#163B65] px-3 py-2 text-xs font-semibold text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
                Ask Bansi AI
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
