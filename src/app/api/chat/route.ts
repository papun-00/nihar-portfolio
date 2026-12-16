import { NextResponse } from "next/server";
import { JOURNEY_MILESTONES } from "@/data/journey";
import { SITE_META } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { EDUCATION_SUMMARY, SKILL_GROUPS } from "@/data/skills";
import { buildRateLimitHeaders, checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { validateChatPayload } from "@/lib/validation";

const CHAT_RATE_LIMIT = 20;
const CHAT_WINDOW_MS = 60_000;

const SYSTEM_PROMPT = `You are Nihar's friendly AI Desk Companion inside Nihar Ranjan Mohapatra's 3D developer portfolio.
Answer concisely, honestly, and warmly using ONLY the factual profile below. Never invent metrics, employers, or clients.

BIO:
- Name: ${SITE_META.author}
- Role: Full Stack Developer
- Location: ${SITE_META.location}
- Education: ${EDUCATION_SUMMARY.headline} at ${EDUCATION_SUMMARY.college} (${EDUCATION_SUMMARY.cgpa}); ${EDUCATION_SUMMARY.diploma}
- Motto: ${SITE_META.motto}
- Status: Open to work / opportunities

SKILLS & INTERESTS:
${SKILL_GROUPS.map((g) => `- ${g.category}: ${g.items.join(", ")}`).join("\n")}

PROJECTS:
${PROJECTS.map((p) => `- ${p.title} (${p.monoLabel}): ${p.description} Stack: ${p.tags.join(", ")}`).join("\n")}

JOURNEY:
${JOURNEY_MILESTONES.map((m) => `- ${m.title}`).join("\n")}

CONTACT:
- Email: ${SITE_META.email}
- GitHub: ${SITE_META.github}
- LinkedIn: ${SITE_META.linkedin}`;

function buildOfflineReply(query: string): string {
  const q = query.toLowerCase();
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return `You can reach Nihar at ${SITE_META.email}, connect on LinkedIn (${SITE_META.linkedin}), or browse his code on GitHub (${SITE_META.github}). He is based in ${SITE_META.location} and open to opportunities.`;
  }
  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("cyfen") ||
    q.includes("nexovate") ||
    q.includes("alashore") ||
    q.includes("nexora") ||
    q.includes("cyber")
  ) {
    return `Nihar built Nexovate Media (live CSP-hardened branding studio at papun-00.github.io/Nexovate-Media), Alashore Marine Exports (full-stack Rust Dioxus 0.6 WASM + Axum 0.7 API), Nexora Workflow Platform (Next.js 15 + NestJS 11 + PostgreSQL RLS + BullMQ SaaS), NR Cyber Defense Portfolio (React 19 WAF & WebCrypto lab), and security engineering work at Cyfen Labs (crack the 4-digit padlock using 0 + his B.Tech CGPA digits!).`;
  }
  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("cloud") ||
    q.includes("quantum")
  ) {
    return `Nihar works with TypeScript, React, Next.js, NestJS, Node.js, Rust (Dioxus & Axum), PostgreSQL, Tailwind CSS, Git, GitHub, and Docker, and is actively exploring AI, Machine Learning, Cybersecurity, AWS & Cloud Infrastructure, DevOps, and Quantum Computing.`;
  }
  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("cgpa") ||
    q.includes("diploma")
  ) {
    return `Nihar is pursuing B.Tech in Computer Science & Engineering at Gandhi Engineering College (CGPA 8.02), building on his Diploma in Engineering from BIT Polytechnic.`;
  }
  return `Hi! I'm Nihar's desk robot companion. Nihar Ranjan Mohapatra is a Full Stack Developer and B.Tech CSE student at Gandhi Engineering College (CGPA 8.02) from Bhubaneswar, Odisha, India. Ask me about his projects, tech stack, education, or how to contact him!`;
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rate = checkRateLimit({
    key: `chat:${ip}`,
    limit: CHAT_RATE_LIMIT,
    windowMs: CHAT_WINDOW_MS,
  });
  const rateHeaders = buildRateLimitHeaders(rate);

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a moment before asking again." },
      { status: 429, headers: rateHeaders }
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: rateHeaders }
    );
  }

  const validation = validateChatPayload(parsedBody);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400, headers: rateHeaders });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        reply: buildOfflineReply(validation.latestUser),
        source: "local-profile",
      },
      { headers: rateHeaders }
    );
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-20250514",
        max_tokens: 320,
        system: SYSTEM_PROMPT,
        messages: validation.messages,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          reply: buildOfflineReply(validation.latestUser),
          source: "local-profile",
        },
        { headers: rateHeaders }
      );
    }

    const data = (await response.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const reply =
      data.content?.find((c) => c.type === "text")?.text?.trim() ||
      buildOfflineReply(validation.latestUser);

    return NextResponse.json({ reply, source: "claude" }, { headers: rateHeaders });
  } catch {
    return NextResponse.json(
      {
        reply: buildOfflineReply(validation.latestUser),
        source: "local-profile",
      },
      { headers: rateHeaders }
    );
  }
}
