"use client";

import { useEffect, useRef } from "react";
import { Cloud, GitBranch, Package, X } from "@phosphor-icons/react";
import { CLOUD_DEVOPS_STACK } from "@/data/projects";
import { ActionButton } from "@/components/ui/Button";

interface CloudDevOpsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CloudDevOpsModal({ open, onClose }: CloudDevOpsModalProps) {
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
      aria-label="Cloud and DevOps stack"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#02050e]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-[#38bdf8]/35 bg-[var(--bg-elevated)] p-6 sm:p-8 text-[var(--text-main)] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--surface-glass-border)] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2496ed]/15 text-[#38bdf8]">
              <Cloud size={24} weight="duotone" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-blue)]">
                SERVER RACK · DOCKER WHALE
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">Cloud &amp; DevOps</h3>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Cloud and DevOps panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-glass-border)] hover:border-[#38bdf8]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[var(--text-muted)]">
          Version control, reproducible containers, and cloud infrastructure tools I use and
          continue exploring.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {CLOUD_DEVOPS_STACK.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-[var(--text-main)]">
                  {item.name}
                </span>
                {item.name === "Docker" ? (
                  <Package
                    size={16}
                    weight="duotone"
                    className="text-[#38bdf8]"
                    aria-hidden="true"
                  />
                ) : (
                  <GitBranch
                    size={16}
                    weight="duotone"
                    className="text-[var(--accent-amber-ink)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--accent-blue)]">{item.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-[var(--surface-glass-border)] pt-4">
          <ActionButton onClick={onClose} className="px-5 py-2 text-xs">
            Close
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
