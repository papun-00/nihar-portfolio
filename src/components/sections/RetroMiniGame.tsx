"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowsClockwise,
  Diamond,
  GameController,
  Heart,
  Trophy,
} from "@phosphor-icons/react";

interface RetroMiniGameProps {
  reducedMotion: boolean;
}

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

interface Gem {
  id: number;
  x: number;
  y: number;
  collected: boolean;
}

interface BugEnemy {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  vx: number;
}

const VIEW_W = 740;
const VIEW_H = 420;
const WORLD_W = 1480;
const GRAVITY = 1260;
const JUMP_VY = -515;
const MOVE_SPEED = 245;

const PLATFORMS: Platform[] = [
  // Ground & low deck
  { x: 20, y: 368, w: 300, h: 28, label: "{ }" },
  { x: 380, y: 368, w: 290, h: 28, label: "</>" },
  { x: 740, y: 368, w: 310, h: 28, label: "[ ]" },
  { x: 1120, y: 368, w: 330, h: 28, label: "{ }" },
  // Mid tier
  { x: 185, y: 284, w: 170, h: 26, label: "</>" },
  { x: 465, y: 278, w: 185, h: 26, label: "{ }" },
  { x: 790, y: 282, w: 180, h: 26, label: "=>" },
  { x: 1090, y: 278, w: 180, h: 26, label: "</>" },
  // Upper tier
  { x: 315, y: 196, w: 175, h: 26, label: "{ }" },
  { x: 640, y: 190, w: 190, h: 26, label: "</>" },
  { x: 960, y: 196, w: 195, h: 26, label: "{ }" },
  // Sky bridge
  { x: 510, y: 114, w: 190, h: 24, label: "</>" },
  { x: 830, y: 114, w: 195, h: 24, label: "{ }" },
  { x: 1215, y: 174, w: 185, h: 26, label: "</>" },
];

function buildInitialGems(): Gem[] {
  const coords: Array<[number, number]> = [
    // Ground tiers (10)
    [130, 342],
    [185, 342],
    [245, 342],
    [445, 342],
    [520, 342],
    [595, 342],
    [820, 342],
    [905, 342],
    [1215, 342],
    [1325, 342],
    // Mid tiers (8)
    [230, 256],
    [295, 256],
    [520, 250],
    [585, 250],
    [840, 254],
    [905, 254],
    [1140, 250],
    [1210, 250],
    // Upper tiers (7)
    [365, 168],
    [435, 168],
    [695, 162],
    [765, 162],
    [1015, 168],
    [1085, 168],
    [1275, 146],
    // Sky bridges + bonus hops (7) -> Total = 32
    [560, 86],
    [615, 86],
    [670, 86],
    [880, 86],
    [935, 86],
    [990, 86],
    [1345, 146],
  ];
  return coords.map(([x, y], id) => ({ id, x, y, collected: false }));
}

function buildInitialBugs(): BugEnemy[] {
  return [
    { x: 480, y: 346, minX: 395, maxX: 640, vx: 78 },
    { x: 860, y: 346, minX: 760, maxX: 1015, vx: -86 },
    { x: 1240, y: 346, minX: 1140, maxX: 1415, vx: 90 },
  ];
}

