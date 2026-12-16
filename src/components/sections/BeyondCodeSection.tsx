"use client";

import { Backpack, Compass, Mountains, Pause, Play, Radio } from "@phosphor-icons/react";
import { BEYOND_CODE_ITEMS } from "@/data/journey";

interface BeyondCodeSectionProps {
  radioPlaying: boolean;
  onToggleRadio: () => void;
}

export default function BeyondCodeSection({ radioPlaying, onToggleRadio }: BeyondCodeSectionProps) {
  const iconFor = (id: string) => {
    if (id === "backpack") return <Backpack size={26} weight="duotone" aria-hidden="true" />;
    if (id === "compass") return <Compass size={26} weight="duotone" aria-hidden="true" />;
    return <Mountains size={26} weight="duotone" aria-hidden="true" />;
  };

  return (
    <section id="beyond" className="pointer-events-none relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto flex flex-wrap items-end justify-between gap-4">
          <div className="reveal-blur max-w-xl rounded-2xl desk-glass p-6 sm:p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-amber-ink)]">
              OUTSIDE THE IDE
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Beyond code.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--text-muted)]">
              The desk props tell the rest of the story — trails, late-night lo-fi beats, and
              curiosity for how things work.
            </p>
          </div>

          {/* Interactive Tabletop Lo-Fi Radio Control */}
          <button
            type="button"
            onClick={onToggleRadio}
            aria-pressed={radioPlaying}
            className={`reveal-blur inline-flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all active:scale-[0.98] ${
              radioPlaying
                ? "border-[#f5a54a] bg-[#f5a54a] text-[#05070f] shadow-[0_0_28px_rgba(245,165,74,0.38)]"
                : "desk-glass text-[var(--text-main)] hover:border-[#f5a54a]/60"
            }`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/15">
              {radioPlaying ? (
                <Pause size={18} weight="fill" aria-hidden="true" />
              ) : (
                <Play size={18} weight="fill" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold">
                <Radio size={14} weight="duotone" aria-hidden="true" />
                <span>Lo-Fi Desk Radio</span>
              </p>
              <p className="text-xs opacity-85">
                {radioPlaying
                  ? "Playing warm Rhodes synth · Click to pause"
                  : "Off by default · Click to play"}
              </p>
            </div>
          </button>
        </div>

        {/* Backpack, Compass, Mountain Poster Trio */}
        <div className="pointer-events-auto mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BEYOND_CODE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="reveal-blur group relative overflow-hidden rounded-2xl desk-glass p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {item.id === "mountains" && (
                <div
                  aria-hidden="true"
                  className="mb-5 h-32 w-full overflow-hidden rounded-xl border border-white/12 bg-gradient-to-b from-[#0b152b] via-[#192d52] to-[#09101f] relative"
                >
                  <div className="absolute left-1/2 top-5 h-10 w-10 -translate-x-1/2 rounded-full bg-[#f5a54a] shadow-[0_0_30px_rgba(245,165,74,0.65)]" />
                  <svg
                    viewBox="0 0 320 120"
                    className="absolute inset-x-0 bottom-0 h-24 w-full"
                    preserveAspectRatio="none"
                  >
                    <polygon points="0,120 75,34 155,95 235,24 320,90 320,120" fill="#1e355e" />
                    <polygon points="0,120 110,48 205,102 275,54 320,120" fill="#09101f" />
                  </svg>
                </div>
              )}

              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#f5a54a]/40 bg-[#f5a54a]/14 text-[var(--accent-amber-ink)]">
                  {iconFor(item.id)}
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-blue)]">
                    {item.subtitle}
                  </p>
                  <h3 className="text-lg font-bold text-[var(--text-main)]">{item.title}</h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
