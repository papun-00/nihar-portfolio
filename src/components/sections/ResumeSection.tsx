"use client";

import { DownloadSimple, FilePdf } from "@phosphor-icons/react";
import { SITE_META } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { EDUCATION_SUMMARY, SKILL_GROUPS } from "@/data/skills";

export default function ResumeSection() {
  const resumeHref = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${SITE_META.resumePath}`;

  return (
    <section id="resume" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-blur overflow-hidden rounded-2xl border border-[#f5a54a]/45 bg-[var(--bg-elevated)] shadow-[0_24px_80px_var(--surface-glass-shadow)] backdrop-blur-xl transition-colors duration-500">
          {/* PDF Viewer Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <FilePdf
                size={22}
                weight="duotone"
                className="text-[var(--accent-amber-ink)]"
                aria-hidden="true"
              />
              <h2 className="font-mono text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                {SITE_META.resumeFileName}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline rounded-md border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                Page 1 / 1
              </span>
              <a
                href={resumeHref}
                download="Nihar-Ranjan-Mohapatra-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5a54a] px-4 py-2 text-xs font-semibold text-[#05070f] shadow-[0_0_24px_rgba(245,165,74,0.35)] transition-colors hover:bg-[#ffba69] active:scale-[0.98]"
              >
                <DownloadSimple size={15} weight="bold" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Glowing Paper Sheet Preview */}
          <div className="bg-[var(--surface-card-inner)] p-4 sm:p-8 lg:p-10">
            <article className="mx-auto max-w-3xl rounded-xl border border-[#e8dec9] bg-[#f8f5ee] text-[#1b1815] shadow-[0_22px_70px_rgba(0,0,0,0.65)] overflow-hidden">
              <div className="border-b-4 border-[#f5a54a] bg-[#080d1a] px-6 py-6 sm:px-8 sm:py-7 text-[#eef0f5]">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {SITE_META.author}
                </h3>
                <p className="mt-1 font-mono text-xs sm:text-sm text-[#f5a54a]">
                  Full Stack Developer · B.Tech CSE ({EDUCATION_SUMMARY.cgpa})
                </p>
                <p className="mt-2.5 font-mono text-[11px] text-[#9aa5ba]">
                  {SITE_META.location} · {SITE_META.email} · github.com/papun-00
                </p>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#9c5a14]">
                    Education
                  </h4>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2 border-t border-[#e0d6c2] pt-3">
                    <div>
                      <p className="text-sm font-bold text-[#1b1815]">
                        {EDUCATION_SUMMARY.headline}
                      </p>
                      <p className="text-xs text-[#4b433a]">{EDUCATION_SUMMARY.college}</p>
                      <p className="text-xs font-mono text-[#7e4a12]">{EDUCATION_SUMMARY.cgpa}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1b1815]">Diploma in Engineering</p>
                      <p className="text-xs text-[#4b433a]">BIT Polytechnic</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#9c5a14]">
                    Technical Stack &amp; Focus
                  </h4>
                  <div className="mt-2.5 grid gap-2.5 border-t border-[#e0d6c2] pt-3 sm:grid-cols-2">
                    {SKILL_GROUPS.map((grp) => (
                      <div key={grp.category}>
                        <p className="font-mono text-[11px] font-bold text-[#1b1815]">
                          {grp.category}
                        </p>
                        <p className="text-xs leading-relaxed text-[#4b433a]">
                          {grp.items.join(", ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#9c5a14]">
                    Selected Projects
                  </h4>
                  <ul className="mt-2.5 space-y-2 border-t border-[#e0d6c2] pt-3">
                    {PROJECTS.map((p) => (
                      <li key={p.id} className="text-xs leading-relaxed text-[#383129]">
                        <span className="font-bold text-[#1b1815]">{p.title}:</span> {p.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
