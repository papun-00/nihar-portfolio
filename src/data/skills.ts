export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Development",
    items: [
      "Full Stack Development",
      "TypeScript & React",
      "Next.js & NestJS",
      "Rust (Dioxus / Axum)",
    ],
  },
  {
    category: "Tools & Data",
    items: ["Git & GitHub", "Docker", "PostgreSQL & Prisma", "Redis / BullMQ"],
  },
  {
    category: "Core CS",
    items: ["Data Structures & Algorithms", "Software Engineering"],
  },
  {
    category: "Emerging",
    items: ["AI", "Cybersecurity", "UI/UX & WebGL"],
  },
  {
    category: "Currently exploring",
    items: [
      "Machine Learning",
      "Quantum Computing",
      "Cloud Computing and AWS",
      "DevOps and Cloud Infrastructure",
      "Advanced UI/UX and Web Animations",
    ],
  },
];

export const EDUCATION_SUMMARY = {
  headline: "B.Tech in Computer Science & Engineering",
  college: "Gandhi Engineering College",
  cgpa: "CGPA 8.02",
  diploma: "Diploma in Engineering — BIT Polytechnic",
  overview:
    "Computer Science & Engineering student at Gandhi Engineering College and Trainee System Engineer Intern at Cyfen Labs Private Limited, building full stack TypeScript/Next.js, Rust WASM, and security-first web applications.",
  miniTimeline: [
    {
      label: "BIT Polytechnic",
      detail: "Diploma in Engineering — practical systems & technical foundations",
    },
    {
      label: "B.Tech CSE · Gandhi Engineering College",
      detail: "Computer Science & Engineering (CGPA 8.02) — DSA, software engineering & cloud",
    },
    {
      label: "Deployed Web & SaaS Builds",
      detail: "Nexovate Media (live studio), Alashore Marine Exports (Rust), and Nexora Platform",
    },
    {
      label: "Cyfen Labs & Beyond",
      detail: "Trainee System Engineer Intern at Cyfen Labs, 3D web craft, AI & Quantum Computing",
    },
  ],
};
