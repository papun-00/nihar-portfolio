"use client";

import { useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  CheckCircle,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  PaperPlaneTilt,
  WarningCircle,
} from "@phosphor-icons/react";
import { SITE_META } from "@/data/profile";
import { validateContactField } from "@/lib/validation";

const HologramGlobe = dynamic(() => import("../3d/HologramGlobe"), {
  ssr: false,
});

interface ContactSectionProps {
  lowEndMode: boolean;
  reducedMotion: boolean;
  onToggleLowEnd: () => void;
  onInspectGlobe: () => void;
}

export default function ContactSection({
  lowEndMode,
  reducedMotion,
  onToggleLowEnd,
  onInspectGlobe,
}: ContactSectionProps) {
  const nameId = useId();
  const emailId = useId();
  const msgId = useId();
  const emailHintId = useId();

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");

  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Sync aria-invalid attributes cleanly after interaction
  useEffect(() => {
    if (nameRef.current)
      nameRef.current.setAttribute("aria-invalid", errors.name ? "true" : "false");
    if (emailRef.current)
      emailRef.current.setAttribute("aria-invalid", errors.email ? "true" : "false");
    if (msgRef.current)
      msgRef.current.setAttribute("aria-invalid", errors.message ? "true" : "false");
  }, [errors]);

  const validateField = (field: "name" | "email" | "message", value: string): string | undefined =>
    validateContactField(field, value);

  const handleBlur = (field: "name" | "email" | "message", value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (err) {
      setAnnouncement(`${field}: ${err}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const nextErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      setAnnouncement(nextErrors.name);
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      setAnnouncement(nextErrors.email);
      return;
    }
    if (nextErrors.message) {
      msgRef.current?.focus();
      setAnnouncement(nextErrors.message);
      return;
    }

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      if (company.trim().length > 0) {
        setSubmitted(true);
        setAnnouncement("Message sent successfully.");
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
      setSubmitted(true);
      setAnnouncement("Email draft opened.");
      return;
    }

    setSubmitting(true);
    try {
      const apiPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/contact`;
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error ?? "Unable to send message right now.");
        setAnnouncement(data.error ?? "Unable to send message right now.");
      } else {
        setSubmitted(true);
        setAnnouncement("Message sent successfully.");
      }
    } catch {
      setServerError("Network error. Please use the direct email button.");
      setAnnouncement("Network error.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
    setServerError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 min-h-[100dvh] flex flex-col justify-between pt-32 pb-12 sm:pt-36 sm:pb-16"
    >
      {/* Centralized polite live region for form status announcements */}
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: 3D Blue Business Card Showcase + Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="reveal-blur rounded-2xl desk-glass p-5 sm:p-6">
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
                Let&apos;s talk.
              </h2>
              <p className="mt-2.5 text-base text-[var(--text-muted)]">
                Open to full stack roles, internships, and collaborative builds across web, cloud,
                AI, and security.
              </p>
            </div>

            {/* Open 3D Business Card Stage on Desktop WebGL + CSS Card Fallback on Mobile/Lite */}
            {!lowEndMode ? (
              <div className="hidden lg:flex h-60 items-end justify-between rounded-2xl border border-[#2563eb]/30 bg-transparent p-4 shadow-[inset_0_0_45px_rgba(76,139,245,0.09)]">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-blue)]">
                  Nihar Ranjan Mohapatra – Full Stack Developer
                </span>
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-amber-ink)]">
                  3D Card
                </span>
              </div>
            ) : null}

            <div
              className={`reveal-blur relative overflow-hidden rounded-2xl border border-[#4c8bf5]/45 bg-gradient-to-br from-[#0b2252] via-[#103276] to-[#071638] p-6 shadow-[0_24px_65px_rgba(16,50,118,0.45)] ${
                lowEndMode ? "block" : "lg:hidden"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="h-1 w-12 rounded-full bg-[#f5a54a]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8cb8ff]">
                  3D Business Card
                </span>
              </div>

              <p className="mt-5 text-base sm:text-lg font-bold tracking-tight text-[#eef0f5]">
                Nihar Ranjan Mohapatra – Full Stack Developer
              </p>
              <p className="mt-1 font-mono text-xs text-[#b8cce8]">
                B.Tech CSE · Gandhi Engineering College · Bhubaneswar
              </p>

              <div className="mt-6 flex items-end justify-between border-t border-white/15 pt-4">
                <span
                  className="text-3xl leading-none text-[#f5a54a]"
                  style={{ fontFamily: "var(--font-signature)" }}
                >
                  Nihar
                </span>
                <span className="font-mono text-[11px] text-[#8cb8ff]">{SITE_META.email}</span>
              </div>
            </div>

            {/* Direct Links & Big Orange Email CTA */}
            <div className="reveal-blur rounded-2xl desk-glass p-6 space-y-4">
              <a
                href={`mailto:${SITE_META.email}`}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#f5a54a] px-6 py-3.5 text-sm font-semibold text-[#05070f] shadow-[0_0_30px_rgba(245,165,74,0.38)] transition-all hover:bg-[#ffba69] active:scale-[0.98]"
              >
                <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                <span>Send me an email</span>
              </a>

              <div className="space-y-2.5 pt-2 text-sm text-[var(--text-muted)]">
                <div className="flex items-center gap-2.5">
                  <EnvelopeSimple
                    size={16}
                    className="text-[var(--accent-amber-ink)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs sm:text-sm text-[var(--text-main)]">
                    {SITE_META.email}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-[var(--accent-amber-ink)]" aria-hidden="true" />
                  <span>{SITE_META.location}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-4 py-2.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[#f5a54a]/60 hover:text-[var(--accent-amber-ink)]"
                >
                  <GithubLogo size={16} weight="duotone" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-4 py-2.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[#2563eb]/65 hover:text-[var(--accent-blue)]"
                >
                  <LinkedinLogo size={16} weight="duotone" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Lazy-loaded Hologram Globe landing on Bhubaneswar */}
            <HologramGlobe reducedMotion={reducedMotion} onInspect={onInspectGlobe} />
          </div>

          {/* Right Column: Contact Form */}
          <div className="reveal-blur lg:col-span-7 rounded-2xl desk-glass p-6 sm:p-8">
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-[var(--status-green)] shadow-[0_0_35px_rgba(74,222,128,0.22)]">
                  <CheckCircle size={34} weight="duotone" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[var(--text-main)]">
                  Message received!
                </h3>
                <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
                  Thanks for reaching out, {name}. Your note is queued for{" "}
                  <span className="font-mono text-[var(--text-main)]">{SITE_META.email}</span>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-[var(--surface-glass-border)] px-5 py-2.5 text-xs font-semibold text-[var(--text-main)] hover:border-[#f5a54a]"
                  >
                    Send another message
                  </button>
                  <a
                    href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(
                      `Hello Nihar - from ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="rounded-full bg-[#f5a54a] px-5 py-2.5 text-xs font-semibold text-[#05070f] hover:bg-[#ffba69]"
                  >
                    Open in Mail App
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="text-xl font-bold tracking-tight text-[var(--text-main)]">
                  Send a direct note
                </h3>

                {/* Accessible Honeypot */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="company-hp">Company</label>
                  <input
                    id="company-hp"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-main)]"
                  >
                    Name{" "}
                    <span aria-hidden="true" className="text-[var(--accent-amber-ink)]">
                      *
                    </span>
                  </label>
                  <input
                    ref={nameRef}
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        const err = validateField("name", e.target.value);
                        setErrors((prev) => ({ ...prev, name: err }));
                      }
                    }}
                    onBlur={(e) => handleBlur("name", e.target.value)}
                    aria-describedby={errors.name ? `${nameId}-err` : undefined}
                    className={`portfolio-input mt-2 w-full rounded-xl px-4 py-3 text-base sm:text-sm min-h-[48px] ${
                      errors.name ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {errors.name && (
                    <p
                      id={`${nameId}-err`}
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-error)]"
                    >
                      <WarningCircle size={14} weight="fill" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-main)]"
                  >
                    Email{" "}
                    <span aria-hidden="true" className="text-[var(--accent-amber-ink)]">
                      *
                    </span>
                  </label>
                  <span id={emailHintId} className="mt-1 block text-xs text-[var(--text-muted)]">
                    Format: you@example.com
                  </span>
                  <input
                    ref={emailRef}
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        const err = validateField("email", e.target.value);
                        setErrors((prev) => ({ ...prev, email: err }));
                      }
                    }}
                    onBlur={(e) => handleBlur("email", e.target.value)}
                    aria-describedby={errors.email ? `${emailHintId} ${emailId}-err` : emailHintId}
                    className={`portfolio-input mt-2 w-full rounded-xl px-4 py-3 text-base sm:text-sm min-h-[48px] ${
                      errors.email ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {errors.email && (
                    <p
                      id={`${emailId}-err`}
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-error)]"
                    >
                      <WarningCircle size={14} weight="fill" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={msgId}
                    className="block text-xs font-mono uppercase tracking-wider text-[var(--text-main)]"
                  >
                    Message{" "}
                    <span aria-hidden="true" className="text-[var(--accent-amber-ink)]">
                      *
                    </span>
                  </label>
                  <textarea
                    ref={msgRef}
                    id={msgId}
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    enterKeyHint="send"
                    placeholder="Tell me about your project, role, or idea..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        const err = validateField("message", e.target.value);
                        setErrors((prev) => ({ ...prev, message: err }));
                      }
                    }}
                    onBlur={(e) => handleBlur("message", e.target.value)}
                    aria-describedby={errors.message ? `${msgId}-err` : undefined}
                    className={`portfolio-input mt-2 w-full rounded-xl px-4 py-3 text-base sm:text-sm ${
                      errors.message ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {errors.message && (
                    <p
                      id={`${msgId}-err`}
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-error)]"
                    >
                      <WarningCircle size={14} weight="fill" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {serverError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-[var(--text-error)]"
                  >
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f5a54a] px-6 py-3.5 text-sm font-semibold text-[#05070f] shadow-[0_0_24px_rgba(245,165,74,0.32)] transition-all hover:bg-[#ffba69] disabled:opacity-60 active:scale-[0.98]"
                >
                  <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 rounded-2xl desk-glass px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p className="font-mono text-sm font-medium text-[var(--text-main)]">
            Code. Secure. Build. Repeat. 🚀
          </p>
          <div className="flex items-center gap-4">
            <span>© 2026 {SITE_META.author}</span>
            <button
              type="button"
              onClick={onToggleLowEnd}
              className="rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:border-[#f5a54a]/50 hover:text-[var(--text-main)]"
            >
              {lowEndMode ? "Enable 3D Desk" : "Switch to Lite 2D"}
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
