import { createHmac, randomBytes } from "node:crypto";
import { expect, test } from "@playwright/test";
import { renderEmail } from "../../src/lib/email-layout";
import { noticeFor } from "../../src/lib/notices";
import { one } from "./db";
import { TEAM_STATE } from "./global-setup";

/**
 * Sending: the branded emails, the delivery reports from Resend and WhatsApp, the retry sweep,
 * and the studio's Sent view.
 *
 * The signed-webhook tests need the same secrets in the app and here: start the app with
 * RESEND_WEBHOOK_SECRET, WHATSAPP_APP_SECRET, WHATSAPP_VERIFY_TOKEN and CRON_SECRET set (any values)
 * and export them before running the tests; without them those tests are skipped.
 */

const id = () => "e2e" + randomBytes(8).toString("hex");

async function addRow(row: { channel?: string; subject: string; status: string; providerId?: string; error?: string }) {
  const rid = id();
  await one(
    `insert into "Outbox" (id, channel, "to", subject, body, kind, status, "providerId", error, "sentAt", locale, attempts)
     values ($1, $2, 'e2e-sending@bjb.local', $3, 'Test body', 'thread.reply', $4, $5, $6, now(), 'en', 1)`,
    [rid, row.channel ?? "email", row.subject, row.status, row.providerId ?? null, row.error ?? null],
  );
  return rid;
}
const statusOf = async (rid: string) => (await one<{ status: string }>(`select status from "Outbox" where id = $1`, [rid]))?.status;
const drop = (rid: string) => one(`delete from "Outbox" where id = $1`, [rid]);

test.describe("branded emails", () => {
  test("each notice has its own words in French, Arabic and English", () => {
    const v = { number: "BJB-2026-014", amount: 1250000, title: "Driver app" };
    const fr = noticeFor("invoice.new", "fr", v);
    const ar = noticeFor("invoice.new", "ar", v);
    const en = noticeFor("invoice.new", "en", v);
    expect(new Set([fr.subject, ar.subject, en.subject]).size).toBe(3);
    expect(en.subject).toContain("BJB-2026-014");
    expect(en.path).toContain("view=invoices");
  });

  test("text is escaped, Arabic reads right to left, the link is a button", () => {
    const { html, text } = renderEmail({
      locale: "ar", title: "رسالة جديدة", quote: '<script>alert("x")</script>\nسطر ثانٍ',
      cta: { label: "افتح", url: "https://bjb.mr/ar/client?view=inbox" },
    });
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain('dir="rtl"');
    expect(html).toContain('href="https://bjb.mr/ar/client?view=inbox"');
    expect(text).toContain("https://bjb.mr/ar/client?view=inbox");
    const en = renderEmail({ locale: "en", title: "Hello" }).html;
    expect(en).toContain('dir="ltr"');
  });
});

test.describe("delivery reports", () => {
  test("a report without a good signature is refused", async ({ request }) => {
    const body = JSON.stringify({ type: "email.delivered", data: { email_id: "nope" } });
    const r1 = await request.post("/api/webhooks/resend", { data: body, headers: { "svix-id": "x", "svix-timestamp": String(Math.floor(Date.now() / 1000)), "svix-signature": "v1,AAAA" } });
    expect(r1.status()).toBe(401);
    const r2 = await request.post("/api/webhooks/whatsapp", { data: "{}", headers: { "x-hub-signature-256": "sha256=00" } });
    expect(r2.status()).toBe(401);
    const r3 = await request.get("/api/webhooks/whatsapp?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=1");
    expect(r3.status()).toBe(403);
  });

  test("Resend's delivered and bounced reports update the message", async ({ request }) => {
    const secret = process.env.RESEND_WEBHOOK_SECRET;
    test.skip(!secret, "RESEND_WEBHOOK_SECRET is not set");
    const pid = id();
    const rid = await addRow({ subject: "E2E report", status: "sent", providerId: pid });
    try {
      const post = (type: string, extra = {}) => {
        const body = JSON.stringify({ type, data: { email_id: pid, ...extra } });
        const sid = "msg_" + id(), ts = String(Math.floor(Date.now() / 1000));
        const sig = createHmac("sha256", Buffer.from(secret!.replace(/^whsec_/, ""), "base64")).update(`${sid}.${ts}.${body}`).digest("base64");
        return request.post("/api/webhooks/resend", { data: body, headers: { "content-type": "application/json", "svix-id": sid, "svix-timestamp": ts, "svix-signature": `v1,${sig}` } });
      };
      expect((await post("email.delivered")).status()).toBe(200);
      expect(await statusOf(rid)).toBe("delivered");
      // a late "sent"-level event never moves it back; a bounce after delivery is kept
      expect((await post("email.bounced", { bounce: { message: "Mailbox full" } })).status()).toBe(200);
      expect(await statusOf(rid)).toBe("bounced");
    } finally {
      await drop(rid);
    }
  });

  test("WhatsApp's read report and webhook check work", async ({ request }) => {
    const secret = process.env.WHATSAPP_APP_SECRET, token = process.env.WHATSAPP_VERIFY_TOKEN;
    test.skip(!secret || !token, "WHATSAPP_APP_SECRET or WHATSAPP_VERIFY_TOKEN is not set");
    const ok = await request.get(`/api/webhooks/whatsapp?hub.mode=subscribe&hub.verify_token=${encodeURIComponent(token!)}&hub.challenge=4242`);
    expect(ok.status()).toBe(200);
    expect(await ok.text()).toBe("4242");
    const pid = "wamid." + id();
    const rid = await addRow({ channel: "whatsapp", subject: "E2E whatsapp", status: "sent", providerId: pid });
    try {
      const body = JSON.stringify({ entry: [{ changes: [{ value: { statuses: [{ id: pid, status: "read" }] } }] }] });
      const sig = createHmac("sha256", secret!).update(body).digest("hex");
      const r = await request.post("/api/webhooks/whatsapp", { data: body, headers: { "content-type": "application/json", "x-hub-signature-256": `sha256=${sig}` } });
      expect(r.status()).toBe(200);
      expect(await statusOf(rid)).toBe("read");
    } finally {
      await drop(rid);
    }
  });

  test("the retry sweep needs its secret", async ({ request }) => {
    expect((await request.get("/api/cron/outbox")).status()).toBe(403);
    expect((await request.get("/api/cron/outbox", { headers: { authorization: "Bearer wrong" } })).status()).toBe(403);
    const secret = process.env.CRON_SECRET;
    test.skip(!secret, "CRON_SECRET is not set");
    expect((await request.get("/api/cron/outbox", { headers: { authorization: `Bearer ${secret}` } })).status()).toBe(200);
  });

  test("only the team can open a sent email", async ({ request }) => {
    const rid = await addRow({ subject: "E2E preview", status: "sent" });
    try {
      expect((await request.get(`/api/outbox/${rid}/preview`)).status()).toBe(403);
    } finally {
      await drop(rid);
    }
  });
});

