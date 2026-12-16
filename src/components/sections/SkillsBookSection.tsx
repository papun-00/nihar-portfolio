"use client";

import { useState } from "react";
import { BookOpen, GraduationCap } from "@phosphor-icons/react";
import { EDUCATION_SUMMARY, SKILL_GROUPS } from "@/data/skills";
import { GlassCard } from "@/components/ui/GlassCard";

interface SkillsBookSectionProps {
  bookOpenedManually: boolean;
  onToggleBook: () => void;
}

export default function SkillsBookSection({
  bookOpenedManually,
  onToggleBook,
}: SkillsBookSectionProps) {
  const [showCoverPreview, setShowCoverPreview] = useState(false);

  const handleFlipToggle = () => {
    setShowCoverPreview((prev) => !prev);
    onToggleBook();
  };

  return (
    <section id="skills" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Scroll lead space for 3D maroon hardcover slide-in & page-flip */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <GlassCard className="reveal-blur max-w-xl p-5 sm:p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-amber-ink)]">
              CHAPTER · NIHAR · SKILLS · THE TOOLBOX
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
              Inside the toolbox.
            </h2>
          </GlassCard>

          <button
            type="button"
            onClick={handleFlipToggle}
            aria-pressed={bookOpenedManually}
            className="inline-flex items-center gap-2 rounded-full border border-[#e0b354]/45 bg-[#460b18]/85 px-4 py-2 font-mono text-xs text-[#f4d38a] backdrop-blur-md transition-colors hover:border-[#f5a54a] hover:bg-[#5c1122]"
          >
            <BookOpen size={15} weight="duotone" aria-hidden="true" />
            <span>{showCoverPreview ? "Open Two-Page Spread" : "Inspect Hardcover"}</span>
          </button>
        </div>

        {/* Either Maroon Gold-Bordered Cover OR Warm Paper Two-Page Book Spread */}
        {showCoverPreview ? (
          <div className="reveal-blur mx-auto max-w-md rounded-2xl border-2 border-[#e0b354]/70 bg-gradient-to-br from-[#5c1122] via-[#460b18] to-[#2d0710] p-8 sm:p-10 text-center shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
            <div className="rounded-xl border border-[#e0b354]/55 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e0b354]">
                CHAPTER · Nihar
              </p>
              <h3 className="mt-5 text-4xl font-bold tracking-tight text-[#f4d38a]">Skills</h3>
              <div className="mx-auto my-4 h-0.5 w-20 bg-[#e0b354]/75" />
              <p className="font-mono text-base text-[#e9c576]">The toolbox</p>
              <p className="mt-10 font-mono text-[11px] tracking-[0.16em] text-[#e0b354]/75">
                FULL STACK · CLOUD · AI · SECURITY
              </p>
            </div>
          </div>
        ) : (
          <div className="reveal-blur rounded-2xl border-4 border-[#4f1020] bg-[#360913] p-2 sm:p-3 shadow-[0_32px_90px_rgba(0,0,0,0.72)]">
            <div className="relative grid grid-cols-1 overflow-hidden rounded-xl border border-[#d4a54a]/50 lg:grid-cols-2">
              {/* Binding Gutter Shadow on Desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-10 bg-gradient-to-r from-transparent via-[#2b1d12]/20 to-transparent"
              />

              {/* LEFT PAGE: Skills & Currently Exploring */}
              <div className="book-paper p-6 sm:p-9 lg:border-r lg:border-[#c8b28d]">
                <div className="flex items-center justify-between border-b border-[#c8b28d] pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6d182b]">
                    Left Page · Skills
                  </span>
                  <span className="font-mono text-[11px] text-[#6d5f4f]">p. 01</span>
                </div>

                <div className="mt-6 space-y-5">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.category}>
                      <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#6d182b]">
                        {group.category}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#cbb794] bg-[#ebe0cb]/85 px-2.5 py-1 text-xs sm:text-[13px] font-medium text-[#1f1916]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT PAGE: Education Summary & Mini Timeline */}
              <div className="book-paper border-t border-[#c8b28d] p-6 sm:p-9 lg:border-t-0">
                <div className="flex items-center justify-between border-b border-[#c8b28d] pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6d182b]">
                    Right Page · Education &amp; Timeline
                  </span>
                  <span className="font-mono text-[11px] text-[#6d5f4f]">p. 02</span>
                </div>

                <div className="mt-6 rounded-xl border border-[#cbb794] bg-[#ece2cf]/75 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 text-[#6d182b]">
                      <GraduationCap size={20} weight="duotone" aria-hidden="true" />
                      <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#1f1916]">
                        {EDUCATION_SUMMARY.headline}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#6d182b] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#f4ecdc]">
                      {EDUCATION_SUMMARY.cgpa}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#6d182b]">
                    {EDUCATION_SUMMARY.college}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-medium text-[#7e5316]">
                    {EDUCATION_SUMMARY.diploma}
                  </p>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#3a3128]">
                    {EDUCATION_SUMMARY.overview}
                  </p>
                </div>

                {/* Mini Timeline */}
                <div className="mt-6">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#6d182b]">
                    Mini Timeline
                  </h4>
                  <ol className="mt-4 space-y-4 border-l-2 border-[#6d182b]/30 pl-4">
                    {EDUCATION_SUMMARY.miniTimeline.map((entry) => (
                      <li key={entry.label} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#f4ecdc] bg-[#6d182b]"
                        />
                        <p className="text-sm font-bold text-[#1f1916]">{entry.label}</p>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#463b30]">
                          {entry.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
