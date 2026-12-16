import fs from "node:fs";
import { expect, test } from "@playwright/test";

test.describe("Portfolio E2E suite", () => {
  test("loads without console, page, or HTTP errors and includes security headers", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];
    const httpErrors: string[] = [];

    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("response", (res) => {
      if (res.status() >= 400) {
        httpErrors.push(`${res.status()} ${res.url()}`);
      }
    });

    const response = await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toContain("default-src 'self'");

    await expect(page.getByRole("heading", { name: /Hi, I'm Nihar\./i })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Projects I built end to end\./i })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /GitHub/i }).first()).toHaveAttribute(
      "href",
      /github\.com\/papun-00\/nihar-portfolio/
    );

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(httpErrors).toEqual([]);
  });

  test("navigation menu links and guided tour work", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const menuButton = page.getByRole("button", { name: "Open navigation menu" });
    await menuButton.click();

    const drawer = page.getByRole("complementary", { name: "Lights off navigation menu" });
    await expect(drawer).toBeVisible();

    await drawer.getByRole("button", { name: /02\s*Work/i }).click();
    await expect(page.locator("#work")).toBeInViewport({ timeout: 5000 });

    const tourBtn = page.getByRole("button", { name: /^Tour$/i });
    await tourBtn.click();
    await expect(page.getByRole("button", { name: /Stop Tour/i })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await page.getByRole("button", { name: /Stop Tour/i }).click();
  });

  test("contact form validates input and submits successfully", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const contactSection = page.locator("#contact");
    await contactSection.scrollIntoViewIfNeeded();

    await contactSection.getByRole("button", { name: /Send message/i }).click();
    await expect(contactSection.locator("p", { hasText: /Enter your name/i })).toBeVisible();

    await contactSection.getByLabel(/Name/i).fill("Playwright Verifier");
    await contactSection.getByLabel(/Email/i).fill("verifier@example.com");
    await contactSection
      .getByLabel(/Message/i)
      .fill("Verifying the end-to-end contact form submission flow.");

    await contactSection.getByRole("button", { name: /Send message/i }).click();
    await expect(contactSection.getByRole("heading", { name: "Message received!" })).toBeVisible({
      timeout: 10_000,
    });
  });

  test("resume PDF downloads cleanly", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const resumeSection = page.locator("#resume");
    await resumeSection.scrollIntoViewIfNeeded();

    const downloadPromise = page.waitForEvent("download");
    await resumeSection.getByRole("link", { name: /Download PDF/i }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("Nihar-Ranjan-Mohapatra-Resume.pdf");
    const savedPath = await download.path();
    expect(savedPath).toBeTruthy();
    if (savedPath) {
      const header = fs.readFileSync(savedPath).subarray(0, 5).toString("utf8");
      expect(header).toBe("%PDF-");
    }
  });

  test("AI robot companion chat and padlock error/unlock easter eggs work", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: /Ask Nihar's AI robot companion/i }).click();
    const chatDialog = page.getByRole("dialog", { name: "Ask about Nihar AI chat" });
    await expect(chatDialog).toBeVisible();

    await chatDialog.getByRole("button", { name: "What projects has Nihar built?" }).click();
    await expect(chatDialog.getByText(/Interactive 3D Developer Desk/i)).toBeVisible({
      timeout: 10_000,
    });
    await chatDialog.getByRole("button", { name: "Close chat box" }).click();

    await page.getByRole("button", { name: /Unlock Case Study/i }).click();
    const padlock = page.getByRole("dialog", {
      name: "Protected case study 4-digit padlock puzzle",
    });
    await padlock.getByRole("button", { name: "Unlock" }).click();
    await expect(padlock.getByRole("alert")).toHaveText(/Incorrect PIN/i);
    await padlock.getByRole("textbox", { name: "Digit 2" }).fill("8");
    await padlock.getByRole("textbox", { name: "Digit 4" }).fill("2");
    await padlock.getByRole("button", { name: "Unlock" }).click();
    await expect(page.getByText("Unlocked", { exact: true })).toBeVisible({ timeout: 5000 });
  });

  test("renders cleanly on mobile viewport without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1100);

    await expect(page.getByRole("heading", { name: /Hi, I'm Nihar\./i })).toBeVisible();
    await expect(page.locator("#home").getByText("nihar.ts")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(hasOverflow).toBe(false);

    // Ensure no initial mobile toast covers hero action buttons
    const seeWorkBtn = page.getByRole("button", { name: /See my work/i });
    await expect(seeWorkBtn).toBeVisible();
    await seeWorkBtn.click();
    await expect(page.locator("#work")).toBeInViewport({ timeout: 5000 });

    // Ensure mobile floating Desk Companion button stays in-viewport and clickable
    await page.getByRole("button", { name: /Ask Nihar's AI robot companion/i }).click();
    const mobileChat = page.getByRole("dialog", { name: "Ask about Nihar AI chat" });
    await expect(mobileChat).toBeVisible();
    await mobileChat.getByRole("button", { name: "Close chat box" }).click();

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const drawer = page.getByRole("complementary", { name: "Lights off navigation menu" });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole("button", { name: /Achievements/i })).toBeVisible();
    await drawer.getByRole("button", { name: /05\s*Contact/i }).click();
    await expect(page.locator("#contact")).toBeInViewport({ timeout: 5000 });
  });
});
