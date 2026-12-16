import { expect, test } from "@playwright/test";
import { E2E_CLIENT, stateFile } from "./global-setup";

/**
 * Layout guard for the client dashboard (Amar, 16 Dec: the "Travail fait" week selector
 * spilled into the next box). At each common screen size, in each language, no box may
 * overlap its neighbour and nothing may stick out of a card. Read-only: changes no data.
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
      test.setTimeout(90_000);
      await page.setViewportSize(size);
      const problems: string[] = [];
      for (const view of VIEWS) {
        await page.goto(`/${locale}/client?view=${view}`, { waitUntil: "networkidle" });
        await page.locator(".xmain").first().waitFor();
        await page.waitForTimeout(1800); // entrance animations
        const found = await page.evaluate(() => {
          const out: string[] = [];
          const shown = (e: Element) => {
            const s = getComputedStyle(e);
            const r = e.getBoundingClientRect();
            return s.visibility !== "hidden" && s.display !== "none" && r.width > 2 && r.height > 2 && +s.opacity > 0.05;
          };
          const label = (e: Element) => (e.getAttribute("class") || e.tagName).split(" ")[0];
          const placed = (e: Element) => ["absolute", "fixed"].includes(getComputedStyle(e).position);
          // inside a box that crops its content (the fanned phone previews), sticking out is by design
          const clipped = (k: Element, card: Element) => {
            for (let a = k.parentElement; a && a !== card; a = a.parentElement)
              if (getComputedStyle(a).overflow !== "visible") return true;
            return false;
          };
          const root = document.querySelector(".xmain")!;
          for (const el of root.querySelectorAll("*")) {
            if (!shown(el)) continue;
            const s = getComputedStyle(el);
            if (/flex|grid/.test(s.display) && !placed(el)) {
              const kids = [...el.children].filter((k) => shown(k) && !placed(k));
              for (let i = 0; i < kids.length; i++)
                for (let j = i + 1; j < kids.length; j++) {
                  const a = kids[i].getBoundingClientRect();
                  const b = kids[j].getBoundingClientRect();
                  const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
                  const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
                  if (ox > 3 && oy > 3) out.push(`${label(kids[i])} overlaps ${label(kids[j])} in ${label(el)}`);
                }
            }
            const card =
              s.borderRadius !== "0px" &&
              (s.backgroundColor !== "rgba(0, 0, 0, 0)" || s.boxShadow !== "none") &&
              el.getBoundingClientRect().width > 120 &&
              s.overflow === "visible";
            if (!card) continue;
            const box = el.getBoundingClientRect();
            for (const k of el.querySelectorAll("*")) {
              if (!shown(k) || placed(k) || clipped(k, el)) continue;
              const r = k.getBoundingClientRect();
              if (r.right > box.right + 3 || r.left < box.left - 3) {
                out.push(`${label(k)} sticks out of ${label(el)}`);
                break;
              }
            }
          }
          return [...new Set(out)];
        });
        problems.push(...found.map((f) => `${view}: ${f}`));
      }
      expect(problems).toEqual([]);
    });
  }
}
