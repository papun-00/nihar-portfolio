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
    id: "nexovate-media",
    monoLabel: "01 · BRANDING STUDIO · WEB",
    title: "Nexovate Media",
    description:
      "Modular, CSP-hardened branding and digital marketing studio website built with zero-build-step ES6 modules, 14 horizontal-scroll panels, an interactive ROI estimator (INR/USD), native dialogs, and EN/HI/OR i18n.",
    summary:
      "Live interactive branding studio featuring 14 scroll panels, multilingual EN/HI/OR UI, and Trusted Types CSP.",
    highlights: [
      "14 interactive horizontal-scroll desktop panels with responsive vertical mobile layout",
      "Real-time campaign analytics switcher (7D/30D/90D/YTD) and INR/USD ROI estimator",
      "Defense-in-depth client security with strict CSP, Trusted Types, honeypot, and zero innerHTML sinks",
    ],
    tags: ["HTML5", "CSS3", "ES6 Modules", "Canvas 2D", "i18n (EN/HI/OR)", "CSP"],
    accent: "blue",
    stages: {
      idea: "Deliver a zero-bundler, instant-loading digital agency showcase for Bhubaneswar's Nexovate Media",
      design:
        "14-panel horizontal editorial system with custom CSS tokens and multilingual typography",
      build:
        "Modular ES6 scripts, Canvas hero network, ROI calculator, and native accessible <dialog> modals",
      deploy: "Hardened CSP/Trusted Types policies and live production hosting on GitHub Pages",
    },
    linkLabel: "Case Study",
    liveUrl: "https://papun-00.github.io/Nexovate-Media/",
    href: "https://github.com/papun-00/Nexovate-Media",
  },
  {
    id: "alashore-marine-exports",
    monoLabel: "02 · RUST · FULL STACK WEB",
    title: "Alashore Marine Exports",
    description:
      "Full-stack Rust web application for an Indian frozen seafood exporter, uniting a Dioxus 0.6 WebAssembly SPA styled with Tailwind CSS & IBM Carbon tokens and an OWASP-hardened Axum 0.7 REST API.",
    summary:
      "Three-crate Rust workspace (Dioxus 0.6 WASM + Axum 0.7 API + shared contracts) with 43 passing tests.",
    highlights: [
      "Config-driven product catalog with HS codes, export certifications, stats, and buyer inquiry workflows",
      "Shared Rust types crate enforcing compile-time API contract safety across frontend and backend",
      "OWASP security middleware (CSP, X-Frame-Options, CORS allowlist, input sanitization) & 43 workspace tests",
    ],
    tags: ["Rust", "Dioxus 0.6 (WASM)", "Axum 0.7", "Tailwind CSS", "IBM Carbon", "OWASP"],
    accent: "amber",
    stages: {
      idea: "Engineer an end-to-end, memory-safe B2B seafood export portal and inquiry backend in Rust",
      design:
        "IBM Carbon monochrome/blue visual language with clean export specs and certification badges",
      build:
        "Dioxus 0.6 WASM frontend, Axum 0.7 handlers/middleware, and shared payload validation crate",
      deploy:
        "43 Cargo workspace integration tests, clippy verification, and public GitHub repository",
    },
    linkLabel: "Case Study",
    href: "https://github.com/papun-00/alashore-marine-exports",
  },
  {
    id: "nexora-workflow-platform",
    monoLabel: "03 · SAAS · FULL STACK",
    title: "Nexora Workflow Platform",
    description:
      "Multi-tenant SaaS workflow and productivity platform built in a pnpm monorepo with Next.js 15, NestJS 11, PostgreSQL RLS, Prisma, Socket.IO, and BullMQ automation rules.",
    summary:
      "Real-time collaborative Kanban boards, Trigger-Condition-Action automation, and Argon2id + rotating JWT security.",
    highlights: [
      "Five-stage collaborative Kanban board synchronized live across workspaces via Socket.IO",
      "BullMQ Trigger → Condition → Action rule engine paired with PostgreSQL Row-Level Security (RLS)",
      "Argon2id authentication, JWT token-family rotation, Recharts velocity telemetry, and 51/51 E2E checks",
    ],
    tags: ["Next.js 15", "NestJS 11", "TypeScript", "PostgreSQL", "Prisma", "BullMQ"],
    accent: "blue",
    stages: {
      idea: "Replace fragmented team trackers and spreadsheets with one unified, multi-tenant workflow hub",
      design:
        "Command palette navigation (Ctrl+K), sprint roadmap views, telemetry curves, and theme persistence",
      build:
        "pnpm monorepo uniting Next.js App Router web UI, NestJS API, Prisma ORM, and Redis queues",
      deploy:
        "Docker Compose stack, PostgreSQL migrations & seeding, and GitHub Actions CI + E2E test suite",
    },
    linkLabel: "Case Study",
    href: "https://github.com/papun-00/nexora-workflow-platform",
  },
  {
    id: "cyfen-labs",
    monoLabel: "04 · SECURITY · INTERNSHIP",
    title: "Cyfen Labs",
    description:
      "Security engineering work as Trainee System Engineer Intern at Cyfen Labs Private Limited, focused on defensive web tooling, secure system architecture, and hardened full stack applications.",
    summary:
      "Security engineering internship & defensive web tooling initiative focused on safe defaults and resilient systems.",
    highlights: [
      "Applied OWASP security controls, clean trust boundaries, and input validation across web builds",
      "Explored web application hardening, containerized workflows, and automated security telemetry",
      "Built practical security prototypes combining full stack engineering with defensive diagnostics",
    ],
    tags: ["Cybersecurity", "Docker", "AWS", "Node.js", "OWASP"],
    accent: "blue",
    locked: true,
    stages: {
      idea: "Bridge full stack engineering with practical defensive security workflows at Cyfen Labs",
      design:
        "Technical architecture grounded in least privilege, safe defaults, and precision telemetry",
      build: "Modular security tooling experiments, containerized services, and hardened templates",
      deploy: "Continuous verification across infrastructure, testing, and security audits",
    },
    linkLabel: "Case Study",
  },
  {
    id: "nr-cyber-portfolio",
    monoLabel: "05 · SECURITY LAB · WEB",
    title: "NR Cyber Defense Portfolio",
    description:
      "Interactive cybersecurity defense station featuring a real-time WAF & SQLi/XSS injection sandbox, HTTP security header & TLS auditor, port recon scanner, WebCrypto SHA-256 hasher, and entropy lab.",
    summary:
      "Client-side security testing suite with WAF sandbox, header auditor, packet sniffer, and CLI built in React 19.",
    highlights: [
      "Live WAF & injection vector defense sandbox detecting SQLi, XSS, RCE, and path traversal payloads",
      "WebCrypto SHA-256 cryptographic hasher and Shannon password entropy calculator",
      "Simulated packet sniffer, port recon scanner, and dual light/obsidian cyber theme system",
    ],
    tags: ["React 19", "Vite 8", "Tailwind CSS v4", "WebCrypto API", "Framer Motion", "AppSec"],
    accent: "amber",
    stages: {
      idea: "Turn passive security skills into an interactive browser-based defense & diagnostics playground",
      design:
        "Dual high-contrast light and obsidian cyber color systems with interactive terminal widgets",
      build:
        "React 19 + React Router v7 modules with WebCrypto API, Web Audio synthesizer, and Motion animations",
      deploy: "Production Vite bundle and public source repository on GitHub",
    },
    linkLabel: "Case Study",
    href: "https://github.com/papun-00/nr-portfolio",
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
