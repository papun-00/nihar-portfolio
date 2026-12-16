"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, Palette, X } from "@phosphor-icons/react";
import { ActionButton } from "@/components/ui/Button";

interface OdishaHeritageModalProps {
  kind: "konark" | "pattachitra" | null;
  onClose: () => void;
}

export default function OdishaHeritageModal({ kind, onClose }: OdishaHeritageModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [istClock, setIstClock] = useState("");

  useEffect(() => {
    if (!kind) return;
    closeBtnRef.current?.focus();

    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
      setIstClock(`${formatted} IST`);
    };
    update();
    const timer = setInterval(update, 1000);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [kind, onClose]);

  if (!kind) return null;

  const isKonark = kind === "konark";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isKonark ? "Konark Wheel Clock" : "Pattachitra Art"}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#02050e]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#f5a54a]/45 bg-[var(--bg-elevated)] p-6 text-[var(--text-main)] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--surface-glass-border)] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5a54a]/18 text-[var(--accent-amber-ink)]">
              {isKonark ? (
                <Clock size={22} weight="duotone" aria-hidden="true" />
              ) : (
                <Palette size={22} weight="duotone" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-amber-ink)]">
                ODISHA HERITAGE
              </p>
              <h3 className="text-lg font-bold">
                {isKonark ? "Konark Chakra Wall Clock" : "Pattachitra Wall Scroll"}
              </h3>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Odisha heritage dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-glass-border)] hover:border-[#f5a54a]"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        {isKonark ? (
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-[#f5a54a]/35 bg-[var(--surface-card-inner)] p-4 text-center">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Bhubaneswar · Live Odisha Time
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[var(--accent-amber-ink)]">
                {istClock || "--:-- IST"}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Inspired by the 13th-century stone chariot wheels of the Konark Sun Temple in Odisha,
              historically used as sundials to measure time with precision.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Pattachitra is Odisha&apos;s centuries-old cloth-based scroll painting tradition from
              Raghurajpur and Puri, known for rich vermilion borders, natural mineral pigments, and
              intricate lotus and mythological geometry.
            </p>
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <ActionButton onClick={onClose} className="px-5 py-2 text-xs">
            Close
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
