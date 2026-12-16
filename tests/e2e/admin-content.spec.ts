import { expect, test, type Page } from "@playwright/test";
import { one, e2eProjectId } from "./db";
import { TEAM_STATE } from "./global-setup";
import { open } from "./helpers";

/**
 * The studio's pipeline, showcases, reviews and site content on real data, the receipt checks
 * for a wrong amount, and the phone studio. Every test makes its own rows and takes them away
 * after, so the public site and the other tests see the seed as it was.
 *
 * Serial: the site content (logos, figures) is one published snapshot that these tests change.
 */
test.use({ storageState: TEAM_STATE });
test.describe.configure({ mode: "serial" });

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase();

const made = { leads: [] as string[], emails: [] as string[], showcases: [] as string[], reviews: [] as string[], logos: [] as string[], invoices: [] as string[] };
test.afterEach(async () => {
  await one(`delete from "Thread" where "invoiceId" = any($1)`, [made.invoices]);
  await one(`delete from "Invoice" where id = any($1)`, [made.invoices]);
  await one(`delete from "Lead" where id = any($1)`, [made.leads]);
  await one(`delete from "user" where email = any($1)`, [made.emails]);
  await one(`delete from "Showcase" where id = any($1)`, [made.showcases]);
  await one(`delete from "Review" where id = any($1)`, [made.reviews]);
  await one(`delete from "SiteLogo" where id = any($1)`, [made.logos]);
  for (const k of Object.keys(made) as (keyof typeof made)[]) made[k] = [];
});

async function view(page: Page, v: string, locale = "en") {
  await open(page, `/${locale}/admin?view=${v}`);
}

// ---------------------------------------------------------------- pipeline

test("the team adds a lead, moves it, edits its value and marks it lost", async ({ page }) => {
  const business = `E2E Lead ${uid()}`;
  await view(page, "pipeline");
  await page.getByRole("button", { name: "Add lead" }).first().click();
  const sheet = page.getByRole("dialog", { name: "Lead", exact: true });
  await sheet.getByLabel("Contact name").fill("Salem Test");
  await sheet.getByLabel("Business").fill(business);
  await sheet.getByLabel("Phone or WhatsApp").fill("+222 22 33 44 55");
  await sheet.getByLabel("What they want to build").fill("Order tracking app");
  await sheet.getByLabel("Value (MRU)").fill("250000");
  await sheet.getByRole("button", { name: "Add to the pipeline" }).click();
  await expect(sheet).toBeHidden();

  const lead = await expect.poll(async () => (await one<{ id: string }>(`select id from "Lead" where business = $1`, [business]))?.id).toBeTruthy().then(() => one<{ id: string; status: string; valueMru: number }>(`select id, status, "valueMru" from "Lead" where business = $1`, [business]));
  made.leads.push(lead!.id);
  expect(lead).toMatchObject({ status: "new", valueMru: 250000 });

  const card = page.locator(".zdc", { hasText: business });
  await expect(card).toBeVisible();
  await card.click();
  await expect(page.locator("#zdeal")).toContainText("Order tracking app");

  await page.locator("#zdeal").getByRole("button", { name: /Move to Scoping/ }).click();
  await expect.poll(async () => (await one<{ status: string }>(`select status from "Lead" where id = $1`, [lead!.id]))?.status).toBe("contacted");

  await page.locator("#zdeal").getByRole("button", { name: "Edit" }).click();
  await expect(sheet).toBeVisible();
  await sheet.getByLabel("Value (MRU)").fill("300000");
  await sheet.getByRole("button", { name: "Save" }).click();
  await expect(sheet).toBeHidden();
  await expect.poll(async () => (await one<{ v: number }>(`select "valueMru" as v from "Lead" where id = $1`, [lead!.id]))?.v).toBe(300000);

  await page.locator("#zdeal").getByRole("button", { name: "Mark as lost" }).click();
  await page.locator("#zdeal").getByRole("button", { name: "Click again to confirm" }).click();
  await expect.poll(async () => (await one<{ status: string }>(`select status from "Lead" where id = $1`, [lead!.id]))?.status).toBe("lost");
  await expect(card).toHaveCount(0);
});

