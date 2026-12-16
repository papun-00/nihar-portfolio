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
      "Next.js & Node.js",
      "HTML5, CSS3 & Tailwind CSS",
    ],
  },
  {
    category: "Tools & Data",
    items: ["Git & GitHub", "Docker", "PostgreSQL & REST APIs", "CI/CD Pipelines"],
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
    "Computer Science & Engineering student at Gandhi Engineering College focused on full stack TypeScript/Next.js applications, cloud fundamentals, and security-first web architecture.",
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
      label: "Interactive 3D Portfolio Craft",
      detail: "Built this Next.js 16, React Three Fiber, Claude AI & Playwright-tested portfolio",
    },
    {
      label: "Cloud, Security & Beyond",
      detail: "Exploring Docker, AWS, defensive cybersecurity, AI & Quantum Computing",
    },
  ],
};
