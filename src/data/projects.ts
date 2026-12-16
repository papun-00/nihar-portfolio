export interface ProjectItem {
  id: string;
  monoLabel: string;
  title: string;
  description: string;
  summary: string;
  highlights: string[];
  tags: string[];
  accent: "amber" | "blue";
  locked?: boolean;
  stages: {
    idea: string;
    design: string;
    build: string;
    deploy: string;
  };
  linkLabel: string;
  liveUrl?: string;
  href?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "3d-night-desk",
    monoLabel: "01 · WEBGL · SPATIAL UI",
    title: "Interactive 3D Developer Desk",
    description:
      "Lazy-loaded Three.js & React Three Fiber night-desk scene built inside this portfolio, with dynamic Day / Evening / Night lighting, tactile pull-cord toggle, clickable props, and Lite 2D fallback.",
    summary: "Core 3D workspace scene in papun-00/nihar-portfolio",
    highlights: [
      "Dynamic Day, Evening & Night lighting synced to local time plus manual Lights off toggle",
      "Lazy-loaded WebGL canvas with instant DeskFallback and Lite 2D fallback on mobile or reduced motion",
      "Interactive Bloch sphere qubit, glowing Server Rack, Konark clock, Pattachitra art & lo-fi synth",
    ],
    tags: ["Next.js 16", "React 19", "Three.js", "R3F", "GSAP", "Lenis"],
    accent: "blue",
    stages: {
      idea: "Turn a standard developer landing page into an interactive late-night engineering desk",
      design:
        "Warm amber/blue rim lighting paired with glassmorphic HUD controls and accessible fallbacks",
      build:
        "Modular R3F desk props, canvas procedural textures, and GSAP ScrollTrigger camera stops",
      deploy: "Turbopack production build with 100/100/100/100 Desktop & Mobile Lighthouse scores",
    },
    linkLabel: "Case Study",
    liveUrl: "#home",
    href: "https://github.com/papun-00/nihar-portfolio/tree/main/src/components/3d",
  },
  {
    id: "interactive-desk-companion",
    monoLabel: "02 · ASSISTANT · ROUTE API",
    title: "Interactive Desk Companion",
    description:
      "Pointer-following 3D desk robot assistant powered by Next.js Route Handler /api/chat with built-in portfolio knowledge matching, sliding-window IP rate limiting, and strict input validation.",
    summary: "Built-in portfolio Q&A assistant & rate-limited API in nihar-portfolio",
    highlights: [
      "IP-based rate limiter (20 req/min) returning standard X-RateLimit headers on 200 and 429",
      "Shared input validation schema rejecting malformed payloads with explicit 400 errors",
      "Self-contained portfolio assistant answering project, language, stack, education, and contact queries",
    ],
    tags: ["TypeScript", "Next.js API", "Rate Limiting", "Input Validation", "React 19"],
    accent: "amber",
    stages: {
      idea: "Let visitors ask natural questions about languages, skills, education, and architecture inside the desk",
      design:
        "Compact floating companion dialog with quick-prompt pills and full keyboard/focus handling",
      build: "Validated POST /api/chat route powered cleanly by typed portfolio data modules",
      deploy: "Covered by Vitest API route tests and Playwright E2E chat verification",
    },
    linkLabel: "Case Study",
    liveUrl: "#home",
    href: "https://github.com/papun-00/nihar-portfolio/blob/main/src/app/api/chat/route.ts",
  },
  {
    id: "interactive-arcade-terminal",
    monoLabel: "03 · EASTER EGGS · CANVAS 2D",
    title: "Monitor Terminal & Retro Arcade",
    description:
      "Interactive developer easter eggs integrated into the desk workspace: a shell command terminal (help, about, projects, skills, sudo) and a playable 32-diamond Canvas 2D platformer.",
    summary: "Pure-TS terminal shell & 60fps Canvas 2D mini-game",
    highlights: [
      "Monitor terminal with command history, quick chips, clear/sudo commands, and padlock hint",
      "Playable Code Block Runner Canvas 2D arcade on desktop keyboard and mobile touch buttons",
      "Persistent achievement system tracking 8 interactive milestones in localStorage",
    ],
    tags: ["TypeScript", "Canvas 2D", "Tailwind CSS v4", "Vitest", "Accessibility"],
    accent: "blue",
    stages: {
      idea: "Reward curious visitors with hands-on interactive mechanics hidden right on the monitors",
      design: "Crisp monospace shell telemetry and high-contrast retro pixel platforming controls",
      build:
        "Pure unit-tested terminal evaluator and adaptive Canvas 2D game loop respecting reduced motion",
      deploy: "Verified via React Testing Library component tests and live E2E assertions",
    },
    linkLabel: "Case Study",
    liveUrl: "#arcade",
    href: "https://github.com/papun-00/nihar-portfolio/blob/main/src/components/sections/RetroMiniGame.tsx",
  },
  {
    id: "security-padlock-vault",
    monoLabel: "04 · LOCKED · SECURITY & CSP",
    title: "Hardened Security & Padlock Vault",
    description:
      "Unlocked security architecture inside nihar-portfolio: strict CSP, X-Frame-Options: DENY, Referrer-Policy, Permissions-Policy, HSTS, honeypot contact form, and the 4-digit padlock challenge (0802).",
    summary: "HTTP security headers, contact validation & 0802 vault",
    highlights: [
      "Strict Content-Security-Policy, X-Frame-Options, Referrer-Policy & HSTS in next.config.ts",
      "Honeypot spam protection, validation, and rate limiting on POST /api/contact with Resend support",
      "Interactive 4-digit padlock modal unlocked via 0 + B.Tech CGPA digits (0802)",
    ],
    tags: ["CSP Headers", "AppSec", "Rate Limiting", "Next.js 16", "Resend API"],
    accent: "blue",
    locked: true,
    stages: {
      idea: "Apply production-grade defense-in-depth defaults and turn PIN discovery into a desk puzzle",
      design: "Accessible dial padlock dialog paired with sticky-note and sudo terminal clues",
      build:
        "Server/client validation parity in src/lib/validation.ts and IP rate limiter in rateLimit.ts",
      deploy: "Security headers asserted live on every Playwright E2E test run",
    },
    linkLabel: "Case Study",
    href: "https://github.com/papun-00/nihar-portfolio/blob/main/next.config.ts",
  },
  {
    id: "testing-ci-pipeline",
    monoLabel: "05 · QUALITY · CI/CD & E2E",
    title: "Testing, CI/CD & Lighthouse 100",
    description:
      "Automated quality pipeline engineered for this repository: Vitest unit & RTL tests, Playwright E2E browser suite, ESLint, Prettier, strict TypeScript, GitHub Actions CI, and Dependabot.",
    summary: "Vitest + Playwright E2E + GitHub Actions + Lighthouse 100",
    highlights: [
      "Unit & RTL tests covering navbar, contact form validation, terminal, padlock, achievements, and APIs",
      "Playwright E2E tests verifying zero console/HTTP errors, PDF download, easter eggs & 390px mobile view",
      "GitHub Actions CI running lint, format:check, typecheck, test, build & E2E on every push/PR",
    ],
    tags: ["Vitest", "Testing Library", "Playwright", "GitHub Actions", "Lighthouse 100"],
    accent: "amber",
    stages: {
      idea: "Guarantee zero regressions across 3D graphics, API endpoints, and mobile accessibility",
      design: "Clear Conventional Commits workflow with main/develop branches and PR CI gating",
      build:
        "Integrated Vitest jsdom harness, Playwright standalone Next server, and PDF generation script",
      deploy: "100/100/100/100 Lighthouse Desktop & Mobile plus Vercel-ready configuration",
    },
    linkLabel: "Case Study",
    liveUrl: "#resume",
    href: "https://github.com/papun-00/nihar-portfolio/blob/main/.github/workflows/ci.yml",
  },
];

