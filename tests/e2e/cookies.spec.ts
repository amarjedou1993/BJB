import { expect, test } from "@playwright/test";

/**
 * The cookie banner: a first visit asks, Accept all / Decline / Customize each save a choice for
 * 12 months, and the footer's "Cookie settings" link (or the privacy page's button) opens the
 * settings again. These tests start as a visitor who has not answered yet.
 */
test.use({ storageState: { cookies: [], origins: [] } });

const consent = async (page: import("@playwright/test").Page) => {
  const c = (await page.context().cookies()).find((x) => x.name === "bjb_consent");
  return c ? (JSON.parse(decodeURIComponent(c.value)) as { stats: boolean; prefs: boolean }) : null;
};

for (const [locale, accept, decline] of [["fr", "Tout accepter", "Refuser"], ["ar", "قبول الكل", "رفض"], ["en", "Accept all", "Decline"]]) {
  test(`a first visit asks once, ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const banner = page.locator(".ckb");
    await expect(banner).toBeVisible();
    // Decline weighs the same as Accept: same size, side by side
    const a = await banner.getByRole("button", { name: accept }).boundingBox();
    const d = await banner.getByRole("button", { name: decline }).boundingBox();
    expect(Math.abs(a!.width - d!.width)).toBeLessThan(2);
    expect(Math.abs(a!.height - d!.height)).toBeLessThan(1);
    await banner.getByRole("button", { name: decline }).click();
    await expect(banner).toBeHidden();
    expect(await consent(page)).toMatchObject({ stats: false, prefs: false });
    await page.reload();
    await expect(page.locator(".ckb")).toBeHidden();
  });
}

test("Accept all saves every category", async ({ page }) => {
  await page.goto("/en");
  await page.locator(".ckb").getByRole("button", { name: "Accept all" }).click();
  expect(await consent(page)).toMatchObject({ stats: true, prefs: true });
});

test("Customize saves only what was switched on, and the footer link opens it again", async ({ page }) => {
  await page.goto("/en");
  await page.locator(".ckb").getByRole("button", { name: "Customize" }).click();
  const dlg = page.getByRole("dialog", { name: "Cookie settings" });
  await expect(dlg).toBeVisible();
  await expect(dlg.getByText("Always on")).toBeVisible();
  await dlg.getByRole("switch", { name: "Statistics" }).check();
  await dlg.getByRole("button", { name: "Save my choices" }).click();
  await expect(dlg).toBeHidden();
  expect(await consent(page)).toMatchObject({ stats: true, prefs: false });

  const link = page.locator('footer a[href$="#cookie-settings"]').filter({ visible: true }).first();
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(dlg).toBeVisible();
  await expect(dlg.getByRole("switch", { name: "Statistics" })).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(dlg).toBeHidden();
});

test("the privacy page lists every cookie and opens the settings", async ({ page }) => {
  await page.goto("/en/privacy#cookies");
  await page.locator(".ckb").getByRole("button", { name: "Decline" }).click();
  const section = page.locator("#cookies").filter({ visible: true });
  for (const name of ["better-auth.session_token", "NEXT_LOCALE", "better-auth.two_factor", "better-auth.trust_device", "bjb_consent"]) {
    await expect(section.getByText(name, { exact: true })).toBeVisible();
  }
  await section.getByRole("link", { name: "Cookie settings" }).click();
  await expect(page.getByRole("dialog", { name: "Cookie settings" })).toBeVisible();
});
