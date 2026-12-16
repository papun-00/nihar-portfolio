import { SITE_META } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";

export interface TerminalLogEntry {
  kind: "cmd" | "out" | "accent";
  text: string;
}

export type TerminalCommandResult =
  { action: "noop" } | { action: "clear" } | { action: "output"; entries: TerminalLogEntry[] };

export const QUICK_TERMINAL_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "contact",
  "sudo",
  "clear",
] as const;

/**
 * Evaluates a terminal easter-egg shell command and returns structured log output.
 */
export function evaluateTerminalCommand(
  rawInput: string,
  options: { cyfenUnlocked: boolean }
): TerminalCommandResult {
  const trimmed = rawInput.trim();
  const cmd = trimmed.toLowerCase();
  if (!cmd) return { action: "noop" };

  if (cmd === "clear") {
    return { action: "clear" };
  }

  const entries: TerminalLogEntry[] = [{ kind: "cmd", text: `nihar@desk:~$ ${trimmed}` }];

  if (cmd === "help") {
    entries.push({
      kind: "out",
      text: "Available commands: help, about, projects, skills, contact, sudo, clear",
    });
  } else if (cmd === "about") {
    entries.push({
      kind: "out",
      text: `${SITE_META.author} — Full Stack Developer & B.Tech CSE student at Gandhi Engineering College (CGPA 8.02). Diploma from BIT Polytechnic. Based in ${SITE_META.location}.`,
    });
  } else if (cmd === "projects") {
    PROJECTS.forEach((p) => {
      const suffix =
        p.id === "cyfen-labs" && !options.cyfenUnlocked ? " [LOCKED — crack 4-digit PIN]" : "";
      entries.push({
        kind: "out",
        text: `• ${p.title} (${p.monoLabel})${suffix}`,
      });
    });
  } else if (cmd === "skills") {
    SKILL_GROUPS.forEach((g) => {
      entries.push({
        kind: "out",
        text: `${g.category}: ${g.items.join(", ")}`,
      });
    });
  } else if (cmd === "contact") {
    entries.push({
      kind: "out",
      text: `Email: ${SITE_META.email} | GitHub: ${SITE_META.github} | LinkedIn: ${SITE_META.linkedin}`,
    });
  } else if (cmd === "sudo" || cmd.startsWith("sudo ")) {
    entries.push({
      kind: "accent",
      text: "[sudo] access denied — nice try! Security hint for Cyfen Labs padlock: 0 + Nihar's B.Tech CGPA without the dot (0802).",
    });
  } else {
    entries.push({
      kind: "out",
      text: `zsh: command not found: ${cmd}. Try "help".`,
    });
  }

  return { action: "output", entries };
}
