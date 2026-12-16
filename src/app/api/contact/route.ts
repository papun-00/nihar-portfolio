import { NextResponse } from "next/server";
import { SITE_META } from "@/data/profile";
import { buildRateLimitHeaders, checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { validateContactPayload } from "@/lib/validation";

const CONTACT_RATE_LIMIT = 5;
const CONTACT_WINDOW_MS = 10 * 60_000;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `contact:${ip}`,
    limit: CONTACT_RATE_LIMIT,
    windowMs: CONTACT_WINDOW_MS,
  });
  const rateHeaders = buildRateLimitHeaders(rate);

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many contact submissions. Please wait a few minutes or email directly." },
      { status: 429, headers: rateHeaders }
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: rateHeaders }
    );
  }

  const validation = validateContactPayload(parsedBody);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400, headers: rateHeaders });
  }

  // Silent honeypot rejection for automated spam
  if (validation.honeypot || !validation.data) {
    return NextResponse.json({ ok: true }, { status: 200, headers: rateHeaders });
  }

  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || SITE_META.email;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (resendApiKey) {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: validation.data.email,
          subject: `Portfolio inquiry from ${validation.data.name}`,
          text: `From: ${validation.data.name} <${validation.data.email}>\n\n${validation.data.message}`,
        }),
        signal: AbortSignal.timeout(8_000),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver email right now. Please try emailing directly." },
          { status: 502, headers: rateHeaders }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Unable to deliver email right now. Please try emailing directly." },
        { status: 502, headers: rateHeaders }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      receivedAt: new Date().toISOString(),
      recipient,
    },
    { status: 200, headers: rateHeaders }
  );
}
