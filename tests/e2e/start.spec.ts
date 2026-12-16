import { expect, test } from "@playwright/test";
import { open } from "./helpers";
import { one } from "./db";

test("a visitor sends a project brief and gets a reference", async ({ page }, info) => {
  const locale = info.project.name === "phone" ? "ar" : "fr";
  await open(page, `/${locale}/start`);
  await page.evaluate(() => localStorage.removeItem("bjb-start-v13"));
  await page.reload();
  await page.waitForLoadState("networkidle");
  const next = page.locator(".foot .btn.bp");

  // Step 1: the idea is required.
  await next.click();
  await expect(page.locator("textarea[aria-invalid=true]")).toHaveCount(1);
  await page.locator("textarea").fill("Une appli de livraison pour nos 4 boutiques à Nouakchott avec suivi en direct.");
  await page.locator(".chips button").nth(1).click();
  await next.click();

  // Step 2: business.
  await page.locator("input.inp").first().fill("Boutiques Sahel");
  await page.locator(".chips").first().locator("button").nth(3).click();
  await next.click();

  // Step 3: contact. A Mauritanian number has 8 digits.
  await page.locator("input[autocomplete=name]").fill("Aminata Ba");
  await page.locator("input[autocomplete=tel]").fill("3611451");
  await next.click();
  await expect(page.locator("input[autocomplete=tel][aria-invalid=true]")).toHaveCount(1);
  await page.locator("input[autocomplete=tel]").fill("36114512");
  await next.click();

  // Step 4: review, then send.
  await next.click();
  const ref = page.locator("b[dir=ltr]").first();
  await expect(ref).toHaveText(/^BJB-\d{4}-\d{3}$/, { timeout: 15_000 });

  // The team gets an email about it (kept in the local outbox).
  const code = (await ref.textContent())!;
  await page.goto("/dev/outbox");
  await expect(page.getByText(code).first()).toBeVisible();

  // Leave the studio pipeline as it was.
  await one(`delete from "Lead" where ref = $1 returning id`, [code]);
});
