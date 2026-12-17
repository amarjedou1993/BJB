import { expect, test, type Page } from "@playwright/test";
import { one, e2eProjectId } from "./db";
import { TEAM_STATE } from "./global-setup";
import { open } from "./helpers";

/**
 * The studio (admin) on real data: the team checks receipts, reminds a late invoice, answers a
 * client and a lead, and bills a milestone. Each test makes its own invoice, topic or lead in the
 * test client's project, so the tests never depend on each other.
 */
test.use({ storageState: TEAM_STATE });

// Takes away what each test made (only its own rows: other workers may still be running), so the
// client's own tests still see the test project as seeded.
const made = { invoices: [] as string[], titles: [] as string[], threads: [] as string[], leads: [] as string[] };
test.afterEach(async () => {
  const mine = `select id from "Invoice" where id = any($1) or title = any($2)`;
  await one(`delete from "Thread" where id = any($3) or "invoiceId" in (${mine})`, [made.invoices, made.titles, made.threads]);
  await one(`delete from "Invoice" where id in (${mine})`, [made.invoices, made.titles]);
  await one(`delete from "Lead" where id = any($1)`, [made.leads]);
  made.invoices = []; made.titles = []; made.threads = []; made.leads = [];
});

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase();

async function invoice(o: { status: "sent" | "receipt_uploaded"; dueInDays: number; receipt?: boolean }) {
  const projectId = await e2eProjectId();
  const number = `TST-A${uid()}`;
  const inv = (await one<{ id: string }>(
    `insert into "Invoice" (id, number, "projectId", title, "amountMru", "issuedOn", "dueOn", status, "updatedAt")
     values ($1, $2, $3, 'Admin test', 45000, now() - interval '10 days', now() + ($4 || ' days')::interval, $5, now()) returning id`,
    [`e2e${uid()}`, number, projectId, String(o.dueInDays), o.status],
  ))!;
  if (o.receipt)
    await one(`insert into "Receipt" (id, "invoiceId", method, "storageKey", "fileName") values ($1, $2, 'bankily', 'e2e/none', 'Receipt test.png')`, [`e2e${uid()}`, inv.id]);
  made.invoices.push(inv.id);
  return { id: inv.id, number };
}

async function openItem(page: Page, text: string, locale = "en") {
  await open(page, `/${locale}/admin?view=inbox`);
  const row = page.locator(".xmr", { hasText: text }).first();
  await row.click();
  await expect(page.locator(".xsubj")).toContainText(text);
}

test("the team confirms a receipt and the invoice is paid", async ({ page }) => {
  const inv = await invoice({ status: "receipt_uploaded", dueInDays: 5, receipt: true });
  await openItem(page, inv.number);
  await expect(page.locator(".zmatch")).toContainText("45,000 MRU");
  await page.getByRole("button", { name: "Confirm payment" }).click();
  await expect(page.getByText("Payment confirmed.")).toBeVisible();
  await expect.poll(async () => (await one<{ status: string }>(`select status from "Invoice" where id = $1`, [inv.id]))?.status).toBe("paid");
});

test("the team rejects a receipt with a reason", async ({ page }) => {
  const inv = await invoice({ status: "receipt_uploaded", dueInDays: 5, receipt: true });
  await openItem(page, inv.number);
  await page.getByRole("button", { name: "Not accepted" }).click();
  await page.getByRole("button", { name: "Send and ask for a new receipt" }).click();
  await expect(page.locator(".zmatch [role=alert]")).toBeVisible(); // a reason is needed
  await page.getByLabel("Why the receipt is not accepted").fill("The amount on the receipt is 4,500 MRU.");
  await page.getByRole("button", { name: "Send and ask for a new receipt" }).click();
  await expect(page.getByText(/Receipt not accepted\. The client was told why/)).toBeVisible();
  const r = await one<{ status: string; note: string }>(`select status, note from "Receipt" where "invoiceId" = $1`, [inv.id]);
  expect(r).toEqual({ status: "rejected", note: "The amount on the receipt is 4,500 MRU." });
});

test("the team reminds a late invoice", async ({ page }) => {
  const inv = await invoice({ status: "sent", dueInDays: -6 });
  await openItem(page, inv.number);
  await expect(page.locator(".zlinv")).toContainText("6 days late");
  await page.getByRole("button", { name: "Send reminder" }).click();
  await expect(page.getByText("Reminder sent.")).toBeVisible();
  await expect.poll(async () => (await one<{ n: number }>(`select count(*)::int as n from "Thread" where "invoiceId" = $1 and subject like 'Reminder:%'`, [inv.id]))?.n).toBe(1);
});

test("the team answers a client message", async ({ page }) => {
  const projectId = await e2eProjectId();
  const client = (await one<{ id: string }>(`select id from "user" where email = 'e2e@bjb.local'`))!;
  const subject = `Question ${uid()}`;
  const t = (await one<{ id: string }>(
    `insert into "Thread" (id, "projectId", kind, subject, body, "authorId") values ($1, $2, 'message', $3, 'Can we add a dark mode?', $4) returning id`,
    [`e2e${uid()}`, projectId, subject, client.id],
  ))!;
  made.threads.push(t.id);
  await openItem(page, subject);
  await page.locator("#xreply").fill("Yes, we can add it in the next milestone.");
  await page.getByRole("button", { name: "Send reply" }).click();
  await expect.poll(async () => (await one<{ n: number }>(`select count(*)::int as n from "Message" where "threadId" = $1`, [t.id]))?.n).toBe(1);
});

