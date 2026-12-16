import * as THREE from "three";
import { HERO_CODE_LINES, SITE_META } from "@/data/profile";
import { EDUCATION_SUMMARY, SKILL_GROUPS } from "@/data/skills";

interface TokenSegment {
  text: string;
  color: string;
}

function tokenizeCodeLine(line: string): TokenSegment[] {
  if (line.startsWith("const ")) {
    const parts = line.split(" ");
    return [
      { text: "const ", color: "#c792ea" },
      { text: parts[1] + " ", color: "#82aaff" },
      { text: "= {", color: "#89ddff" },
    ];
  }
  if (line.trim() === "};") {
    return [{ text: "};", color: "#89ddff" }];
  }
  const colonIdx = line.indexOf(":");
  if (colonIdx !== -1) {
    const keyPart = line.slice(0, colonIdx + 1);
    const valPart = line.slice(colonIdx + 1);
    const segments: TokenSegment[] = [{ text: keyPart, color: "#7fdbca" }];
    if (valPart.includes("[")) {
      const bracketOpen = valPart.indexOf("[");
      const bracketClose = valPart.lastIndexOf("]");
      segments.push({ text: valPart.slice(0, bracketOpen + 1), color: "#ffd580" });
      const inside = valPart.slice(bracketOpen + 1, bracketClose);
      const items = inside.split(",");
      items.forEach((item, idx) => {
        segments.push({ text: item, color: "#f5a54a" });
        if (idx < items.length - 1) {
          segments.push({ text: ",", color: "#89ddff" });
        }
      });
      segments.push({ text: valPart.slice(bracketClose), color: "#ffd580" });
    } else {
      segments.push({ text: valPart, color: "#f7c47a" });
    }
    return segments;
  }
  return [{ text: line, color: "#eef0f5" }];
}

/**
 * Draws the VS Code-style "nihar.ts" window onto a shared canvas for the 3D monitor.
 */
