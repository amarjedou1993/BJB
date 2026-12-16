import { expect, test } from "@playwright/test";
import { one } from "./db";
import { TEAM_STATE } from "./global-setup";
import { open } from "./helpers";

/**
 * Client stories: the team writes one in the studio, adds a video and publishes it; the home
 * page shows it with the player. Each test removes the story it made (and its video row).
 */
test.describe.configure({ mode: "serial" });

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`.toUpperCase();
const made: string[] = [];
test.afterEach(async () => {
  await one(`delete from "Story" where id = any($1)`, [made.splice(0)]);
});

test.describe("in the studio", () => {
  test.use({ storageState: TEAM_STATE });

  test("the team writes a story, adds a video and publishes it on the home page", async ({ page, browser }) => {
    const name = `E2E Person ${uid()}`;
    await open(page, "/en/admin?view=stories");
    await expect(page.getByRole("heading", { name: "Stories" })).toBeVisible();
    await page.getByRole("button", { name: "New story" }).first().click();
    await expect(page.getByText("Drafts are only visible to the team.")).toBeVisible();
    const row = await one<{ id: string }>(`select id from "Story" where name = '' order by "createdAt" desc limit 1`);
    made.push(row!.id);

    await page.getByPlaceholder("Aminata S.", { exact: true }).fill(name);
    await page.getByPlaceholder("Fleetline", { exact: true }).fill("E2E Company");
    await page.getByPlaceholder("Operations lead, Fleetline", { exact: true }).fill("Founder, E2E Company");
    await page.getByPlaceholder("What changed for them, in their own words.", { exact: true }).fill("They answered the same day, every time.");
    await page.getByPlaceholder("-31%", { exact: true }).fill("+40%");
    await page.getByPlaceholder("Late deliveries", { exact: true }).fill("Orders");
    await page.getByPlaceholder("31%", { exact: true }).fill("3 weeks");
    await page.getByPlaceholder("fewer late deliveries", { exact: true }).fill("from idea to launch");
    await page.getByRole("button", { name: "Calendar" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Saved" })).toBeVisible();
    await expect.poll(async () => (await one<{ name: string; icon: string }>(`select name, icon from "Story" where id = $1`, [row!.id]))).toEqual({ name, icon: "cal" });

    // the live preview follows
    const preview = page.locator(".zscp").filter({ visible: true });
    await expect(preview.getByText("They answered the same day, every time.")).toBeVisible();
    await expect(preview.getByText("from idea to launch")).toBeVisible();

    // a video, then publish
    await page.locator('input[type=file][accept="video/mp4,video/webm"]').setInputFiles("tests/fixtures/story.mp4");
    await expect(page.getByText("story.mp4")).toBeVisible({ timeout: 15000 });
    const vid = await one<{ videoKey: string; videoSecs: number }>(`select "videoKey", "videoSecs" from "Story" where id = $1`, [row!.id]);
    expect(vid!.videoKey).toContain("site/stories/");
    expect(vid!.videoSecs).toBe(6);
    await page.getByRole("switch", { name: "Draft" }).click();
    await expect(page.getByRole("switch", { name: "Published" })).toBeVisible();
    await expect.poll(async () => (await one<{ published: boolean }>(`select published from "Story" where id = $1`, [row!.id]))!.published).toBe(true);

    // a visitor sees it on the home page and plays the video
    const ctx = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const home = await ctx.newPage();
    await home.setViewportSize({ width: 1336, height: 613 });
    await open(home, "/en");
    const tab = home.getByRole("tab", { name: new RegExp(name) });
    await tab.scrollIntoViewIfNeeded();
    await tab.click();
    await expect(home.locator(".rs-body").getByText("They answered the same day, every time.")).toBeVisible();
    await home.getByRole("button", { name: `Watch E2E’s story`, exact: true }).click();
    const player = home.getByRole("dialog", { name: `Watch E2E’s story` });
    await expect(player).toBeVisible();
    await expect.poll(() => player.boundingBox()).toEqual({ x: 0, y: 0, width: 1336, height: 613 });
    const src = await player.locator("video").getAttribute("src");
    const part = await home.request.get(src!, { headers: { range: "bytes=0-99" } });
    expect(part.status()).toBe(206);
    expect(part.headers()["content-range"]).toMatch(/^bytes 0-99\//);
    await home.keyboard.press("Escape");
    await expect(player).toBeHidden();
    await ctx.close();

    // unpublished, it leaves the home page and its video is private again
    await page.getByRole("switch", { name: "Published" }).click();
    await expect.poll(async () => (await one<{ published: boolean }>(`select published from "Story" where id = $1`, [row!.id]))!.published).toBe(false);
    const anon = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const r = await anon.request.get(new URL(src!, home.url()).toString());
    expect(r.status()).toBe(404);
    await anon.close();
  });

  test("a story without its name, company and quote cannot be published", async ({ page }) => {
    await open(page, "/en/admin?view=stories");
    await page.getByRole("button", { name: "New story" }).first().click();
    await expect(page.getByText("Drafts are only visible to the team.")).toBeVisible();
    const row = await one<{ id: string }>(`select id from "Story" where name = '' order by "createdAt" desc limit 1`);
    made.push(row!.id);
    await page.getByRole("switch", { name: "Draft" }).click();
    await expect(page.locator(".xerr[role=alert]")).toHaveText("Write the name, the company and what they say before you publish.");
    expect((await one<{ published: boolean }>(`select published from "Story" where id = $1`, [row!.id]))!.published).toBe(false);
  });
});

test("the home page shows the published stories in French and Arabic, and no sample label", async ({ page }) => {
  await open(page, "/fr");
  await expect(page.locator("#stories").getByText("Témoignages clients", { exact: true })).toBeVisible();
  await expect(page.getByText("Histoires d’exemple")).toHaveCount(0);
  await expect(page.getByRole("tab", { name: /Aminata S\./ })).toBeVisible();
  await open(page, "/ar");
  await expect(page.locator("#stories").getByText("قصص العملاء", { exact: true })).toBeVisible();
  await expect(page.locator(".rs-body .rs-q")).toContainText("نرى كل مرحلة");
});
