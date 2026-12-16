import { beforeEach, describe, expect, it } from "vitest";
import { POST as chatPost } from "@/app/api/chat/route";
import { POST as contactPost } from "@/app/api/contact/route";
import { checkRateLimit, resetRateLimitStore } from "@/lib/rateLimit";

describe("rateLimit and API routes", () => {
  beforeEach(() => {
    resetRateLimitStore();
    delete process.env.ANTHROPIC_API_KEY;
    delete process.env.RESEND_API_KEY;
  });

  it("enforces sliding fixed-window rate limits", () => {
    const first = checkRateLimit({ key: "test:1.2.3.4", limit: 2, windowMs: 1000, now: 100 });
    const second = checkRateLimit({ key: "test:1.2.3.4", limit: 2, windowMs: 1000, now: 200 });
    const blocked = checkRateLimit({ key: "test:1.2.3.4", limit: 2, windowMs: 1000, now: 300 });
    const reset = checkRateLimit({ key: "test:1.2.3.4", limit: 2, windowMs: 1000, now: 1200 });

    expect(first.allowed).toBe(true);
    expect(second.allowed).toBe(true);
    expect(blocked.allowed).toBe(false);
    expect(reset.allowed).toBe(true);
  });

  it("validates chat payloads and returns offline reply when key is absent", async () => {
    const badReq = new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({ messages: [] }),
    });
    const badRes = await chatPost(badReq);
    expect(badRes.status).toBe(400);

    const okReq = new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "What projects has Nihar built?" }],
      }),
    });
    const okRes = await chatPost(okReq);
    expect(okRes.status).toBe(200);
    const json = (await okRes.json()) as { reply: string; source: string };
    expect(json.source).toBe("local-profile");
    expect(json.reply).toContain("Full Stack Web Application");
  });

  it("validates contact payloads, handles honeypot, and rate limits bursts", async () => {
    const invalidReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.2" },
      body: JSON.stringify({ name: "A", email: "bad", message: "hi" }),
    });
    expect((await contactPost(invalidReq)).status).toBe(400);

    const hpReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.3" },
      body: JSON.stringify({
        name: "Bot",
        email: "bot@spam.io",
        message: "spam message",
        company: "SpamLLC",
      }),
    });
    expect((await contactPost(hpReq)).status).toBe(200);

    for (let i = 0; i < 5; i++) {
      const okReq = new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.4" },
        body: JSON.stringify({
          name: "Nihar Tester",
          email: "tester@example.com",
          message: "Testing valid contact route submission!",
        }),
      });
      expect((await contactPost(okReq)).status).toBe(200);
    }

    const limitedReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.4" },
      body: JSON.stringify({
        name: "Nihar Tester",
        email: "tester@example.com",
        message: "Sixth message should trigger rate limit.",
      }),
    });
    expect((await contactPost(limitedReq)).status).toBe(429);
  });
});