export function drawCodeScreenCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  visibleChars: number,
  cursorOn: boolean
) {
  // Editor backdrop
  ctx.fillStyle = "#080d1a";
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient screen glow gradient
  const glow = ctx.createRadialGradient(
    width * 0.55,
    height * 0.45,
    40,
    width * 0.5,
    height * 0.5,
    width * 0.7
  );
  glow.addColorStop(0, "rgba(76, 139, 245, 0.12)");
  glow.addColorStop(1, "rgba(8, 13, 26, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Titlebar / Tabs
  ctx.fillStyle = "#0d1426";
  ctx.fillRect(0, 0, width, 46);

  // Window traffic dots
  const dotColors = ["#ef6461", "#f5a54a", "#4ade80"];
  dotColors.forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + idx * 18, 23, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active tab "nihar.ts"
  ctx.fillStyle = "#131d36";
  ctx.fillRect(92, 6, 162, 40);
  ctx.fillStyle = "#f5a54a";
  ctx.fillRect(92, 6, 162, 2.5);
  ctx.fillStyle = "#4c8bf5";
  ctx.font = "bold 13px monospace";
  ctx.fillText("TS", 108, 30);
  ctx.fillStyle = "#eef0f5";
  ctx.font = "500 14px monospace";
  ctx.fillText("nihar.ts", 136, 30);

  // Secondary muted tab
  ctx.fillStyle = "#68748d";
  ctx.fillText("desk.scene.tsx", 276, 30);

  // Sidebar activity bar
  ctx.fillStyle = "#0b1120";
  ctx.fillRect(0, 46, 52, height - 78);

  // Sidebar minimal glyphs
  ctx.strokeStyle = "#4f5d7a";
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 70, 20, 24);
  ctx.beginPath();
  ctx.arc(26, 128, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeRect(17, 162, 18, 18);

  // Status bar
  ctx.fillStyle = "#0f1930";
  ctx.fillRect(0, height - 32, width, 32);
  ctx.fillStyle = "#f5a54a";
  ctx.fillRect(0, height - 32, 86, 32);
  ctx.fillStyle = "#05070f";
  ctx.font = "bold 12px monospace";
  ctx.fillText("main*", 22, height - 11);
  ctx.fillStyle = "#9aa5ba";
  ctx.font = "12px monospace";
  ctx.fillText("TypeScript   UTF-8   Spaces: 2   Status: Open to work", 106, height - 11);

  // Code area
  const startX = 104;
  const startY = 92;
  const lineHeight = 40;
  ctx.font = "500 20px monospace";

  let remaining = visibleChars;
  let caretX = startX;
  let caretY = startY;

  HERO_CODE_LINES.forEach((line, idx) => {
    const y = startY + idx * lineHeight;

    // Line number
    ctx.fillStyle = "#414e6b";
    ctx.font = "500 16px monospace";
    ctx.fillText(String(idx + 1).padStart(2, " "), 64, y);

    if (remaining <= 0) return;

    const sliceCount = Math.min(line.length, remaining);
    const segments = tokenizeCodeLine(line);
    let cursorX = startX;
    let drawn = 0;

    ctx.font = "500 19.5px monospace";
    for (const seg of segments) {
      if (drawn >= sliceCount) break;
      const take = Math.min(seg.text.length, sliceCount - drawn);
      const part = seg.text.slice(0, take);
      ctx.fillStyle = seg.color;
      ctx.fillText(part, cursorX, y);
      cursorX += ctx.measureText(part).width;
      drawn += take;
    }

    caretX = cursorX + 2;
    caretY = y;
    remaining -= sliceCount + 1;
  });

  if (cursorOn) {
    ctx.fillStyle = "#f5a54a";
    ctx.fillRect(caretX, caretY - 18, 10, 23);
  }
}

/**
 * Draws the secondary monitor ambient retro mini-game preview canvas texture.
 */
export function drawArcadePreviewCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number
) {
  ctx.fillStyle = "#061028";
  ctx.fillRect(0, 0, width, height);

  // Subtle retro grid
  ctx.strokeStyle = "rgba(76, 139, 245, 0.14)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // HUD bar
  ctx.fillStyle = "rgba(5, 7, 15, 0.8)";
  ctx.fillRect(0, 0, width, 46);
  ctx.fillStyle = "#ef6461";
  ctx.font = "bold 16px monospace";
  ctx.fillText("♥ ♥ ♥", 20, 29);
  ctx.fillStyle = "#38e8ff";
  ctx.fillText("◆ 0/32", 145, 29);
  ctx.fillStyle = "#f5a54a";
  ctx.fillText("SCORE 0000", 265, 29);
  ctx.fillStyle = "#9aa5ba";
  ctx.fillText("Esc to exit", width - 135, 29);

  // Orange code-block platforms "{ } </>"
  const platforms = [
    { x: 40, y: 370, w: 190, h: 32, label: "{ }" },
    { x: 280, y: 300, w: 200, h: 32, label: "</>" },
    { x: 90, y: 215, w: 180, h: 32, label: "{ }" },
    { x: 320, y: 145, w: 190, h: 32, label: "</>" },
  ];

  platforms.forEach((p) => {
    ctx.fillStyle = "#f5a54a";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = "#ffd18c";
    ctx.fillRect(p.x, p.y, p.w, 4);
    ctx.fillStyle = "#05070f";
    ctx.font = "bold 16px monospace";
    ctx.fillText(p.label, p.x + p.w / 2 - 16, p.y + 22);
  });

  // Cyan diamond collectibles bobbing
  const gems = [
    { x: 110, y: 336 },
    { x: 165, y: 336 },
    { x: 350, y: 266 },
    { x: 410, y: 266 },
    { x: 175, y: 180 },
    { x: 400, y: 112 },
  ];
  gems.forEach((g, idx) => {
    const bob = Math.sin(time * 3.5 + idx) * 4;
    ctx.save();
    ctx.translate(g.x, g.y + bob);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = "#38e8ff";
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();
  });

  // Tiny cyber-dev hero character hopping
  const px = 340 + Math.sin(time * 1.4) * 45;
  const py = 272 - Math.abs(Math.sin(time * 2.8)) * 18;
  ctx.fillStyle = "#eef0f5";
  ctx.fillRect(px, py, 22, 26);
  ctx.fillStyle = "#4c8bf5";
  ctx.fillRect(px + 4, py + 6, 14, 6);
}