test("a won lead gets its client space", async ({ page }) => {
  const n = uid();
  const business = `E2E Won ${n}`;
  const email = `e2e-space-${n.toLowerCase()}@bjb.local`;
  const lead = (await one<{ id: string }>(
    `insert into "Lead" (id, ref, status, idea, kinds, business, field, langs, "launchIn", name, phone, "replyIn", reach, locale, "valueMru", title, "updatedAt")
     values ($1, $2, 'won', 'A test idea', '{0}', $3, 0, '{0}', 0, 'Won Test', '+22222000000', 'en', 0, 'en', 400000, 'Fleet app', now()) returning id`,
    [`e2e${n}`, `E2E-${n}`, business],
  ))!;
  made.leads.push(lead.id);
  made.emails.push(email);

  await view(page, "pipeline");
  await page.locator(".zdc", { hasText: business }).click();
  await page.locator("#zdeal").getByRole("button", { name: "Open the client space" }).click();
  const sheet = page.getByRole("dialog", { name: "Open the client space" });
  await sheet.getByLabel("Email", { exact: true }).fill(email);
  await sheet.getByRole("button", { name: "Open and send the link" }).click();
  await expect(sheet).toBeHidden();

  const done = await expect.poll(async () => (await one<{ c: string | null }>(`select "clientId" as c from "Lead" where id = $1`, [lead.id]))?.c).toBeTruthy()
    .then(() => one<{ c: string }>(`select "clientId" as c from "Lead" where id = $1`, [lead.id]));
  const user = await one<{ role: string; clientId: string }>(`select role, "clientId" from "user" where email = $1`, [email]);
  expect(user).toEqual({ role: "client", clientId: done!.c });
  // The lead, the user, the project (its topics and members go with it), then the client.
  await one(`delete from "Lead" where id = $1`, [lead.id]);
  await one(`delete from "user" where email = $1`, [email]);
  await one(`delete from "Project" where "clientId" = $1`, [done!.c]);
  await one(`delete from "Client" where id = $1`, [done!.c]);
});

// ---------------------------------------------------------------- showcases

test("the team writes a showcase, publishes it on the work page, then takes it away", async ({ page }) => {
  const client = `E2E Show ${uid()}`;
  const title = `Harbor booking ${uid()}`;
  await view(page, "showcases");
  await page.getByRole("button", { name: "New showcase" }).first().click();
  const ed = page.locator(".zsce");
  await expect(ed.getByLabel("Client", { exact: true })).toHaveValue("New client"); // the new draft is open
  made.showcases.push((await one<{ id: string }>(`select id from "Showcase" order by "createdAt" desc limit 1`))!.id);
  await ed.getByLabel("Client", { exact: true }).fill(client);
  await ed.getByLabel("Title", { exact: true }).fill(title);
  await expect.poll(async () => (await one<{ n: number }>(`select count(*)::int as n from "Showcase" where client = $1 and title->>'en' = $2`, [client, title]))?.n, { timeout: 10_000 }).toBe(1);
  const sc = await one<{ id: string }>(`select id from "Showcase" where client = $1`, [client]);

  await ed.getByRole("switch").click();
  await expect.poll(async () => (await one<{ p: boolean }>(`select published as p from "Showcase" where id = $1`, [sc!.id]))?.p).toBe(true);
  await open(page, "/en/work");
  await expect(page.getByText(title).first()).toBeVisible();

  await view(page, "showcases");
  await page.locator(".zscl button, .zscl [role=button]", { hasText: client }).first().click();
  await page.locator(".zsce").getByRole("switch").click();
  await expect.poll(async () => (await one<{ p: boolean }>(`select published as p from "Showcase" where id = $1`, [sc!.id]))?.p).toBe(false);
  await page.getByRole("button", { name: "Delete draft" }).click();
  await page.getByRole("button", { name: "Click again to delete" }).click();
  await expect.poll(async () => (await one<{ n: number }>(`select count(*)::int as n from "Showcase" where id = $1`, [sc!.id]))?.n).toBe(0);
});

