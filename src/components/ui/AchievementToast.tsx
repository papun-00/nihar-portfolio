"use client";

import { useEffect, useRef } from "react";
import { Trophy, X } from "@phosphor-icons/react";
import { ACHIEVEMENTS, type AchievementDef } from "@/data/profile";

export interface AchievementToastItem {
  uid: number;
  achievement: AchievementDef;
}

/**
 * Floating toast stack announcing newly unlocked achievements.
 */
export function AchievementToastList({
  toasts,
  onDismiss,
}: {
  toasts: AchievementToastItem[];
  onDismiss?: (uid: number) => void;
}) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-3 left-3 right-20 z-[95] flex max-w-xs flex-col gap-2 sm:right-auto sm:bottom-6 sm:left-6"
    >
      {toasts.map((toast) => (
        <div
          key={toast.uid}
          role="status"
          className="pointer-events-auto flex items-start gap-2.5 rounded-2xl border border-[#f5a54a]/50 bg-[#080d1b]/94 px-3 py-2.5 text-[#eef0f5] shadow-[0_14px_45px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-3"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#f5a54a]/20 text-[#f5a54a] sm:h-8 sm:w-8">
            <Trophy size={16} weight="fill" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f5a54a]">
              Achievement Unlocked
            </p>
            <p className="text-xs sm:text-sm font-bold text-[#eef0f5]">{toast.achievement.title}</p>
            <p className="text-[11px] sm:text-xs text-[#9aa5ba]">{toast.achievement.description}</p>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={() => onDismiss(toast.uid)}
              aria-label="Dismiss achievement notification"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#9aa5ba] transition-colors hover:bg-white/10 hover:text-[#eef0f5]"
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

interface AchievementsModalProps {
  open: boolean;
  unlockedIds: string[];
  onClose: () => void;
  onReset: () => void;
}

/**
 * Interactive achievements checklist dialog showing earned and remaining desk milestones.
 */
export function AchievementsModal({ open, unlockedIds, onClose, onReset }: AchievementsModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio achievements"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#02050e]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-[var(--surface-glass-border)] bg-[var(--bg-elevated)] p-6 text-[var(--text-main)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--surface-glass-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <Trophy
              size={22}
              weight="duotone"
              className="text-[var(--accent-amber-ink)]"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-bold tracking-tight">Achievements</h3>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {unlockedIds.length} of {ACHIEVEMENTS.length} unlocked
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close achievements"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-glass-border)] hover:border-[#f5a54a]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-4 max-h-[55vh] space-y-2.5 overflow-y-auto pr-1">
          {ACHIEVEMENTS.map((ach) => {
            const earned = unlockedIds.includes(ach.id);
            return (
              <li
                key={ach.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  earned
                    ? "border-[#f5a54a]/45 bg-[#f5a54a]/10"
                    : "border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] opacity-65"
                }`}
              >
                <Trophy
                  size={18}
                  weight={earned ? "fill" : "regular"}
                  className={
                    earned
                      ? "mt-0.5 text-[var(--accent-amber-ink)]"
                      : "mt-0.5 text-[var(--text-muted)]"
                  }
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold">{ach.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">{ach.description}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--surface-glass-border)] pt-4">
          <button
            type="button"
            onClick={onReset}
            className="min-h-[36px] px-2 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            Reset progress
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#f5a54a] px-5 py-2 text-xs font-semibold text-[#05070f] hover:bg-[#ffba69]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
