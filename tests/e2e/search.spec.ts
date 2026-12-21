import { expect, test } from "@playwright/test";
import { one } from "./db";
import { E2E_CLIENT, TEAM_STATE, stateFile } from "./global-setup";
import { open } from "./helpers";

/**
 * Search works everywhere: the studio and the client space search all their content from the
 * sidebar ("/" or Ctrl+K jumps there), and the Work page filters its projects as you type.
 * Product screens of a showcase upload from the studio and stay private until it is published.
 */
test.describe.configure({ mode: "serial" });

const made: string[] = [];
test.afterEach(async () => {
  await one(`delete from "Showcase" where id = any($1)`, [made.splice(0)]);
});

test.describe("studio", () => {
  test.use({ storageState: TEAM_STATE });

  test("finds a page and an invoice from the keyboard", async ({ page }) => {
    const inv = (await one<{ number: string }>(`select number from "Invoice" order by "issuedOn" desc limit 1`))!;
    await open(page, "/en/admin");
    await page.keyboard.press("/");
    const field = page.getByRole("combobox", { name: "Search the studio" });
    await expect(field).toBeFocused();
    const list = page.getByRole("listbox", { name: "Search results" });
    await expect(list.getByRole("option").first()).toBeVisible();
    await field.fill("pipel");
    await expect(list.getByRole("option", { name: /Pipeline/ })).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: "Pipeline" })).toBeVisible();
    await expect(list).toBeHidden();

    await page.keyboard.press("Control+k");
    await expect(field).toBeFocused();
    await field.fill(inv.number);
    await expect(list.getByRole("group", { name: "Invoices" }).getByRole("option").first()).toContainText(inv.number);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: "Invoices" })).toBeVisible();
    await expect(page.getByText(`Showing “${inv.number}”`)).toBeVisible();
    await expect(page.locator(".zir").filter({ visible: true })).toHaveCount(1);
    await page.getByRole("button", { name: "Show all invoices" }).click();
    await expect(page.locator(".zir").filter({ visible: true }).nth(1)).toBeVisible();
  });

  test("says so when nothing matches, and Escape clears then closes", async ({ page }) => {
    await open(page, "/en/admin");
    const field = page.getByRole("combobox", { name: "Search the studio" });
    await field.click();
    await field.fill("qqzzxx");
    await expect(page.getByText("Nothing found for “qqzzxx”")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(field).toHaveValue("");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox", { name: "Search results" })).toBeHidden();
  });

  test("product screens upload to a showcase, switch frame, and stay private while it is a draft", async ({ page, browser }) => {
    await open(page, "/en/admin?view=showcases");
    await page.getByRole("button", { name: "New showcase" }).first().click();
    await expect.poll(async () => (await one<{ id: string }>(`select id from "Showcase" where client = 'New client' order by "createdAt" desc limit 1`))?.id).toBeTruthy();
    const row = (await one<{ id: string }>(`select id from "Showcase" where client = 'New client' order by "createdAt" desc limit 1`))!;
    made.push(row.id);
    // the editor shows the new showcase before the screen goes in
    await expect(page.getByPlaceholder("Company name")).toHaveValue("New client");
    await expect(page.locator(".zshot")).toHaveCount(0);
    await page.getByLabel("Add screens").setInputFiles("tests/fixtures/screen.png");
    const shot = page.locator(".zshot");
    await expect(shot).toHaveCount(1);
    // 1200 px wide: a browser screen
    await expect(shot.getByRole("button", { name: "Browser" })).toHaveAttribute("aria-pressed", "true");
    await shot.getByRole("button", { name: "Phone" }).click();
    await expect(shot.getByRole("button", { name: "Phone" })).toHaveAttribute("aria-pressed", "true");
    // the button turns before the save lands: wait for the row
    await expect.poll(async () => (await one<{ k: string }>(`select shots->0->>'kind' as k from "Showcase" where id = $1`, [row.id]))!.k).toBe("phone");
    const src = await shot.locator("img").getAttribute("src");
    expect((await page.request.get(src!)).status()).toBe(200);
    const anon = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    expect((await anon.request.get(new URL(src!, page.url()).toString())).status()).toBe(404);
    await anon.close();
    await shot.getByRole("button", { name: "Remove" }).click();
    await shot.getByRole("button", { name: "Click again to remove" }).click();
    await expect(shot).toHaveCount(0);
  });
});

test.describe("client space", () => {
  test.use({ storageState: stateFile(E2E_CLIENT) });

  test("finds an invoice and opens it", async ({ page }) => {
    const inv = (await one<{ number: string }>(
      `select i.number from "Invoice" i join "Project" p on p.id = i."projectId" join "Client" c on c.id = p."clientId" where c.name = 'Fleetline Logistics (tests)' and i.status <> 'draft' order by i."issuedOn" asc limit 1`,
    ))!;
    await open(page, "/en/client");
    await page.keyboard.press("/");
    const field = page.getByRole("combobox", { name: "Search your project" });
    await expect(field).toBeFocused();
    await field.fill(inv.number);
    const list = page.getByRole("listbox", { name: "Search results" });
    await expect(list.getByRole("group", { name: "Invoices" })).toBeVisible();
    await list.getByRole("group", { name: "Invoices" }).getByRole("option").first().click();
    await expect(page.getByRole("heading", { name: "Invoices" })).toBeVisible();
    await expect(page.locator(".xpaper").filter({ visible: true })).toContainText(inv.number);
  });
});

test("the Work page filters projects as you type", async ({ page }) => {
  const sc = (await one<{ client: string }>(`select client from "Showcase" where published order by position limit 1`))!;
  await open(page, "/en/work");
  const field = page.getByRole("searchbox", { name: "Search work" });
  const cards = page.locator(".wk").filter({ visible: true });
  const all = await cards.count();
  await field.fill(sc.client);
  await expect(cards.first()).toContainText(sc.client);
  expect(await cards.count()).toBeLessThanOrEqual(all);
  await field.fill("qqzzxx");
  await expect(page.getByRole("status").filter({ hasText: "No project matches “qqzzxx”" })).toBeVisible();
  await page.getByRole("button", { name: "Show all projects" }).click();
  await expect(field).toHaveValue("");
  await expect(cards).toHaveCount(all);
});
