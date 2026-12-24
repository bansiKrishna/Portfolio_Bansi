"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setStatus({ type: "idle", text: "" });

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to process your message right now.",
        });
      } else {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Your inquiry was validated. For fastest response, please also reach out directly via email.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please email acharybansi@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
    form.subject || "Collaboration / Opportunity Inquiry"
  )}&body=${encodeURIComponent(
    `Hi Bansi,\n\n${form.message}\n\nBest regards,\n${form.name}`
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#12A879]">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Let&apos;s build something meaningful together.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Open to software engineering internships, entry-level full-stack roles, AI/ML collaborations, and technical discussions.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact details */}
          <Reveal className="lg:col-span-5" delayMs={60}>
            <div className="glass flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  Direct Channels
                </h3>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 dark:bg-white/[0.03]">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#163B65]/10 text-[#163B65] dark:bg-white/10 dark:text-[#60a5fa]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.email}`}
                        className="block truncate text-xs font-semibold text-[var(--text-primary)] hover:text-[#12A879] sm:text-sm"
                      >
                        {PORTFOLIO_PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("email", PORTFOLIO_PROFILE.email)}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    {copiedKey === "email" ? (
                      <Check className="h-3.5 w-3.5 text-[#12A879]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 dark:bg-white/[0.03]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#12A879]/10 text-[#12A879]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                        Phone
                      </p>
                      <a
                        href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`}
                        className="text-xs font-semibold text-[var(--text-primary)] hover:text-[#12A879] sm:text-sm"
                      >
                        {PORTFOLIO_PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", PORTFOLIO_PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    {copiedKey === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-[#12A879]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 dark:bg-white/[0.03]">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/12 text-[#d97706] dark:text-[#F59E0B]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                      Location
                    </p>
                    <p className="text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                      {PORTFOLIO_PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  Connect online
                </p>
                <div className="mt-3 flex gap-3">
                  <a
                    href={PORTFOLIO_PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/70 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#163B65]/40 dark:bg-white/5 dark:hover:bg-white/10"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white/70 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#12A879]/40 dark:bg-white/5 dark:hover:bg-white/10"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal className="lg:col-span-7" delayMs={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass rounded-2xl p-6 sm:p-7"
            >
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Validated form with direct email fallback when SMTP delivery is not configured.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Full Name <span className="text-[#F59E0B]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[#12A879] focus:ring-2 focus:ring-[#12A879]/20 dark:bg-white/[0.04]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Email Address <span className="text-[#F59E0B]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[#12A879] focus:ring-2 focus:ring-[#12A879]/20 dark:bg-white/[0.04]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship opportunity, project collaboration..."
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[#12A879] focus:ring-2 focus:ring-[#12A879]/20 dark:bg-white/[0.04]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Message <span className="text-[#F59E0B]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, project, or question..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/60 focus:border-[#12A879] focus:ring-2 focus:ring-[#12A879]/20 dark:bg-white/[0.04]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed ${
                    status.type === "success"
                      ? "border-[#12A879]/35 bg-[#12A879]/10 text-[#0d825d] dark:text-[#34d399]"
                      : "border-red-400/40 bg-red-500/10 text-red-700 dark:text-red-300"
                  }`}
                >
                  {status.type === "success" ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#10233F] to-[#163B65] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {submitting ? "Sending..." : "Send Message"}
                </button>

                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#12A879]/40 hover:text-[#12A879]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open in Email App
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
