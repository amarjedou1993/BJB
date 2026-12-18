import { readFileSync } from "node:fs";
import { expect, test, type BrowserContext } from "@playwright/test";
import { open } from "./helpers";
import { TEAM_STATE } from "./global-setup";
import { base32 } from "@better-auth/utils/base32";
import { createOTP } from "@better-auth/utils/otp";

const CLIENT = process.env.SEED_CLIENT_EMAIL ?? "client@bjb.local";

function teamLogin() {
  const note = readFileSync(".local/team-2fa.txt", "utf8");
  const get = (k: string) => note.match(new RegExp(`^${k}:\\s+(.+)$`, "m"))![1].trim();
  return { email: get("Email"), password: get("Password"), secret: get("Secret") };
}

test("private pages send visitors to sign in", async ({ page }) => {
  await page.goto("/fr/client");
  await expect(page).toHaveURL(/\/fr\/sign-in$/);
  await page.goto("/ar/admin");
  await expect(page).toHaveURL(/\/ar\/sign-in\/team$/);
});

test("a client signs in with an email link", async ({ page }) => {
  await open(page, "/fr/sign-in");
  await page.locator("input[type=email]").fill("not-an-email");
  await page.locator(".btn.bp").first().click();
  await expect(page.locator("input[type=email][aria-invalid=true]")).toHaveCount(1);

  await page.locator("input[type=email]").fill(CLIENT);
  await page.locator(".btn.bp").first().click();
  // The confirmation shows the address half hidden, e.g. c••••@bjb.local.
  await expect(page.getByRole("status")).toContainText(CLIENT.split("@")[1]);

  // Read the link from the local outbox and open it.
  await page.goto("/dev/outbox");
  const item = page.getByTestId("outbox-item").filter({ hasText: CLIENT }).first();
  await expect(item).toBeVisible();
  const link = await item.getByTestId("outbox-link").getAttribute("href");
  await page.goto(link!);
  await expect(page).toHaveURL(/\/fr\/client$/);

  // A client who opens the studio goes to their own space: the browser is signed in as them.
  await page.goto("/fr/admin");
  await expect(page).toHaveURL(/\/fr\/client$/);

  // Signed in already: the sign-in page takes them straight to their space.
  await page.goto("/fr/sign-in");
  await expect(page).toHaveURL(/\/fr\/client$/);

  // Another tab signs in as the team: this tab follows, with a note, instead of failing later.
  const team = JSON.parse(readFileSync(TEAM_STATE, "utf8")) as { cookies: Parameters<BrowserContext["addCookies"]>[0] };
  await page.context().clearCookies();
  await page.context().addCookies(team.cookies);
  const other = await page.context().newPage();
  await other.goto("/fr/admin");
  await expect(page.locator(".sfollow")).toContainText("équipe");
  await expect(page).toHaveURL(/\/fr\/admin$/);
  await other.close();
});

test("the team signs in with a password and an authenticator code", async ({ page }) => {
  const { email, password, secret } = teamLogin();
  await open(page, "/en/sign-in/team");
  await page.locator("input[autocomplete=username]").fill(email);
  await page.locator("input[type=password]").fill("wrong-password-123");
  await page.locator(".btn.bp").first().click();
  await expect(page.locator("input[type=password][aria-invalid=true]")).toHaveCount(1);

  await page.locator("input[type=password]").fill(password);
  await page.locator(".btn.bp").first().click();
  const codeInput = page.locator("input[autocomplete=one-time-code]");
  await expect(codeInput).toBeVisible();

  await codeInput.fill("000000");
  await expect(codeInput).toHaveAttribute("aria-invalid", "true");

  const raw = new TextDecoder().decode(base32.decode(secret));
  await codeInput.fill(await createOTP(raw).totp());
  await expect(page).toHaveURL(/\/en\/admin$/, { timeout: 15_000 });
});