// ---------------------------------------------------------------- reviews

test("an approved review shows on the home page and can be featured", async ({ page }) => {
  const text = `E2E review ${uid()}: the team shipped every week.`;
  const projectId = await e2eProjectId();
  const user = (await one<{ id: string }>(`select id from "user" where email = 'e2e@bjb.local'`))!;
  const r = (await one<{ id: string }>(
    `insert into "Review" (id, "projectId", "userId", stars, aspects, text, "publicOk", status, "updatedAt") values ($1, $2, $3, 5, '{design}', $4, true, 'pending', now()) returning id`,
    [`e2e${uid()}`, projectId, user.id, text],
  ))!;
  made.reviews.push(r.id);

  await view(page, "reviews");
  const card = page.locator(".zrc2", { hasText: text });
  await card.getByRole("button", { name: "Approve" }).click();
  await expect.poll(async () => (await one<{ s: string }>(`select status as s from "Review" where id = $1`, [r.id]))?.s).toBe("published");
  await card.getByRole("switch").click();
  await expect.poll(async () => (await one<{ s: string }>(`select status as s from "Review" where id = $1`, [r.id]))?.s).toBe("featured");

  await open(page, "/en");
  await expect(page.getByText(text).first()).toBeAttached();
});

// ---------------------------------------------------------------- site content

test("the team adds a logo, publishes it to the home page, and removes it", async ({ page }) => {
  const name = `E2E Logo ${uid()}`;
  const before = await one<{ content: unknown }>(`select content from "SitePublish" where id = 1`);
  try {
    await view(page, "site");
    await page.getByRole("button", { name: "Add logo" }).first().click();
    const sheet = page.getByRole("dialog", { name: "Add logo" });
    await sheet.getByLabel("Company name").fill(name);
    await sheet.getByRole("button", { name: "Add logo" }).click();
    await expect(sheet).toBeHidden();
    const lg = await expect.poll(async () => (await one<{ id: string }>(`select id from "SiteLogo" where name = $1`, [name]))?.id).toBeTruthy()
      .then(() => one<{ id: string }>(`select id from "SiteLogo" where name = $1`, [name]));
    made.logos.push(lg!.id);

    await page.getByRole("button", { name: "Publish changes" }).click();
    await expect.poll(async () => JSON.stringify((await one<{ content: unknown }>(`select content from "SitePublish" where id = 1`))?.content)).toContain(name);
    await open(page, "/en");
    await expect(page.locator("body")).toContainText(name);

    await view(page, "site");
    await page.getByRole("button", { name: `Remove ${name}` }).click();
    await page.getByRole("button", { name: "Click again to remove" }).click();
    await expect.poll(async () => (await one<{ n: number }>(`select count(*)::int as n from "SiteLogo" where id = $1`, [lg!.id]))?.n).toBe(0);
    expect(JSON.stringify((await one<{ content: unknown }>(`select content from "SitePublish" where id = 1`))?.content)).not.toContain(name);
  } finally {
    if (before) await one(`update "SitePublish" set content = $1 where id = 1`, [JSON.stringify(before.content)]);
  }
});

