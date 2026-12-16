import { NextResponse } from "next/server";
import { buildPortfolioReply } from "@/lib/assistant";
import { buildRateLimitHeaders, checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { validateChatPayload } from "@/lib/validation";

const CHAT_RATE_LIMIT = 20;
const CHAT_WINDOW_MS = 60_000;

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

  return NextResponse.json(
    {
      reply: buildPortfolioReply(validation.latestUser),
      source: "local-profile",
    },
    { headers: rateHeaders }
  );
}
