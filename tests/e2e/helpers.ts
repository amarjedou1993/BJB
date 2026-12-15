import type { Page } from "@playwright/test";

/** Opens a page and waits until React has taken over, so typing is not lost (matters with `npm run dev`). */
export async function open(page: Page, url: string) {
  const res = await page.goto(url);
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() => {
    const el = document.querySelector("button, input, textarea");
    return !!el && Object.keys(el).some((k) => k.startsWith("__reactFiber") || k.startsWith("__reactProps"));
  });
  return res;
}
