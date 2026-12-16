"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle, LockKey, LockKeyOpen, X } from "@phosphor-icons/react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { GlassCard } from "@/components/ui/GlassCard";

interface WorkSectionProps {
  reducedMotion: boolean;
  vaultUnlocked: boolean;
  onOpenPadlock: () => void;
}

const FLOW_STEPS: Array<{ key: keyof ProjectItem["stages"]; label: string }> = [
  { key: "idea", label: "Idea" },
  { key: "design", label: "Design" },
  { key: "build", label: "Build" },
  { key: "deploy", label: "Deploy" },
];

function ProjectFlowDiagram({ accent }: { accent: "amber" | "blue" }) {
  const strokeColor = accent === "amber" ? "#f5a54a" : "#4c8bf5";

  return (
    <div className="mt-5 rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] px-3 py-2.5">
      <div className="flex items-center justify-between gap-1">
        {FLOW_STEPS.map((step, idx) => (
          <div key={step.key} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: strokeColor,
                  boxShadow: `0 0 10px ${strokeColor}`,
                }}
              />
              <span className="font-mono text-[11px] font-medium text-[var(--text-main)]">
                {step.label}
              </span>
            </div>

            {idx < FLOW_STEPS.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 60 8"
                className="mx-1 h-2 flex-1 min-w-[8px]"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="4"
                  x2="60"
                  y2="4"
                  stroke="rgba(128, 140, 165, 0.25)"
                  strokeWidth="1.5"
                />
                <line
                  x1="0"
                  y1="4"
                  x2="60"
                  y2="4"
                  stroke={strokeColor}
                  strokeWidth="1.75"
                  className="flow-dash"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  className,
  reducedMotion,
  isLocked,
  onSelect,
  onOpenPadlock,
}: {
  project: ProjectItem;
  className: string;
  reducedMotion: boolean;
  isLocked: boolean;
  onSelect: (project: ProjectItem) => void;
  onOpenPadlock: () => void;
}) {
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = (y / rect.height - 0.5) * -7;
    const ry = (x / rect.width - 0.5) * 8;

    cardRef.current.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty("--mx", `${x.toFixed(1)}px`);
    cardRef.current.style.setProperty("--my", `${y.toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--rx", "0deg");
    cardRef.current.style.setProperty("--ry", "0deg");
  };

  const glowColor =
    project.accent === "amber" ? "rgba(245, 165, 74, 0.24)" : "rgba(76, 139, 245, 0.24)";

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--rx": "0deg",
          "--ry": "0deg",
          "--mx": "50%",
          "--my": "50%",
          transform: reducedMotion
            ? undefined
            : "perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry))",
        } as React.CSSProperties
      }
      className={`group relative overflow-hidden rounded-2xl desk-glass p-6 sm:p-7 transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Dynamic cursor-tracked glowing border spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(380px circle at var(--mx) var(--my), ${glowColor}, transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.18em] font-semibold ${
                project.accent === "amber"
                  ? "text-[var(--accent-amber-ink)]"
                  : "text-[var(--accent-blue)]"
              }`}
            >
              {project.monoLabel}
            </span>
          </div>

          <h3 className="mt-3 text-2xl sm:text-[1.65rem] font-bold tracking-tight text-[var(--text-main)] flex items-center gap-2.5">
            <span>{project.title}</span>
            {project.locked && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                  isLocked
                    ? "bg-[#f5a54a]/18 text-[var(--accent-amber-ink)] border border-[#f5a54a]/45"
                    : "bg-emerald-500/15 text-[var(--status-green)] border border-emerald-500/35"
                }`}
              >
                {isLocked ? (
                  <>
                    <LockKey size={12} weight="fill" aria-hidden="true" />
                    <span>Locked</span>
                  </>
                ) : (
                  <>
                    <LockKeyOpen size={12} weight="fill" aria-hidden="true" />
                    <span>Unlocked</span>
                  </>
                )}
              </span>
            )}
          </h3>

          {isLocked ? (
            <div className="mt-3 rounded-xl border border-dashed border-[#f5a54a]/50 bg-[var(--surface-card-inner)] p-4">
              <p className="text-sm text-[var(--text-muted)]">
                Hardened Security &amp; Padlock Vault inside papun-00/nihar-portfolio. Enter the
                4-digit PIN (hint hidden on the sticky note &amp; terminal) to unlock.
              </p>
            </div>
          ) : (
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
              {project.description}
            </p>
          )}

          {/* Animated Idea -> Design -> Build -> Deploy flow diagram */}
          <ProjectFlowDiagram accent={project.accent} />

          {/* Tech tags */}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-3 py-1 font-mono text-[11px] text-[var(--text-main)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--surface-glass-border)] flex flex-wrap items-center justify-between gap-3">
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--text-muted)]">
            {isLocked ? "Enter 4-digit PIN to inspect" : project.summary}
          </span>
          {isLocked ? (
            <button
              type="button"
              onClick={onOpenPadlock}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-[#f5a54a] px-4 py-2 text-xs font-semibold text-[#05070f] transition-all hover:bg-[#ffba69] active:scale-[0.98]"
            >
              <LockKey size={14} weight="bold" aria-hidden="true" />
              <span>Unlock Case Study</span>
            </button>
          ) : (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {project.liveUrl &&
                (project.liveUrl.startsWith("#") ? (
                  <a
                    href={project.liveUrl}
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/12 px-3 py-2 font-mono text-[11px] font-semibold text-[var(--status-green)] transition-colors hover:border-emerald-500 hover:bg-emerald-500/20"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/12 px-3 py-2 font-mono text-[11px] font-semibold text-[var(--status-green)] transition-colors hover:border-emerald-500 hover:bg-emerald-500/20"
                  >
                    <span>Live</span>
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                ))}
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-3 py-2 font-mono text-[11px] font-medium text-[var(--text-main)] transition-colors hover:border-[#4c8bf5] hover:text-[var(--accent-blue)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-[#f5a54a]/55 bg-[#f5a54a]/15 px-4 py-2 text-xs font-semibold text-[var(--accent-amber-ink)] transition-all hover:bg-[#f5a54a] hover:text-[#05070f] active:scale-[0.98]"
              >
                <span>{project.linkLabel}</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function WorkSection({
  reducedMotion,
  vaultUnlocked,
  onOpenPadlock,
}: WorkSectionProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  const colSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-6",
    "lg:col-span-6",
    "lg:col-span-12",
  ];

  return (
    <section id="work" className="pointer-events-none relative z-10 pt-24 pb-20 sm:pt-32 sm:pb-28">
      {/* Camera Stop 1 Monitor Zoom-In Lead Zone */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="min-h-[38dvh] flex flex-col justify-end pb-12">
          <GlassCard className="pointer-events-auto reveal-blur max-w-2xl p-6 sm:p-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-amber-ink)]">
              SELECTED WORK · THIS REPOSITORY
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Projects I built end to end.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[var(--text-muted)]">
              Interactive systems &amp; architecture engineered inside this portfolio
              (papun-00/nihar-portfolio).
            </p>
          </GlassCard>
        </div>

        {/* 5 Case Study Cards */}
        <div
          id="projects"
          className="pointer-events-auto scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              className={`reveal-blur ${colSpans[idx] ?? "lg:col-span-6"}`}
              reducedMotion={reducedMotion}
              isLocked={Boolean(project.locked && !vaultUnlocked)}
              onSelect={setSelected}
              onOpenPadlock={onOpenPadlock}
            />
          ))}
        </div>
      </div>

      {/* Native Accessible Case Study Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          setSelected(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
        className="m-auto w-[min(92vw,44rem)] rounded-2xl border border-[var(--surface-glass-border)] bg-[var(--bg-elevated)] p-0 text-[var(--text-main)] shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-md"
      >
        {selected && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--surface-glass-border)] pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-amber-ink)]">
                  {selected.monoLabel}
                </p>
                <h3
                  id={titleId}
                  className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-main)]"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] text-[var(--text-main)] hover:border-[#f5a54a] hover:text-[var(--accent-amber-ink)]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
              {selected.summary}
            </p>

            {/* 4-Stage Pipeline Detail */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FLOW_STEPS.map((st) => (
                <div
                  key={st.key}
                  className="rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] p-3.5"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-amber-ink)]">
                    {st.label}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-main)]">
                    {selected.stages[st.key]}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5">
              {selected.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-main)]/90"
                >
                  <CheckCircle
                    size={18}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-[var(--accent-amber-ink)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--surface-glass-border)] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/45 bg-emerald-500/12 px-4 py-2 text-xs font-semibold text-[var(--status-green)] transition-colors hover:border-emerald-500"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                )}
                {selected.href && (
                  <a
                    href={selected.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-tag)] px-4 py-2 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[#4c8bf5] hover:text-[var(--accent-blue)]"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-[#f5a54a] px-5 py-2 text-xs font-semibold text-[#05070f] hover:bg-[#ffba69]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
