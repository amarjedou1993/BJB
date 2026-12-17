import { expect, test } from "@playwright/test";
import { one } from "./db";
import { TEAM_STATE } from "./global-setup";
import { open } from "./helpers";

/**
 * Case study pages: one per showcase at /work/{address}, written in the studio's "Case study page"
 * editor. The test makes its own showcase and deletes it (and its screens) at the end.
 */
test.describe.configure({ mode: "serial" });

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`.toLowerCase();
const made: string[] = [];
test.afterAll(async () => {
  await one(`delete from "Showcase" where id = any($1)`, [made.splice(0)]);
});
const ANON = { storageState: { cookies: [], origins: [] } };

test("the seeded case study shows on its own page, and the work cards open it", async ({ page }) => {
  await open(page, "/en/work");
  await page.locator('a.wk[href$="/work/fleetline"]').first().click();
  await expect(page).toHaveURL(/\/en\/work\/fleetline$/);
  await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toContainText("Dispatch app");
  await expect(page.getByText("Ten weeks, week by week.").filter({ visible: true })).toBeVisible();
  await expect(page.getByText("Moussa K.").filter({ visible: true }).first()).toBeVisible();
  await open(page, "/fr/work/fleetline");
  await expect(page.getByText("Dix semaines, semaine par semaine.").filter({ visible: true })).toBeVisible();
  await open(page, "/ar/work/fleetline");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("an address no showcase uses is a 404", async ({ page }) => {
  const res = await page.goto("/en/work/no-such-project");
  expect(res!.status()).toBe(404);
});

test.describe("in the studio", () => {
  test.use({ storageState: TEAM_STATE });

  test("the team writes a case study, hides the client's name, and publishes it", async ({ page, browser }) => {
    const client = `E2E Ministry ${uid()}`;
    await open(page, "/en/admin?view=showcases");
    await page.getByRole("button", { name: "New showcase" }).first().click();
    const ed = page.locator(".zsce");
    await expect(ed.getByLabel("Client", { exact: true })).toHaveValue("New client");
    const row = (await one<{ id: string }>(`select id from "Showcase" order by "createdAt" desc limit 1`))!;
    made.push(row.id);
    await ed.getByLabel("Client", { exact: true }).fill(client);
    await ed.getByLabel("Title", { exact: true }).fill("Permit tracking for citizens");
    const slug = client.toLowerCase().replace(/ /g, "-");
    // the page address follows the client name while it is still the default one
    await expect.poll(async () => (await one<{ slug: string }>(`select slug from "Showcase" where id = $1`, [row.id]))!.slug, { timeout: 10_000 }).toBe(slug);

    const cz = page.locator(".zcase");
    await expect(cz.getByLabel("Page address")).toHaveValue(slug);
    await cz.getByLabel("Under the title").fill("Citizens follow their permit from request to signature.");
    await cz.getByRole("switch", { name: "Hide the client’s name" }).click();
    await cz.getByLabel("Shown instead of the name").fill("A Mauritanian ministry");
    await cz.getByRole("button", { name: "Add a figure" }).click();
    await cz.getByLabel("Figure 1").fill("-60%");
    await cz.getByLabel("What it measures").first().fill("waiting time at the desk");
    await expect.poll(async () => (await one<{ s: { anon: boolean; alias: { en: string }; results: Array<{ v: { en: string } }> } }>(`select study as s from "Showcase" where id = $1`, [row.id]))!.s, { timeout: 10_000 })
      .toMatchObject({ anon: true, alias: { en: "A Mauritanian ministry" }, results: [{ v: { en: "-60%" } }] });

    // two screens for the viewer
    await page.getByLabel("Add screens").setInputFiles(["tests/fixtures/screen.png", "tests/fixtures/screen.png"]);
    await expect(page.locator(".zshot")).toHaveCount(2, { timeout: 15_000 });

    // a draft: the team can preview it, visitors cannot see it
    const anon = await browser.newContext(ANON);
    const visitor = await anon.newPage();
    expect((await visitor.goto(`/en/work/${slug}`))!.status()).toBe(404);
    const preview = await page.context().newPage();
    await open(preview, `/en/work/${slug}`);
    await expect(preview.getByText("Citizens follow their permit from request to signature.").filter({ visible: true })).toBeVisible();
    await preview.close();

    // another showcase's address is refused
    await cz.getByLabel("Page address").fill("fleetline");
    await expect(cz.locator(".xerr[role=alert]")).toHaveText("Another showcase already uses this address.");
    await cz.getByLabel("Page address").fill(slug);
    await expect(cz.locator(".xerr[role=alert]")).toHaveCount(0);

    // publish: the visitor sees the page, with the alias instead of the client's name
    await ed.getByRole("switch").first().click();
    await expect.poll(async () => (await one<{ p: boolean }>(`select published as p from "Showcase" where id = $1`, [row.id]))!.p).toBe(true);
    await expect.poll(async () => (await visitor.goto(`/en/work/${slug}`))!.status()).toBe(200);
    await open(visitor, `/en/work/${slug}`);
    await expect(visitor.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveText("Permit tracking for citizens");
    await expect(visitor.getByText("A Mauritanian ministry").filter({ visible: true }).first()).toBeVisible();
    await expect(visitor.getByText(client)).toHaveCount(0);
    await expect(visitor.getByText("waiting time at the desk").filter({ visible: true })).toBeVisible();

    // the full-size viewer: opens on the screen shown, arrows move, Escape closes and gives focus back
    const openBtn = visitor.getByRole("button", { name: "View full screen" }).filter({ visible: true }).first();
    await openBtn.click();
    const lb = visitor.getByRole("dialog").filter({ visible: true });
    await expect(lb).toBeVisible();
    await expect(lb).toContainText("1 of 2");
    await expect.poll(() => lb.boundingBox()).toMatchObject({ x: 0, y: 0 });
    await visitor.keyboard.press("ArrowRight");
    await expect(lb).toContainText("2 of 2");
    await visitor.keyboard.press("Escape");
    await expect(lb).toBeHidden();
    await expect(openBtn).toBeFocused();
    await anon.close();
  });
});
