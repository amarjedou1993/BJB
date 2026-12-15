import { expect, test } from "@playwright/test";
import { E2E_CLIENT, stateFile } from "./global-setup";
import { one } from "./db";
import { open } from "./helpers";

/** The client space on a phone, signed in as the test client. Runs only in the "phone" project. */
test.describe.configure({ mode: "serial" });
test.use({ storageState: stateFile(E2E_CLIENT) });
// Skip the first-visit tour.
test.beforeEach(async ({ page }) => page.addInitScript(() => localStorage.setItem("bjb-tour", "1")));

const tab = (page: import("@playwright/test").Page, name: string) => page.locator(".tb", { hasText: name }).filter({ visible: true }).first();

test("the phone tabs open the inbox, files, invoices and more", async ({ page }) => {
  await open(page, "/en/client");
  await expect(page.getByText("Driver dispatch app").filter({ visible: true }).first()).toBeVisible();
  for (const [name, text] of [["Inbox", "Key screens v3"], ["Files", "Kickoff notes"], ["Invoices", "TST-00"], ["More", "Sign out"]]) {
    await tab(page, name).click();
    await expect(page.getByText(text).filter({ visible: true }).first()).toBeVisible();
  }
});

test("a reply sent from the phone is saved", async ({ page }) => {
  const text = `From my phone (${Date.now()})`;
  await open(page, "/en/client");
  await tab(page, "Inbox").click();
  await page.locator("button", { hasText: "Staging 0.9.4" }).filter({ visible: true }).first().click();
  await page.locator("#m-mreply").fill(text);
  await page.locator(".mcomp .btn.bp").click();
  await expect(page.getByText(text).filter({ visible: true }).first()).toBeVisible();
  await expect.poll(async () => (await one(`select 1 from "Message" where body = $1`, [text])) !== undefined).toBe(true);
});
