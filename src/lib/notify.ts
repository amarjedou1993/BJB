import "server-only";
import { after } from "next/server";
import { db } from "./db";
import { sendNotice } from "./mail";
import { asLocale, noticeFor, type NoticeKind, type Vars } from "./notices";
import { deliver, retryDue } from "./outbox";
import type { Locale } from "./email-layout";

const TEAM_INBOX = process.env.TEAM_INBOX ?? "team@bjb.mr";
const TEAM_LOCALE = asLocale(process.env.TEAM_LOCALE ?? "fr");
const SITE = (process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");

type Say = { vars?: Vars; quote?: string; by?: string };

/** Tells the BJB people on a project, and the team inbox, that a client did something. */
export async function notifyTeam(projectId: string | null, kind: NoticeKind, say: Say = {}) {
  const members = projectId ? await db.projectMember.findMany({ where: { projectId }, include: { user: true } }) : [];
  const to = new Map<string, Locale>([[TEAM_INBOX, TEAM_LOCALE]]);
  for (const m of members) to.set(m.user.email, asLocale(m.user.locale));
  await Promise.all([...to].map(([addr, l]) => sendNotice({ to: addr, kind, locale: l, ...say })));
}

/**
 * Tells the client people on a project that the team did something: an email in their language,
 * and a short WhatsApp message too when their account has a phone number.
 */
export async function notifyClient(projectId: string, kind: NoticeKind, say: Say = {}) {
  const p = await db.project.findUnique({ where: { id: projectId }, include: { client: { include: { users: { where: { role: "client" } } } } } });
  if (!p) return;
  await Promise.all(
    p.client.users.flatMap((u) => {
      const l = asLocale(u.locale);
      const jobs = [sendNotice({ to: u.email, kind, locale: l, ...say })];
      if (u.phone) {
        const n = noticeFor(kind, l, say.vars);
        const link = n.path ? `${SITE}/${l}${n.path}` : `${SITE}/${l}/client`;
        jobs.push(sendWhatsApp(u.phone, [`*${n.title}*`, ...(n.lines ?? []), say.quote ?? "", link].filter(Boolean).join("\n\n"), { locale: l, kind }));
      }
      return jobs;
    }),
  );
}

/** Sends a WhatsApp message (kept in the Outbox first). Mauritanian numbers get +222 in front. */
export async function sendWhatsApp(phone: string, text: string, o: { locale?: Locale; kind?: string } = {}) {
  const digits = phone.replace(/[^\d+]/g, "");
  const to = digits.startsWith("+") ? digits : digits.length === 8 ? `+222${digits}` : `+${digits}`;
  const row = await db.outbox.create({ data: { channel: "whatsapp", to, body: text, locale: o.locale ?? "fr", kind: o.kind } });
  await deliver(row);
  try { after(() => retryDue().catch(() => {})); } catch { /* outside a request */ }
}
