import { randomBytes } from "node:crypto";
import { expect, test, type APIRequestContext } from "@playwright/test";
import { one } from "./db";
import { TEAM_STATE } from "./global-setup";

/**
 * Careers: the public page and its apply form, the CV checks, the team-only CV route, the studio's
 * Careers view (roles, stages, notes, replies, delete) and the 12-month clean-up.
 * Each test adds its own role or applicant and deletes it after.
 */

const tag = () => randomBytes(5).toString("hex");
const PDF = Buffer.from("%PDF-1.4\n1 0 obj<</Type/Catalog>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n");
const tr = (s: string) => JSON.stringify({ en: s, fr: s + " (fr)", ar: s + " (ar)" });

async function addRole(status: "draft" | "open", title: string) {
  const id = "e2ejob" + tag();
  await one(
    `insert into "JobPost" (id, slug, status, kind, place, team, title, summary, tasks, needs, position, "openedAt", "updatedAt")
     values ($1, $2, $3, 'full', 'hybrid', 'engineering', $4, $5, $6, $7, 99, $8, now())`,
    [id, id, status, tr(title), tr("Summary of the test role"), tr("Build screens\nShip weekly"), tr("Two years of Flutter"), status === "open" ? new Date() : null],
  );
  return id;
}
const dropRole = (id: string) => one(`delete from "JobPost" where id = $1`, [id]);

async function apply(request: APIRequestContext, fields: Record<string, string>, cv: Buffer | null = PDF, cvName = "cv.pdf") {
  const multipart: Record<string, string | { name: string; mimeType: string; buffer: Buffer }> = {
    jobId: "", name: "E2E Applicant", email: "e2e-careers@bjb.local", phone: "", link: "",
    message: "I would like to join BJB because I build Flutter apps every day.", locale: "en", website: "", ...fields,
  };
  if (cv) multipart.cv = { name: cvName, mimeType: "application/pdf", buffer: cv };
  const res = await request.post("/api/careers/apply", { multipart });
  return { status: res.status(), body: (await res.json()) as { ok: boolean; ref?: string; field?: string; issue?: string } };
}
const appByRef = (ref: string) => one<{ id: string; stage: string; notes: unknown; replies: unknown; "jobId": string | null }>(`select id, stage, notes, replies, "jobId" from "Application" where ref = $1`, [ref]);
const dropApp = (ref: string) => one(`delete from "Application" where ref = $1`, [ref]);

test.describe("the apply endpoint", () => {
  test("names the field that is wrong", async ({ request }) => {
    const r1 = await apply(request, { email: "not-an-email" });
    expect(r1.body).toMatchObject({ ok: false, field: "apply.email" });
    const r2 = await apply(request, { message: "Too short" });
    expect(r2.body).toMatchObject({ ok: false, field: "apply.message", issue: "short" });
    const r3 = await apply(request, {}, null);
    expect(r3.body).toMatchObject({ ok: false, field: "apply.cv", issue: "missing" });
  });

  test("refuses a file that is not a PDF, even named .pdf", async ({ request }) => {
    const r = await apply(request, {}, Buffer.from("<html>not a pdf</html>"));
    expect(r.body).toMatchObject({ ok: false, field: "apply.cv", issue: "format" });
  });

  test("answers a bot that fills the hidden field without saving anything", async ({ request }) => {
    const before = await one<{ n: string }>(`select count(*)::text n from "Application"`);
    const r = await apply(request, { website: "https://spam.example" });
    expect(r.body.ok).toBe(true);
    const after = await one<{ n: string }>(`select count(*)::text n from "Application"`);
    expect(after?.n).toBe(before?.n);
  });

  test("saves the application, emails the applicant and keeps the CV for the team only", async ({ request }) => {
    const role = await addRole("open", "E2E role " + tag());
    const r = await apply(request, { jobId: role, email: "e2e-careers-ok@bjb.local" });
    try {
      expect(r.body.ok).toBe(true);
      expect(r.body.ref).toMatch(/^CAN-\d{4}-\d{3,}$/);
      const row = await appByRef(r.body.ref!);
      expect(row?.jobId).toBe(role);
      const mail = await one<{ kind: string }>(`select kind from "Outbox" where "to" = 'e2e-careers-ok@bjb.local' order by "createdAt" desc limit 1`);
      expect(mail?.kind).toBe("apply.received");
      expect((await request.get(`/api/careers/cv/${row!.id}`)).status()).toBe(403);
    } finally {
      if (r.body.ref) await dropApp(r.body.ref);
      await one(`delete from "Outbox" where "to" = 'e2e-careers-ok@bjb.local'`);
      await dropRole(role);
    }
  });

  test("the clean-up deletes applications past their keep date", async ({ request }) => {
    const secret = process.env.CRON_SECRET;
    test.skip(!secret, "CRON_SECRET is not set");
    const r = await apply(request, {});
    expect(r.body.ok).toBe(true);
    await one(`update "Application" set "keepUntil" = now() - interval '1 day' where ref = $1`, [r.body.ref]);
    const res = await request.get("/api/cron/outbox", { headers: { authorization: `Bearer ${secret}` } });
    expect(res.status()).toBe(200);
    expect(await appByRef(r.body.ref!)).toBeUndefined();
  });
});

