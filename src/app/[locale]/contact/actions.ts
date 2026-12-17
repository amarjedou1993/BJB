"use server";

import { contactSchema, EMAIL_RE } from "@/lib/contact-schema";
import { db } from "@/lib/db";
import { notifyTeam } from "@/lib/notify";
import { nextLeadRef } from "@/lib/lead-ref";
import { bad, type Bad } from "@/lib/form-error";

export type ContactResult = { ok: true; ref: string } | Bad | { ok: false; error: "net" };

const REPLY = { ar: "العربية", fr: "Français", en: "English" } as const;

/** Saves a message from the contact page as a lead (source "contact") and tells the team. */
export async function submitContact(raw: unknown): Promise<ContactResult> {
  const p = contactSchema.safeParse(raw);
  if (!p.success) return bad(p.error, raw);
  const d = p.data;
  const isEmail = EMAIL_RE.test(d.reach);
  const phone = isEmail ? "" : d.reach.replace(/[\s.-]/g, "").replace(/^\+?222/, "");
  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await nextLeadRef(new Date());
    try {
      await db.lead.create({
        data: {
          ref, idea: d.message, kinds: [], business: d.name, field: 6, langs: [], launchIn: 3, name: d.name,
          phone, email: isEmail ? d.reach : null, replyIn: d.replyIn, reach: isEmail ? 2 : 0, locale: d.replyIn,
          source: "contact", title: "Message from the contact page",
        },
      });
      await notifyTeam(null, "team.contact", {
        vars: { ref, name: d.name, contact: isEmail ? d.reach : `+222 ${phone}`, replyIn: REPLY[d.replyIn] },
        quote: d.message, by: d.name,
      });
      return { ok: true, ref };
    } catch (e) {
      if ((e as { code?: string }).code !== "P2002") {
        console.error("[contact] could not save message", e);
        return { ok: false, error: "net" };
      }
    }
  }
  return { ok: false, error: "net" };
}
