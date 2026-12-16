# Nihar Ranjan Mohapatra — Interactive 3D Developer Portfolio

> **Code. Secure. Build. Repeat.** — An interactive 3D night-desk developer workspace built with Next.js 16, React Three Fiber, GSAP, Tailwind CSS, and an AI desk companion powered by Anthropic Claude.

- **GitHub Repository:** [github.com/papun-00/nihar-portfolio](https://github.com/papun-00/nihar-portfolio)
- **Live Deployment:** Pending your Vercel connection (follow the [Vercel Deployment](#deployment-vercel) steps below — use a unique project slug such as `nihar-ranjan-portfolio` since `nihar-portfolio.vercel.app` and `nihar.dev` are already claimed by unrelated owners).
- **Walkthrough Demo Video (LinkedIn-ready):** [docs/media/nihar-portfolio-demo.webm](docs/media/nihar-portfolio-demo.webm)

---

## Screenshots & Media

| 3D Night Desk Hero                                    | Real Projects & Padlock                                  | Terminal Easter Egg                                                   |
| ----------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| ![3D Night Desk Hero](docs/media/01-hero-3d-desk.png) | ![Projects and Padlock](docs/media/02-projects-work.png) | ![Monitor Terminal Easter Egg](docs/media/03-terminal-easter-egg.png) |

| AI Desk Companion (Claude)                                  | Contact & Hologram Globe                                           | Mobile Responsive View                                   |
| ----------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------- |
| ![AI Robot Companion](docs/media/04-ai-robot-assistant.png) | ![Contact and Hologram Globe](docs/media/05-contact-and-globe.png) | ![Mobile Responsive View](docs/media/06-mobile-view.png) |

---

## Featured Projects (Verified from `papun-00` Repositories)

| Project                              | Stack                                                                 | Links                                                                                                          |
| ------------------------------------ | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Nexovate Media** (Branding Studio) | HTML5, CSS3, ES6 Modules, Canvas 2D, EN/HI/OR i18n, CSP/Trusted Types | [Live Demo](https://papun-00.github.io/Nexovate-Media/) · [GitHub](https://github.com/papun-00/Nexovate-Media) |
| **Alashore Marine Exports**          | Rust, Dioxus 0.6 (WASM), Axum 0.7, Tailwind CSS, IBM Carbon, OWASP    | [GitHub](https://github.com/papun-00/alashore-marine-exports)                                                  |
| **Nexora Workflow Platform**         | Next.js 15, NestJS 11, TypeScript, PostgreSQL RLS, Prisma, BullMQ     | [GitHub](https://github.com/papun-00/nexora-workflow-platform)                                                 |
| **Cyfen Labs Private Limited**       | Trainee System Engineer Intern — OWASP & security engineering         | Unlocked in-app via `0802` padlock                                                                             |
| **NR Cyber Defense Portfolio**       | React 19, Vite 8, Tailwind CSS v4, WebCrypto API, WAF Sandbox         | [GitHub](https://github.com/papun-00/nr-portfolio)                                                             |

---

## Features

- **Interactive 3D Developer Desk (Three.js / R3F):**
  - Dynamic **Day / Evening / Night** lighting synced to local time plus a tactile **Lights off / Lights on** hanging pull-cord toggle.
  - **Lazy-loaded WebGL canvas** with instant 2D atmospheric fallback (`DeskFallback`) and automatic **Lite 2D mode** on mobile or low-end hardware.
  - Full **`prefers-reduced-motion`** support across animations, 3D oscillations, smooth scroll, and custom cursor.
- **Clickable 3D Props & Easter Eggs:**
  - **Primary VS Code Monitor (`>_ Terminal`):** Interactive shell supporting `help`, `about`, `projects`, `skills`, `contact`, `sudo`, and `clear`.
  - **4-Digit Padlock Puzzle:** Crack the code (`0802` — `0` + B.Tech CGPA digits) to unlock the **Cyfen Labs** security internship case study.
  - **Server Rack & Docker Whale:** Inspect Git, GitHub, Docker, and AWS tooling.
  - **Draggable Bloch Sphere Qubit:** Interactive 3D quantum state vector inspector (`θ`, `φ`, and basis probabilities).
  - **Konark Chakra Wall Clock & Pattachitra Art:** Live Bhubaneswar IST clock and Odisha heritage showcase.
  - **Lo-Fi Desk Radio:** Zero-dependency Web Audio API Rhodes-style chord synthesizer (off by default).
  - **Hologram Globe:** 60fps Canvas 2D wireframe globe focused on Bhubaneswar (`20.2961° N · 85.8245° E`).
- **AI Desk Companion (`RobotCompanion`):**
  - Pointer-following desktop assistant backed by `/api/chat` using the Anthropic Claude Messages API, with graceful offline profile fallback when no API key is configured.
- **Portfolio Chapters & Mini-Game:**
  - **Guided Camera Tour** across all 9 chapters (`Desk Overview`, `Work`, `Case Studies`, `Skills Book`, `Retro Mini-Game`, `Résumé PDF`, `Journey`, `Beyond Code`, `Contact`).
  - **Playable Side-Monitor Arcade:** 32-diamond _Code Block Runner_ platformer with keyboard and mobile touch controls.
  - **Interactive Résumé Viewer & PDF Download:** Clean preview plus instant download of `/Nihar-Ranjan-Mohapatra-Resume.pdf`.
  - **Achievement System:** 8 unlockable workspace milestones with persistent `localStorage` state and toast notifications.
- **Production Security & Reliability:**
  - Strict CSP, `X-Frame-Options: DENY`, `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`, and HSTS configured in `next.config.ts`.
  - IP-based rate limiting, honeypot spam protection, and shared client/server input validation on `/api/chat` and `/api/contact`.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript (strict mode)
- **Styling & Animation:** Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Phosphor Icons
- **3D & Graphics:** Three.js, `@react-three/fiber`, `@react-three/drei`, HTML5 Canvas 2D, Web Audio API
- **AI & Backend:** Next.js Route Handlers (`/api/chat`, `/api/contact`), Anthropic Claude API, optional Resend email delivery
- **Testing & Quality:** Vitest, React Testing Library, Playwright, ESLint, Prettier, Lighthouse (100/100/100/100 Desktop & Mobile)
- **CI/CD & Hosting:** GitHub Actions, Dependabot, Vercel

---

## Folder Structure

```text
.
├── .github/
│   ├── workflows/ci.yml        # Lint, format, typecheck, unit, build, Playwright E2E
│   └── dependabot.yml          # Weekly npm & GitHub Actions dependency updates
├── docs/
│   └── media/                  # Real screenshots (.png) & LinkedIn demo video (.webm)
├── e2e/
│   └── portfolio.spec.ts       # Playwright end-to-end tests
├── public/
│   └── Nihar-Ranjan-Mohapatra-Resume.pdf
├── scripts/
│   └── generate-resume-pdf.mjs # Reproducible PDF résumé generator
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts   # Rate-limited Claude AI companion endpoint
│   │   │   └── contact/route.ts# Rate-limited & validated contact form endpoint
│   │   ├── globals.css
│   │   ├── icon.tsx
│   │   ├── layout.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── 3d/                 # Desk scene, robot, qubit, server rack, padlock, radio, globe
│   │   ├── sections/           # Hero, Work, SkillsBook, RetroMiniGame, Resume, Journey, BeyondCode, Contact
│   │   ├── ui/                 # Navbar & drawer, buttons, glass cards, achievements & toasts, loading pill, cursor
│   │   └── PortfolioExperience.tsx
│   ├── data/                   # Single source of truth: profile.ts, projects.ts, skills.ts, journey.ts
│   ├── hooks/                  # useLoFiRadio, useReducedMotion, useHoverCursor
│   ├── lib/                    # rateLimit.ts, validation.ts, padlock.ts, terminal.ts, siteUrl.ts
│   └── test/                   # Vitest + React Testing Library test suite
├── .env.example
├── next.config.ts
├── playwright.config.ts
├── vercel.json
└── vitest.config.mts
```

---

## Getting Started

### Prerequisites

- Node.js `>= 22.0.0`
- npm `>= 10`

### 1. Install Dependencies

```bash
git clone https://github.com/papun-00/nihar-portfolio.git
cd nihar-portfolio
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and populate secrets locally (never commit `.env.local`):

```bash
cp .env.example .env.local
```

| Variable                  | Required | Description                                                                                      |
| ------------------------- | -------- | ------------------------------------------------------------------------------------------------ |
| `ANTHROPIC_API_KEY`       | Optional | Claude API key for live AI robot responses (falls back to built-in profile replies when omitted) |
| `ANTHROPIC_MODEL`         | Optional | Claude model ID (defaults to `claude-sonnet-4-20250514`)                                         |
| `CONTACT_RECIPIENT_EMAIL` | Optional | Destination email for contact submissions                                                        |
| `CONTACT_FROM_EMAIL`      | Optional | Sender address when `RESEND_API_KEY` is configured                                               |
| `RESEND_API_KEY`          | Optional | Resend API key for forwarding contact form messages via email                                    |
| `NEXT_PUBLIC_SITE_URL`    | Optional | Canonical site URL for OpenGraph, `robots.txt`, and `sitemap.xml`                                |

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Verify & Test

```bash
npm run lint         # ESLint check
npm run format:check # Prettier check
npm run typecheck    # Next.js typegen + TypeScript strict check
npm test             # Vitest unit & component suite
npm run build        # Production Next.js build
npm run test:e2e     # Playwright end-to-end suite
```

---

## Deployment (Vercel)

Connecting this GitHub repository to Vercel enables automatic CI/CD deployments:

- **Pushes to `main`** automatically deploy to **Production**.
- **Pull Requests** automatically generate a live **Preview URL**.

### Step-by-Step Setup

1. Sign in to [vercel.com](https://vercel.com) with your GitHub account (`papun-00`).
2. Click **Add New... → Project** and import **`papun-00/nihar-portfolio`**.
3. Set a unique **Project Name** (for example `nihar-ranjan-portfolio` or `papun-nihar-portfolio` — `nihar-portfolio.vercel.app` is already taken by another Vercel user).
4. Keep the detected **Next.js** framework preset (`npm run build`).
5. Expand **Environment Variables** and add your secrets (`ANTHROPIC_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, and optionally `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`).
6. Click **Deploy**.

Alternatively, deploy straight from your terminal in two commands:

```bash
npx vercel login
npx vercel --prod --name nihar-ranjan-portfolio
```

---

## Connecting a Custom Domain

Once your Vercel project is live, you can attach a custom domain you own:

1. Open your project in the **Vercel Dashboard** and go to **Settings → Domains**.
2. Enter your domain (e.g., `your-custom-domain.dev`) and click **Add**.
3. Configure DNS records at your domain registrar as prompted by Vercel:
   - **Apex domain:** Add an `A` record pointing `@` to `76.76.21.21` (or the IP displayed in Vercel).
   - **Subdomain (`www`):** Add a `CNAME` record pointing `www` to `cname.vercel-dns.com`.
4. Wait for DNS propagation — Vercel automatically provisions and renews the **HTTPS/TLS certificate**.
5. Update `NEXT_PUBLIC_SITE_URL` in **Settings → Environment Variables** to `https://your-custom-domain.dev` and redeploy so OpenGraph, `robots.txt`, and `sitemap.xml` use your domain.

---

## Contact & Links

- **GitHub:** [https://github.com/papun-00](https://github.com/papun-00)
- **LinkedIn:** [https://www.linkedin.com/in/nihar-mohapatra/](https://www.linkedin.com/in/nihar-mohapatra/)
- **Email:** [nmohapatra079@gmail.com](mailto:nmohapatra079@gmail.com)

---

Licensed under the [MIT License](LICENSE).