export function createBookCoverTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Rich maroon hardcover leather
  const grad = ctx.createLinearGradient(0, 0, 768, 1024);
  grad.addColorStop(0, "#5c1122");
  grad.addColorStop(0.55, "#460b18");
  grad.addColorStop(1, "#320710");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 1024);

  // Subtle cloth/leather weave specks
  ctx.fillStyle = "rgba(255, 220, 210, 0.03)";
  for (let i = 0; i < 1600; i++) {
    const rx = (i * 137) % 768;
    const ry = (i * 293) % 1024;
    ctx.fillRect(rx, ry, 2, 2);
  }

  // Spine crease shadow
  const spine = ctx.createLinearGradient(0, 0, 56, 0);
  spine.addColorStop(0, "rgba(0,0,0,0.45)");
  spine.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = spine;
  ctx.fillRect(0, 0, 56, 1024);

  // Double gold foil border
  ctx.strokeStyle = "#e0b354";
  ctx.lineWidth = 6;
  ctx.strokeRect(52, 54, 664, 916);
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 74, 624, 876);

  // Corner filigree accents
  const corners = [
    [72, 74],
    [696, 74],
    [72, 950],
    [696, 950],
  ];
  ctx.fillStyle = "#e0b354";
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Gold cover typography
  ctx.textAlign = "center";
  ctx.fillStyle = "#e0b354";
  ctx.font = "600 22px monospace";
  ctx.fillText("CHAPTER · NIHAR", 384, 240);

  ctx.fillStyle = "#f4d38a";
  ctx.font = "bold 76px sans-serif";
  ctx.fillText("Skills", 384, 415);

  ctx.fillStyle = "#e0b354";
  ctx.fillRect(264, 460, 240, 3);

  ctx.font = "500 32px monospace";
  ctx.fillStyle = "#e9c576";
  ctx.fillText("The toolbox", 384, 535);

  ctx.font = "500 18px monospace";
  ctx.fillStyle = "rgba(224, 179, 84, 0.72)";
  ctx.fillText("FULL STACK · CLOUD · AI · SECURITY", 384, 835);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createBookPagesTextures(): {
  left: THREE.CanvasTexture;
  right: THREE.CanvasTexture;
} {
  const makePage = (side: "left" | "right") => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "#f4ecdc";
    ctx.fillRect(0, 0, 768, 1024);

    // Gutter shading
    const g =
      side === "left"
        ? ctx.createLinearGradient(700, 0, 768, 0)
        : ctx.createLinearGradient(0, 0, 68, 0);
    if (side === "left") {
      g.addColorStop(0, "rgba(60,40,20,0)");
      g.addColorStop(1, "rgba(60,40,20,0.18)");
      ctx.fillStyle = g;
      ctx.fillRect(700, 0, 68, 1024);
    } else {
      g.addColorStop(0, "rgba(60,40,20,0.18)");
      g.addColorStop(1, "rgba(60,40,20,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 68, 1024);
    }

    ctx.strokeStyle = "rgba(180, 140, 72, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, 684, 940);

    if (side === "left") {
      ctx.fillStyle = "#5c1122";
      ctx.font = "bold 20px monospace";
      ctx.fillText("01 / THE TOOLBOX", 72, 102);

      ctx.fillStyle = "#1b1714";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText("Core & Emerging Skills", 72, 152);

      let y = 215;
      SKILL_GROUPS.forEach((group) => {
        ctx.fillStyle = "#6c182a";
        ctx.font = "bold 17px monospace";
        ctx.fillText(group.category.toUpperCase(), 72, y);
        y += 28;
        ctx.fillStyle = "#26211c";
        ctx.font = "500 20px sans-serif";
        const line = group.items.join(" · ");
        const words = line.split(" ");
        let curr = "";
        words.forEach((w) => {
          const test = curr ? curr + " " + w : w;
          if (ctx.measureText(test).width > 610) {
            ctx.fillText(curr, 72, y);
            y += 28;
            curr = w;
          } else {
            curr = test;
          }
        });
        if (curr) {
          ctx.fillText(curr, 72, y);
          y += 42;
        }
      });
    } else {
      ctx.fillStyle = "#5c1122";
      ctx.font = "bold 20px monospace";
      ctx.fillText("02 / EDUCATION & TIMELINE", 72, 102);

      ctx.fillStyle = "#1b1714";
      ctx.font = "bold 32px sans-serif";
      ctx.fillText(EDUCATION_SUMMARY.headline, 72, 150, 624);

      ctx.fillStyle = "#5c1122";
      ctx.font = "bold 22px monospace";
      ctx.fillText(EDUCATION_SUMMARY.college, 72, 188, 624);

      ctx.fillStyle = "#9c6b1f";
      ctx.font = "bold 19px monospace";
      ctx.fillText(`${EDUCATION_SUMMARY.cgpa}  |  ${EDUCATION_SUMMARY.diploma}`, 72, 222, 624);

      let y = 286;
      EDUCATION_SUMMARY.miniTimeline.forEach((item, idx) => {
        ctx.fillStyle = "#5c1122";
        ctx.beginPath();
        ctx.arc(84, y - 7, 7, 0, Math.PI * 2);
        ctx.fill();
        if (idx < EDUCATION_SUMMARY.miniTimeline.length - 1) {
          ctx.strokeStyle = "rgba(92, 17, 34, 0.35)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(84, y);
          ctx.lineTo(84, y + 125);
          ctx.stroke();
        }
        ctx.fillStyle = "#1b1714";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText(item.label, 112, y);
        y += 32;
        ctx.fillStyle = "#463d35";
        ctx.font = "400 18px sans-serif";
        const words = item.detail.split(" ");
        let curr = "";
        words.forEach((w) => {
          const test = curr ? curr + " " + w : w;
          if (ctx.measureText(test).width > 560) {
            ctx.fillText(curr, 112, y);
            y += 26;
            curr = w;
          } else {
            curr = test;
          }
        });
        if (curr) {
          ctx.fillText(curr, 112, y);
          y += 72;
        }
      });
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  };

  return { left: makePage("left"), right: makePage("right") };
}

export function createResumeSheetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f7f5f0";
  ctx.fillRect(0, 0, 768, 1024);

  // Dark header stripe
  ctx.fillStyle = "#080d1a";
  ctx.fillRect(0, 0, 768, 170);
  ctx.fillStyle = "#f5a54a";
  ctx.fillRect(0, 170, 768, 6);

  ctx.fillStyle = "#eef0f5";
  ctx.font = "bold 36px sans-serif";
  ctx.fillText("Nihar Ranjan Mohapatra", 48, 78);

  ctx.fillStyle = "#f5a54a";
  ctx.font = "600 20px monospace";
  ctx.fillText("Full Stack Developer · B.Tech CSE (CGPA 8.02)", 48, 116);

  ctx.fillStyle = "#9aa5ba";
  ctx.font = "15px monospace";
  ctx.fillText("Bhubaneswar, Odisha, India  |  nmohapatra079@gmail.com", 48, 148);

  ctx.fillStyle = "#111622";
  ctx.font = "bold 18px monospace";
  ctx.fillText("EDUCATION", 48, 232);
  ctx.fillStyle = "#2b3242";
  ctx.font = "18px sans-serif";
  ctx.fillText("B.Tech CSE — Gandhi Engineering College (CGPA 8.02)", 48, 266);
  ctx.fillText("Diploma in Engineering — BIT Polytechnic", 48, 296);

  ctx.fillStyle = "#111622";
  ctx.font = "bold 18px monospace";
  ctx.fillText("STACK & EXPLORATION", 48, 368);
  ctx.fillStyle = "#2b3242";
  ctx.font = "18px sans-serif";
  ctx.fillText("React, Next.js, Node.js, TypeScript, Docker, AWS, Git", 48, 402);
  ctx.fillText("DSA, AI, Machine Learning, Cybersecurity, Quantum Computing", 48, 434);

  ctx.fillStyle = "#111622";
  ctx.font = "bold 18px monospace";
  ctx.fillText("SELECTED WORK", 48, 506);
  const items = [
    "• Nexovate Media (Branding Studio · Live)",
    "• Alashore Marine Exports (Rust Dioxus + Axum)",
    "• Nexora Workflow Platform (Next.js + NestJS)",
    "• Cyfen Labs (Security Engineering Intern)",
    "• NR Cyber Defense Portfolio (React 19 Lab)",
  ];
  ctx.fillStyle = "#2b3242";
  items.forEach((it, idx) => {
    ctx.fillText(it, 48, 544 + idx * 36);
  });

  ctx.fillStyle = "#7a8599";
  ctx.font = "15px monospace";
  ctx.fillText(SITE_META.resumeFileName, 48, 964);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createBusinessCardTextures(): {
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
} {
  const makeSide = (isFront: boolean) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 600;
    const ctx = canvas.getContext("2d")!;

    const grad = ctx.createLinearGradient(0, 0, 1024, 600);
    grad.addColorStop(0, "#0b2252");
    grad.addColorStop(0.55, "#103276");
    grad.addColorStop(1, "#071638");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 600);

    // Subtle geometric grid watermark
    ctx.strokeStyle = "rgba(100, 180, 255, 0.12)";
    ctx.lineWidth = 1.5;
    for (let x = 64; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 600);
      ctx.stroke();
    }

    // Gold/amber accent stripe
    ctx.fillStyle = "#f5a54a";
    ctx.fillRect(48, 48, 86, 5);

    if (isFront) {
      ctx.fillStyle = "#eef0f5";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("Nihar Ranjan Mohapatra – Full Stack Developer", 48, 220, 928);

      ctx.fillStyle = "#8cb8ff";
      ctx.font = "500 22px monospace";
      ctx.fillText("B.Tech CSE · AI · Cybersecurity · Cloud", 48, 276);

      // Handwritten signature style curve + text
      ctx.fillStyle = "#f5a54a";
      ctx.font = "italic 68px Georgia, serif";
      ctx.fillText("Nihar", 54, 486);

      ctx.strokeStyle = "#f5a54a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(52, 502);
      ctx.quadraticCurveTo(160, 488, 250, 504);
      ctx.stroke();

      ctx.textAlign = "right";
      ctx.fillStyle = "#b8cce8";
      ctx.font = "500 20px monospace";
      ctx.fillText("Bhubaneswar, Odisha, India", 972, 496);
    } else {
      ctx.fillStyle = "#eef0f5";
      ctx.font = "bold 30px monospace";
      ctx.fillText("CONNECT", 48, 130);

      ctx.fillStyle = "#b8cce8";
      ctx.font = "500 24px monospace";
      ctx.fillText(`Email: ${SITE_META.email}`, 48, 240);
      ctx.fillText("GitHub: github.com/papun-00", 48, 300);
      ctx.fillText("LinkedIn: /in/nihar-mohapatra", 48, 360);

      ctx.fillStyle = "#f5a54a";
      ctx.font = "bold 22px monospace";
      ctx.fillText(SITE_META.motto, 48, 500);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  };

  return { front: makeSide(true), back: makeSide(false) };
}

