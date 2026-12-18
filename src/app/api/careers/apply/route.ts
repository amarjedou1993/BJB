import { NextResponse } from "next/server";
import { applySchema, isPdf, keepUntil, MAX_CV, pick, type Tr } from "@/lib/careers";
import { db } from "@/lib/db";
import { bad } from "@/lib/form-error";
import { sendNotice } from "@/lib/mail";
import { notifyTeam } from "@/lib/notify";
import { asLocale } from "@/lib/notices";
import { putFile } from "@/lib/storage";

/** Next free application reference this month: CAN-YYMM-001, -002, … */
async function nextRef(now: Date) {
  const prefix = `CAN-${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}-`;
  const last = await db.application.findFirst({ where: { ref: { startsWith: prefix } }, orderBy: { ref: "desc" }, select: { ref: true } });
  return prefix + String(last ? Number(last.ref.slice(prefix.length)) + 1 : 1).padStart(3, "0");
}

/**
 * The Careers page's apply form (multipart: name, email, phone?, link?, message, locale, jobId?, cv).
 * Answers like a form action: { ok, ref } or { ok: false, error: "invalid", field, issue }.
 */
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false, error: "net" }, { status: 400 });
  // a field people never see: only robots fill it in
  if (String(form.get("website") ?? "")) return NextResponse.json({ ok: true, ref: "CAN-0000-000" });
  const raw = Object.fromEntries(["jobId", "name", "email", "phone", "link", "message", "locale"].map((k) => [k, String(form.get(k) ?? "")]));
  const p = applySchema.safeParse(raw);
  if (!p.success) return NextResponse.json(bad(p.error, raw, "apply"));
  const d = p.data;
  const cv = form.get("cv");
  if (!(cv instanceof File) || cv.size === 0) return NextResponse.json({ ok: false, error: "invalid", field: "apply.cv", issue: "missing" });
  if (cv.size > MAX_CV) return NextResponse.json({ ok: false, error: "invalid", field: "apply.cv", issue: "long" });
  if (!isPdf(new Uint8Array(await cv.slice(0, 4).arrayBuffer()))) return NextResponse.json({ ok: false, error: "invalid", field: "apply.cv", issue: "format" });
  const job = d.jobId ? await db.jobPost.findFirst({ where: { id: d.jobId, status: "open" } }) : null;
  // a role that closed while they were writing: the application is kept as an open one
  const key = await putFile(cv, "careers");
  const link = d.link && !/^https?:\/\//i.test(d.link) ? `https://${d.link}` : d.link;
  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await nextRef(new Date());
    try {
      const a = await db.application.create({
        data: {
          ref, jobId: job?.id ?? null, name: d.name, email: d.email.toLowerCase(), phone: d.phone || null, link: link || null,
          message: d.message, locale: d.locale, cvKey: key, cvName: cv.name.slice(0, 200), cvSize: cv.size, keepUntil: keepUntil(),
          replies: [{ by: "BJB", at: new Date().toISOString(), kind: "received" }],
        },
      });
      const role = (l: string) => (job ? pick(job.title as Tr, l) : "");
      const l = asLocale(d.locale);
      await sendNotice({ to: a.email, kind: "apply.received", locale: l, vars: { ref, first: d.name.split(/\s+/)[0], role: role(l) } });
      await notifyTeam(null, "team.apply", { vars: { ref, name: d.name, email: a.email, role: role("fr"), cv: 1 }, quote: d.message, by: d.name });
      return NextResponse.json({ ok: true, ref });
    } catch (e) {
      if ((e as { code?: string }).code !== "P2002") {
        console.error("[careers] could not save application", e);
        return NextResponse.json({ ok: false, error: "net" }, { status: 500 });
      }
    }
  }
  return NextResponse.json({ ok: false, error: "net" }, { status: 500 });
}
