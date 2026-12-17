# Nihar Ranjan Mohapatra — Interactive 3D Developer Portfolio

> **Code. Secure. Build. Repeat.** — An interactive 3D night-desk developer workspace built with **TypeScript**, **JavaScript**, **HTML5**, **CSS3**, **Next.js 16**, **React 19**, **Three.js / React Three Fiber**, **Tailwind CSS v4**, and **GSAP**.

- **Live Website (Phone & Desktop HTTPS):** [https://papun-00.github.io/nihar-portfolio/](https://papun-00.github.io/nihar-portfolio/) (auto-deployed via GitHub Pages)
- **GitHub Repository:** [github.com/papun-00/nihar-portfolio](https://github.com/papun-00/nihar-portfolio)
- **Local Preview (Same Computer):** [`http://localhost:3200`](http://localhost:3200) (runs on `0.0.0.0:3200` via `npm run dev` or `npm run start:local`; on a phone over Wi-Fi use your computer's LAN IP such as `http://10.59.203.179:3200` with macOS Firewall allowing `node`, or open the HTTPS GitHub Pages link above on any network)
- **Optional Vercel Production Deployment:** Follow the [Vercel Deployment](#deployment-vercel) steps below — use a unique project slug such as `nihar-ranjan-portfolio` since `nihar-portfolio.vercel.app` and `nihar.dev` belong to unrelated owners.
- **Walkthrough Demo Videos (LinkedIn-ready MP4):** [Desktop Demo (`nihar-portfolio-demo.mp4`)](docs/media/nihar-portfolio-demo.mp4) · [Mobile Demo (`nihar-portfolio-mobile-demo.mp4`)](docs/media/nihar-portfolio-mobile-demo.mp4)
- **LinkedIn Carousel PDF & Post Pack:** [10-Slide Swipeable PDF (`nihar-portfolio-linkedin-carousel.pdf`)](docs/media/nihar-portfolio-linkedin-carousel.pdf) · [Captions & Upload Guide (`docs/LINKEDIN_POST.md`)](docs/LINKEDIN_POST.md)

---

## About This Project

This portfolio replaces static developer cards with a tactile **interactive 3D night-desk developer studio** engineered from scratch for **Nihar Ranjan Mohapatra** (Full Stack Developer & B.Tech CSE student at Gandhi Engineering College, Bhubaneswar, Odisha, India).

Visitors can explore 9 guided camera chapters, interact directly with 3D desk props (a monitor terminal, a 4-digit padlock vault puzzle, a server rack, a draggable Bloch sphere qubit, a live Konark Chakra clock & Pattachitra art, a Web Audio lo-fi synthesizer, and a 60fps Canvas 2D globe), play a 32-diamond retro mini-game, preview and download the generated résumé PDF, and ask questions using the built-in Interactive Desk Companion.

### Languages & Technologies Built With

| Layer                     | Languages & Tools                                                                                                                                                                             |
| :------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core Languages**        | **TypeScript** (strict mode), **JavaScript (ES2022+)**, **HTML5**, **CSS3**, **GLSL / WebGL Shaders**                                                                                         |
| **Framework & UI**        | **Next.js 16** (App Router, Turbopack, Cache Components), **React 19**, **Tailwind CSS v4**, **Phosphor Icons**                                                                               |
| **3D, Graphics & Motion** | **Three.js**, **`@react-three/fiber`**, **`@react-three/drei`**, **GSAP + ScrollTrigger**, **Lenis**, **HTML5 Canvas 2D**, **Web Audio API**                                                  |
| **APIs & Security**       | Next.js Route Handlers (`/api/chat` built-in Desk Companion, `/api/contact` with optional Resend delivery), IP rate limiting, honeypot protection, strict CSP, HSTS & `X-Frame-Options: DENY` |
| **Testing & CI/CD**       | **Vitest**, **React Testing Library**, **Playwright** E2E, **ESLint**, **Prettier**, **GitHub Actions**, **Dependabot**, **Lighthouse 100/100/100/100**                                       |

---

## Core Modules in This Repository

| Module                                | Stack                                                  | Repository Link                                                                                                                                |
| :------------------------------------ | :----------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| **Interactive 3D Developer Desk**     | Next.js 16, React 19, Three.js, R3F, GSAP, Lenis       | [`src/components/3d`](https://github.com/papun-00/nihar-portfolio/tree/main/src/components/3d)                                                 |
| **Interactive Desk Companion**        | TypeScript, Next.js Route Handler, Rate Limiting       | [`src/app/api/chat/route.ts`](https://github.com/papun-00/nihar-portfolio/blob/main/src/app/api/chat/route.ts)                                 |
| **Monitor Terminal & Retro Arcade**   | TypeScript, HTML5 Canvas 2D, Tailwind CSS v4           | [`src/components/sections/RetroMiniGame.tsx`](https://github.com/papun-00/nihar-portfolio/blob/main/src/components/sections/RetroMiniGame.tsx) |
| **Hardened Security & Padlock Vault** | CSP, X-Frame-Options, HSTS, Validation, `0802` Padlock | [`next.config.ts`](https://github.com/papun-00/nihar-portfolio/blob/main/next.config.ts)                                                       |
| **Testing, CI/CD & Lighthouse 100**   | Vitest, Playwright E2E, GitHub Actions, Dependabot     | [`.github/workflows/ci.yml`](https://github.com/papun-00/nihar-portfolio/blob/main/.github/workflows/ci.yml)                                   |

---

## Screenshots & Media

| 3D Night Desk Hero                                    | Architecture & Modules                                       | Terminal Easter Egg                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| ![3D Night Desk Hero](docs/media/01-hero-3d-desk.png) | ![Architecture and Modules](docs/media/02-projects-work.png) | ![Monitor Terminal Easter Egg](docs/media/03-terminal-easter-egg.png) |

| Interactive Desk Companion                                          | Contact & Hologram Globe                                           | Mobile Responsive View                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------- |
| ![Interactive Desk Companion](docs/media/04-ai-robot-assistant.png) | ![Contact and Hologram Globe](docs/media/05-contact-and-globe.png) | ![Mobile Responsive View](docs/media/06-mobile-view.png) |

| 4-Digit Security Padlock (`0802`)                                   | Skills Book Spread                                   | Retro Arcade Mini-Game                                    |
| ------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| ![4-Digit Padlock Puzzle](docs/media/07-padlock-security-vault.png) | ![Skills Book Spread](docs/media/08-skills-book.png) | ![Retro Arcade Game](docs/media/09-retro-arcade-game.png) |

| Daylight Theme & 3D Bloch Sphere Qubit                                 |
| ---------------------------------------------------------------------- |
| ![Bloch Sphere Qubit Daylight](docs/media/10-bloch-qubit-daylight.png) |

---

## Features

- **Interactive 3D Developer Desk (Three.js / R3F):**
  - Dynamic **Day / Evening / Night** lighting synced to local time plus a tactile **Lights off / Lights on** hanging pull-cord toggle.
  - **Lazy-loaded WebGL canvas** with instant 2D atmospheric fallback (`DeskFallback`) and automatic **Lite 2D mode** on mobile or low-end hardware.
  - Full **`prefers-reduced-motion`** support across animations, 3D oscillations, smooth scroll, and custom cursor.
- **Clickable 3D Props & Easter Eggs:**
  - **Primary VS Code Monitor (`>_ Terminal`):** Interactive shell supporting `help`, `about`, `projects`, `skills`, `contact`, `sudo`, and `clear`.
  - **4-Digit Padlock Puzzle:** Crack the code (`0802` — `0` + B.Tech CGPA digits) to unlock Card 04 (**Hardened Security & Padlock Vault**).
  - **Server Rack & Docker Whale:** Inspect Git, GitHub, Docker, and AWS tooling.
  - **Draggable Bloch Sphere Qubit:** Interactive 3D quantum state vector inspector (`θ`, `φ`, and basis probabilities).
  - **Konark Chakra Wall Clock & Pattachitra Art:** Live Bhubaneswar IST clock and Odisha heritage showcase.
  - **Lo-Fi Desk Radio:** Zero-dependency Web Audio API Rhodes-style chord synthesizer (off by default).
  - **Hologram Globe:** 60fps Canvas 2D wireframe globe focused on Bhubaneswar (`20.2961° N · 85.8245° E`).
- **Interactive Desk Companion (`RobotCompanion`):**
  - Pointer-following desktop assistant backed by `/api/chat` answering questions about project architecture, languages, modules, skills, education, and contact links without external API dependencies.
- **Portfolio Chapters & Mini-Game:**
  - **Guided Camera Tour** across all 9 chapters (`Desk Overview`, `Work`, `Case Studies`, `Skills Book`, `Retro Mini-Game`, `Résumé PDF`, `Journey`, `Beyond Code`, `Contact`).
  - **Playable Side-Monitor Arcade:** 32-diamond _Code Block Runner_ platformer with keyboard and mobile touch controls.
  - **Interactive Résumé Viewer & PDF Download:** Clean preview plus instant download of `/Nihar-Ranjan-Mohapatra-Resume.pdf`.
  - **Achievement System:** 8 unlockable workspace milestones with persistent `localStorage` state and toast notifications.
- **Production Security & Reliability:**
  - Strict CSP, `X-Frame-Options: DENY`, `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`, and HSTS configured in `next.config.ts`.
  - IP-based rate limiting, honeypot spam protection, and shared client/server input validation on `/api/chat` and `/api/contact`.

---

## Folder Structure

```text
.
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # Lint, format, typecheck, unit, build, Playwright E2E
│   │   └── pages.yml           # Automatic GitHub Pages static deployment on main
│   └── dependabot.yml          # Weekly npm & GitHub Actions dependency updates
├── docs/
│   └── media/                  # Real screenshots (.png) & LinkedIn demo video (.webm)
├── e2e/
│   └── portfolio.spec.ts       # Playwright end-to-end tests
├── public/
│   └── Nihar-Ranjan-Mohapatra-Resume.pdf
├── scripts/
│   ├── build-gh-pages.mjs      # Reproducible static export build for GitHub Pages
│   └── generate-resume-pdf.mjs # Reproducible PDF résumé generator
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts   # Rate-limited built-in Desk Companion endpoint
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

| Variable                  | Required | Description                                                       |
| ------------------------- | -------- | ----------------------------------------------------------------- |
| `CONTACT_RECIPIENT_EMAIL` | Optional | Destination email for contact submissions                         |
| `CONTACT_FROM_EMAIL`      | Optional | Sender address when `RESEND_API_KEY` is configured                |
| `RESEND_API_KEY`          | Optional | Resend API key for forwarding contact form messages via email     |
| `NEXT_PUBLIC_SITE_URL`    | Optional | Canonical site URL for OpenGraph, `robots.txt`, and `sitemap.xml` |

### 3. Run Locally (Desktop & Phone Wi-Fi)

```bash
npm run dev
```

- **Same computer:** Open [http://localhost:3200](http://localhost:3200). To serve the production build locally, run `npm run build && npm run start:local`.
- **On a phone over the same Wi-Fi:** `localhost` on a phone points to the phone itself, not your computer. Find your Mac LAN IP (`ipconfig getifaddr en0`), run `npm run dev` or `npm run start:local` (binds `0.0.0.0:3200`), ensure macOS Firewall allows incoming connections for Node.js (**System Settings → Network → Firewall**), and open `http://<YOUR_MAC_IP>:3200` on your phone — or open [https://papun-00.github.io/nihar-portfolio/](https://papun-00.github.io/nihar-portfolio/) on any network.

### 4. Verify & Test

```bash
npm run lint         # ESLint check
npm run format:check # Prettier check
npm run typecheck    # Next.js typegen + TypeScript strict check
npm test             # Vitest unit & component suite
npm run build        # Production Next.js build
npm run build:pages  # Static export build for GitHub Pages (./out)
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
5. Expand **Environment Variables** and add your optional variables (`CONTACT_RECIPIENT_EMAIL`, `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`).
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
