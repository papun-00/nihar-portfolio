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

export const CYFEN_PASSCODE = "0802";

export const SITE_META = {
  title: "Nihar Ranjan Mohapatra | Full Stack Developer",
  description:
    "Interactive 3D developer portfolio of Nihar Ranjan Mohapatra — Full Stack Developer and B.Tech CSE student at Gandhi Engineering College, Bhubaneswar, India building with Next.js, NestJS, Rust, Cloud, and Cybersecurity.",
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
  '  stack: ["Next.js", "NestJS", "Rust", "Docker", "AWS"],',
  '  interests: ["AI", "Cybersecurity", "Quantum Computing"],',
  '  motto: "Code. Secure. Build. Repeat.",',
  '  status: "open to opportunities"',
  "};",
];

export const PROJECT_BUILD_STACK = [
  {
    label: "Languages",
    value: "TypeScript, JavaScript, Rust, Python, SQL, HTML5, CSS3",
  },
  {
    label: "Frontend & WebGL",
    value: "Next.js, React 19, Dioxus WASM, Tailwind CSS, Three.js, Canvas 2D",
  },
  {
    label: "Backend & Data",
    value: "NestJS, Axum, Node.js, PostgreSQL (RLS), Prisma, Redis / BullMQ, Socket.IO",
  },
  {
    label: "Cloud & Security",
    value: "Docker, AWS, GitHub Actions, Argon2id, JWT Rotation, OWASP / CSP",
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
    description: "Opened the AI desk robot chat assistant.",
  },
  {
    id: "cipher_cracker",
    title: "Cipher Cracker",
    description: "Cracked the 4-digit padlock to unlock Cyfen Labs.",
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
