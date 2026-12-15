import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { chromium, type FullConfig } from "@playwright/test";
import { open } from "./helpers";

/** Client accounts the client space tests sign in as. Their sign-in is saved in .local/e2e/. */
export const E2E_CLIENT = "e2e@bjb.local";
export const OTHER_CLIENT = process.env.SEED_CLIENT2_EMAIL ?? "client2@bjb.local";
export const stateFile = (email: string) => path.join(".local", "e2e", `${email}.json`);

/**
 * Before the tests: rebuild the test client's sample project (so approving or paying starts
 * from the same place every run), then sign in as each test client once with an email link.
 */
export default async function globalSetup(config: FullConfig) {
  const tsx = path.join("node_modules", "tsx", "dist", "cli.mjs");
  execFileSync(process.execPath, [tsx, "prisma/seed.ts"], { env: { ...process.env, SEED_E2E: "1" }, stdio: "ignore" });

  const use = config.projects[0].use;
  const browser = await chromium.launch(use.launchOptions);
  mkdirSync(path.join(".local", "e2e"), { recursive: true });
  for (const email of [E2E_CLIENT, OTHER_CLIENT]) {
    // Reuse the saved sign-in while it still works, so runs close together do not ask for many links.
    if (existsSync(stateFile(email))) {
      const ctx = await browser.newContext({ baseURL: use.baseURL, storageState: stateFile(email) });
      const s = await (await ctx.request.get("/api/auth/get-session")).json().catch(() => null);
      await ctx.close();
      if (s?.user?.email === email) continue;
    }
    const ctx = await browser.newContext({ baseURL: use.baseURL });
    const page = await ctx.newPage();
    await page.goto("/dev/outbox");
    const items = page.getByTestId("outbox-item").filter({ hasText: email });
    const before = await items.count();
    await open(page, "/fr/sign-in");
    await page.locator("input[type=email]").fill(email);
    await page.locator(".btn.bp").first().click();
    await page.getByRole("status").waitFor();
    await page.goto("/dev/outbox");
    if ((await items.count()) <= before) throw new Error(`No new sign-in email for ${email} in /dev/outbox`);
    const link = await items.first().getByTestId("outbox-link").getAttribute("href");
    await page.goto(link!);
    await page.waitForURL(/\/client/);
    await ctx.storageState({ path: stateFile(email) });
    await ctx.close();
  }
  await browser.close();
}
