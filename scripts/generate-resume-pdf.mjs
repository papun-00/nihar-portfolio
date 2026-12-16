import fs from "node:fs";
import path from "node:path";

/**
 * Generates a clean, valid single-page PDF résumé at public/Nihar-Ranjan-Mohapatra-Resume.pdf
 * using standard Helvetica fonts and PDF 1.4 object syntax with accurate xref byte offsets.
 */

function escapePdfText(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const commands = [];
let y = 746;

function addText(text, x, yPos, font = "F1", size = 10, color = [0.12, 0.14, 0.2]) {
  commands.push(`BT`);
  commands.push(`/${font} ${size} Tf`);
  commands.push(`${color[0]} ${color[1]} ${color[2]} rg`);
  commands.push(`1 0 0 1 ${x} ${yPos} Tm`);
  commands.push(`(${escapePdfText(text)}) Tj`);
  commands.push(`ET`);
}

function addRule(x1, yPos, x2, color = [0.85, 0.87, 0.91], width = 0.75) {
  commands.push(`${color[0]} ${color[1]} ${color[2]} RG`);
  commands.push(`${width} w`);
  commands.push(`${x1} ${yPos} m ${x2} ${yPos} l S`);
}

function addSectionHeader(title) {
  y -= 16;
  addText(title.toUpperCase(), 48, y, "F2", 9.5, [0.76, 0.44, 0.08]);
  y -= 5;
  addRule(48, y, 564, [0.82, 0.85, 0.9], 0.6);
  y -= 14;
}

// Header Accent Bar
commands.push(`0.02 0.03 0.06 rg`);
commands.push(`0 704 612 88 re f`);
commands.push(`0.96 0.65 0.29 rg`);
commands.push(`0 704 612 3 re f`);

addText("NIHAR RANJAN MOHAPATRA", 48, 756, "F2", 20, [0.94, 0.95, 0.97]);
addText("Full Stack Developer  |  B.Tech CSE", 48, 736, "F1", 11, [0.96, 0.65, 0.29]);
addText(
  "Bhubaneswar, Odisha, India  |  nmohapatra079@gmail.com  |  github.com/papun-00  |  linkedin.com/in/nihar-mohapatra",
  48,
  718,
  "F1",
  8.8,
  [0.72, 0.76, 0.84]
);

y = 684;

// Summary
addSectionHeader("Profile");
const summaryLines = wrapText(
  "B.Tech Computer Science & Engineering student at Gandhi Engineering College and Full Stack Developer focused on building clean, reliable web applications end to end. Exploring AI, cybersecurity, cloud infrastructure, DevOps, and quantum computing with a strong emphasis on continuous learning and problem-solving.",
  92
);
for (const line of summaryLines) {
  addText(line, 48, y, "F1", 9.8, [0.18, 0.21, 0.28]);
  y -= 13.5;
}

// Education
addSectionHeader("Education");
addText("B.Tech in Computer Science & Engineering", 48, y, "F2", 10.5, [0.08, 0.1, 0.15]);
addText("Gandhi Engineering College  |  CGPA: 8.02", 348, y, "F2", 9.8, [0.76, 0.44, 0.08]);
y -= 13;
addText(
  "Core focus: Data Structures & Algorithms, Software Engineering, Cloud Computing, Security",
  48,
  y,
  "F1",
  9.2,
  [0.3, 0.34, 0.42]
);
y -= 18;
addText("Diploma in Engineering", 48, y, "F2", 10.5, [0.08, 0.1, 0.15]);
addText("BIT Polytechnic", 475, y, "F1", 9.8, [0.3, 0.34, 0.42]);
y -= 13;
addText(
  "Practical engineering foundation and structured programming fundamentals.",
  48,
  y,
  "F1",
  9.2,
  [0.3, 0.34, 0.42]
);
y -= 6;

// Skills
addSectionHeader("Technical Skills & Interests");
const skillRows = [
  ["Development:", "Full Stack Development, TypeScript, React, Next.js, Node.js, Tailwind CSS"],
  ["Tools & Cloud:", "Git, GitHub, Docker, PostgreSQL, REST APIs, AWS, Cloud Infrastructure"],
  ["Core CS:", "Data Structures & Algorithms, Software Engineering, OWASP Security"],
  ["Emerging & Focus:", "AI, Machine Learning, Cybersecurity, UI/UX, WebGL, Quantum Computing"],
];
for (const [label, value] of skillRows) {
  addText(label, 48, y, "F2", 9.5, [0.1, 0.12, 0.18]);
  addText(value, 148, y, "F1", 9.5, [0.22, 0.25, 0.33]);
  y -= 14.5;
}

// Projects
addSectionHeader("Featured Portfolio Modules (nihar-portfolio)");
const projects = [
  {
    name: "Interactive 3D Developer Desk  |  Next.js 16 + Three.js / R3F",
    desc: "Lazy-loaded WebGL night desk with dynamic time lighting, pull-cord toggle, clickable props, and Lite 2D mode.",
  },
  {
    name: "Claude AI Desk Companion  |  Anthropic Messages API + Rate Limiter",
    desc: "Pointer-following 3D robot assistant backed by validated /api/chat route and built-in offline profile fallback.",
  },
  {
    name: "Monitor Terminal & Retro Arcade  |  TypeScript + Canvas 2D",
    desc: "Interactive CLI easter egg shell and 32-diamond Code Block Runner platformer with achievement toasts.",
  },
  {
    name: "Hardened Security & Padlock Vault  |  CSP, HSTS & Input Validation",
    desc: "Strict HTTP security headers in next.config.ts, honeypot contact protection, and 0802 padlock challenge.",
  },
  {
    name: "Automated Testing, CI/CD & Lighthouse 100  |  Vitest + Playwright",
    desc: "Unit, component, E2E browser tests, GitHub Actions CI, Dependabot, and 100/100/100/100 Lighthouse scores.",
  },
];

for (const proj of projects) {
  addText(proj.name, 48, y, "F2", 10, [0.08, 0.1, 0.15]);
  y -= 12.5;
  const lines = wrapText(proj.desc, 94);
  for (const line of lines) {
    addText(line, 58, y, "F1", 9.3, [0.24, 0.27, 0.35]);
    y -= 12.5;
  }
  y -= 5;
}

// Footer
addRule(48, 52, 564, [0.85, 0.87, 0.91], 0.6);
addText("Motto: Code. Secure. Build. Repeat.", 48, 36, "F2", 9, [0.35, 0.39, 0.48]);
addText("Open to opportunities  -  Bhubaneswar, India", 365, 36, "F1", 9, [0.35, 0.39, 0.48]);

const streamContent = commands.join("\n");

const objects = [
  `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
  `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`,
  `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
  `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
  `5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`,
  `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj;
}

const xrefStart = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += `0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

const outPath = path.join(process.cwd(), "public", "Nihar-Ranjan-Mohapatra-Resume.pdf");
fs.writeFileSync(outPath, pdf, "utf8");
process.stdout.write(`Generated ${outPath} (${Buffer.byteLength(pdf, "utf8")} bytes)\n`);
