"use client";

import { useEffect, useRef, useState } from "react";
import { Crosshair, GlobeHemisphereEast } from "@phosphor-icons/react";

interface HologramGlobeProps {
  reducedMotion: boolean;
  onInspect: () => void;
}

// Bhubaneswar, Odisha, India coordinates: 20.2961° N, 85.8245° E
const BBSR_LAT = (20.2961 * Math.PI) / 180;
const BBSR_LON = (85.8245 * Math.PI) / 180;

/**
 * Lightweight 60fps Canvas 2D Hologram Wireframe Globe that spins and locks
 * onto Bhubaneswar, Odisha, India.
 */
export default function HologramGlobe({ reducedMotion, onInspect }: HologramGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [locked, setLocked] = useState(true);
  const [inView, setInView] = useState(false);
  const angleRef = useRef(-BBSR_LON + Math.PI * 0.5);
  const spinVelocityRef = useRef(0);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replayLanding = () => {
    onInspect();
    setLocked(false);
    spinVelocityRef.current = 0.22;
    angleRef.current = -BBSR_LON - 1.9;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const project = (lat: number, lon: number, rotY: number, tiltX: number, r: number) => {
      const aLon = lon + rotY;
      const x1 = Math.cos(lat) * Math.sin(aLon);
      const y1 = Math.sin(lat);
      const z1 = Math.cos(lat) * Math.cos(aLon);

      const y2 = y1 * Math.cos(tiltX) - z1 * Math.sin(tiltX);
      const z2 = y1 * Math.sin(tiltX) + z1 * Math.cos(tiltX);

      return {
        x: x1 * r,
        y: -y2 * r,
        z: z2,
      };
    };

    const targetLonRot = -BBSR_LON;
    const tiltX = 0.28;

    const render = () => {
      time += 0.03;

      if (!reducedMotion) {
        if (spinVelocityRef.current > 0.01) {
          angleRef.current += spinVelocityRef.current;
          spinVelocityRef.current *= 0.94;
        } else {
          // Ease smoothly toward Bhubaneswar center with subtle gentle breathing
          const target = targetLonRot + Math.sin(time * 0.4) * 0.08;
          angleRef.current += (target - angleRef.current) * 0.08;
          if (Math.abs(target - angleRef.current) < 0.06 && !locked) {
            setLocked(true);
          }
        }
      } else {
        angleRef.current = targetLonRot;
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = 74;

      ctx.clearRect(0, 0, w, h);

      // Subtle hologram glow aura
      const aura = ctx.createRadialGradient(cx, cy, 12, cx, cy, r + 24);
      aura.addColorStop(0, "rgba(56, 232, 255, 0.16)");
      aura.addColorStop(0.7, "rgba(76, 139, 245, 0.08)");
      aura.addColorStop(1, "rgba(5, 7, 15, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      // Outer wireframe sphere circle
      ctx.strokeStyle = "rgba(56, 232, 255, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude wireframe arcs
      ctx.strokeStyle = "rgba(76, 139, 245, 0.3)";
      ctx.lineWidth = 1;
      for (const latDeg of [-50, -25, 0, 25, 50]) {
        const lat = (latDeg * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let d = 0; d <= 360; d += 12) {
          const p = project(lat, (d * Math.PI) / 180, angleRef.current, tiltX, r);
          if (p.z > -0.1) {
            if (!started) {
              ctx.moveTo(cx + p.x, cy + p.y);
              started = true;
            } else {
              ctx.lineTo(cx + p.x, cy + p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let lonDeg = 0; lonDeg < 180; lonDeg += 30) {
        const lon = (lonDeg * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let latD = -90; latD <= 90; latD += 10) {
          const p = project((latD * Math.PI) / 180, lon, angleRef.current, tiltX, r);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(cx + p.x, cy + p.y);
              started = true;
            } else {
              ctx.lineTo(cx + p.x, cy + p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Stylized landmass clusters around Eurasia / India / Africa / Americas
      const landPoints: Array<[number, number]> = [
        [20, 85],
        [22, 78],
        [13, 80],
        [28, 77],
        [19, 73],
        [24, 88],
        [35, 105],
        [30, 115],
        [40, 116],
        [52, 104],
        [55, 60],
        [50, 20],
        [48, 2],
        [41, -4],
        [15, 20],
        [5, 25],
        [-15, 25],
        [-25, 28],
        [40, -100],
        [35, -85],
        [45, -75],
        [-12, -55],
        [-23, -46],
        [-25, 135],
      ];
      ctx.fillStyle = "rgba(56, 232, 255, 0.52)";
      for (const [latD, lonD] of landPoints) {
        const p = project(
          (latD * Math.PI) / 180,
          (lonD * Math.PI) / 180,
          angleRef.current,
          tiltX,
          r
        );
        if (p.z > 0) {
          ctx.beginPath();
          ctx.arc(cx + p.x, cy + p.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Bhubaneswar target beacon
      const pin = project(BBSR_LAT, BBSR_LON, angleRef.current, tiltX, r);
      if (pin.z > 0) {
        const px = cx + pin.x;
        const py = cy + pin.y;
        const pulse = reducedMotion ? 10 : 7 + Math.sin(time * 2.5) * 4;

        ctx.strokeStyle = "rgba(245, 165, 74, 0.85)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#f5a54a";
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (inView && !reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, locked, inView]);

  return (
    <div className="reveal-blur rounded-2xl border border-[#38e8ff]/30 bg-[#060d1f] p-4 text-[#eef0f5] shadow-[0_14px_45px_rgba(6,16,40,0.5)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GlobeHemisphereEast
            size={18}
            weight="duotone"
            className="text-[#38e8ff]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38e8ff]">
            Hologram Globe · {locked ? "Target Locked" : "Scanning..."}
          </span>
        </div>
        <button
          type="button"
          onClick={replayLanding}
          className="inline-flex items-center gap-1 rounded-full border border-[#f5a54a]/45 bg-[#f5a54a]/15 px-2.5 py-1 font-mono text-[10px] text-[#f5a54a] hover:bg-[#f5a54a] hover:text-[#05070f]"
        >
          <Crosshair size={12} aria-hidden="true" />
          <span>Ping Bhubaneswar</span>
        </button>
      </div>

      <div className="mt-2 flex flex-col sm:flex-row items-center gap-3">
        <canvas
          ref={canvasRef}
          width={210}
          height={180}
          onClick={replayLanding}
          aria-label="Hologram globe focused on Bhubaneswar, Odisha, India"
          className="h-[150px] w-[175px] shrink-0 cursor-pointer"
        />
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs font-bold text-[#f5a54a]">Bhubaneswar, Odisha</p>
          <p className="mt-1 font-mono text-[11px] text-[#9aa5ba]">20.2961° N · 85.8245° E</p>
          <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">
            Available for remote collaborations and full stack engineering roles worldwide.
          </p>
        </div>
      </div>
    </div>
  );
}
