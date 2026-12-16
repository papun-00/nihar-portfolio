"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Generates cozy low-pass filtered electric piano chords + soft vinyl warmth
 * via Web Audio API so the lo-fi radio works offline with zero external audio assets.
 * Off by default; starts strictly on user interaction.
 */
export function useLoFiRadio(onFirstPlay?: () => void) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stopAudio = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (gainRef.current && ctxRef.current) {
      try {
        gainRef.current.gain.setTargetAtTime(0.0001, ctxRef.current.currentTime, 0.12);
      } catch {
        // Ignore stopped context
      }
    }
    setPlaying(false);
  }, []);

  const startAudio = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 950;
        filter.Q.value = 0.7;

        filter.connect(master);
        master.connect(ctx.destination);

        ctxRef.current = ctx;
        gainRef.current = master;
      }

      const ctx = ctxRef.current;
      const master = gainRef.current!;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }
      master.gain.setTargetAtTime(0.14, ctx.currentTime, 0.18);

      // Gentle Fmaj7 -> Em7 -> Dm7 -> Cmaj7 progression
      const chords = [
        [174.61, 220.0, 261.63, 329.63],
        [164.81, 196.0, 246.94, 293.66],
        [146.83, 174.61, 220.0, 261.63],
        [130.81, 164.81, 196.0, 246.94],
      ];
      let step = 0;

      const playChord = () => {
        if (!ctxRef.current || !gainRef.current) return;
        const c = ctxRef.current;
        const freqs = chords[step % chords.length];
        step++;

        const now = c.currentTime;
        freqs.forEach((f, idx) => {
          const osc = c.createOscillator();
          const noteGain = c.createGain();
          const lpf = c.createBiquadFilter();
          lpf.type = "lowpass";
          lpf.frequency.value = 820;

          osc.type = idx % 2 === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(f, now);

          noteGain.gain.setValueAtTime(0.0001, now);
          noteGain.gain.linearRampToValueAtTime(0.22, now + 0.14);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

          osc.connect(lpf);
          lpf.connect(noteGain);
          noteGain.connect(gainRef.current!);
          osc.start(now + idx * 0.04);
          osc.stop(now + 2.35);
        });
      };

      playChord();
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(playChord, 2300);

      setPlaying(true);
      onFirstPlay?.();
    } catch {
      setPlaying(false);
    }
  }, [onFirstPlay]);

  const toggle = useCallback(() => {
    if (playing) {
      stopAudio();
    } else {
      startAudio();
    }
  }, [playing, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { playing, toggle };
}
