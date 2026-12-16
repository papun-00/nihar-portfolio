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
    id: "sample-project-01",
    monoLabel: "01 · SAMPLE · FULL STACK WEB",
    title: "Full Stack Web Application",
    description:
      "Sample placeholder project slot — replace with your own full stack web build, problem statement, key architecture decisions, and live deployment links in src/data/projects.ts.",
    summary: "Sample placeholder · Ready to customize in src/data/projects.ts",
    highlights: [
      "Add your primary application architecture and core user workflow highlights here",
      "Replace tech tags, summary copy, and deployment stages when publishing your project",
      "Supports optional Live Demo (liveUrl) and Source Repository (href) action pills",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    accent: "blue",
    stages: {
      idea: "Outline the core problem statement and target user journey for this build",
      design: "Define visual system tokens, layout structure, and responsive accessibility",
      build: "Implement frontend views, validated API handlers, and automated unit checks",
      deploy: "Configure production environment variables, security headers, and CI/CD",
    },
    linkLabel: "Case Study",
  },
  {
    id: "sample-project-02",
    monoLabel: "02 · SAMPLE · UI & DESIGN SYSTEM",
    title: "Responsive Frontend Showcase",
    description:
      "Sample placeholder project slot — showcase a user interface project, component library, interactive data experience, or responsive marketing site you want highlighted.",
    summary: "Sample placeholder · Frontend architecture & UI showcase",
    highlights: [
      "Highlight layout craft, motion polish, and Core Web Vitals optimization details",
      "Document reusable component primitives, semantic landmarks, and keyboard flows",
      "Customize this slot in src/data/projects.ts with screenshots or live links",
    ],
    tags: ["React", "TypeScript", "CSS3", "Accessibility"],
    accent: "amber",
    stages: {
      idea: "Identify user friction points and structure clear editorial visual hierarchy",
      design: "Create reusable design tokens, dark/light surfaces, and mobile breakpoints",
      build: "Build modular UI components tested across desktop and mobile viewports",
      deploy: "Ship static assets with fast caching and Lighthouse verification",
    },
    linkLabel: "Case Study",
  },
  {
    id: "sample-project-03",
    monoLabel: "03 · SAMPLE · BACKEND & CLOUD",
    title: "API & Cloud Service Pipeline",
    description:
      "Sample placeholder project slot — document a backend API service, database modeling workflow, containerized Docker stack, or automated deployment pipeline.",
    summary: "Sample placeholder · Backend services & containerized deployment",
    highlights: [
      "Summarize API contracts, relational schema design, and request validation boundaries",
      "Detail container setup, automated testing pipelines, and observability metrics",
      "Attach your repository URL once ready to share publicly",
    ],
    tags: ["Node.js", "PostgreSQL", "Docker", "GitHub Actions"],
    accent: "blue",
    stages: {
      idea: "Define data boundaries, authentication model, and API throughput goals",
      design: "Model clean service contracts, rate limits, and error recovery strategies",
      build: "Implement backend handlers, containerized local parity, and integration tests",
      deploy: "Automate builds, checks, and cloud hosting pipelines via CI",
    },
    linkLabel: "Case Study",
  },
  {
    id: "locked-vault-project",
    monoLabel: "04 · LOCKED · SECURITY SHOWCASE",
    title: "Featured Security Case Study",
    description:
      "Protected sample case study slot — unlocked via the desk padlock puzzle (0802). Replace with a cybersecurity write-up, internship highlight, or systems engineering project.",
    summary: "Protected case study slot · Update in src/data/projects.ts",
    highlights: [
      "Demonstrate security controls, input sanitization, CSP, or defensive diagnostics",
      "Highlight practical systems work, container isolation, or vulnerability remediation",
      "Customize title, highlights, and links cleanly in src/data/projects.ts",
    ],
    tags: ["Cybersecurity", "OWASP", "Docker", "AWS", "Node.js"],
    accent: "blue",
    locked: true,
    stages: {
      idea: "Pair full stack engineering fundamentals with defense-in-depth practices",
      design: "Establish least-privilege boundaries and safe configuration defaults",
      build: "Implement security headers, rate limiting, and verifiable automated checks",
      deploy: "Audit production posture and monitor runtime telemetry",
    },
    linkLabel: "Case Study",
  },
  {
    id: "sample-project-05",
    monoLabel: "05 · SAMPLE · TOOLS & AUTOMATION",
    title: "Developer Tooling & Automation",
    description:
      "Sample placeholder project slot — feature a CLI utility, AI-assisted workflow, interactive sandbox, or open-source helper tool once ready for your portfolio.",
    summary: "Sample placeholder · Interactive tooling & automation",
    highlights: [
      "Describe the developer workflow solved and measurable ergonomics or speed gains",
      "Include testable core logic, crisp CLI/UI documentation, and example usage",
      "Update or swap in additional projects directly inside src/data/projects.ts",
    ],
    tags: ["TypeScript", "Next.js", "Testing", "Automation"],
    accent: "amber",
    stages: {
      idea: "Spot repetitive manual workflow steps and design a clean developer tool",
      design: "Keep configuration minimal with clear defaults and helpful validation messages",
      build: "Write modular typed utilities with strict unit and E2E verification",
      deploy: "Publish documentation, sample usage, and automated CI quality gates",
    },
    linkLabel: "Case Study",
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
