import "server-only";
import { db } from "./db";
import { sendMail } from "./mail";

const TEAM_INBOX = process.env.TEAM_INBOX ?? "team@bjb.mr";
const SITE = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

/** Tells the BJB people on a project (and the team inbox) that a client did something. */
export async function notifyTeam(projectId: string, subject: string, text: string, path = "/fr/admin") {
  const members = await db.projectMember.findMany({ where: { projectId }, include: { user: true } });
  const to = new Set([TEAM_INBOX, ...members.map((m) => m.user.email)]);
  const link = SITE + path;
  await Promise.all([...to].map((addr) => sendMail({ to: addr, subject, text: `${text}\n\n${link}`, link })));
}

/** Tells the client people on a project that the team did something, with a link to their space. */
export async function notifyClient(projectId: string, subject: string, text: string) {
  const p = await db.project.findUnique({ where: { id: projectId }, include: { client: { include: { users: { where: { role: "client" } } } } } });
  if (!p) return;
  await Promise.all(
    p.client.users.map((u) => {
      const link = `${SITE}/${u.locale || "fr"}/client`;
      return sendMail({ to: u.email, subject, text: `${text}\n\n${link}`, link });
    }),
  );
}

/** Sends a WhatsApp message. Like email, it is kept in the Outbox; in development nothing leaves. */
export async function sendWhatsApp(phone: string, text: string) {
  await db.outbox.create({ data: { channel: "whatsapp", to: phone.startsWith("+") ? phone : `+222${phone}`, body: text } });
}
