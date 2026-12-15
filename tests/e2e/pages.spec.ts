import { expect, test } from "@playwright/test";

const LOCALES = ["fr", "ar", "en"] as const;
const PAGES = [
  "",
  "/work",
  "/work/fleetline",
  "/services",
  "/packages",
  "/how-we-work",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/client-space",
  "/ai",
  "/start",
  "/sign-in",
  "/sign-in/team",
];

for (const locale of LOCALES) {
  for (const path of PAGES) {
    test(`${locale}${path || "/"} renders without errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(`/${locale}${path}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
      await page.waitForLoadState("networkidle");
      // Nothing may stick out sideways on any screen size.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  }
}

test("unknown pages show the 404 board", async ({ page }) => {
  const res = await page.goto("/fr/does-not-exist");
  expect(res?.status()).toBe(404);
});

for (const [accept, locale] of [["ar-MR", "ar"], ["fr-FR", "fr"], ["en-GB", "en"], ["wo-SN", "fr"]]) {
  test(`the root address follows the browser language (${accept} → ${locale})`, async ({ browser }) => {
    const ctx = await browser.newContext({ locale: accept });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(new RegExp(`/${locale}$`));
    await ctx.close();
  });
}
