import { beforeEach, describe, expect, it } from "vitest";
import { POST as chatPost } from "@/app/api/chat/route";
import { POST as contactPost } from "@/app/api/contact/route";
import { checkRateLimit, resetRateLimitStore } from "@/lib/rateLimit";

describe("rateLimit and API routes", () => {
  beforeEach(() => {
    resetRateLimitStore();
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

  it("validates chat payloads, answers project/language queries, and rate limits bursts", async () => {
    const malformedReq = new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.10" },
      body: "{not-valid-json",
    });
    expect((await chatPost(malformedReq)).status).toBe(400);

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
    expect(json.reply).toContain("Interactive 3D Developer Desk");
    expect(json.reply).toContain("github.com/papun-00/nihar-portfolio");

    const langReq = new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "Which languages built this repo?" }],
      }),
    });
    const langRes = await chatPost(langReq);
    expect(langRes.status).toBe(200);
    const langJson = (await langRes.json()) as { reply: string; source: string };
    expect(langJson.reply).toContain("TypeScript");
    expect(langJson.reply).toContain("Three.js");

    for (let i = 0; i < 17; i++) {
      const burstReq = new Request("http://localhost/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
        body: JSON.stringify({
          messages: [{ role: "user", content: "Hi" }],
        }),
      });
      expect((await chatPost(burstReq)).status).toBe(200);
    }

    const rateLimitedChat = new Request("http://localhost/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "One too many" }],
      }),
    });
    expect((await chatPost(rateLimitedChat)).status).toBe(429);
  });

  it("rejects malformed JSON and validates contact payloads, honeypot, and rate limits", async () => {
    const malformedContact = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.11" },
      body: "{bad-json",
    });
    expect((await contactPost(malformedContact)).status).toBe(400);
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
