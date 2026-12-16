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
  href?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "nexovate-media",
    monoLabel: "01 · HEALTHCARE · WEB",
    title: "Nexovate Media",
    description:
      "A modern medical website built with a calm visual hierarchy, structured service sections, and accessible navigation so visitors can find care information quickly.",
    summary:
      "End-to-end healthcare web presence focused on clarity, mobile readability, and dependable performance across devices.",
    highlights: [
      "Structured information architecture tailored for healthcare services and patient inquiries",
      "Responsive layout engineered for fast loading and clean mobile reading",
      "Consistent dark-and-light surface contrast with clear typography and accessible forms",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "UI/UX", "Responsive Web"],
    accent: "blue",
    stages: {
      idea: "Map patient and clinic discovery needs into clear service journeys",
      design: "Calm medical palette, trustworthy typography, and uncluttered card hierarchy",
      build: "Modular React components with semantic landmarks and responsive grid views",
      deploy: "Production build optimization, metadata setup, and cross-device verification",
    },
    linkLabel: "View project",
  },
  {
    id: "alashore-marine-exports",
    monoLabel: "02 · BUSINESS · WEB",
    title: "Alashore Marine Exports",
    description:
      "A corporate web presence for a marine and export company showcasing product categories, sourcing standards, and direct trade contact workflows.",
    summary:
      "Professional B2B business website designed to communicate reliability and global export readiness with straightforward product browsing.",
    highlights: [
      "Organized marine product catalog and company overview for international trade partners",
      "Clean visual pacing with durable responsive grids for desktop and mobile buyers",
      "Direct inquiry pathway built around clarity and trustworthy presentation",
    ],
    tags: ["React", "Next.js", "Web Design", "SEO", "Production UI"],
    accent: "amber",
    stages: {
      idea: "Translate export capabilities and product lines into an approachable web catalog",
      design: "Structured corporate layout balancing marine visuals with scannable specs",
      build: "Reusable product showcase sections and fast static page rendering",
      deploy: "SEO metadata tuning, image optimization, and live static hosting setup",
    },
    linkLabel: "View project",
  },
  {
    id: "kepler-gl",
    monoLabel: "03 · GEOSPATIAL · WEBGL",
    title: "Kepler.gl Geospatial",
    description:
      "WebGL-powered geospatial exploration workspace maintained via GitHub fork for rendering large-scale location datasets, trip paths, and dynamic spatial aggregations in the browser.",
    summary:
      "Large-scale location analytics suite built on deck.gl, MapLibre GL, React, Redux, and DuckDB workspaces.",
    highlights: [
      "Modular monorepo spanning @kepler.gl layers, schemas, DuckDB integration, and AI assistant packages",
      "Renders dense point clouds, arcs, polygons, and vector tile layers with interactive time filtering",
      "Embeddable React + Redux state architecture supporting customizable basemaps and UMD browser builds",
    ],
    tags: ["TypeScript", "React", "Redux", "deck.gl", "MapLibre GL", "WebGL"],
    accent: "amber",
    stages: {
      idea: "Explore high-volume geospatial and mobility datasets interactively in any modern browser",
      design:
        "Multi-layer GIS control panel with histogram timelines, color ramps, and dark map styling",
      build:
        "Deck.gl GPU layers, Redux task reducers, DuckDB queries, and typed modular workspaces",
      deploy:
        "Monorepo workspace tooling, browser UMD bundle builds, and public GitHub fork hosting",
    },
    linkLabel: "View project",
    href: "https://github.com/papun-00/kepler.gl",
  },
  {
    id: "cyfen-labs",
    monoLabel: "04 · SECURITY · VENTURE",
    title: "Cyfen Labs",
    description:
      "A technology and cybersecurity venture focused on security-first software engineering, defensive web tooling, and modern full stack infrastructure.",
    summary:
      "Independent engineering initiative uniting practical web security principles with cloud-ready application architecture.",
    highlights: [
      "Security-minded architecture focusing on safe defaults, clean boundaries, and resilience",
      "Exploration across web application hardening, containerized workflows, and cloud tooling",
      "Built as a practical launchpad for experiments in security engineering and modern software",
    ],
    tags: ["Cybersecurity", "Docker", "AWS", "Node.js", "Architecture"],
    accent: "blue",
    locked: true,
    stages: {
      idea: "Establish a dedicated engineering umbrella for secure web builds and security research",
      design: "Technical identity grounded in precision mono typography and restrained contrast",
      build: "Modular tooling experiments, containerized services, and security-first templates",
      deploy: "Continuous iteration across infrastructure, testing, and public documentation",
    },
    linkLabel: "View project",
  },
  {
    id: "nexora-workflow-platform",
    monoLabel: "05 · SAAS · FULL STACK",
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
    linkLabel: "View project",
    href: "https://github.com/papun-00/nexora-workflow-platform",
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
