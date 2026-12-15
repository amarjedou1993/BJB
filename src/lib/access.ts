import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";
import { db } from "./db";

export type Viewer = {
  id: string;
  name: string;
  email: string;
  role: "client" | "team" | "admin";
  clientId: string | null;
  locale: string;
  avatar: number;
  title: string | null;
};

/** The signed-in person, or null. */
export async function getViewer(): Promise<Viewer | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  const u = await db.user.findUnique({ where: { id: session.user.id } });
  if (!u) return null;
  const role = u.role === "admin" || u.role === "team" ? u.role : "client";
  return { id: u.id, name: u.name, email: u.email, role, clientId: u.clientId, locale: u.locale, avatar: u.avatar, title: u.title };
}

export const isTeam = (v: Viewer) => v.role === "team" || v.role === "admin";

/** True when this person may see the project: the team sees all, a client only their own. */
export async function canSeeProject(v: Viewer, projectId: string) {
  if (isTeam(v)) return true;
  if (!v.clientId) return false;
  const p = await db.project.findUnique({ where: { id: projectId }, select: { clientId: true } });
  return !!p && p.clientId === v.clientId;
}
