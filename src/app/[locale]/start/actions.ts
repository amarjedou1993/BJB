"use server";

import { startSchema } from "@/lib/start-schema";
import { db } from "@/lib/db";
import { nextLeadRef } from "@/lib/lead-ref";
import { sendMail } from "@/lib/mail";
import { bad, type Bad } from "@/lib/form-error";

export type StartResult = { ok: true; ref: string } | Bad | { ok: false; error?: "net" };

const TEAM_INBOX = process.env.TEAM_INBOX ?? "team@bjb.mr";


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
      await sendMail({
        to: TEAM_INBOX,
        subject: `New project brief ${ref}: ${d.business}`,
        text: `${d.name}, ${d.business}\nWhatsApp +222 ${d.phone}${d.email ? `\nEmail ${d.email}` : ""}\nReply in: ${d.replyIn}\n\n${d.idea}`,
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
