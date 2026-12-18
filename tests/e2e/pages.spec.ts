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

// Every call to action leads somewhere: no link may point at an anchor the page does not have.
for (const path of PAGES.filter((p) => !p.startsWith("/sign-in") && p !== "/start")) {
  test(`en${path || "/"} has no dead anchor links`, async ({ page }) => {
    await page.goto(`/en${path}`);
    const dead = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>("a[href^='#']")]
        .map((a) => a.getAttribute("href")!)
        // "#cookie-settings" opens the cookie settings panel (src/components/cookie-consent.tsx)
        .filter((h) => h.length > 1 && h !== "#top" && h !== "#cookie-settings" && !document.getElementById(h.slice(1))),
    );
    expect(dead).toEqual([]);
  });
}

for (const locale of LOCALES) {
  test(`${locale}: the "Let's build yours" buttons open the start form and the contact page`, async ({ page }, info) => {
    test.skip(info.project.name === "phone", "the phone home has its own closing band");
    await page.goto(`/${locale}`);
    const band = page.locator(".mrow:has(> a.btn.bo[href$='/contact#contact'])");
    await expect(band).toHaveCount(1);
    await band.locator(".btn.bp").click();
    await expect(page).toHaveURL(new RegExp(`/${locale === "fr" ? "(fr/)?" : locale + "/"}start`));
    await page.goBack();
    await band.locator(".btn.bo").click();
    await expect(page).toHaveURL(/\/contact#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });
}
