export interface NavMenuItem {
  num: string;
  label: string;
  targetId: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
}

export const VAULT_PASSCODE = "0802";

export const SITE_META = {
  title: "Nihar Ranjan Mohapatra | Full Stack Developer",
  description:
    "Interactive 3D developer portfolio of Nihar Ranjan Mohapatra — Full Stack Developer and B.Tech CSE student at Gandhi Engineering College, Bhubaneswar, India built with TypeScript, JavaScript, HTML5, CSS3, Next.js 16, React 19, Three.js, Tailwind CSS v4, and GSAP.",
  author: "Nihar Ranjan Mohapatra",
  location: "Bhubaneswar, Odisha, India",
  email: "nmohapatra079@gmail.com",
  github: "https://github.com/papun-00",
  linkedin: "https://www.linkedin.com/in/nihar-mohapatra/",
  resumeFileName: "Nihar Ranjan Mohapatra – Résumé.pdf",
  resumePath: "/Nihar-Ranjan-Mohapatra-Resume.pdf",
  motto: "Code. Secure. Build. Repeat.",
};

export const HERO_CODE_LINES = [
  "const nihar = {",
  '  name: "Nihar Ranjan Mohapatra",',
  '  role: "Full Stack Developer",',
  '  education: "B.Tech CSE",',
  '  stack: ["TypeScript", "Next.js", "React 19", "Three.js", "Tailwind"],',
  '  interests: ["AI", "Cybersecurity", "Quantum Computing"],',
  '  motto: "Code. Secure. Build. Repeat.",',
  '  status: "open to opportunities"',
  "};",
];

export const PROJECT_BUILD_STACK = [
  {
    label: "Languages",
    value: "TypeScript, JavaScript, HTML5, CSS3, GLSL / WebGL",
  },
  {
    label: "3D & Frontend",
    value: "Next.js 16, React 19, Three.js, React Three Fiber, Tailwind CSS v4, GSAP",
  },
  {
    label: "APIs & Security",
    value: "Next.js Route Handlers (/api/chat, /api/contact), CSP, HSTS, Rate Limiting",
  },
  {
    label: "Testing & CI/CD",
    value: "Vitest, React Testing Library, Playwright E2E, GitHub Actions, ESLint",
  },
];

export const NAV_DRAWER_ITEMS: NavMenuItem[] = [
  { num: "01", label: "Home", targetId: "home" },
  { num: "02", label: "Work", targetId: "work" },
  { num: "03", label: "Projects", targetId: "projects" },
  { num: "04", label: "Journey", targetId: "journey" },
  { num: "05", label: "Contact", targetId: "contact" },
  { num: "06", label: "Résumé", targetId: "resume" },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "first_visit",
    title: "Night Desk Explorer",
    description: "Entered Nihar's interactive 3D developer workspace.",
  },
  {
    id: "cloud_rack",
    title: "Cloud & Container Curious",
    description: "Inspected the 3D Server Rack & Docker whale toy.",
  },
  {
    id: "quantum_drag",
    title: "Quantum Observer",
    description: "Interacted with the floating Bloch sphere qubit.",
  },
  {
    id: "robot_chat",
    title: "Hello, Companion",
    description: "Opened the interactive desk robot assistant.",
  },
  {
    id: "cipher_cracker",
    title: "Cipher Cracker",
    description: "Cracked the 4-digit padlock to unlock the Hardened Security & Padlock Vault.",
  },
  {
    id: "terminal_hacker",
    title: "Shell Access",
    description: "Executed a command inside the monitor terminal.",
  },
  {
    id: "odisha_heritage",
    title: "Pride of Odisha",
    description: "Inspected the Konark Chakra clock or Pattachitra art.",
  },
  {
    id: "lofi_vibes",
    title: "Late Night Lo-Fi",
    description: "Tuned into the tabletop lo-fi radio synthesizer.",
  },
];

export const TOUR_STOPS = [
  { id: "home", label: "01 · Desk Overview" },
  { id: "work", label: "02 · Monitor & Work" },
  { id: "projects", label: "03 · Case Studies" },
  { id: "skills", label: "04 · Skills Book" },
  { id: "arcade", label: "05 · Retro Mini-Game" },
  { id: "resume", label: "06 · Résumé PDF" },
  { id: "journey", label: "07 · Journey" },
  { id: "beyond", label: "08 · Beyond Code" },
  { id: "contact", label: "09 · Contact" },
];
