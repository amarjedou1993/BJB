import { expect, test } from "@playwright/test";
import { E2E_CLIENT, stateFile } from "./global-setup";
import { layoutProblems } from "./helpers";

/**
 * Layout guard for the client dashboard (Amar, 16 Dec: the "Travail fait" week selector
 * spilled into the next box; the build message's buttons ran out of their box). At each common
 * screen size, in each language, on every view and every inbox message, no box may overlap its
 * neighbour and nothing may stick out of a card. Read-only: changes no data.
 */
test.use({ storageState: stateFile(E2E_CLIENT) });

const SIZES = [
  { width: 1024, height: 768 },
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];
const VIEWS = ["home", "inbox", "project", "files", "invoices", "request", "feedback"];

for (const locale of ["fr", "ar", "en"]) {
  for (const size of SIZES) {
    test(`no box overlaps or spills, ${locale} ${size.width}×${size.height}`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.setViewportSize(size);
      const problems: string[] = [];
      for (const view of VIEWS) {
        await page.goto(`/${locale}/client?view=${view}`, { waitUntil: "networkidle" });
        await page.locator(".xmain").first().waitFor();
        await page.waitForTimeout(1800); // entrance animations
        if (view !== "inbox") {
          problems.push(...(await layoutProblems(page)).map((f) => `${view}: ${f}`));
          continue;
        }
        // open every message: each kind (approval, invoice, build, design…) has its own layout
        const rows = page.locator(".xmr").filter({ visible: true });
        const n = await rows.count();
        for (let r = 0; r < n; r++) {
          await rows.nth(r).click();
          await page.waitForTimeout(900);
          problems.push(...(await layoutProblems(page)).map((f) => `inbox message ${r + 1}: ${f}`));
        }
      }
      expect(problems).toEqual([]);
    });
  }
}
