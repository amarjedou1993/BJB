import "server-only";
import { after } from "next/server";
import { db } from "./db";
import { renderEmail, type Locale } from "./email-layout";
import { noticeFor, type NoticeKind, type Vars } from "./notices";
import { deliver, retryDue } from "./outbox";

type Mail = { to: string; subject: string; text: string; html?: string; link?: string; locale?: Locale; kind?: string };

/** Sends again, after the response, anything whose retry time has come. Outside a request it does nothing. */
function sweep() {
  try { after(() => retryDue().catch(() => {})); } catch { /* not in a request: the cron route does it */ }
}

/**
 * Sends an email. It is kept in the Outbox first, then sent through Resend when RESEND_API_KEY is
 * set (see src/lib/outbox.ts for retries and delivery reports). Without a key nothing leaves the
 * machine: read the messages at /dev/outbox.
 */
export async function sendMail({ to, subject, text, html, link, locale = "fr", kind }: Mail) {
  const row = await db.outbox.create({ data: { channel: "email", to, subject, body: text, html, link, locale, kind } });
  await deliver(row);
  sweep();
}

/** Sends one of the app's notices (src/lib/notices.ts) as a branded email in the reader's language. */
export async function sendNotice(o: { to: string; kind: NoticeKind; locale: Locale; vars?: Vars; quote?: string; by?: string; url?: string }) {
  const SITE = (process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const n = noticeFor(o.kind, o.locale, o.vars);
  const url = o.url ?? (n.path ? `${SITE}/${o.locale}${n.path}` : undefined);
  const { html, text } = renderEmail({
    locale: o.locale, title: n.title, lines: n.lines, quote: o.quote, by: o.by, note: n.note,
    cta: n.cta && url ? { label: n.cta, url } : undefined,
  });
  await sendMail({ to: o.to, subject: n.subject, text, html, link: url, locale: o.locale, kind: o.kind });
}