test("the team changes a figure and publishes it", async ({ page }) => {
  const stats = await one<{ rows: unknown }>(`select json_agg(s order by position) as rows from "SiteStat" s`);
  const before = await one<{ content: unknown }>(`select content from "SitePublish" where id = 1`);
  try {
    await view(page, "site");
    const fig = page.locator(".zstg input.d").first();
    await fig.fill("77");
    await expect.poll(async () => (await one<{ v: string }>(`select value as v from "SiteStat" order by position limit 1`))?.v, { timeout: 10_000 }).toBe("77");
    await page.getByRole("button", { name: "Publish changes" }).click();
    await expect(page.getByRole("button", { name: "Published" })).toBeVisible();
    expect(JSON.stringify((await one<{ content: unknown }>(`select content from "SitePublish" where id = 1`))?.content)).toContain('"77"');
  } finally {
    for (const s of (stats?.rows ?? []) as { position: number; value: string; label: unknown }[])
      await one(`update "SiteStat" set value = $2, label = $3 where position = $1`, [s.position, s.value, JSON.stringify(s.label)]);
    if (before) await one(`update "SitePublish" set content = $1 where id = 1`, [JSON.stringify(before.content)]);
  }
});

// ---------------------------------------------------------------- receipts with a wrong amount

async function receiptInvoice() {
  const projectId = await e2eProjectId();
  const number = `TST-C${uid()}`;
  const inv = (await one<{ id: string }>(
    `insert into "Invoice" (id, number, "projectId", title, "amountMru", "issuedOn", "dueOn", status, "updatedAt")
     values ($1, $2, $3, 'Content test', 45000, now() - interval '5 days', now() + interval '5 days', 'receipt_uploaded', now()) returning id`,
    [`e2e${uid()}`, number, projectId],
  ))!;
  await one(`insert into "Receipt" (id, "invoiceId", method, "storageKey", "fileName") values ($1, $2, 'bankily', 'e2e/none', 'Receipt test.png')`, [`e2e${uid()}`, inv.id]);
  made.invoices.push(inv.id);
  return { id: inv.id, number };
}

async function openReceipt(page: Page, number: string) {
  await view(page, "inbox");
  await page.locator(".xmr", { hasText: number }).first().click();
  await expect(page.locator(".xsubj")).toContainText(number);
}

test("a receipt for less than the invoice is recorded as a part payment", async ({ page }) => {
  const inv = await receiptInvoice();
  await openReceipt(page, inv.number);
  await page.getByLabel("Amount on the receipt (MRU)").fill("20000");
  await page.getByRole("button", { name: "Record as part payment" }).click();
  await expect(page.getByText(/Part payment of 20,000 MRU recorded/)).toBeVisible();
  const r = await one<{ status: string; paid: number }>(`select status, "paidMru" as paid from "Invoice" where id = $1`, [inv.id]);
  expect(r).toEqual({ status: "sent", paid: 20000 });
});

test("the team asks the client about a receipt", async ({ page }) => {
  const inv = await receiptInvoice();
  await openReceipt(page, inv.number);
  await page.getByLabel("Amount on the receipt (MRU)").fill("20000");
  await page.getByRole("button", { name: "Ask the client" }).click();
  await page.getByLabel("Question for the client").fill("Did you send the rest in a second transfer?");
  await page.getByRole("button", { name: "Send the question" }).click();
  await expect.poll(async () => (await one<{ n: number }>(`select count(*)::int as n from "Thread" where "invoiceId" = $1 and subject like 'About your receipt for%'`, [inv.id]))?.n).toBe(1);
});

// ---------------------------------------------------------------- phone

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("the team confirms a receipt from the phone inbox", async ({ page }) => {
    const inv = await receiptInvoice();
    await open(page, "/en/admin");
    await page.getByRole("button", { name: /Inbox/ }).filter({ visible: true }).last().click();
    // The desktop board stays in the page (hidden) on a phone: only the visible one is clicked.
    await page.getByRole("button", { name: new RegExp(inv.number) }).filter({ visible: true }).click();
    await page.getByRole("button", { name: "Confirm payment" }).filter({ visible: true }).click();
    await expect.poll(async () => (await one<{ status: string }>(`select status from "Invoice" where id = $1`, [inv.id]))?.status).toBe("paid");
  });
});
