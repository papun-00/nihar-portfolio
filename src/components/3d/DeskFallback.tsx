"use client";

import { HERO_CODE_LINES } from "@/data/profile";
import type { LightingPhase } from "./scene-state";

interface DeskFallbackProps {
  lightsOff: boolean;
  lightingPhase: LightingPhase;
}

/**
 * Lightweight zero-WebGL fallback for low-end GPUs, constrained devices, or Lite mode.
 * Mirrors the room lighting phase (day / evening / night) and light switch state.
 */
export default function DeskFallback({ lightsOff, lightingPhase }: DeskFallbackProps) {
  const isDay = !lightsOff && lightingPhase === "day";
  const isEvening = !lightsOff && lightingPhase === "evening";

  return (
    <div
      className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${
        isDay ? "bg-[#edf2fa]" : isEvening ? "bg-[#0d1122]" : "bg-[#05070f]"
      }`}
      aria-hidden="true"
    >
      {/* Warm desk lamp bloom (dims in dark mode, warm sunlight halo in light mode) */}
      <div
        className={`absolute -top-24 left-[12%] h-[540px] w-[540px] rounded-full blur-[110px] transition-opacity duration-700 ${
          lightsOff ? "opacity-0" : "opacity-80 lamp-pulse"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(245,165,74,0.34) 0%, rgba(245,165,74,0.08) 48%, transparent 74%)",
        }}
      />

      {/* Cool monitor ambient glow */}
      <div
        className="absolute top-[18%] right-[8%] h-[420px] w-[520px] rounded-full blur-[120px] transition-opacity duration-700"
        style={{
          opacity: lightsOff ? 0.85 : 0.4,
          background:
            "radial-gradient(circle, rgba(76,139,245,0.28) 0%, rgba(56,232,255,0.08) 52%, transparent 76%)",
        }}
      />

      {/* Subtle silhouette of the glowing IDE monitor on desktop right */}
      <div className="hidden lg:block absolute right-[7%] top-[22%] w-[410px] rounded-2xl border border-black/15 bg-[#080d1a]/92 p-5 shadow-2xl">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ef6461]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f5a54a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
          <span className="ml-2 font-mono text-xs text-[#eef0f5]/80">nihar.ts</span>
        </div>
        <pre className="mt-3 font-mono text-[11.5px] leading-5 text-[#9aa5ba] overflow-hidden">
          {HERO_CODE_LINES.join("\n")}
        </pre>
      </div>
    </div>
  );
}
