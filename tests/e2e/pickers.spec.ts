import { expect, test } from "@playwright/test";
import { TEAM_STATE } from "./global-setup";
import { open } from "./helpers";

/**
 * BJB's own dropdowns and calendar (src/components/ui/pick.tsx) replace the browser's grey
 * ones everywhere, and work with the keyboard, in Arabic and on phones.
 */
const PUBLIC = ["/fr", "/fr/contact", "/ar/contact", "/fr/start", "/en/work", "/en/services"];
const NATIVE = () => document.querySelectorAll('select, input[type="date"], input[type="time"], input[type="datetime-local"]').length;

test("no page uses the browser's plain dropdown or date field", async ({ page }) => {
  for (const path of PUBLIC) {
    await open(page, path);
    expect(await page.evaluate(NATIVE), path).toBe(0);
  }
});

test("the contact dropdown works with the keyboard and keeps the page still", async ({ page }) => {
  await open(page, "/fr/contact");
  const field = page.getByRole("combobox").filter({ visible: true }).first();
  await field.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  // replies default to the page's language
  await expect(field).toHaveText("Français");
  await field.focus();
  await page.keyboard.press("ArrowDown");
  const list = page.getByRole("listbox");
  await expect(list).toBeVisible();
  await expect(list.getByRole("option")).toHaveCount(3);
  await expect(list.getByRole("option", { selected: true })).toHaveCount(1);
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(list).toBeHidden();
  await expect(field).toHaveText("العربية");
  await expect(field).toBeFocused();
  // Escape closes without choosing; a click outside closes too
  await field.click();
  await expect(list).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(list).toBeHidden();
  await expect(field).toHaveText("العربية");
});

test("in Arabic the list opens right-aligned under or over its field", async ({ page }) => {
  await open(page, "/ar/contact");
  const field = page.getByRole("combobox").filter({ visible: true }).first();
  await field.scrollIntoViewIfNeeded();
  await field.click();
  const card = page.locator(".bjp-card");
  await expect(card).toHaveAttribute("dir", "rtl");
  const vh = page.viewportSize()!.height;
  // measured once its opening animation has settled
  await expect.poll(async () => {
    const [f, c] = [await field.boundingBox(), await card.boundingBox()];
    return Math.abs(f!.x + f!.width - (c!.x + c!.width)) < 2 && c!.y >= 0 && c!.y + c!.height <= vh;
  }).toBe(true);
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("the dropdown opens as a bottom sheet", async ({ page }) => {
    await open(page, "/fr/contact");
    const field = page.getByRole("combobox").filter({ visible: true }).first();
    await field.scrollIntoViewIfNeeded();
    await field.tap();
    const sheet = page.getByRole("dialog", { name: "Répondre en" });
    await expect(sheet).toBeVisible();
    await expect.poll(async () => { const b = await sheet.boundingBox(); return b && Math.round(b.y + b.height); }).toBe(844);
    await sheet.getByRole("option", { name: "العربية" }).tap();
    await expect(sheet).toBeHidden();
    await expect(field).toHaveText("العربية");
  });
});

test.describe("in the studio", () => {
  test.use({ storageState: TEAM_STATE });

  test("no studio view uses the browser's plain fields", async ({ page }) => {
    for (const v of ["today", "inbox", "pipeline", "invoices", "showcases", "stories", "reviews", "site"]) {
      await open(page, `/en/admin?view=${v}`);
      expect(await page.evaluate(NATIVE), v).toBe(0);
    }
  });

  test("the due date calendar: past days are off, shortcuts and keys choose a day", async ({ page }) => {
    await open(page, "/en/admin?view=invoices");
    await page.getByRole("button", { name: "New invoice" }).first().click();
    const sheet = page.getByRole("dialog", { name: "New invoice" });
    const date = sheet.locator(".bjp-datef");
    await date.click();
    const cal = page.getByRole("dialog", { name: "Due date" });
    await expect(cal).toBeVisible();
    const t = new Date();
    const today = cal.getByRole("gridcell", { name: new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(t), exact: true });
    // the calendar opens on the default due date (in 14 days), which can be next month
    if (!(await today.count())) await cal.getByRole("button", { name: "Previous month" }).click();
    await expect(today).toHaveAttribute("aria-current", "date");
    if (t.getDate() > 1) {
      const y = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1);
      await expect(cal.getByRole("gridcell", { name: new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(y), exact: true })).toBeDisabled();
    }
    // a shortcut
    await cal.getByRole("button", { name: "In 1 week" }).click();
    await expect(cal).toBeHidden();
    const w = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 7);
    await expect(date).toHaveText(new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(w));
    // the keyboard: one day on, then Enter
    await date.click();
    await expect(cal).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    const w1 = new Date(w.getFullYear(), w.getMonth(), w.getDate() + 1);
    await expect(date).toHaveText(new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(w1));
    // Escape closes the calendar, not the sheet
    await date.click();
    await page.keyboard.press("Escape");
    await expect(cal).toBeHidden();
    await expect(sheet).toBeVisible();
  });
});
