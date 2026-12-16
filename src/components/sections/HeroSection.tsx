"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, FileText } from "@phosphor-icons/react";
import { HERO_CODE_LINES, PROJECT_BUILD_STACK } from "@/data/profile";

interface HeroSectionProps {
  onNavigate: (targetId: string) => void;
  onOpenTerminal: () => void;
  onOpenCloud: () => void;
  onOpenQuantum: () => void;
  onOpenOdisha: () => void;
  onToggleRadio: () => void;
  radioPlaying: boolean;
}

export default function HeroSection({
  onNavigate,
  onOpenTerminal,
  onOpenCloud,
  onOpenQuantum,
  onOpenOdisha,
  onToggleRadio,
  radioPlaying,
}: HeroSectionProps) {
  const [istTime, setIstTime] = useState<string>("--:-- -- IST");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const update = () => {
      setIstTime(`${formatter.format(new Date())} IST`);
    };
    update();
    const timer = setInterval(update, 15_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="pointer-events-none relative flex min-h-[100dvh] w-full items-center pt-24 pb-16 lg:pb-20"
    >
      {/* Left atmospheric scrim so Hero copy remains crisp over the 3D desk */}
      <div
        aria-hidden="true"
        style={{ background: "var(--scrim-hero)" }}
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[58%] transition-all duration-500"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto max-w-[33rem]">
          {/* Status Pill */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3.5 py-1.5 font-mono text-[11px] sm:text-xs text-[var(--text-main)] backdrop-blur-md shadow-sm">
            <span className="inline-flex items-center gap-1.5 text-[var(--status-green)] font-semibold">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--status-green)] shadow-[0_0_8px_currentColor]"
              />
              <span>Open to work</span>
            </span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <span className="text-[var(--text-main)]">Bhubaneswar, India</span>
            <span aria-hidden="true" className="text-[var(--text-muted)]">
              ·
            </span>
            <time
              className="tabular-nums text-[var(--accent-amber-ink)] font-semibold"
              suppressHydrationWarning
            >
              {istTime}
            </time>
          </div>

          {/* Primary Headline */}
          <h1 className="mt-5 text-5xl sm:text-6xl lg:text-[4.1rem] font-bold tracking-[-0.035em] leading-[1.03] text-[var(--text-main)]">
            Hi, I&apos;m Nihar.
          </h1>

          {/* Languages & Core Project Data */}
          <p className="mt-3 text-base sm:text-lg font-medium leading-snug text-[var(--text-main)]/90">
            Full Stack Developer crafting interactive 3D web experiences with TypeScript,
            JavaScript, HTML5, CSS3, Next.js 16, React 19, Three.js, Tailwind CSS v4, and GSAP.
          </p>

          <dl className="mt-4 grid gap-1.5 rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3.5 py-3 text-xs backdrop-blur-md">
            {PROJECT_BUILD_STACK.map((row) => (
              <div key={row.label} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-2">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-amber-ink)]">
                  {row.label}
                </dt>
                <dd className="leading-snug text-[var(--text-main)]/90">{row.value}</dd>
              </div>
            ))}
          </dl>

          {/* Short Bio */}
          <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
            B.Tech CSE student at Gandhi Engineering College building accessible interfaces,
            hardened APIs, and interactive WebGL workspaces from concept to CI-verified deployment.
          </p>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate("work")}
              className="inline-flex items-center gap-2 rounded-full bg-[#f5a54a] px-6 py-3 text-sm font-semibold text-[#05070f] shadow-[0_6px_26px_rgba(245,165,74,0.34)] transition-all hover:bg-[#ffba69] active:scale-[0.98]"
            >
              <span>See my work</span>
              <ArrowDownRight size={17} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("resume")}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-6 py-3 text-sm font-semibold text-[var(--text-main)] backdrop-blur-md transition-all hover:border-[#f5a54a]/70 hover:text-[var(--accent-amber-ink)] active:scale-[0.98]"
            >
              <FileText size={17} weight="duotone" aria-hidden="true" />
              <span>Open my résumé</span>
            </button>
          </div>

          {/* Keyboard-accessible shortcuts for every clickable 3D desk prop */}
          <div
            className="mt-6 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Interactive 3D desk props"
          >
            <button
              type="button"
              onClick={onOpenTerminal}
              className="min-h-[32px] rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:border-[#4c8bf5] hover:text-[var(--text-main)]"
            >
              &gt;_ Terminal
            </button>
            <button
              type="button"
              onClick={onOpenCloud}
              className="min-h-[32px] rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:border-[#38bdf8] hover:text-[var(--text-main)]"
            >
              Server &amp; Docker
            </button>
            <button
              type="button"
              onClick={onOpenQuantum}
              className="min-h-[32px] rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:border-[#38e8ff] hover:text-[var(--text-main)]"
            >
              Bloch Qubit
            </button>
            <button
              type="button"
              onClick={onOpenOdisha}
              className="min-h-[32px] rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:border-[#f5a54a] hover:text-[var(--text-main)]"
            >
              Konark Clock
            </button>
            <button
              type="button"
              onClick={onToggleRadio}
              aria-pressed={radioPlaying}
              className={`min-h-[32px] rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                radioPlaying
                  ? "border-[#f5a54a] bg-[#f5a54a] text-[#05070f] font-semibold"
                  : "border-[var(--surface-glass-border)] bg-[var(--surface-pill)] text-[var(--text-muted)] hover:border-[#f5a54a] hover:text-[var(--text-main)]"
              }`}
            >
              {radioPlaying ? "Lo-Fi: On" : "Lo-Fi Radio"}
            </button>
          </div>

          {/* Compact mobile-only VS Code snippet card so mobile readers see nihar.ts clearly */}
          <div className="mt-8 rounded-2xl border border-white/12 bg-[#080d1a]/92 p-4 backdrop-blur-md lg:hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ef6461]" />
                <span className="h-2 w-2 rounded-full bg-[#f5a54a]" />
                <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
                <span className="ml-2 font-mono text-xs text-[#eef0f5]">nihar.ts</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#4c8bf5]">
                TypeScript
              </span>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#9aa5ba]">
              <code>{HERO_CODE_LINES.join("\n")}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
