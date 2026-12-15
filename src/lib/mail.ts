import "server-only";
import { db } from "./db";

type Mail = { to: string; subject: string; text: string; link?: string };

/**
 * Sends an email. Every message is kept in the Outbox table first; with RESEND_API_KEY set it is
 * also sent through Resend. Without a key (local development) nothing leaves the machine: read the
 * messages at /dev/outbox.
 */
export async function sendMail({ to, subject, text, link }: Mail) {
  const row = await db.outbox.create({ data: { channel: "email", to, subject, body: text, link } });
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[mail] ${subject} -> ${to}${link ? `\n       ${link}` : ""}`);
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM ?? "BJB <hello@bjb.mr>", to, subject, text }),
    });
    await db.outbox.update({
      where: { id: row.id },
      data: res.ok ? { sentAt: new Date() } : { error: `${res.status} ${await res.text()}`.slice(0, 500) },
    });
  } catch (e) {
    await db.outbox.update({ where: { id: row.id }, data: { error: String(e).slice(0, 500) } });
  }
}
