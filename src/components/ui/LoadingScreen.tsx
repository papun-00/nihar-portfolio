"use client";

import { useEffect, useRef, useState } from "react";
import { Lamp } from "@phosphor-icons/react";

interface LoadingScreenProps {
  sceneReady: boolean;
  reducedMotion: boolean;
  onFinished: () => void;
}

/**
 * Non-blocking atmospheric status pill showing 3D scene preparation progress
 * without occluding Hero content or delaying Largest Contentful Paint.
 */
export default function LoadingScreen({
  sceneReady,
  reducedMotion,
  onFinished,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 28);
  const [lampLit, setLampLit] = useState(reducedMotion);
  const [dismissed, setDismissed] = useState(false);
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  const displayProgress = reducedMotion ? 100 : progress;
  const displayLampLit = reducedMotion ? true : lampLit;

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(() => {
        setDismissed(true);
        onFinishedRef.current();
      }, 160);
      return () => clearTimeout(t);
    }

    const startedAt = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        if (sceneReady || elapsed >= 1500) {
          const next = Math.min(100, prev + 36);
          if (next >= 100) clearInterval(interval);
          return next;
        }
        return Math.min(90, prev + 18);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [sceneReady, reducedMotion]);

  useEffect(() => {
    if (displayProgress < 100 || reducedMotion) return;

    const t1 = setTimeout(() => setLampLit(true), 40);
    const t2 = setTimeout(() => {
      setDismissed(true);
      onFinishedRef.current();
    }, 340);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [displayProgress, reducedMotion]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Nihar's 3D desk workspace"
      className={`pointer-events-none fixed bottom-5 left-5 z-[40] flex items-center gap-3 rounded-2xl border border-[var(--surface-glass-border)] bg-[var(--surface-pill)] px-4 py-2.5 shadow-lg backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none ${
        displayLampLit || displayProgress >= 100 ? "opacity-0" : "opacity-100"
      }`}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
          displayLampLit
            ? "border-[#f5a54a] bg-[#f5a54a]/25 text-[#f5a54a]"
            : "border-[var(--surface-glass-border)] bg-[var(--surface-card-inner)] text-[var(--accent-amber-ink)]"
        }`}
      >
        <Lamp size={17} weight={displayLampLit ? "fill" : "duotone"} aria-hidden="true" />
      </span>

      <div className="min-w-[145px]">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-main)]">
          <span>{displayLampLit ? "Lamp ignited" : "Preparing 3D desk"}</span>
          <span className="text-[var(--accent-amber-ink)]">{displayProgress}%</span>
        </div>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-glass-border)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#f5a54a] to-[#ffd28a] transition-all duration-150 motion-reduce:transition-none"
            style={{ width: `${displayProgress}%` }}
          />
        </div>
        <progress className="sr-only" max={100} value={displayProgress}>
          {displayProgress}%
        </progress>
      </div>
    </div>
  );
}
