export interface JourneyMilestone {
  id: string;
  marker: string;
  title: string;
  subtitle: string;
  detail: string;
  isNext?: boolean;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "diploma",
    marker: "Diploma",
    title: "Diploma in Engineering, BIT Polytechnic",
    subtitle: "Foundation Years",
    detail:
      "Built core engineering discipline, hands-on technical troubleshooting, and first structured programming habits at BIT Polytechnic.",
  },
  {
    id: "btech",
    marker: "B.Tech CSE",
    title: "B.Tech in Computer Science & Engineering, Gandhi Engineering College (CGPA 8.02)",
    subtitle: "Core Computer Science",
    detail:
      "Deepened knowledge at Gandhi Engineering College in Data Structures & Algorithms, software engineering principles, operating systems, and full stack web architecture.",
  },
  {
    id: "projects",
    marker: "Full Stack",
    title: "Building full stack web applications end to end",
    subtitle: "Concept to Deployment",
    detail:
      "Practicing responsive UI systems, backend API design, automated testing, and containerized deployments across Next.js and Node.js.",
  },
  {
    id: "craft",
    marker: "Security & Craft",
    title: "Hardening web systems & crafting the 3D desk portfolio",
    subtitle: "Security & Spatial Web",
    detail:
      "Focusing on OWASP security headers, rate limiting, accessible interfaces, and interactive 3D web experiences powered by React Three Fiber.",
  },
  {
    id: "next",
    marker: "Next",
    title: "Next: exploring AI, cybersecurity and quantum computing",
    subtitle: "Continuous Learning",
    detail:
      "Expanding into Machine Learning, AWS cloud and DevOps infrastructure, defensive cybersecurity, and Quantum Computing.",
    isNext: true,
  },
];

export const BEYOND_CODE_ITEMS = [
  {
    id: "backpack",
    title: "Field Backpack",
    subtitle: "Weekend explorations & curiosity",
    detail:
      "Packing light for road trips across coastal and hill trails in Odisha to reset outside the IDE.",
  },
  {
    id: "compass",
    title: "Brass Compass",
    subtitle: "Direction & problem-solving",
    detail:
      "Always navigating toward hard problems—whether debugging distributed services or finding a ridge trail.",
  },
  {
    id: "mountains",
    title: "Mountain Poster",
    subtitle: "Perspective & patience",
    detail:
      "Inspired by misty Eastern Ghats sunrises and mountain ridges that remind me to zoom out and think long-term.",
  },
];
