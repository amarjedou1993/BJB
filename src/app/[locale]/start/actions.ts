"use server";

import { randomInt } from "node:crypto";
import { startSchema } from "@/lib/start-schema";

export type StartResult = { ok: true; ref: string } | { ok: false };

/**
 * Receives a project brief. For now it validates and logs it on the server;
 * saving to the database, the AI draft scope and the WhatsApp/email notice
 * come with the database step.
 */
export async function submitStart(raw: unknown): Promise<StartResult> {
  const parsed = startSchema.safeParse(raw);
  if (!parsed.success) return { ok: false };
  const now = new Date();
  const ref = `BJB-${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}-${randomInt(100, 1000)}`;
  console.info("[start] new project brief", { ref, business: parsed.data.business, locale: parsed.data.locale });
  return { ok: true, ref };
}
