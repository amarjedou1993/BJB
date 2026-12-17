import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { z } from "zod";
import { bad } from "../../src/lib/form-error";
import { one } from "./db";
import { E2E_CLIENT, TEAM_STATE, stateFile } from "./global-setup";
import { open } from "./helpers";

/**
 * Every form says what is wrong, next to the field at fault, in the reader's language:
 * no generic "check the fields", no "wrong password" when nothing was typed.
 */

// The studio and client space word the server's answer ("invoice.lines.amount" + "range") with
// tools/form-errors.js; load it as the boards do.
const formErrText = new Function(readFileSync("tools/form-errors.js", "utf8") + "; return formErrText;")() as (
  code: string, field?: string, issue?: string) => string;

test.describe("the server names the field and the problem", () => {
  test("zod errors become a field and an issue", () => {
    const s = z.object({ name: z.string().trim().min(2).max(80), lines: z.array(z.object({ amount: z.number().int().min(1000) })).min(1), source: z.enum(["site", "other"]) });
    const check = (input: unknown) => { const p = s.safeParse(input); return p.success ? null : bad(p.error, input, "lead"); };
    expect(check({ name: "", lines: [{ amount: 5000 }], source: "site" })).toMatchObject({ field: "lead.name", issue: "missing" });
    expect(check({ name: "x".repeat(81), lines: [{ amount: 5000 }], source: "site" })).toMatchObject({ field: "lead.name", issue: "long" });
    expect(check({ name: "Salem", lines: [], source: "site" })).toMatchObject({ field: "lead.lines", issue: "missing" });
    expect(check({ name: "Salem", lines: [{ amount: 10 }], source: "site" })).toMatchObject({ field: "lead.lines.amount", issue: "range" });
    expect(check({ name: "Salem", lines: [{ amount: 5000 }], source: "web" })).toMatchObject({ field: "lead.source", issue: "pick" });
  });

  test("each field gets its own words", () => {
    expect(formErrText("invalid", "invoice.lines.amount", "range")).toBe("Write each line’s amount in MRU, from 1,000 to 100,000,000.");
    expect(formErrText("invalid", "logo.name", "missing")).toBe("Give the logo a name: the company it belongs to.");
    expect(formErrText("invalid", "logo.name", "long")).toBe("Keep the logo’s name under 60 characters.");
    expect(formErrText("invalid", "review.stars", "range")).toBe("Pick a star rating from 1 to 5.");
    expect(formErrText("gone")).toBe("This was deleted or moved in the meantime. The page now shows the latest version.");
    // a field with no words of its own still gets a message that is not about the connection
    expect(formErrText("invalid", "nothing.known", "format")).toBe("Something in this form is not right. Check it and try again.");
  });
});

const err = (page: Page, id: string) => page.locator(`#${id}`);

test.describe("contact page", () => {
  const made: string[] = [];
  test.afterAll(async () => { await one(`delete from "Lead" where ref = any($1)`, [made]); });

  test("an empty message names each missing field, then a good one is saved", async ({ page }) => {
    await open(page, "/en/contact");
    const form = page.locator("form").filter({ has: page.locator("textarea") });
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(err(page, "ctname")).toHaveText("Write your name, so we know who to answer.");
    await expect(err(page, "ctreach")).toHaveText("Write a phone number or an email address, so we can answer you.");
    await expect(err(page, "ctmessage")).toHaveText("Write your message.");
    await expect(form.locator("input[autocomplete=name]")).toBeFocused();

    await form.locator("input[autocomplete=name]").fill("Salem Ould Test");
    await form.locator("input[autocomplete=email]").fill("2200 00");
    await form.locator("textarea").fill("Hi");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(err(page, "ctname")).toBeHidden();
    await expect(err(page, "ctreach")).toHaveText("Check the phone number: 8 digits, for example 22 00 00 00.");
    await expect(err(page, "ctmessage")).toHaveText("Tell us a little more (10 characters or more).");

    await form.locator("input[autocomplete=email]").fill("salem@example");
    await expect(err(page, "ctreach")).toHaveText("Check the email address, for example you@example.mr.");

    await form.locator("input[autocomplete=email]").fill("+222 22 00 00 00");
    await form.locator("textarea").fill(`Can you call me about a website for our shop? (${Date.now()})`);
    await form.getByRole("button", { name: "Send message" }).click();
    const ref = page.locator(".ctok b[dir=ltr]");
    await expect(ref).toHaveText(/^BJB-\d{4}-\d{3}$/, { timeout: 15_000 });
    const code = (await ref.textContent())!;
    made.push(code);
    await expect(page.locator(".ctok")).toContainText("Thank you, Salem. Your message is with us.");
    expect(await one(`select source, phone, email, name from "Lead" where ref = $1`, [code]))
      .toEqual({ source: "contact", phone: "22000000", email: null, name: "Salem Ould Test" });
  });

  test("messages are in French and Arabic", async ({ page }) => {
    await open(page, "/fr/contact");
    await page.locator("form textarea").locator("xpath=ancestor::form").locator("button[type=submit]").click();
    await expect(err(page, "ctname")).toHaveText("Écrivez votre nom, pour que nous sachions à qui répondre.");
    await open(page, "/ar/contact");
    await page.locator("form textarea").locator("xpath=ancestor::form").locator("button[type=submit]").click();
    await expect(err(page, "ctmessage")).toHaveText("اكتب رسالتك.");
  });
});

