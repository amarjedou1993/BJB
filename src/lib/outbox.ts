import "server-only";
import type { Outbox } from "@/generated/prisma/client";
import { db } from "./db";

/**
 * Delivery of what the app sends. Every email and WhatsApp message is kept in the Outbox table
 * first, then handed to Resend (email) or the WhatsApp Cloud API. A send that fails for a passing
 * reason (network, rate limit, the provider down) is tried again later: after 1, 5 and 30 minutes,
 * then 2 and 12 hours. A message the provider refuses outright (a bad address) is marked failed.
 * Without the provider's keys (on a developer's computer) nothing leaves: status "local".
 */

const WAIT_MIN = [1, 5, 30, 120, 720];
export const MAX_TRIES = WAIT_MIN.length + 1;

type Try = { ok: true; id?: string } | { ok: false; error: string; retry: boolean };

const TEAM_INBOX = process.env.TEAM_INBOX ?? "team@bjb.mr";

async function viaResend(m: Outbox): Promise<Try> {
  const key = process.env.RESEND_API_KEY!;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `outbox/${m.id}` },
      body: JSON.stringify({
        from: process.env.MAIL_FROM ?? "BJB <hello@bjb.mr>",
        to: [m.to],
        reply_to: process.env.MAIL_REPLY_TO ?? TEAM_INBOX,
        subject: m.subject ?? "BJB",
        text: m.body,
        ...(m.html ? { html: m.html } : {}),
        tags: m.kind ? [{ name: "kind", value: m.kind.replace(/[^a-zA-Z0-9_-]/g, "_") }] : undefined,
      }),
    });
    const out = (await res.json().catch(() => ({}))) as { id?: string; message?: string; name?: string };
    if (res.ok) return { ok: true, id: out.id };
    return { ok: false, error: `${res.status} ${out.name ?? ""} ${out.message ?? ""}`.trim(), retry: res.status === 429 || res.status >= 500 };
  } catch (e) {
    return { ok: false, error: String(e), retry: true };
  }
}

const WA_LANG: Record<string, string> = { fr: "fr", ar: "ar", en: "en" };

async function waPost(payload: object): Promise<{ status: number; body: { messages?: { id: string }[]; error?: { code?: number; message?: string } } }> {
  const v = process.env.WHATSAPP_API_VERSION ?? "v24.0";
  const res = await fetch(`https://graph.facebook.com/${v}/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", ...payload, to: m2digits(payload) }),
  });
  return { status: res.status, body: await res.json().catch(() => ({})) };
}
const m2digits = (p: object) => String((p as { to: string }).to).replace(/\D/g, "");

/**
 * WhatsApp lets a business write freely only within 24 hours of the person's last message. Outside
 * that window (error 131047) the message goes out in the approved template WHATSAPP_TEMPLATE,
 * whose body is a single {{1}} holding the text.
 */
async function viaWhatsApp(m: Outbox): Promise<Try> {
  try {
    let r = await waPost({ to: m.to, type: "text", text: { preview_url: true, body: m.body.slice(0, 4096) } });
    const tpl = process.env.WHATSAPP_TEMPLATE;
    if (r.body.error?.code === 131047 && tpl) {
      const one = m.body.replace(/\s*\n+\s*/g, " · ").replace(/\s{4,}/g, "   ").slice(0, 1000);
      r = await waPost({
        to: m.to, type: "template",
        template: { name: tpl, language: { code: WA_LANG[m.locale] ?? "fr" }, components: [{ type: "body", parameters: [{ type: "text", text: one }] }] },
      });
    }
    const id = r.body.messages?.[0]?.id;
    if (r.status < 300 && id) return { ok: true, id };
    const err = r.body.error;
    return { ok: false, error: `${r.status} ${err?.code ?? ""} ${err?.message ?? ""}`.trim(), retry: r.status === 429 || r.status >= 500 || err?.code === 130429 || err?.code === 131016 };
  } catch (e) {
    return { ok: false, error: String(e), retry: true };
  }
}

export const canSend = (channel: string) =>
  channel === "email" ? !!process.env.RESEND_API_KEY : !!(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_ID);

/** Tries to send one Outbox message now, and records what happened. */
export async function deliver(m: Outbox): Promise<Outbox> {
  if (!canSend(m.channel)) {
    if (m.channel === "email") console.info(`[mail] ${m.subject} -> ${m.to}${m.link ? `\n       ${m.link}` : ""}`);
    return db.outbox.update({ where: { id: m.id }, data: { status: "local", nextTryAt: null } });
  }
  const r = m.channel === "email" ? await viaResend(m) : await viaWhatsApp(m);
  const attempts = m.attempts + 1;
  if (r.ok) {
    return db.outbox.update({ where: { id: m.id }, data: { status: "sent", sentAt: new Date(), statusAt: new Date(), providerId: r.id ?? null, attempts, error: null, nextTryAt: null } });
  }
  const again = r.retry && attempts < MAX_TRIES;
  return db.outbox.update({
    where: { id: m.id },
    data: {
      attempts, error: r.error.slice(0, 500),
      status: again ? "queued" : "failed", statusAt: new Date(),
      nextTryAt: again ? new Date(Date.now() + WAIT_MIN[attempts - 1] * 60_000) : null,
    },
  });
}

/** Sends again what is due: called by /api/cron/outbox every few minutes, and after each new send. */
export async function retryDue(limit = 20) {
  const due = await db.outbox.findMany({ where: { status: "queued", nextTryAt: { lte: new Date() } }, orderBy: { nextTryAt: "asc" }, take: limit });
  for (const m of due) await deliver(m);
  return due.length;
}

/** Status reports from Resend and WhatsApp: a later state never goes back to an earlier one. */
const RANK: Record<string, number> = { queued: 0, local: 0, failed: 1, sent: 2, delivered: 3, read: 4, bounced: 5, complained: 5 };
export async function markStatus(providerId: string, status: keyof typeof RANK, error?: string) {
  const m = await db.outbox.findFirst({ where: { providerId } });
  if (!m) return false;
  if ((RANK[status] ?? 0) <= (RANK[m.status] ?? 0) && !(status === "failed" && m.status === "sent")) return true;
  await db.outbox.update({ where: { id: m.id }, data: { status, statusAt: new Date(), ...(error ? { error: error.slice(0, 500) } : {}) } });
  return true;
}
