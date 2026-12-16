"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Cpu,
  FileText,
  Lightbulb,
  LightbulbFilament,
  List,
  Pause,
  Play,
  Radio,
  Stop,
  SunHorizon,
  Trophy,
  X,
} from "@phosphor-icons/react";
import { ACHIEVEMENTS, NAV_DRAWER_ITEMS } from "@/data/profile";
import type { LightingPhase } from "../3d/scene-state";

interface NavbarAndDrawerProps {
  lightsOff: boolean;
  menuOpen: boolean;
  lightingChoice: "auto" | LightingPhase;
  resolvedPhase: LightingPhase;
  onChangeLighting: (choice: "auto" | LightingPhase) => void;
  onPullCord: () => void;
  onTurnLightsOn: () => void;
  onCloseMenu: () => void;
  onOpenMenu: () => void;
  isTouring: boolean;
  tourLabel: string;
  onToggleTour: () => void;
  onNavigate: (targetId: string) => void;
  lowEndMode: boolean;
  onToggleLowEnd: () => void;
  unlockedCount: number;
  onOpenAchievements: () => void;
  radioPlaying: boolean;
  onToggleRadio: () => void;
  onOpenTerminal: () => void;
  onOpenCloud: () => void;
  onOpenQuantum: () => void;
}

export default function NavbarAndDrawer({
  lightsOff,
  menuOpen,
  lightingChoice,
  resolvedPhase,
  onChangeLighting,
  onPullCord,
  onTurnLightsOn,
  onCloseMenu,
  onOpenMenu,
  isTouring,
  tourLabel,
  onToggleTour,
  onNavigate,
  lowEndMode,
  onToggleLowEnd,
  unlockedCount,
  onOpenAchievements,
  radioPlaying,
  onToggleRadio,
  onOpenTerminal,
  onOpenCloud,
  onOpenQuantum,
}: NavbarAndDrawerProps) {
  const [cordPulled, setCordPulled] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handlePullCord = () => {
    setCordPulled(true);
    onPullCord();
    setTimeout(() => setCordPulled(false), 320);
  };

  useEffect(() => {
    if (!menuOpen) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, onCloseMenu]);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    onCloseMenu();
  };

  return (
    <>
      <header
        style={{ background: "var(--header-scrim)" }}
        className="fixed top-0 inset-x-0 z-[60] h-16 md:h-[72px] transition-colors duration-500"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          {/* Left: Handwritten Signature Logo + Tour Pill */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
              aria-label="Nihar Ranjan Mohapatra Home"
              className="group relative flex items-center py-1 pr-1 sm:pr-2 text-[var(--text-main)] transition-colors hover:text-[var(--accent-amber-ink)]"
            >
              <span
                className="text-3xl sm:text-[42px] leading-none tracking-wide"
                style={{ fontFamily: "var(--font-signature)" }}
              >
                Nihar
              </span>
            </a>

            <button
              type="button"
              onClick={onToggleTour}
              aria-pressed={isTouring}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors active:scale-[0.98] motion-reduce:transition-none ${
                isTouring
                  ? "bg-[var(--text-main)] text-[var(--bg-void)] shadow-md"
                  : "bg-[#f5a54a] text-[#05070f] shadow-[0_0_22px_rgba(245,165,74,0.35)] hover:bg-[#ffba69]"
              }`}
            >
              {isTouring ? (
                <>
                  <Stop size={14} weight="fill" aria-hidden="true" />
                  <span>Stop Tour</span>
                </>
              ) : (
                <>
                  <Play size={13} weight="fill" aria-hidden="true" />
                  <span>Tour</span>
                </>
              )}
            </button>

            {isTouring && tourLabel ? (
              <span className="hidden md:inline-flex items-center rounded-full border border-[#f5a54a]/45 bg-[var(--surface-pill)] px-3 py-1 font-mono text-[11px] text-[var(--accent-amber-ink)] backdrop-blur-md">
                {tourLabel}
              </span>
            ) : null}
          </div>

          {/* Right: Achievements + Résumé link + Menu Trigger + Hanging Lamp Pull-Cord */}
          <nav aria-label="Primary" className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenAchievements}
              aria-label={`Achievements: ${unlockedCount}/${ACHIEVEMENTS.length} unlocked`}
              className="hidden sm:inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-3 py-1.5 font-mono text-xs text-[var(--text-main)] backdrop-blur-md transition-colors hover:border-[#f5a54a]/60 hover:text-[var(--accent-amber-ink)]"
            >
              <Trophy
                size={14}
                weight="duotone"
                className="text-[var(--accent-amber-ink)]"
                aria-hidden="true"
              />
              <span>
                {unlockedCount}/{ACHIEVEMENTS.length}
              </span>
            </button>

            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("resume");
              }}
              aria-label="Résumé"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[var(--text-main)] backdrop-blur-md transition-colors hover:border-[#f5a54a]/60 hover:text-[var(--accent-amber-ink)]"
            >
              <FileText size={15} weight="duotone" aria-hidden="true" />
              <span className="hidden min-[430px]:inline">Résumé</span>
            </a>

            <button
              type="button"
              onClick={() => (menuOpen ? onCloseMenu() : onOpenMenu())}
              aria-expanded={menuOpen}
              aria-controls="lights-off-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1.5 text-xs font-mono backdrop-blur-md transition-colors ${
                menuOpen
                  ? "border-[#f5a54a]/70 bg-[#f5a54a]/20 text-[var(--accent-amber-ink)]"
                  : "border-[var(--surface-glass-border)] bg-[var(--surface-pill)] text-[var(--text-main)] hover:border-[#f5a54a]/60 hover:text-[var(--accent-amber-ink)]"
              }`}
            >
              {menuOpen ? (
                <X size={15} aria-hidden="true" />
              ) : (
                <List size={15} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">Menu</span>
            </button>

            {/* Hanging Lamp Pull-Cord — toggles lights only without auto-opening Menu */}
            <div className="relative flex flex-col items-end">
              <button
                type="button"
                onClick={handlePullCord}
                aria-pressed={lightsOff}
                aria-label={lightsOff ? "Lights on" : "Lights off"}
                className={`group relative flex min-h-[34px] items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-mono backdrop-blur-md transition-colors ${
                  lightsOff
                    ? "border-[#f5a54a]/70 bg-[#f5a54a] text-[#05070f] font-semibold shadow-[0_0_20px_rgba(245,165,74,0.4)] hover:bg-[#ffba69]"
                    : "border-[var(--surface-glass-border)] bg-[var(--surface-pill)] text-[var(--text-main)] shadow-sm hover:border-[#f5a54a]/60"
                }`}
              >
                <LightbulbFilament
                  size={15}
                  weight={lightsOff ? "fill" : "duotone"}
                  className={lightsOff ? "text-[#05070f]" : "text-[var(--accent-amber-ink)]"}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">{lightsOff ? "Lights on" : "Lights off"}</span>

                {/* Physical hanging beaded cord dangling below button */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-full flex flex-col items-center transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    cordPulled ? "translate-y-3" : "group-hover:translate-y-1.5"
                  }`}
                >
                  <span className="h-7 w-[2px] bg-gradient-to-b from-[#d8a14c] to-[#f5a54a]/80" />
                  <span
                    className={`h-3.5 w-2.5 rounded-full border ${
                      lightsOff
                        ? "border-[#9aa5ba] bg-[#1e2638]"
                        : "border-[#ffd894] bg-[#f5a54a] shadow-[0_0_12px_rgba(245,165,74,0.75)]"
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Dimming backdrop when Drawer is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#02040a]/45 transition-opacity duration-500 motion-reduce:transition-none"
          onClick={onCloseMenu}
          aria-hidden="true"
        />
      )}

      {/* Glass Side Panel sits cleanly below the fixed header so the top Lights on button remains unobstructed */}
      <aside
        id="lights-off-menu"
        aria-label="Lights off navigation menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
        className={`fixed top-16 md:top-[72px] right-0 z-[55] flex h-[calc(100dvh-4rem)] md:h-[calc(100dvh-72px)] w-full max-w-sm flex-col justify-between border-t border-l border-white/15 bg-[#070b16]/96 p-6 sm:p-8 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          menuOpen ? "translate-x-0 visible" : "translate-x-full pointer-events-none invisible"
        }`}
      >
        <div className="overflow-y-auto pr-1">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#f5a54a]">
              <Lightbulb size={15} weight="duotone" aria-hidden="true" />
              <span>Navigation · Menu</span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onCloseMenu}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#eef0f5] transition-colors hover:border-[#f5a54a] hover:text-[#f5a54a]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-xs text-[#9aa5ba]">
            {lightsOff
              ? "Desk lamp dimmed. Only the monitors glow. Jump to any chapter:"
              : "Jump directly to any section, desk prop, or lighting preset."}
          </p>

          <nav aria-label="Chapter jump links" className="mt-5">
            <ul className="space-y-1.5">
              {NAV_DRAWER_ITEMS.map((item) => (
                <li key={item.targetId}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.targetId)}
                    className="group flex w-full items-center justify-between rounded-xl border border-transparent px-3.5 py-2.5 text-left transition-colors hover:border-white/12 hover:bg-white/[0.06]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#f5a54a]">{item.num}</span>
                      <span className="text-lg font-semibold tracking-tight text-[#eef0f5] group-hover:text-[#f5a54a] transition-colors">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-[#9aa5ba] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f5a54a] motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct jumps to Interactive Desk Stops & Props */}
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9aa5ba]">
              Interactive Desk Stops
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleNavClick("skills")}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#eef0f5] hover:border-[#f5a54a]/60 hover:text-[#f5a54a]"
              >
                Skills Book
              </button>
              <button
                type="button"
                onClick={() => handleNavClick("arcade")}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#38e8ff] hover:border-[#38e8ff]/60"
              >
                Retro Mini-Game
              </button>
              <button
                type="button"
                onClick={() => handleNavClick("beyond")}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#eef0f5] hover:border-[#f5a54a]/60"
              >
                Beyond Code
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenTerminal();
                }}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#eef0f5] hover:border-[#4c8bf5]"
              >
                &gt;_ Terminal
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenCloud();
                }}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#eef0f5] hover:border-[#38bdf8]"
              >
                Server Rack
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenQuantum();
                }}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#eef0f5] hover:border-[#38e8ff]"
              >
                Qubit Sphere
              </button>
              <button
                type="button"
                onClick={() => {
                  onCloseMenu();
                  onOpenAchievements();
                }}
                className="rounded-full border border-[#f5a54a]/40 bg-[#f5a54a]/10 px-3 py-1.5 font-mono text-xs text-[#f5a54a] hover:bg-[#f5a54a]/20"
              >
                Achievements ({unlockedCount}/{ACHIEVEMENTS.length})
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-white/10 pt-4">
          {/* Room Lighting Time-of-Day Selector */}
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-2.5">
            <div className="flex items-center justify-between text-[11px] text-[#9aa5ba]">
              <span className="flex items-center gap-1.5 font-mono">
                <SunHorizon size={14} aria-hidden="true" />
                <span>Room Lighting</span>
              </span>
              <span className="font-mono text-[#f5a54a] capitalize">{resolvedPhase}</span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {(["auto", "day", "evening", "night"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onChangeLighting(mode)}
                  className={`rounded-lg py-1 font-mono text-[10px] capitalize transition-colors ${
                    lightingChoice === mode
                      ? "bg-[#f5a54a] text-[#05070f] font-semibold"
                      : "bg-white/5 text-[#9aa5ba] hover:text-[#eef0f5]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleRadio}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs text-[#eef0f5] hover:border-[#f5a54a]"
            >
              <Radio size={14} className="text-[#f5a54a]" aria-hidden="true" />
              {radioPlaying ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              <span className="font-mono text-[11px]">{radioPlaying ? "Pause" : "Lo-Fi"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLowEnd}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs text-[#eef0f5] hover:border-[#f5a54a]"
            >
              <Cpu size={14} className="text-[#f5a54a]" aria-hidden="true" />
              <span className="font-mono text-[11px]">{lowEndMode ? "Lite" : "3D"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={lightsOff ? onTurnLightsOn : handlePullCord}
            className="w-full rounded-full bg-[#f5a54a] py-2.5 text-xs font-semibold text-[#05070f] transition-colors hover:bg-[#ffba69]"
          >
            {lightsOff ? "Lights on" : "Lights off"}
          </button>
        </div>
      </aside>
    </>
  );
}
