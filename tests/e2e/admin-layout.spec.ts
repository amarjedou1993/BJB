import { expect, test } from "@playwright/test";
import { TEAM_STATE } from "./global-setup";
import { layoutProblems } from "./helpers";

/**
 * Layout guard for the studio (admin): at each common screen size, in each language, on Today,
 * the invoices, the pipeline, showcases, stories, reviews, site content and one message of every kind in
 * the studio inbox, no box may overlap its neighbour and nothing may stick out of a card.
 * Read-only.
 */
test.use({ storageState: TEAM_STATE });

const SIZES = [
  { width: 1024, height: 768 },
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

for (const locale of ["fr", "ar", "en"]) {
  for (const size of SIZES) {
    test(`studio: no box overlaps or spills, ${locale} ${size.width}×${size.height}`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.setViewportSize(size);
      const problems: string[] = [];
      for (const view of ["today", "invoices", "sent", "pipeline", "careers", "showcases", "stories", "reviews", "site"]) {
        await page.goto(`/${locale}/admin?view=${view}`, { waitUntil: "networkidle" });
        await page.locator(".xmain").first().waitFor();
        await page.waitForTimeout(1800);
        problems.push(...(await layoutProblems(page)).map((f) => `${view}: ${f}`));
      }
      await page.goto(`/${locale}/admin?view=inbox`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      for (const kind of ["lead", "receipt", "late", "review", "msg", "request", "ai"]) {
        const row = page.locator(`.xmr[data-kind=${kind}]`).first();
        if (!(await row.count())) continue;
        await row.click();
        await page.waitForTimeout(1000);
        problems.push(...(await layoutProblems(page)).map((f) => `inbox ${kind}: ${f}`));
      }
      expect(problems).toEqual([]);
    });
  }
}
