export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Development",
    items: ["Full Stack Development", "Web Design"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Docker"],
  },
  {
    category: "Core CS",
    items: ["Data Structures & Algorithms"],
  },
  {
    category: "Emerging",
    items: ["AI", "Cybersecurity", "UI/UX"],
  },
  {
    category: "Currently exploring",
    items: [
      "Machine Learning",
      "Quantum Computing",
      "Cloud Computing and AWS",
      "DevOps and Cloud Infrastructure",
      "Advanced UI/UX and Web Animations",
      "Software Engineering",
    ],
  },
];

export const EDUCATION_SUMMARY = {
  headline: "B.Tech in Computer Science & Engineering",
  college: "Gandhi Engineering College",
  cgpa: "CGPA 8.02",
  diploma: "Diploma in Engineering — BIT Polytechnic",
  overview:
    "Engineering student at Gandhi Engineering College combining a hands-on polytechnic foundation with computer science fundamentals, full stack web engineering, and continuous exploration in cloud, AI, and security.",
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
      label: "Client-Style Builds",
      detail: "Designed and shipped Nexovate Media and Alashore Marine Exports",
    },
    {
      label: "Cyfen Labs & Beyond",
      detail: "Cybersecurity venture, 3D web craft, AI & Quantum Computing",
    },
  ],
};
