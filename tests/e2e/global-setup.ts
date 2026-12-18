import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { base32 } from "@better-auth/utils/base32";
import { createOTP } from "@better-auth/utils/otp";
import path from "node:path";
import { chromium, type FullConfig } from "@playwright/test";
import { open } from "./helpers";

/** Client accounts the client space tests sign in as. Their sign-in is saved in .local/e2e/. */
export const E2E_CLIENT = "e2e@bjb.local";
export const OTHER_CLIENT = process.env.SEED_CLIENT2_EMAIL ?? "client2@bjb.local";
export const stateFile = (email: string) => path.join(".local", "e2e", `${email}.json`);
/** The seeded team account (password + authenticator), as written by the seed in .local/team-2fa.txt. */
export function teamLogin() {
  const note = readFileSync(path.join(".local", "team-2fa.txt"), "utf8");
  const get = (k: string) => note.match(new RegExp(`^${k}:\\s+(.+)$`, "m"))![1].trim();
  return { email: get("Email"), password: get("Password"), secret: get("Secret") };
}
export const TEAM_STATE = path.join(".local", "e2e", "team.json");
/** A visitor who already answered the cookie banner (the default for every test, see playwright.config.ts). */
export const CONSENT_STATE = path.join(".local", "e2e", "consent.json");
const consentCookie = (baseURL: string) => ({
  name: "bjb_consent", value: encodeURIComponent(JSON.stringify({ v: 1, stats: false, prefs: false, at: "2026-12-18T00:00:00.000Z" })),
  domain: new URL(baseURL).hostname, path: "/", expires: Math.floor(Date.now() / 1000) + 86_400 * 365, httpOnly: false, secure: false, sameSite: "Lax" as const,
});
/** Adds the answered cookie banner to a saved sign-in, so the banner does not cover what the tests click. */
function withConsent(file: string, baseURL: string) {
  const st = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { cookies: [], origins: [] };
  st.cookies = [...st.cookies.filter((c: { name: string }) => c.name !== "bjb_consent"), consentCookie(baseURL)];
  writeFileSync(file, JSON.stringify(st));
}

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
  await signInTeam(browser, use.baseURL!);
  await browser.close();
  for (const f of [TEAM_STATE, CONSENT_STATE, stateFile(E2E_CLIENT), stateFile(OTHER_CLIENT)]) withConsent(f, use.baseURL!);
}

/** Signs in as the seeded team account once (password, then a code from the authenticator secret). */
async function signInTeam(browser: import("@playwright/test").Browser, baseURL: string) {
  const { email, password, secret } = teamLogin();
  if (existsSync(TEAM_STATE)) {
    const ctx = await browser.newContext({ baseURL, storageState: TEAM_STATE });
    const s = await (await ctx.request.get("/api/auth/get-session")).json().catch(() => null);
    await ctx.close();
    if (s?.user?.email === email) return;
  }
  const ctx = await browser.newContext({ baseURL });
  const page = await ctx.newPage();
  await open(page, "/en/sign-in/team");
  await page.locator("input[autocomplete=username]").fill(email);
  await page.locator("input[type=password]").fill(password);
  await page.locator(".btn.bp").first().click();
  const code = page.locator("input[autocomplete=one-time-code]");
  await code.waitFor();
  const raw = new TextDecoder().decode(base32.decode(secret));
  await code.fill(await createOTP(raw).totp());
  await page.waitForURL(/\/en\/admin$/, { timeout: 15_000 });
  await ctx.storageState({ path: TEAM_STATE });
  await ctx.close();
}
