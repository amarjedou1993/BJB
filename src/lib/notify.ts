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
