"use client";

import { useEffect, useRef, useState } from "react";
import { CaretDown, CaretUp, LockKey, LockKeyOpen, X } from "@phosphor-icons/react";
import { stepPadlockDigit, verifyPadlockCode } from "@/lib/padlock";

interface PadlockModalProps {
  open: boolean;
  onClose: () => void;
  onUnlocked: () => void;
}

export default function PadlockModal({ open, onClose, onUnlocked }: PadlockModalProps) {
  const [digits, setDigits] = useState([0, 0, 0, 0]);
  const [errorMsg, setErrorMsg] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const firstBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    firstBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const stepDigit = (idx: number, delta: number) => {
    setErrorMsg("");
    setDigits((prev) => prev.map((d, i) => (i === idx ? stepPadlockDigit(d, delta) : d)));
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyPadlockCode(digits)) {
      setErrorMsg("");
      setJustUnlocked(true);
      setTimeout(() => {
        onUnlocked();
        onClose();
      }, 650);
    } else {
      setErrorMsg("Incorrect PIN. Check the yellow sticky note or run `sudo` in the terminal.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Protected case study 4-digit padlock puzzle"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#02050e]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#f5a54a]/45 bg-[var(--bg-elevated)] p-6 sm:p-7 text-[var(--text-main)] shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--surface-glass-border)] pb-4">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                justUnlocked
                  ? "bg-emerald-500/20 text-[#4ade80]"
                  : "bg-[#f5a54a]/18 text-[var(--accent-amber-ink)]"
              }`}
            >
              {justUnlocked ? (
                <LockKeyOpen size={24} weight="duotone" aria-hidden="true" />
              ) : (
                <LockKey size={24} weight="duotone" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-blue)]">
                04 · LOCKED · SECURITY SHOWCASE
              </p>
              <h3 className="text-lg font-bold">Unlock Protected Case Study</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close padlock puzzle"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--surface-glass-border)] hover:border-[#f5a54a]"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[var(--text-muted)]">
          Enter the 4-digit security code to inspect the locked case study slot.
        </p>

        <form onSubmit={handleCheck} className="mt-5">
          <div className="grid grid-cols-4 gap-3">
            {digits.map((digit, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] p-2"
              >
                <button
                  ref={idx === 0 ? firstBtnRef : undefined}
                  type="button"
                  onClick={() => stepDigit(idx, 1)}
                  aria-label={`Increase digit ${idx + 1}`}
                  className="flex h-8 w-full items-center justify-center rounded-lg hover:bg-[#f5a54a]/20"
                >
                  <CaretUp size={16} weight="bold" aria-hidden="true" />
                </button>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  aria-label={`Digit ${idx + 1}`}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    if (val === "") return;
                    setErrorMsg("");
                    setDigits((prev) =>
                      prev.map((d, i) => (i === idx ? Number(val.slice(-1)) : d))
                    );
                  }}
                  className="my-1 w-full bg-transparent text-center font-mono text-2xl font-bold text-[var(--text-main)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => stepDigit(idx, -1)}
                  aria-label={`Decrease digit ${idx + 1}`}
                  className="flex h-8 w-full items-center justify-center rounded-lg hover:bg-[#f5a54a]/20"
                >
                  <CaretDown size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {errorMsg && (
            <p role="alert" className="mt-3 text-xs text-[var(--text-error)]">
              {errorMsg}
            </p>
          )}

          {justUnlocked && (
            <p className="mt-3 font-mono text-xs font-semibold text-[var(--status-green)]">
              Access granted! Unlocking case study...
            </p>
          )}

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="font-mono text-xs text-[var(--accent-blue)] hover:underline"
            >
              {showHint ? "Hide clue" : "Need a clue?"}
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#f5a54a] px-6 py-2.5 text-xs font-semibold text-[#05070f] hover:bg-[#ffba69]"
            >
              Unlock
            </button>
          </div>

          {showHint && (
            <p className="mt-3 rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] p-3 font-mono text-[11px] text-[var(--text-muted)]">
              Clue: Combine <strong className="text-[var(--text-main)]">0</strong> with Nihar&apos;s
              B.Tech CGPA digits (<strong className="text-[var(--text-main)]">8.02</strong> without
              the decimal point).
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
