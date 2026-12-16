import { expect, test } from "@playwright/test";

/** The error pages: right status code, right language, a way back, no layout spill. */

const CASES = [
  { path: "/fr/cette-page-n-existe-pas", status: 404, cls: "ep-404", lang: "fr", text: "Erreur 404" },
  { path: "/ar/la-page", status: 404, cls: "ep-404", lang: "ar", text: "خطأ 404" },
  { path: "/en/work/no-such-case", status: 404, cls: "ep-404", lang: "en", text: "Error 404" },
  { path: "/fr/link-expired", status: 401, cls: "ep-401", lang: "fr", text: "Erreur 401" },
  { path: "/ar/link-expired", status: 401, cls: "ep-401", lang: "ar", text: "خطأ 401" },
  { path: "/en/link-expired", status: 401, cls: "ep-401", lang: "en", text: "Error 401" },
  { path: "/fr/maintenance", status: 200, cls: "ep-503", lang: "fr", text: "Erreur 503" },
  { path: "/en/offline", status: 200, cls: "ep-offline", lang: "en", text: "No connection" },
];

for (const c of CASES) {
  test(`${c.path} shows the ${c.cls.slice(3)} page`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(c.path);
    expect(res?.status()).toBe(c.status);
    const root = page.locator(`.${c.cls}`);
    await expect(root).toBeVisible();
    await expect(root).toHaveAttribute("lang", c.lang);
    await expect(root).toHaveAttribute("dir", c.lang === "ar" ? "rtl" : "ltr");
    await expect(page.locator(".ep-chip")).toContainText(c.text);
    await expect(page.locator(".ep-acts a, .ep-acts button").first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("the language pills switch the error page language", async ({ page }) => {
  await page.goto("/fr/link-expired");
  await page.locator(".ep-langs").getByText("EN").click();
  await expect(page.locator(".ep-chip")).toContainText("Error 401");
});

for (const width of [390, 768, 1280, 1920]) {
  test(`error pages keep their boxes apart at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/fr/nope", "/ar/link-expired", "/en/maintenance"]) {
      await page.goto(path);
      const problems = await page.evaluate(() => {
        const out: string[] = [];
        const vw = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > vw + 1) out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px)`);
        const boxes = [".ep-copy", ".ep-art", ".ep-top"].map((s) => document.querySelector(s)!.getBoundingClientRect());
        const [copy, art] = boxes;
        const overlap = !(copy.right <= art.left || art.right <= copy.left || copy.bottom <= art.top || art.bottom <= copy.top);
        if (overlap) out.push("text and picture overlap");
        for (const el of document.querySelectorAll<HTMLElement>(".ep-copy *")) {
          const r = el.getBoundingClientRect();
          if (r.width && (r.left < -1 || r.right > vw + 1)) out.push(`${el.className || el.tagName} spills out`);
        }
        return out;
      });
      expect(problems, path).toEqual([]);
    }
  });
}
