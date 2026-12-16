"use client";

import { useEffect, useRef, useState } from "react";
import { Atom, X } from "@phosphor-icons/react";
import { QUANTUM_TOPICS } from "@/data/projects";
import { ActionButton } from "@/components/ui/Button";

interface QuantumModalProps {
  open: boolean;
  onClose: () => void;
}

export default function QuantumModal({ open, onClose }: QuantumModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [thetaDeg, setThetaDeg] = useState(52);
  const [phiDeg, setPhiDeg] = useState(35);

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

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const phiRad = (phiDeg * Math.PI) / 180;
  const prob0 = Math.round(Math.pow(Math.cos(thetaRad / 2), 2) * 100);
  const prob1 = 100 - prob0;

  // Project 3D Bloch state vector onto 2D SVG circle
  const vx = Math.sin(thetaRad) * Math.cos(phiRad) * 58;
  const vy = -Math.cos(thetaRad) * 58;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quantum Computing interest card"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#02050e]/82 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-[#38e8ff]/40 bg-[var(--bg-elevated)] p-6 sm:p-8 text-[var(--text-main)] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--surface-glass-border)] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#38e8ff]/15 text-[#38e8ff]">
              <Atom size={24} weight="duotone" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-blue)]">
                BLOCH SPHERE · QUBIT EXPLORATION
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">Quantum Computing</h3>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Quantum Computing card"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-glass-border)] hover:border-[#38e8ff]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 items-center">
          {/* Interactive SVG Qubit Inspector */}
          <div className="sm:col-span-5 flex flex-col items-center rounded-xl border border-[var(--surface-glass-border)] bg-[#061028] p-4 text-[#eef0f5]">
            <svg viewBox="-85 -85 170 170" className="h-36 w-36" aria-hidden="true">
              <circle
                cx="0"
                cy="0"
                r="64"
                fill="rgba(56,232,255,0.06)"
                stroke="#38e8ff"
                strokeWidth="1.5"
              />
              <ellipse
                cx="0"
                cy="0"
                rx="64"
                ry="20"
                fill="none"
                stroke="rgba(76,139,245,0.45)"
                strokeDasharray="4 4"
              />
              <line x1="0" y1="-64" x2="0" y2="64" stroke="rgba(238,240,245,0.22)" />
              <line
                x1="0"
                y1="0"
                x2={vx}
                y2={vy}
                stroke="#f5a54a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx={vx} cy={vy} r="5" fill="#f5a54a" />
              <text
                x="0"
                y="-69"
                textAnchor="middle"
                fill="#4ade80"
                fontSize="11"
                fontFamily="monospace"
              >
                |0⟩
              </text>
              <text
                x="0"
                y="79"
                textAnchor="middle"
                fill="#f5a54a"
                fontSize="11"
                fontFamily="monospace"
              >
                |1⟩
              </text>
            </svg>

            <div className="mt-3 w-full space-y-2 text-[11px] font-mono">
              <label className="flex items-center justify-between gap-2">
                <span>θ = {thetaDeg}°</span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={thetaDeg}
                  onChange={(e) => setThetaDeg(Number(e.target.value))}
                  aria-label="Qubit polar angle theta"
                  className="w-28 accent-[#f5a54a]"
                />
              </label>
              <label className="flex items-center justify-between gap-2">
                <span>φ = {phiDeg}°</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={phiDeg}
                  onChange={(e) => setPhiDeg(Number(e.target.value))}
                  aria-label="Qubit azimuth angle phi"
                  className="w-28 accent-[#38e8ff]"
                />
              </label>
              <p className="pt-1 text-center text-[#38e8ff]">
                P(|0⟩) {prob0}% · P(|1⟩) {prob1}%
              </p>
            </div>
          </div>

          <div className="sm:col-span-7 space-y-3">
            {QUANTUM_TOPICS.map((topic) => (
              <div
                key={topic.label}
                className="rounded-xl border border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] p-3.5"
              >
                <p className="font-mono text-xs font-bold text-[var(--accent-amber-ink)]">
                  {topic.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {topic.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--surface-glass-border)] pt-4">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Tip: You can also drag the 3D Bloch sphere directly on the desk.
          </span>
          <ActionButton onClick={onClose} className="px-5 py-2 text-xs">
            Close
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
