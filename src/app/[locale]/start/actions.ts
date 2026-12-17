"use server";

import { startSchema } from "@/lib/start-schema";
import { db } from "@/lib/db";
import { nextLeadRef } from "@/lib/lead-ref";
import { notifyTeam } from "@/lib/notify";

const REPLY = { ar: "العربية", fr: "Français", en: "English" } as const;
import { bad, type Bad } from "@/lib/form-error";

export type StartResult = { ok: true; ref: string } | Bad | { ok: false; error?: "net" };


/** Saves a project brief from "Start a project" and tells the team. */
export async function submitStart(raw: unknown): Promise<StartResult> {
  const parsed = startSchema.safeParse(raw);
  if (!parsed.success) return bad(parsed.error, raw);
  const d = parsed.data;
  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await nextLeadRef(new Date());
    try {
      await db.lead.create({
        data: {
          ref, idea: d.idea, kinds: d.kinds, business: d.business, field: d.field, langs: d.langs,
          launchIn: d.when, name: d.name, phone: d.phone, email: d.email || null, replyIn: d.replyIn,
          reach: d.reach, locale: d.locale,
        },
      });
      await notifyTeam(null, "team.brief", {
        vars: { ref, name: d.name, business: d.business, contact: `WhatsApp +222 ${d.phone}${d.email ? ` · ${d.email}` : ""}`, replyIn: REPLY[d.replyIn] },
        quote: d.idea, by: d.name,
      });
      return { ok: true, ref };
    } catch (e) {
      // A brief sent at the same moment took this reference: try the next one.
      if ((e as { code?: string }).code !== "P2002") {
        console.error("[start] could not save brief", e);
        return { ok: false };
      }
    }
  }
  return { ok: false };
}