export default function RetroMiniGame({ reducedMotion }: RetroMiniGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hearts, setHearts] = useState(3);
  const [gemCount, setGemCount] = useState(0);
  const [score, setScore] = useState(0);
  const [won, setWon] = useState(false);

  const keysRef = useRef({ left: false, right: false, jump: false });
  const gameRef = useRef({
    px: 64,
    py: 318,
    vx: 0,
    vy: 0,
    grounded: false,
    invuln: 0,
    hearts: 3,
    gemCount: 0,
    score: 0,
    won: false,
    gems: buildInitialGems(),
    bugs: buildInitialBugs(),
    camX: 0,
    time: 0,
  });

  const resetGame = useCallback(() => {
    gameRef.current = {
      px: 64,
      py: 318,
      vx: 0,
      vy: 0,
      grounded: false,
      invuln: 0,
      hearts: 3,
      gemCount: 0,
      score: 0,
      won: false,
      gems: buildInitialGems(),
      bugs: buildInitialBugs(),
      camX: 0,
      time: 0,
    };
    setHearts(3);
    setGemCount(0);
    setScore(0);
    setWon(false);
  }, []);

  const exitGame = useCallback(() => {
    keysRef.current = { left: false, right: false, jump: false };
    setIsPlaying(false);
  }, []);

  // Keyboard listener ONLY active while player clicked into the arcade monitor
  useEffect(() => {
    if (!isPlaying) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        exitGame();
        return;
      }
      if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", " ", "a", "A", "d", "D", "w", "W"].includes(e.key)
      ) {
        e.preventDefault();
      }
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysRef.current.left = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysRef.current.right = true;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") {
        keysRef.current.jump = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keysRef.current.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keysRef.current.right = false;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") {
        keysRef.current.jump = false;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [isPlaying, exitGame]);

  // 60fps Canvas Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const g = gameRef.current;
      g.time += dt;

      if (isPlaying && !g.won) {
        // Horizontal input
        const moveDir = (keysRef.current.right ? 1 : 0) - (keysRef.current.left ? 1 : 0);
        g.vx = moveDir * MOVE_SPEED;

        if (keysRef.current.jump && g.grounded) {
          g.vy = JUMP_VY;
          g.grounded = false;
        }

        // Physics integration
        g.vy += GRAVITY * dt;
        g.px = Math.max(8, Math.min(WORLD_W - 30, g.px + g.vx * dt));
        const prevY = g.py;
        g.py += g.vy * dt;
        g.grounded = false;

        // Platform landing checks
        for (const p of PLATFORMS) {
          const withinX = g.px + 20 > p.x + 2 && g.px < p.x + p.w - 2;
          if (withinX && g.vy >= 0 && prevY + 26 <= p.y + 8 && g.py + 26 >= p.y) {
            g.py = p.y - 26;
            g.vy = 0;
            g.grounded = true;
            break;
          }
        }

        // Fall recovery
        if (g.py > VIEW_H + 40) {
          g.hearts = Math.max(0, g.hearts - 1);
          setHearts(g.hearts);
          if (g.hearts <= 0) {
            resetGame();
          } else {
            g.px = 64;
            g.py = 310;
            g.vy = 0;
            g.invuln = 1.1;
          }
        }

        // Bug patrols & collision
        if (g.invuln > 0) g.invuln = Math.max(0, g.invuln - dt);
        for (const bug of g.bugs) {
          bug.x += bug.vx * dt;
          if (bug.x < bug.minX) {
            bug.x = bug.minX;
            bug.vx = Math.abs(bug.vx);
          } else if (bug.x > bug.maxX) {
            bug.x = bug.maxX;
            bug.vx = -Math.abs(bug.vx);
          }

          if (
            g.invuln <= 0 &&
            Math.abs(g.px + 11 - (bug.x + 11)) < 19 &&
            Math.abs(g.py + 13 - (bug.y + 11)) < 19
          ) {
            g.hearts = Math.max(0, g.hearts - 1);
            setHearts(g.hearts);
            g.invuln = 1.2;
            g.vy = -260;
            if (g.hearts <= 0) {
              resetGame();
            }
          }
        }

        // Cyan diamond pickups
        for (const gem of g.gems) {
          if (gem.collected) continue;
          const dx = g.px + 11 - gem.x;
          const dy = g.py + 13 - gem.y;
          if (dx * dx + dy * dy < 24 * 24) {
            gem.collected = true;
            g.gemCount += 1;
            g.score += 100;
            setGemCount(g.gemCount);
            setScore(g.score);
            if (g.gemCount >= 32) {
              g.won = true;
              g.score += g.hearts * 250;
              setScore(g.score);
              setWon(true);
            }
          }
        }
      }

      // Smooth camera tracking
      const targetCam = Math.max(0, Math.min(WORLD_W - VIEW_W, g.px - VIEW_W * 0.42));
      g.camX += (targetCam - g.camX) * 0.12;

      // Render dark blue canvas
      ctx.fillStyle = "#061028";
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);

      // Parallax retro grid
      ctx.strokeStyle = "rgba(76, 139, 245, 0.13)";
      ctx.lineWidth = 1;
      const offsetX = -(g.camX % 40);
      for (let x = offsetX; x < VIEW_W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, VIEW_H);
        ctx.stroke();
      }
      for (let y = 0; y < VIEW_H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(VIEW_W, y);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(-Math.round(g.camX), 0);

      // Draw orange code-block platforms "{ } </>"
      for (const p of PLATFORMS) {
        ctx.fillStyle = "#f5a54a";
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = "#ffd396";
        ctx.fillRect(p.x, p.y, p.w, 4);
        ctx.fillStyle = "#b86b18";
        ctx.fillRect(p.x, p.y + p.h - 4, p.w, 4);

        ctx.fillStyle = "#05070f";
        ctx.font = "bold 13px monospace";
        ctx.textAlign = "center";
        ctx.fillText(p.label, p.x + p.w / 2, p.y + 18);
      }

      // Draw cyan diamond collectibles
      for (const gem of g.gems) {
        if (gem.collected) continue;
        const bob = reducedMotion ? 0 : Math.sin(g.time * 4 + gem.id * 0.6) * 3.5;
        ctx.save();
        ctx.translate(gem.x, gem.y + bob);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = "#38e8ff";
        ctx.shadowColor = "#38e8ff";
        ctx.shadowBlur = 10;
        ctx.fillRect(-7, -7, 14, 14);
        ctx.fillStyle = "#d9fbff";
        ctx.fillRect(-3, -3, 6, 6);
        ctx.restore();
      }

      // Draw red bug enemies
      for (const bug of g.bugs) {
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(bug.x, bug.y, 22, 20);
        ctx.fillStyle = "#05070f";
        ctx.fillRect(bug.x + 4, bug.y + 5, 5, 5);
        ctx.fillRect(bug.x + 13, bug.y + 5, 5, 5);
      }

      // Draw player sprite (blinks gently if invulnerable)
      const blinkHide = g.invuln > 0 && Math.floor(g.time * 16) % 2 === 0;
      if (!blinkHide) {
        ctx.fillStyle = "#eef0f5";
        ctx.fillRect(g.px, g.py, 22, 26);
        // Visor
        ctx.fillStyle = "#4c8bf5";
        ctx.fillRect(g.px + 4, g.py + 5, 14, 6);
        // Amber backpack/accent
        ctx.fillStyle = "#f5a54a";
        ctx.fillRect(g.px + 5, g.py + 15, 12, 7);
      }

      ctx.restore();

      // Subtle CRT scanlines
      ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
      for (let y = 0; y < VIEW_H; y += 4) {
        ctx.fillRect(0, y, VIEW_W, 1);
      }

      rafId = isPlaying && !g.won ? requestAnimationFrame(step) : 0;
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, reducedMotion, resetGame]);

  const setTouchKey = (key: "left" | "right" | "jump", active: boolean) => {
    if (active && !isPlaying) setIsPlaying(true);
    keysRef.current[key] = active;
  };

  return (
    <section id="arcade" className="relative z-10 scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-blur mb-8 max-w-2xl rounded-2xl desk-glass p-5 sm:p-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-blue)]">
            SECOND MONITOR · CODE RUNNER
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
            Take a break on the side monitor.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
            Collect all 32 cyan diamonds across the orange code-block platforms. Use arrow keys or
            touch controls.
          </p>
        </div>

        {/* Second Monitor Hardware Frame */}
        <div className="reveal-blur rounded-3xl border border-[#4c8bf5]/35 bg-[#090e1c] p-3 sm:p-5 shadow-[0_0_80px_rgba(56,232,255,0.12)]">
          {/* HUD Bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 font-mono text-xs">
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Hearts */}
              <div
                className="flex items-center gap-1"
                role="img"
                aria-label={`${hearts} of 3 hearts remaining`}
              >
                {[0, 1, 2].map((idx) => (
                  <Heart
                    key={idx}
                    size={16}
                    weight={idx < hearts ? "fill" : "regular"}
                    className={idx < hearts ? "text-[#ef6461]" : "text-white/25"}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Gem Counter */}
              <div className="flex items-center gap-1.5 text-[#38e8ff]">
                <Diamond size={15} weight="fill" aria-hidden="true" />
                <span>{gemCount}/32</span>
              </div>

              {/* Score */}
              <div className="text-[#f5a54a]">SCORE {String(score).padStart(4, "0")}</div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetGame}
                className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-[#9aa5ba] hover:text-[#eef0f5]"
              >
                <ArrowsClockwise size={13} aria-hidden="true" />
                <span>Reset</span>
              </button>

              {isPlaying && (
                <button
                  type="button"
                  onClick={exitGame}
                  className="rounded-lg border border-[#f5a54a]/45 bg-[#f5a54a]/15 px-2.5 py-1 text-[11px] text-[#f5a54a] hover:bg-[#f5a54a] hover:text-[#05070f]"
                >
                  Esc to exit
                </button>
              )}
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="relative overflow-hidden rounded-2xl border border-[#38e8ff]/25 bg-[#061028]">
            <canvas
              ref={canvasRef}
              width={VIEW_W}
              height={VIEW_H}
              onClick={() => setIsPlaying(true)}
              aria-label="Retro code-block platformer mini-game canvas"
              className="block w-full h-auto cursor-pointer select-none"
            />

            {!isPlaying && !won && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#040919]/72 p-6 text-center backdrop-blur-[2px]">
                <GameController
                  size={38}
                  weight="duotone"
                  className="text-[#38e8ff]"
                  aria-hidden="true"
                />
                <p className="mt-3 font-mono text-sm sm:text-base font-semibold text-[#eef0f5]">
                  Code Block Runner · 32 Diamonds
                </p>
                <p className="mt-1 text-xs text-[#9aa5ba]">
                  Arrow keys / WASD + Space to jump · Press Esc anytime to exit
                </p>
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="mt-5 rounded-full bg-[#f5a54a] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#05070f] shadow-[0_0_24px_rgba(245,165,74,0.4)] hover:bg-[#ffba69]"
                >
                  Start mini-game
                </button>
              </div>
            )}

            {won && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#040919]/85 p-6 text-center backdrop-blur-sm">
                <Trophy size={42} weight="duotone" className="text-[#f5a54a]" aria-hidden="true" />
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-[#38e8ff]">
                  32/32 Diamonds Collected
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-[#eef0f5]">
                  You cleared the desk arcade!
                </h3>
                <p className="mt-1 font-mono text-sm text-[#f5a54a]">Final Score: {score}</p>
                <button
                  type="button"
                  onClick={() => {
                    resetGame();
                    setIsPlaying(true);
                  }}
                  className="mt-5 rounded-full bg-[#f5a54a] px-6 py-2.5 text-xs font-semibold text-[#05070f] hover:bg-[#ffba69]"
                >
                  Play again
                </button>
              </div>
            )}
          </div>

          {/* Touch & On-Screen Controls for Mobile / Tablet */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={() => setTouchKey("left", true)}
                onPointerUp={() => setTouchKey("left", false)}
                onPointerLeave={() => setTouchKey("left", false)}
                onPointerCancel={() => setTouchKey("left", false)}
                className="flex h-12 w-14 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#eef0f5] active:bg-[#f5a54a] active:text-[#05070f] touch-manipulation"
              >
                <ArrowLeft size={20} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={() => setTouchKey("right", true)}
                onPointerUp={() => setTouchKey("right", false)}
                onPointerLeave={() => setTouchKey("right", false)}
                onPointerCancel={() => setTouchKey("right", false)}
                className="flex h-12 w-14 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#eef0f5] active:bg-[#f5a54a] active:text-[#05070f] touch-manipulation"
              >
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <span className="hidden sm:inline font-mono text-[11px] text-[#9aa5ba]">
              {isPlaying ? "Playing · Esc to exit" : "Click screen or press buttons to play"}
            </span>

            <button
              type="button"
              aria-label="Jump"
              onPointerDown={() => setTouchKey("jump", true)}
              onPointerUp={() => setTouchKey("jump", false)}
              onPointerLeave={() => setTouchKey("jump", false)}
              onPointerCancel={() => setTouchKey("jump", false)}
              className="flex h-12 items-center gap-1.5 rounded-xl border border-[#f5a54a]/50 bg-[#f5a54a]/20 px-5 font-mono text-xs font-bold text-[#f5a54a] active:bg-[#f5a54a] active:text-[#05070f] touch-manipulation"
            >
              <ArrowUp size={17} weight="bold" aria-hidden="true" />
              <span>JUMP</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