export const CLOUD_DEVOPS_STACK = [
  {
    name: "Git",
    role: "Version Control & Branching",
    detail:
      "Clean commit history, feature branching, code review hygiene, and reproducible workflows.",
  },
  {
    name: "GitHub",
    role: "Collaboration & CI Automation",
    detail:
      "Pull requests, issue tracking, repository security checks, and automated build pipelines.",
  },
  {
    name: "Docker",
    role: "Containerized Environments",
    detail:
      "Portable multi-stage builds, consistent dev-to-prod parity, and isolated service stacks.",
  },
  {
    name: "AWS",
    role: "Cloud Infrastructure",
    detail:
      "Exploring scalable compute, storage, IAM least-privilege security, and cloud deployment.",
  },
];

export const QUANTUM_TOPICS = [
  {
    label: "Superposition & Bloch Sphere",
    detail:
      "Visualizing single-qubit states |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩ on the unit sphere.",
  },
  {
    label: "Quantum Gates & Circuits",
    detail:
      "Exploring Hadamard, Pauli-X/Y/Z, and CNOT gates to build entanglement and interference.",
  },
  {
    label: "Post-Quantum Security Curiosity",
    detail:
      "Bridging cybersecurity and quantum computing to understand tomorrow's cryptographic landscape.",
  },
];