export function createStickyNoteTexture(
  bgHex: string,
  title: string,
  line1: string,
  line2: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle adhesive top strip
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(0, 0, 256, 28);

  ctx.fillStyle = "#1e1a16";
  ctx.font = "bold 22px monospace";
  ctx.fillText(title, 20, 74);

  ctx.fillStyle = "#332a22";
  ctx.font = "500 18px sans-serif";
  ctx.fillText(line1, 20, 128);
  ctx.fillText(line2, 20, 162);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates an Odisha Pattachitra-inspired painting canvas texture
 * featuring a terracotta border, lotus petals, conch motifs, and Sun Chakra center.
 */
export function createPattachitraTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  // Aged cloth base
  ctx.fillStyle = "#f4e5c8";
  ctx.fillRect(0, 0, 512, 640);

  // Bold vermilion & indigo Pattachitra border
  ctx.strokeStyle = "#9c2319";
  ctx.lineWidth = 24;
  ctx.strokeRect(18, 18, 476, 604);

  ctx.strokeStyle = "#182d59";
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, 440, 568);

  // Scalloped white folk dots along border
  ctx.fillStyle = "#fdf6e7";
  for (let x = 32; x <= 480; x += 22) {
    ctx.beginPath();
    ctx.arc(x, 18, 4, 0, Math.PI * 2);
    ctx.arc(x, 622, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let y = 32; y <= 608; y += 22) {
    ctx.beginPath();
    ctx.arc(18, y, 4, 0, Math.PI * 2);
    ctx.arc(494, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ornamental temple arch (Torana)
  ctx.strokeStyle = "#9c2319";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(64, 540);
  ctx.lineTo(64, 180);
  ctx.quadraticCurveTo(256, 56, 448, 180);
  ctx.lineTo(448, 540);
  ctx.closePath();
  ctx.stroke();

  // Inner saffron background inside arch
  ctx.fillStyle = "rgba(217, 146, 42, 0.16)";
  ctx.fill();

  // Central Konark Sun lotus mandala
  const cx = 256;
  const cy = 290;
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = i % 2 === 0 ? "#b2291e" : "#1b2f5e";
    ctx.beginPath();
    ctx.ellipse(0, -82, 16, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Golden Sun center disc
  ctx.fillStyle = "#d9922a";
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#1b2f5e";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Stylized eyes / traditional Sun motif
  ctx.fillStyle = "#1b2f5e";
  ctx.beginPath();
  ctx.arc(cx - 16, cy - 6, 6, 0, Math.PI * 2);
  ctx.arc(cx + 16, cy - 6, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy + 12, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Lotus pedestal at bottom
  ctx.fillStyle = "#9c2319";
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx + i * 32, 480, 18, 34, i * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#182d59";
  ctx.font = "bold 20px serif";
  ctx.textAlign = "center";
  ctx.fillText("PATTACHITRA · ODISHA", cx, 578);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a minimalist night mountain poster for the "Beyond code" wall accent.
 */
export function createMountainPosterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  const sky = ctx.createLinearGradient(0, 0, 0, 640);
  sky.addColorStop(0, "#0b152b");
  sky.addColorStop(0.55, "#192d52");
  sky.addColorStop(1, "#0d1322");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 640);

  // Amber dawn sun
  ctx.fillStyle = "#f5a54a";
  ctx.beginPath();
  ctx.arc(256, 235, 76, 0, Math.PI * 2);
  ctx.fill();

  // Distant peak
  ctx.fillStyle = "#1e355e";
  ctx.beginPath();
  ctx.moveTo(0, 460);
  ctx.lineTo(135, 250);
  ctx.lineTo(270, 390);
  ctx.lineTo(395, 210);
  ctx.lineTo(512, 420);
  ctx.lineTo(512, 640);
  ctx.lineTo(0, 640);
  ctx.closePath();
  ctx.fill();

  // Foreground ridge
  ctx.fillStyle = "#09101f";
  ctx.beginPath();
  ctx.moveTo(0, 520);
  ctx.lineTo(185, 315);
  ctx.lineTo(335, 455);
  ctx.lineTo(512, 340);
  ctx.lineTo(512, 640);
  ctx.lineTo(0, 640);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(245, 165, 74, 0.5)";
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 472, 600);

  ctx.fillStyle = "#eef0f5";
  ctx.font = "bold 24px monospace";
  ctx.textAlign = "center";
  ctx.fillText("BEYOND CODE", 256, 565);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