test.describe("the studio's Sent view", () => {
  test.use({ storageState: TEAM_STATE });

  test("lists problems first, shows why, and sends again", async ({ page }) => {
    const subject = "E2E bounced " + id();
    const rid = await addRow({ subject, status: "bounced", error: "Mailbox does not exist" });
    try {
      await page.goto("/en/admin?view=sent");
      const main = page.locator(".zsn").filter({ visible: true });
      await expect(main).toBeVisible();
      await main.getByRole("button", { name: /^Problems/ }).click();
      const row = main.locator(".zsnr", { hasText: subject });
      await expect(row).toBeVisible();
      // email filter keeps it, WhatsApp hides it
      await main.getByRole("button", { name: "WhatsApp", exact: true }).click();
      await expect(row).toHaveCount(0);
      await main.getByRole("button", { name: "Email", exact: true }).click();
      await row.click();
      const panel = main.locator(".zsnp");
      await expect(panel.locator(".zsnerr")).toContainText("Mailbox does not exist");
      await expect(panel.locator("iframe.zsnf")).toHaveAttribute("src", `/api/outbox/${rid}/preview`);
      await panel.getByRole("button", { name: "Send again now" }).click();
      // no sending keys on a test computer: the message is kept here, not lost
      await expect.poll(() => statusOf(rid)).toBe(process.env.RESEND_API_KEY ? "sent" : "local");
      const prev = await page.request.get(`/api/outbox/${rid}/preview`);
      expect(prev.status()).toBe(200);
      expect(prev.headers()["content-security-policy"]).toContain("sandbox");
    } finally {
      await drop(rid);
    }
  });

  test("groups a message sent to several people, finds it by search, and shows its timeline and previews", async ({ page }) => {
    const subject = "E2E team alert " + id();
    const ids = [] as string[];
    for (const to of ["e2e-a@bjb.local", "e2e-b@bjb.local", "e2e-c@bjb.local"]) {
      const rid = id();
      ids.push(rid);
      await one(
        `insert into "Outbox" (id, channel, "to", subject, body, kind, status, "sentAt", "statusAt", locale, attempts)
         values ($1, 'email', $2, $3, 'Body', 'team.reply', 'delivered', now(), now(), 'en', 1)`,
        [rid, to, subject],
      );
    }
    try {
      await page.goto("/en/admin?view=sent");
      const main = page.locator(".zsn").filter({ visible: true });
      await main.getByRole("searchbox").fill(subject);
      const rows = main.locator(".zsnr", { hasText: subject });
      await expect(rows).toHaveCount(1);
      await expect(rows).toContainText("3 people");
      await rows.getByRole("button", { name: "Show the people" }).click();
      const people = main.locator(".zsnppl button");
      await expect(people).toHaveCount(3);
      await people.filter({ hasText: "e2e-b@bjb.local" }).click();
      const panel = main.locator(".zsnp");
      await expect(panel.locator(".zsnto").first()).toContainText("e2e-b@bjb.local");
      await expect(panel.locator(".zsntl li.done")).toHaveCount(3);
      await panel.getByRole("button", { name: "Phone" }).click();
      await expect(panel.locator(".zsnph2 iframe")).toBeVisible();
      // the type chip narrows the list; a search with no match says so
      await main.getByRole("group", { name: "Type" }).getByRole("button", { name: /^Team alerts/ }).click();
      await expect(rows).toHaveCount(1);
      await main.getByRole("searchbox").fill("no such message " + id());
      await expect(main.getByText("Nothing matches")).toBeVisible();
    } finally {
      for (const rid of ids) await drop(rid);
    }
  });
});