test.describe("the Careers page", () => {
  test("the apply form says what is missing under each field", async ({ page }) => {
    await page.goto("/en/careers#apply", { waitUntil: "networkidle" });
    const form = page.locator(".crform").filter({ visible: true });
    await form.getByRole("button", { name: "Send my application" }).click();
    await expect(form.getByText("Write your full name.")).toBeVisible();
    await expect(form.getByText("Add your CV as a PDF.")).toBeVisible();
  });

  test("an applicant sends a CV and gets a reference", async ({ page }) => {
    await page.goto("/en/careers#apply", { waitUntil: "networkidle" });
    const form = page.locator(".crform").filter({ visible: true });
    await form.getByLabel("Full name").fill("E2E Page Applicant");
    await expect(form.getByLabel("Full name")).toHaveValue("E2E Page Applicant");
    await form.locator("input[type=email]").fill("e2e-careers-page@bjb.local");
    await form.locator("textarea").fill("I design and build mobile apps, and I would love to work at BJB.");
    await form.locator("input[type=file]").setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: PDF });
    await form.getByRole("button", { name: "Send my application" }).click();
    const ok = page.locator(".crok").filter({ visible: true });
    await expect(ok).toBeVisible();
    const ref = (await ok.locator("b[dir=ltr]").textContent())!.trim();
    expect(ref).toMatch(/^CAN-/);
    await dropApp(ref);
    await one(`delete from "Outbox" where "to" = 'e2e-careers-page@bjb.local'`);
  });

  test("the privacy notice says how long CVs are kept", async ({ page }) => {
    await page.goto("/en/privacy");
    await expect(page.getByText(/Job applications and CVs: 12 months/)).toBeVisible();
  });
});

test.describe("the studio's Careers view", () => {
  test.use({ storageState: TEAM_STATE });

  test("opening a role puts it on the Careers page, closing takes it off", async ({ page }) => {
    const title = "E2E open role " + tag();
    const role = await addRole("draft", title);
    try {
      await page.goto("/en/admin?view=careers");
      await page.getByRole("button", { name: /^Roles/ }).filter({ visible: true }).click();
      await page.locator(".zkrj", { hasText: title }).filter({ visible: true }).click();
      const status = page.getByRole("group", { name: "Status" }).filter({ visible: true });
      await status.getByRole("button", { name: "Open" }).click();
      await expect(status.getByRole("button", { name: "Open" })).toHaveAttribute("aria-pressed", "true");
      expect((await one<{ status: string }>(`select status from "JobPost" where id = $1`, [role]))?.status).toBe("open");

      await page.goto("/en/careers");
      await expect(page.locator(".crcard", { hasText: title }).filter({ visible: true })).toBeVisible();
      await expect(page.locator("footer").getByRole("link", { name: "Careers" })).toBeVisible();

      await page.goto("/en/admin?view=careers");
      await page.getByRole("button", { name: /^Roles/ }).filter({ visible: true }).click();
      await page.locator(".zkrj", { hasText: title }).filter({ visible: true }).click();
      const st2 = page.getByRole("group", { name: "Status" }).filter({ visible: true });
      await st2.getByRole("button", { name: "Closed" }).click();
      await expect(st2.getByRole("button", { name: "Closed" })).toHaveAttribute("aria-pressed", "true");
      expect((await one<{ status: string }>(`select status from "JobPost" where id = $1`, [role]))?.status).toBe("closed");
      // the action ends a moment after the button turns: ask again until the page is the new one
      await expect.poll(async () => (await (await page.request.get("/en/careers")).text()).includes(title)).toBe(false);
    } finally {
      await dropRole(role);
    }
  });

  test("moves an applicant through the stages, keeps notes, writes to them and deletes", async ({ page, request }) => {
    const name = "E2E Studio " + tag();
    const r = await apply(request, { name, email: "e2e-careers-studio@bjb.local" });
    expect(r.body.ok).toBe(true);
    const ref = r.body.ref!;
    try {
      await page.goto("/en/admin?view=careers");
      await page.locator(".zkrr", { hasText: name }).filter({ visible: true }).click();
      const detail = page.locator(".zkrp").filter({ visible: true });
      await expect(detail.getByText(ref)).toBeVisible();

      await detail.getByRole("group", { name: "Stage" }).getByRole("button", { name: "Shortlisted" }).click();
      await expect.poll(async () => (await appByRef(ref))?.stage).toBe("shortlisted");

      await detail.getByLabel("New note").fill("Strong portfolio, ask about offline sync.");
      await detail.getByRole("button", { name: "Add note" }).click();
      await expect(detail.getByText("Strong portfolio, ask about offline sync.")).toBeVisible();

      await detail.getByRole("button", { name: "Invite to an interview" }).click();
      await detail.locator(".zkrcmp textarea").fill("Could you come on Tuesday at 10:00 or Wednesday at 15:00?");
      await detail.getByRole("button", { name: "Send the invitation" }).click();
      await expect.poll(async () => (await appByRef(ref))?.stage).toBe("interview");
      const mail = await one<{ kind: string }>(`select kind from "Outbox" where "to" = 'e2e-careers-studio@bjb.local' order by "createdAt" desc limit 1`);
      expect(mail?.kind).toBe("apply.interview");

      const del = detail.locator(".zkrft button");
      await del.click();
      await del.click();
      await expect.poll(async () => await appByRef(ref)).toBeUndefined();
    } finally {
      await dropApp(ref);
      await one(`delete from "Outbox" where "to" = 'e2e-careers-studio@bjb.local'`);
    }
  });
});