test("the team moves a lead along", async ({ page }) => {
  const ref = `BJB-T-${uid()}`;
  const business = `Test shop ${uid()}`;
  const lead = (await one<{ id: string }>(
    `insert into "Lead" (id, ref, idea, kinds, business, field, langs, "launchIn", name, phone, "replyIn", reach, locale, "updatedAt")
     values ($1, $2, 'A delivery app for our shops, in Arabic and French.', '{1}', $3, 3, '{0,1}', 1, 'Test Person', '22200000000', 'en', 0, 'en', now()) returning id`,
    [`e2e${uid()}`, ref, business],
  ))!;
  made.leads.push(lead.id);
  await openItem(page, business);
  await expect(page.locator(".zlead")).toContainText(ref);
  await page.getByRole("button", { name: "Mark as contacted" }).click();
  await expect.poll(async () => (await one<{ status: string }>(`select status from "Lead" where id = $1`, [lead.id]))?.status).toBe("contacted");
});

test("the team bills a milestone with a new invoice", async ({ page }) => {
  const title = `Admin invoice ${uid()}`;
  made.titles.push(title);
  await open(page, "/en/admin?view=invoices");
  await page.getByRole("button", { name: "New invoice" }).first().click();
  const sheet = page.getByRole("dialog", { name: "New invoice" });
  const projectId = await e2eProjectId();
  const projectName = (await one<{ n: string }>(
    `select c.name || ' · ' || p.title as n from "Project" p join "Client" c on c.id = p."clientId" where p.id = $1`, [projectId]))!.n;
  // BJB's own dropdown: it opens a list of options, and the current one is ticked
  await sheet.getByRole("combobox", { name: "Project" }).click();
  await page.getByRole("option", { name: projectName, exact: true }).click();
  await expect(sheet.getByRole("combobox", { name: "Project" })).toHaveText(projectName);
  await sheet.getByLabel("Title").fill(title);
  await sheet.getByLabel("Amount (MRU)").fill("12000");
  await sheet.getByRole("button", { name: "Send the invoice" }).click();
  await expect(sheet).toBeHidden();
  await expect(page.locator(".zir", { hasText: title })).toBeVisible();
  expect(await one(`select "amountMru", status from "Invoice" where title = $1`, [title])).toEqual({ amountMru: 12000, status: "sent" });
});

test("the studio speaks French and Arabic", async ({ page }) => {
  await open(page, "/fr/admin?view=inbox");
  await expect(page.getByRole("heading", { name: "Boîte du studio" })).toBeVisible();
  await open(page, "/ar/admin?view=invoices");
  await expect(page.locator(".pg[dir=rtl]").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "الفواتير" })).toBeVisible();
});

test("Today's figures carry their labels, and Arabic uses Tajawal", async ({ page }) => {
  await open(page, "/en/admin");
  const cards = page.locator("button.zk").filter({ visible: true });
  await expect(cards).toHaveCount(3);
  for (const label of await cards.locator("small").allTextContents()) expect(label.trim()).not.toBe("");
  await open(page, "/ar/admin");
  const h1 = page.locator("h1").filter({ visible: true }).first();
  expect(await h1.evaluate((e) => getComputedStyle(e).fontFamily)).toContain("Tajawal");
  expect(await page.evaluate(() => document.fonts.check("700 16px Tajawal", "مساء"))).toBe(true);
});

test("the lead panel covers the whole screen and shows its full title, even on a short, scrolled page", async ({ page }) => {
  await page.setViewportSize({ width: 1336, height: 613 });
  await open(page, "/fr/admin?view=pipeline");
  await page.locator(".xpage").filter({ visible: true }).first().evaluate((e) => { e.scrollTop = 400; });
  await page.locator(".zdc").filter({ visible: true }).first().click();
  const panel = page.locator("#zdeal");
  await expect(panel).toBeVisible();
  // once its fade-in is over, the dimmed layer covers the whole screen
  await expect.poll(() => page.locator(".zdbg").boundingBox()).toEqual({ x: 0, y: 0, width: 1336, height: 613 });
  const p = await panel.boundingBox();
  expect(p!.y).toBeGreaterThanOrEqual(0);
  expect(p!.y + p!.height).toBeLessThanOrEqual(613);
  // no name or title in the panel or on the cards is cut short
  const cut = await page.evaluate(() =>
    [...document.querySelectorAll(".zdin *, .zdc *")].filter((e) => {
      const cs = getComputedStyle(e);
      return e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()) &&
        ((cs.overflowY === "hidden" && e.scrollHeight > e.clientHeight + 2) || (cs.textOverflow === "ellipsis" && e.scrollWidth > e.clientWidth + 1));
    }).map((e) => e.textContent),
  );
  expect(cut).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
});