test("start form: every field at fault says why", async ({ page }) => {
  await open(page, "/en/start");
  await page.evaluate(() => localStorage.removeItem("bjb-start-v13"));
  await page.reload();
  await page.waitForLoadState("networkidle");
  const next = page.locator(".foot .btn.bp");
  await next.click();
  await expect(err(page, "ideaerr")).toContainText("Describe your idea in a sentence or two.");
  await page.locator("textarea").fill("A delivery app for our 4 shops in Nouakchott with live tracking.");
  await next.click();

  // Step 2: no name, no field, and both default languages taken off
  const langs = page.locator(".chips").nth(1).locator("button[aria-pressed=true]");
  while (await langs.count()) await langs.first().click();
  await next.click();
  await expect(err(page, "orgerr")).toContainText("Write the name of your business or organisation.");
  await expect(err(page, "fielderr")).toContainText("Pick the field closest to your business.");
  await expect(err(page, "langserr")).toContainText("Pick at least one language your users need.");
  await page.locator("input.inp").first().fill("Boutiques Sahel");
  await page.locator(".chips").first().locator("button").nth(3).click();
  await page.locator(".chips").nth(1).locator("button").first().click();
  await next.click();

  // Step 3: no name, a broken email, consent taken off
  await page.locator("input[autocomplete=email]").fill("aminata@");
  await page.locator("input[type=checkbox]").uncheck();
  await next.click();
  await expect(err(page, "nameerr")).toContainText("Write your full name, so we know who to ask for.");
  await expect(err(page, "pherr")).toContainText("Enter the 8 digits of your WhatsApp number.");
  await expect(err(page, "emailerr")).toContainText("Check the email address, for example you@example.mr, or leave it empty.");
  await expect(err(page, "consenterr")).toContainText("Tick this box so we can contact you about your project.");
  await expect(page.locator("input[autocomplete=name]")).toHaveAttribute("aria-describedby", "nameerr");
});

test.describe("sign-in", () => {
  test("empty team fields ask for what is missing, not a wrong password", async ({ page }) => {
    await open(page, "/en/sign-in/team");
    await page.locator("input[autocomplete=username]").fill("");
    await page.locator("input[type=password]").fill("");
    await page.locator(".btn.bp").first().click();
    await expect(page.locator("#emerr, #pserr").first()).toHaveText("Enter your work email.");
    await page.locator("input[autocomplete=username]").fill("moussa@");
    await page.locator(".btn.bp").first().click();
    await expect(page.getByRole("alert").filter({ hasText: "Enter a valid work email, like name@bjb.mr." })).toBeVisible();
    await page.locator("input[autocomplete=username]").fill("moussa@bjb.mr");
    await page.locator(".btn.bp").first().click();
    await expect(page.getByRole("alert").filter({ hasText: "Enter your password." })).toBeVisible();
  });

  test("a client link asks for a valid email", async ({ page }) => {
    await open(page, "/fr/sign-in");
    await page.locator("input[type=email]").fill("aminata");
    await page.locator(".btn.bp").first().click();
    await expect(page.getByRole("alert").filter({ hasText: "Saisissez une adresse e-mail valide, par exemple nom@entreprise.mr." })).toBeVisible();
  });
});

test.describe("studio", () => {
  test.use({ storageState: TEAM_STATE });

  test("a new invoice without a title says so", async ({ page }) => {
    await open(page, "/en/admin?view=invoices");
    await page.getByRole("button", { name: "New invoice" }).first().click();
    const sheet = page.getByRole("dialog", { name: "New invoice" });
    await sheet.getByRole("button", { name: "Send the invoice" }).click();
    await expect(sheet.getByRole("alert")).toHaveText("Give the invoice a title (2 letters or more).");
    await expect(sheet).not.toContainText("Check the fields and try again.");
  });
});

test.describe("client space", () => {
  test.use({ storageState: stateFile(E2E_CLIENT) });

  test("an empty file is refused as empty, not as a connection problem", async ({ page }) => {
    await open(page, "/en/client?view=files");
    const res = await page.request.post("/api/files", {
      multipart: { file: { name: "empty.txt", mimeType: "text/plain", buffer: Buffer.alloc(0) }, projectId: "x" },
    });
    expect(res.status()).toBe(422);
    expect(await res.json()).toMatchObject({ error: "empty" });
  });
});
