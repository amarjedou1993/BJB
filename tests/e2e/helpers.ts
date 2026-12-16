import type { Page } from "@playwright/test";

/** Opens a page and waits until React has taken over, so typing is not lost (matters with `pnpm dev`). */
export async function open(page: Page, url: string) {
  const res = await page.goto(url);
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() => {
    const el = document.querySelector("button, input, textarea");
    return !!el && Object.keys(el).some((k) => k.startsWith("__reactFiber") || k.startsWith("__reactProps"));
  });
  return res;
}

/** Boxes that overlap a neighbour, and content that sticks out of its card, on the page as shown. */
export async function layoutProblems(page: Page, rootSelector = ".xmain") {
  return page.evaluate((sel) => {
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
      for (let a = k.parentElement; a && a !== card; a = a.parentElement) if (getComputedStyle(a).overflow !== "visible") return true;
      return false;
    };
    const root = [...document.querySelectorAll(sel)].find(shown);
    if (!root) return ["the dashboard did not show"];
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
  }, rootSelector);
}
