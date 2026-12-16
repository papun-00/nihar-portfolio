export type ContactField = "name" | "email" | "message";

export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
}

export interface ValidatedContact {
  name: string;
  email: string;
  message: string;
}

export interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

/**
 * Validates a single contact form field on the client or server.
 */
export function validateContactField(field: ContactField, rawValue: unknown): string | undefined {
  const value = sanitizeText(rawValue);
  if (field === "name") {
    if (value.length < 2 || value.length > 120) {
      return "Enter your name (2 to 120 characters).";
    }
  }
  if (field === "email") {
    if (!EMAIL_REGEX.test(value) || value.length > 180) {
      return "Enter an email address in the format you@example.com.";
    }
  }
  if (field === "message") {
    if (value.length < 10 || value.length > 4000) {
      return "Write a short message (10 to 4000 characters).";
    }
  }
  return undefined;
}

/**
 * Validates and sanitizes an incoming contact submission payload.
 */
export function validateContactPayload(
  payload: unknown
): { ok: true; honeypot: boolean; data?: ValidatedContact } | { ok: false; error: string } {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "Invalid request payload." };
  }

  const body = payload as ContactPayload;
  const company = sanitizeText(body.company);
  if (company.length > 0) {
    return { ok: true, honeypot: true };
  }

  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email);
  const message = sanitizeText(body.message);

  const nameErr = validateContactField("name", name);
  if (nameErr) return { ok: false, error: nameErr };

  const emailErr = validateContactField("email", email);
  if (emailErr) return { ok: false, error: emailErr };

  const messageErr = validateContactField("message", message);
  if (messageErr) return { ok: false, error: messageErr };

  return {
    ok: true,
    honeypot: false,
    data: { name, email, message },
  };
}

/**
 * Validates and normalizes incoming chat messages for the AI assistant route.
 */
export function validateChatPayload(
  payload: unknown
): { ok: true; messages: ChatMessageInput[]; latestUser: string } | { ok: false; error: string } {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "Invalid chat payload." };
  }

  const rawMessages = (payload as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { ok: false, error: "Please enter a question." };
  }

  if (rawMessages.length > 30) {
    return { ok: false, error: "Conversation payload is too large." };
  }

  const normalized: ChatMessageInput[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const content = sanitizeText((item as { content?: unknown }).content).slice(0, 1200);
    if ((role === "user" || role === "assistant") && content.length > 0) {
      normalized.push({ role, content });
    }
  }

  const recent = normalized.slice(-8);
  const latestUser = [...recent].reverse().find((m) => m.role === "user")?.content ?? "";
  if (!latestUser) {
    return { ok: false, error: "Please enter a question." };
  }

  return {
    ok: true,
    messages: recent,
    latestUser,
  };
}
