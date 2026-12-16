import { PROJECT_BUILD_STACK, SITE_META } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { EDUCATION_SUMMARY, SKILL_GROUPS } from "@/data/skills";

/**
 * Generates deterministic portfolio Q&A responses from typed portfolio data modules.
 * Shared by /api/chat on Next.js server deployments and static fallback clients.
 */
export function buildPortfolioReply(query: string): string {
  const q = query.toLowerCase();

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return `You can reach Nihar at ${SITE_META.email}, connect on LinkedIn (${SITE_META.linkedin}), or browse the portfolio repository on GitHub (${SITE_META.github}/nihar-portfolio). He is based in ${SITE_META.location} and open to opportunities.`;
  }

  if (
    q.includes("language") ||
    q.includes("built with") ||
    q.includes("built up") ||
    q.includes("built this") ||
    q.includes("about") ||
    q.includes("repo")
  ) {
    const stackText = PROJECT_BUILD_STACK.map((row) => `${row.label}: ${row.value}`).join(" | ");
    return `About this project (github.com/papun-00/nihar-portfolio): ${SITE_META.description} ${stackText}.`;
  }

  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("case") ||
    q.includes("portfolio") ||
    q.includes("padlock") ||
    q.includes("terminal") ||
    q.includes("arcade")
  ) {
    const list = PROJECTS.map((p) => `${p.title} (${p.monoLabel})`).join(", ");
    return `This portfolio (github.com/papun-00/nihar-portfolio) showcases 5 core modules built end to end: ${list}. Crack the 4-digit padlock using 0 + Nihar's B.Tech CGPA digits (0802) to unlock Card 04!`;
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("cloud") ||
    q.includes("quantum")
  ) {
    const groups = SKILL_GROUPS.map((g) => `${g.category}: ${g.items.join(", ")}`).join(" | ");
    return `Nihar's skill stack spans ${groups}.`;
  }

  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("cgpa") ||
    q.includes("diploma")
  ) {
    return `Nihar is pursuing ${EDUCATION_SUMMARY.headline} at ${EDUCATION_SUMMARY.college} (${EDUCATION_SUMMARY.cgpa}), building on his ${EDUCATION_SUMMARY.diploma}.`;
  }

  return `Hi! I'm Nihar's built-in desk companion. Nihar Ranjan Mohapatra is a Full Stack Developer and B.Tech CSE student at Gandhi Engineering College (CGPA 8.02) from Bhubaneswar, Odisha, India. Ask me what languages built this project, about its modules, skills, education, or how to get in touch!`;
}
