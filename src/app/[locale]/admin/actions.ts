"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { bad, gone, type Bad } from "@/lib/form-error";
import { getViewer, isTeam, type Viewer } from "@/lib/access";
import { db } from "@/lib/db";
import { nextLeadRef } from "@/lib/lead-ref";
import { sendNotice } from "@/lib/mail";
import { deliver } from "@/lib/outbox";
import { asLocale } from "@/lib/notices";
import { notifyClient, sendWhatsApp } from "@/lib/notify";
import { fillTranslations, hasAi, type Tr } from "@/lib/ai";
import { putFile, removeFile } from "@/lib/storage";
import { MAX_STORIES, STORY_ICON_KEYS, STORY_SWATCHES } from "@/lib/story-look";
import { SLUG_RE, slugify, studyOf } from "@/lib/study";
import { shotsOf } from "@/lib/shots";
import { jobSchema, keepUntil, pick as careerPick, slugify as careerSlug, STAGES } from "@/lib/careers";

type Result = { ok: true; id?: string } | Bad | { ok: false; error: "auth" | "forbidden" | "gone" | "state" | "noai" | "slug" | "slugTaken" };

/** Every studio action is for the BJB team only. */
async function team(): Promise<Viewer | Result> {
  const v = await getViewer();
  if (!v) return { ok: false, error: "auth" };
  if (!isTeam(v)) return { ok: false, error: "forbidden" };
  return v;
}
const isResult = (x: Viewer | Result): x is Result => "ok" in x;
const money = (n: number) => n.toLocaleString("en-US");
const text = z.string().trim().min(1).max(5000);

const markSchema = z.object({ key: z.string().min(3).max(120), read: z.boolean().optional(), archived: z.boolean().optional(), flagged: z.boolean().optional() });

/** Read, archive or flag one studio inbox item, for the signed-in team member only. */
export async function mark(input: z.input<typeof markSchema>): Promise<Result> {
  const p = markSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const now = new Date();
  const data = {
    ...(p.data.read !== undefined ? { readAt: p.data.read ? now : null } : {}),
    ...(p.data.archived !== undefined ? { archivedAt: p.data.archived ? now : null } : {}),
    ...(p.data.flagged !== undefined ? { flagged: p.data.flagged } : {}),
  };
  await db.inboxMark.upsert({ where: { userId_key: { userId: v.id, key: p.data.key } }, create: { userId: v.id, key: p.data.key, ...data }, update: data });
  return { ok: true };
}

const threadReplySchema = z.object({ threadId: z.string().min(1), body: text });

/** Answers a client in one of their inbox topics. They get an email with a link. */
export async function replyThread(input: z.input<typeof threadReplySchema>): Promise<Result> {
  const p = threadReplySchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const t = await db.thread.findUnique({ where: { id: p.data.threadId } });
  if (!t) return gone;
  await db.message.create({ data: { projectId: t.projectId, threadId: t.id, authorId: v.id, body: p.data.body } });
  await db.inboxMark.upsert({ where: { userId_key: { userId: v.id, key: `thread:${t.id}` } }, create: { userId: v.id, key: `thread:${t.id}`, readAt: new Date() }, update: { readAt: new Date() } });
  await notifyClient(t.projectId, "thread.reply", { vars: { first: v.name.split(" ")[0], subject: t.subject }, quote: p.data.body, by: `${v.name} · BJB` });
  refresh();
  return { ok: true };
}

const leadReplySchema = z.object({ leadId: z.string().min(1), body: text });

/** Answers a brief from the start form, on the channel the person chose (WhatsApp, phone or email). */
export async function replyLead(input: z.input<typeof leadReplySchema>): Promise<Result> {
  const p = leadReplySchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const l = await db.lead.findUnique({ where: { id: p.data.leadId } });
  if (!l) return gone;
  const byEmail = l.reach === 2 && !!l.email;
  if (byEmail) await sendNotice({ to: l.email!, kind: "lead.reply", locale: asLocale(l.replyIn), vars: { ref: l.ref }, quote: p.data.body, by: `${v.name} · BJB` });
  else await sendWhatsApp(l.phone, p.data.body, { locale: asLocale(l.replyIn), kind: "lead.reply" });
  const replies = [...(Array.isArray(l.replies) ? (l.replies as object[]) : []), { by: v.name, at: new Date().toISOString(), t: p.data.body, via: byEmail ? "email" : "whatsapp" }];
  await db.lead.update({ where: { id: l.id }, data: { replies, status: l.status === "new" ? "contacted" : l.status, ownerId: l.ownerId ?? v.id } });
  refresh();
  return { ok: true };
}

const leadStatusSchema = z.object({ leadId: z.string().min(1), status: z.enum(["new", "contacted", "call_booked", "plan_sent", "won", "lost"]) });

/** Moves a brief along: contacted, call booked, plan sent, won or lost. */
export async function setLead(input: z.input<typeof leadStatusSchema>): Promise<Result> {
  const p = leadStatusSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const l = await db.lead.findUnique({ where: { id: p.data.leadId } });
  if (!l) return gone;
  await db.lead.update({ where: { id: l.id }, data: { status: p.data.status, ownerId: l.ownerId ?? v.id, ...(l.status !== p.data.status ? { stageAt: new Date() } : {}) } });
  refresh();
  return { ok: true };
}

const requestReplySchema = z.object({ requestId: z.string().min(1), body: text });

/** Answers a client's "New request": the answer opens a topic in their inbox. */
export async function replyRequest(input: z.input<typeof requestReplySchema>): Promise<Result> {
  const p = requestReplySchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const r = await db.clientRequest.findUnique({ where: { id: p.data.requestId } });
  if (!r || !r.projectId) return gone;
  const subject = `About your request: ${r.description.split(/[.?!\n]/)[0].slice(0, 70)}`;
  await db.thread.create({ data: { projectId: r.projectId, kind: "message", subject, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0] } });
  await db.clientRequest.update({ where: { id: r.id }, data: { status: r.status === "new" ? "scoped" : r.status } });
  await notifyClient(r.projectId, "request.reply", { vars: { request: r.description.split(/[.?!\n]/)[0].slice(0, 70) }, quote: p.data.body, by: `${v.name} · BJB` });
  refresh();
  return { ok: true };
}

const invoiceIdSchema = z.object({ invoiceId: z.string().min(1) });

/** The receipt is right: the invoice is paid, and the client sees it as paid. */
export async function confirmReceipt(input: z.input<typeof invoiceIdSchema>): Promise<Result> {
  const p = invoiceIdSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId }, include: { receipts: { orderBy: { createdAt: "desc" } } } });
  const r = inv?.receipts[0];
  if (!inv || !r) return gone;
  if (inv.status === "paid") return { ok: false, error: "state" };
  await db.$transaction([
    db.receipt.update({ where: { id: r.id }, data: { status: "accepted", checkedAt: new Date() } }),
    db.invoice.update({ where: { id: inv.id }, data: { status: "paid", paidOn: new Date() } }),
  ]);
  await notifyClient(inv.projectId, "payment.confirmed", { vars: { number: inv.number, amount: inv.amountMru } });
  refresh();
  return { ok: true };
}

const rejectSchema = z.object({ invoiceId: z.string().min(1), note: z.string().trim().min(5).max(500) });

/** The receipt does not match: the client is told why and asked for a new one. */
export async function rejectReceipt(input: z.input<typeof rejectSchema>): Promise<Result> {
  const p = rejectSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "reject");
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId }, include: { receipts: { orderBy: { createdAt: "desc" } } } });
  const r = inv?.receipts[0];
  if (!inv || !r) return gone;
  if (inv.status !== "receipt_uploaded") return { ok: false, error: "state" };
  await db.$transaction([
    db.receipt.update({ where: { id: r.id }, data: { status: "rejected", note: p.data.note, checkedAt: new Date() } }),
    db.invoice.update({ where: { id: inv.id }, data: { status: "rejected" } }),
  ]);
  await notifyClient(inv.projectId, "receipt.rejected", { vars: { number: inv.number }, quote: p.data.note });
  refresh();
  return { ok: true };
}

const remindSchema = z.object({ invoiceId: z.string().min(1), body: text });

/** A friendly reminder for an unpaid invoice: it shows in the client's inbox with the pay button. */
export async function remind(input: z.input<typeof remindSchema>): Promise<Result> {
  const p = remindSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId } });
  if (!inv || inv.status === "paid" || inv.status === "draft") return { ok: false, error: "state" };
  await db.thread.create({ data: { projectId: inv.projectId, kind: "invoice", invoiceId: inv.id, subject: `Reminder: ${inv.number}`, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0] } });
  await notifyClient(inv.projectId, "invoice.reminder", { vars: { number: inv.number }, quote: p.data.body, by: `${v.name} · BJB` });
  refresh();
  return { ok: true };
}

const reviewSchema = z.object({ reviewId: z.string().min(1), status: z.enum(["pending", "published", "featured", "hidden"]) });

/** Shows a client review on the site, features it on the home page, or hides it. */
export async function setReview(input: z.input<typeof reviewSchema>): Promise<Result> {
  const p = reviewSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const r = await db.review.findUnique({ where: { id: p.data.reviewId } });
  if (!r) return gone;
  if ((p.data.status === "published" || p.data.status === "featured") && !r.publicOk) return { ok: false, error: "state" };
  await db.review.update({ where: { id: r.id }, data: { status: p.data.status } });
  updateTag("site");
  refresh();
  return { ok: true };
}

const newThreadSchema = z.object({
  projectId: z.string().min(1),
  kind: z.enum(["message", "approve"]),
  subject: z.string().trim().min(2).max(160),
  body: text,
  milestoneId: z.string().optional(),
  fileIds: z.array(z.string()).max(20).default([]),
});

/** A new topic in a client's inbox: a message, or work to approve (the milestone goes to review). */
export async function newThread(input: z.input<typeof newThreadSchema>): Promise<Result> {
  const p = newThreadSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "thread");
  const v = await team();
  if (isResult(v)) return v;
  const project = await db.project.findUnique({ where: { id: p.data.projectId }, include: { milestones: true } });
  if (!project) return gone;
  const ms = p.data.kind === "approve" ? project.milestones.find((m) => m.id === p.data.milestoneId) : undefined;
  if (p.data.kind === "approve" && (!ms || ms.status === "approved")) return { ok: false, error: "state" };
  const t = await db.thread.create({
    data: { projectId: project.id, kind: p.data.kind, subject: p.data.subject, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0], milestoneId: ms?.id },
  });
  if (ms) await db.milestone.update({ where: { id: ms.id }, data: { status: "in_review", sentAt: new Date() } });
  if (p.data.fileIds.length) {
    await db.fileAsset.updateMany({ where: { id: { in: p.data.fileIds }, projectId: project.id }, data: { threadId: t.id, ...(ms ? { folder: "Designs" } : {}) } });
  }
  await notifyClient(project.id, "thread.new", { vars: { subject: p.data.subject, first: v.name.split(" ")[0] }, quote: p.data.body, by: `${v.name} · BJB` });
  refresh();
  return { ok: true, id: t.id };
}

const invoiceSchema = z.object({
  projectId: z.string().min(1),
  milestoneId: z.string().optional(),
  title: z.string().trim().min(2).max(120),
  dueOn: z.iso.date(),
  lines: z.array(z.object({ title: z.string().trim().min(2).max(120), detail: z.string().trim().max(200).optional(), amount: z.number().int().min(1000).max(100_000_000) })).min(1).max(12),
});

/** Next invoice number: INV-0046, INV-0047, … */
async function nextNumber() {
  const rows = await db.invoice.findMany({ where: { number: { startsWith: "INV-" } }, select: { number: true } });
  const n = Math.max(0, ...rows.map((r) => Number(r.number.slice(4)) || 0)) + 1;
  return `INV-${String(n).padStart(4, "0")}`;
}

/** Bills a client: the invoice is sent to their space with the ways to pay. */
export async function createInvoice(input: z.input<typeof invoiceSchema>): Promise<Result> {
  const p = invoiceSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "invoice");
  const v = await team();
  if (isResult(v)) return v;
  const project = await db.project.findUnique({ where: { id: p.data.projectId }, include: { milestones: true } });
  if (!project) return gone;
  const ms = p.data.milestoneId ? project.milestones.find((m) => m.id === p.data.milestoneId) : undefined;
  if (p.data.milestoneId && !ms) return gone;
  const amount = p.data.lines.reduce((a, l) => a + l.amount, 0);
  for (let attempt = 0; attempt < 3; attempt++) {
    const number = await nextNumber();
    try {
      const inv = await db.invoice.create({
        data: {
          number, projectId: project.id, title: p.data.title, amountMru: amount, dueOn: new Date(`${p.data.dueOn}T12:00:00Z`), status: "sent", milestoneId: ms?.id,
          lines: { create: p.data.lines.map((l, i) => ({ position: i, title: l.title, detail: l.detail || null, amountMru: l.amount })) },
        },
      });
      await db.thread.create({
        data: { projectId: project.id, kind: "invoice", invoiceId: inv.id, milestoneId: ms?.id, subject: `Invoice ${number} for ${p.data.title}`, body: `Here is invoice ${number} for ${p.data.title}: ${money(amount)} MRU. You can pay it from this message with Bankily, Masrvi, Sedad or a bank transfer.`, authorId: v.id, sign: v.name.split(" ")[0] },
      });
      await notifyClient(project.id, "invoice.new", { vars: { number, title: p.data.title, amount } });
      refresh();
      return { ok: true, id: inv.id };
    } catch (e) {
      if ((e as { code?: string }).code !== "P2002") throw e;
    }
  }
  return { ok: false, error: "state" };
}

// ================================================================== pipeline

const trS = z.object({ en: z.string().trim().max(300), fr: z.string().trim().max(300), ar: z.string().trim().max(300) });
const SOURCES = ["site", "contact", "referral", "whatsapp", "client", "other"] as const;


const addLeadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  business: z.string().trim().min(2).max(120),
  phone: z.string().trim().regex(/^[0-9 +]{8,16}$/),
  email: z.union([z.literal(""), z.email()]).optional(),
  title: z.string().trim().min(2).max(120),
  idea: z.string().trim().min(5).max(2000),
  value: z.number().int().min(0).max(1_000_000_000),
  source: z.enum(SOURCES),
  status: z.enum(["new", "contacted", "call_booked", "plan_sent", "won"]),
  replyIn: z.enum(["fr", "ar", "en"]),
});

/** A lead that did not come through the start form: a referral, a call, a WhatsApp message. */
export async function addLead(input: z.input<typeof addLeadSchema>): Promise<Result> {
  const p = addLeadSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "lead");
  const v = await team();
  if (isResult(v)) return v;
  const d = p.data;
  for (let attempt = 0; attempt < 3; attempt++) {
    const ref = await nextLeadRef(new Date());
    try {
      const l = await db.lead.create({
        data: {
          ref, status: d.status, name: d.name, business: d.business, phone: d.phone.replace(/\s+/g, ""), email: d.email || null, title: d.title, idea: d.idea,
          valueMru: d.value || null, source: d.source, replyIn: d.replyIn, locale: d.replyIn, kinds: [], langs: [], field: 6, launchIn: 1, reach: 0, ownerId: v.id,
        },
      });
      refresh();
      return { ok: true, id: l.id };
    } catch (e) {
      if ((e as { code?: string }).code !== "P2002") throw e;
    }
  }
  return { ok: false, error: "state" };
}

const dealSchema = z.object({ leadId: z.string().min(1), value: z.number().int().min(0).max(1_000_000_000).optional(), title: z.string().trim().min(2).max(120).optional() });

/** The deal's value and short name, as the team estimates them. */
export async function saveDeal(input: z.input<typeof dealSchema>): Promise<Result> {
  const p = dealSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "deal");
  const v = await team();
  if (isResult(v)) return v;
  const l = await db.lead.findUnique({ where: { id: p.data.leadId } });
  if (!l) return gone;
  await db.lead.update({ where: { id: l.id }, data: { ...(p.data.value !== undefined ? { valueMru: p.data.value || null } : {}), ...(p.data.title ? { title: p.data.title } : {}) } });
  refresh();
  return { ok: true };
}

const openSpaceSchema = z.object({ leadId: z.string().min(1), email: z.email(), name: z.string().trim().min(2).max(80), company: z.string().trim().min(2).max(120), project: z.string().trim().min(2).max(120), locale: z.enum(["fr", "ar", "en"]) });

/** A won deal becomes a client: their company, their sign-in and their project space. */
export async function openClientSpace(input: z.input<typeof openSpaceSchema>): Promise<Result> {
  const p = openSpaceSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "space");
  const v = await team();
  if (isResult(v)) return v;
  const d = p.data;
  const l = await db.lead.findUnique({ where: { id: d.leadId } });
  if (!l || l.status !== "won") return { ok: false, error: "state" };
  const email = d.email.toLowerCase();
  const user = await db.user.findUnique({ where: { email } });
  if (user && user.role !== "client") return { ok: false, error: "state" };
  const client = l.clientId ? await db.client.findUnique({ where: { id: l.clientId } }) : user?.clientId ? await db.client.findUnique({ where: { id: user.clientId } }) : null;
  const project = await db.$transaction(async (tx) => {
    const c = client ?? (await tx.client.create({ data: { name: d.company } }));
    if (user) await tx.user.update({ where: { id: user.id }, data: { clientId: c.id } });
    else await tx.user.create({ data: { id: crypto.randomUUID(), email, name: d.name, role: "client", emailVerified: false, locale: d.locale, clientId: c.id, phone: l.phone } });
    const pr = await tx.project.create({
      data: { clientId: c.id, title: d.project, subtitle: l.title ?? undefined, status: "discovery", startedAt: new Date(), contractMru: l.valueMru ?? undefined, members: { create: [{ userId: v.id, role: "Project lead", presence: "online", position: 0 }] } },
    });
    await tx.thread.create({ data: { projectId: pr.id, kind: "message", authorId: v.id, sign: v.name.split(" ")[0], subject: "Welcome to your project space", body: `Hello ${d.name.split(" ")[0]}, this is where we share the plan, the screens to approve, the files and the invoices for ${d.project}. Write to us here at any time.` } });
    await tx.lead.update({ where: { id: l.id }, data: { clientId: c.id } });
    return pr;
  });
  const site = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";
  const link = `${site}/${d.locale}/sign-in`;
  await sendNotice({ to: email, kind: "space.ready", locale: asLocale(d.locale), vars: { first: d.name.split(" ")[0], project: d.project }, url: link });
  refresh();
  return { ok: true, id: project.id };
}

// ================================================================== receipts that need a person

const partSchema = z.object({ invoiceId: z.string().min(1), amount: z.number().int().min(1) });

/** The receipt is real but for less than the invoice: record it, the rest stays due. */
export async function recordPartPayment(input: z.input<typeof partSchema>): Promise<Result> {
  const p = partSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "part");
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId }, include: { receipts: { orderBy: { createdAt: "desc" } } } });
  const r = inv?.receipts[0];
  if (!inv || !r) return gone;
  if (inv.status !== "receipt_uploaded") return { ok: false, error: "state" };
  const paid = inv.paidMru + p.data.amount;
  if (paid >= inv.amountMru) return { ok: false, error: "invalid", field: "part.amount", issue: "range" };
  await db.$transaction([
    db.receipt.update({ where: { id: r.id }, data: { status: "accepted", amountMru: p.data.amount, checkedAt: new Date(), note: `Part payment: ${money(p.data.amount)} MRU` } }),
    db.invoice.update({ where: { id: inv.id }, data: { status: "sent", paidMru: paid } }),
  ]);
  await notifyClient(inv.projectId, "payment.part", { vars: { number: inv.number, amount: p.data.amount, left: inv.amountMru - paid } });
  refresh();
  return { ok: true };
}

const askSchema = z.object({ invoiceId: z.string().min(1), body: text });

/** A question about a receipt, sent to the client's inbox without accepting or rejecting it. */
export async function askAboutReceipt(input: z.input<typeof askSchema>): Promise<Result> {
  const p = askSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId } });
  if (!inv) return gone;
  await db.thread.create({ data: { projectId: inv.projectId, kind: "invoice", invoiceId: inv.id, subject: `About your receipt for ${inv.number}`, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0] } });
  await notifyClient(inv.projectId, "receipt.note", { vars: { number: inv.number }, quote: p.data.body, by: `${v.name} · BJB` });
  refresh();
  return { ok: true };
}

// ================================================================== reviews

const inviteSchema = z.object({ projectId: z.string().min(1), body: text });

/** Asks a client for a review: a message in their inbox that opens the review form. */
export async function inviteReview(input: z.input<typeof inviteSchema>): Promise<Result> {
  const p = inviteSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const v = await team();
  if (isResult(v)) return v;
  const project = await db.project.findUnique({ where: { id: p.data.projectId } });
  if (!project) return gone;
  await db.thread.create({ data: { projectId: project.id, kind: "message", subject: "Would you write us a short review?", body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0] } });
  await notifyClient(project.id, "review.ask", { quote: p.data.body, by: `${v.name} · BJB` });
  refresh();
  return { ok: true };
}

// ================================================================== showcases

/** A new, unpublished showcase to fill in. */
export async function newShowcase(): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const last = await db.showcase.findFirst({ orderBy: { position: "desc" } });
  const x = await db.showcase.create({ data: { client: "New client", slug: await freeSlug("new-client"), category: 0, swatch: 0, art: "learn", title: { en: "", fr: "", ar: "" }, outcome: { en: "", fr: "", ar: "" }, published: false, position: (last?.position ?? -1) + 1 } });
  updateTag("site");
  refresh();
  return { ok: true, id: x.id };
}

/** An address no other showcase uses: base, base-2, base-3… */
async function freeSlug(base: string, except = "") {
  const b = slugify(base) || "project";
  for (let n = 1; ; n++) {
    const slug = n === 1 ? b : `${b.slice(0, 56)}-${n}`;
    const y = await db.showcase.findUnique({ where: { slug } });
    if (!y || y.id === except) return slug;
  }
}

const ARTS = ["map", "learn", "chat", "energy", "health", "ds"] as const;
const showcaseSchema = z.object({
  id: z.string().min(1),
  client: z.string().trim().min(1).max(80).optional(),
  category: z.number().int().min(0).max(3).optional(),
  swatch: z.number().int().min(0).max(5).optional(),
  art: z.enum(ARTS).optional(),
  title: trS.optional(),
  outcome: trS.optional(),
  published: z.boolean().optional(),
  slug: z.string().trim().toLowerCase().max(60).optional(),
  study: z.unknown().optional(),
});

/** Saves a showcase. Publishing needs a title and a result in English at least. */
export async function saveShowcase(input: z.input<typeof showcaseSchema>): Promise<Result> {
  const p = showcaseSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "showcase");
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.showcase.findUnique({ where: { id: p.data.id } });
  if (!x) return gone;
  const { id, slug: askSlug, study, ...data } = p.data;
  const title = (data.title ?? x.title) as Tr;
  if ((data.published ?? x.published) && !title.en.trim() && !title.fr.trim() && !title.ar.trim()) return { ok: false, error: "state" };
  // the page address: typed by the team, or made from the client's name while it still is the first one
  let slug = x.slug;
  if (askSlug !== undefined && askSlug !== x.slug) {
    if (!SLUG_RE.test(askSlug)) return { ok: false, error: "slug" };
    const y = await db.showcase.findUnique({ where: { slug: askSlug } });
    if (y && y.id !== id) return { ok: false, error: "slugTaken" };
    slug = askSlug;
  } else if (data.client && data.client !== x.client && (!x.slug || /^new-client(-\d+)?$/.test(x.slug))) slug = await freeSlug(data.client, id);
  else if (!x.slug) slug = await freeSlug(x.client, id);
  await db.showcase.update({ where: { id }, data: { ...data, slug, ...(study !== undefined ? { study: studyOf(study) } : {}) } });
  updateTag("site");
  refresh();
  return { ok: true };
}

/** Fills the missing languages of a showcase with BJB AI. */
export async function translateShowcase(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  if (!hasAi()) return { ok: false, error: "noai" };
  const x = await db.showcase.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  // the card and its case study page: every text, in one request
  const st = studyOf(x.study);
  const slots: Array<[Tr, (t: Tr) => void]> = [];
  const add = (t: Tr, put: (t: Tr) => void) => slots.push([t, put]);
  const card = { title: x.title as Tr, outcome: x.outcome as Tr };
  add(card.title, (t) => (card.title = t));
  add(card.outcome, (t) => (card.outcome = t));
  add(st.lede, (t) => (st.lede = t));
  add(st.launched, (t) => (st.launched = t));
  add(st.alias, (t) => (st.alias = t));
  st.built.forEach((b, i) => add(b, (t) => (st.built[i] = t)));
  (["timeline", "team", "langs", "pkg"] as const).forEach((k) => add(st.facts[k], (t) => (st.facts[k] = t)));
  st.results.forEach((r) => { add(r.v, (t) => (r.v = t)); add(r.l, (t) => (r.l = t)); });
  st.story.forEach((r) => { add(r.t, (t) => (r.t = t)); add(r.p, (t) => (r.p = t)); });
  st.phases.forEach((r) => { add(r.n, (t) => (r.n = t)); add(r.d, (t) => (r.d = t)); });
  st.team.forEach((r) => add(r.r, (t) => (r.r = t)));
  st.caps.forEach((c, i) => add(c, (t) => (st.caps[i] = t)));
  const out = await fillTranslations(slots.map((x) => x[0]), "The items describe one project of BJB: the title of its card on the work page, what changed for the client, then the texts of its case study page (introduction, launch month, a stand-in for the client's name, what BJB built, facts, result figures and their labels, the story, project phases, team roles and captions of product screens).");
  if (!out) return { ok: false, error: "state" };
  out.forEach((t, i) => slots[i][1](t));
  await db.showcase.update({ where: { id: x.id }, data: { title: card.title, outcome: card.outcome, study: st } });
  if (x.published) updateTag("site");
  refresh();
  return { ok: true };
}

/** Product screens of a showcase: order, frame (browser or phone) and removal. Uploads go to /api/site/showcase/[id]/shot. */
const shotSchema = z.object({ id: z.string().min(1), n: z.number().int().min(0), to: z.number().int().min(0).optional(), kind: z.enum(["web", "phone"]).optional(), remove: z.boolean().optional() });
export async function editShot(input: z.input<typeof shotSchema>): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const p = shotSchema.safeParse(input);
  if (!p.success) return bad(p.error, input);
  const x = await db.showcase.findUnique({ where: { id: p.data.id } });
  if (!x) return gone;
  const shots = shotsOf(x.shots);
  // the captions of the case study page follow their screen
  const study = studyOf(x.study);
  const caps = shots.map((_, i) => study.caps[i] ?? { en: "", fr: "", ar: "" });
  const { n, to, kind, remove } = p.data;
  if (!shots[n]) return gone;
  if (remove) {
    const [gone] = shots.splice(n, 1);
    caps.splice(n, 1);
    await removeFile(gone.key).catch(() => {});
  } else if (kind) shots[n] = { ...shots[n], kind };
  else if (to !== undefined && to < shots.length) { const [it] = shots.splice(n, 1); shots.splice(to, 0, it); const [c] = caps.splice(n, 1); caps.splice(to, 0, c); }
  await db.showcase.update({ where: { id: x.id }, data: { shots, study: { ...study, caps } } });
  if (x.published) updateTag("site");
  refresh();
  return { ok: true };
}

/** Refreshes the studio and the site after screens were uploaded. */
export async function shotsAdded(): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  updateTag("site");
  refresh();
  return { ok: true };
}

/** Deletes a showcase that is not on the site. */
export async function deleteShowcase(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.showcase.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  if (x.published) return { ok: false, error: "state" };
  await db.showcase.delete({ where: { id: x.id } });
  for (const sh of shotsOf(x.shots)) await removeFile(sh.key).catch(() => {});
  refresh();
  return { ok: true };
}

// ================================================================== client stories (home page)

const EMPTY = { en: "", fr: "", ar: "" };

/** A new, unpublished story to fill in. */
export async function newStory(): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const last = await db.story.findFirst({ orderBy: { position: "desc" } });
  const n = await db.story.count();
  const x = await db.story.create({
    data: { name: "", company: "", avatar: n % 8, swatch: n % STORY_SWATCHES.length, icon: "target", role: EMPTY, quote: EMPTY, statLabel: EMPTY, statValue: EMPTY, metrics: [{ v: EMPTY, l: EMPTY }, { v: EMPTY, l: EMPTY }, { v: EMPTY, l: EMPTY }], published: false, position: (last?.position ?? -1) + 1 },
  });
  refresh();
  return { ok: true, id: x.id };
}

const trQ = z.object({ en: z.string().trim().max(600), fr: z.string().trim().max(600), ar: z.string().trim().max(600) });
const trV = z.object({ en: z.string().trim().max(24), fr: z.string().trim().max(24), ar: z.string().trim().max(24) });
const trL = z.object({ en: z.string().trim().max(80), fr: z.string().trim().max(80), ar: z.string().trim().max(80) });
const storySchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().max(60).optional(),
  company: z.string().trim().max(60).optional(),
  avatar: z.number().int().min(0).max(7).optional(),
  swatch: z.number().int().min(0).max(STORY_SWATCHES.length - 1).optional(),
  icon: z.enum(STORY_ICON_KEYS).optional(),
  role: trL.optional(),
  quote: trQ.optional(),
  statLabel: trL.optional(),
  statValue: trV.optional(),
  metrics: z.array(z.object({ v: trV, l: trL })).length(3).optional(),
  published: z.boolean().optional(),
});
const anyLang = (t: Tr) => !!(t.en.trim() || t.fr.trim() || t.ar.trim());

/** Saves a story. Publishing needs a name, a company and a quote in one language at least, and room on the home page. */
export async function saveStory(input: z.input<typeof storySchema>): Promise<Result> {
  const p = storySchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "story");
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.story.findUnique({ where: { id: p.data.id } });
  if (!x) return gone;
  const { id, ...data } = p.data;
  if (data.published ?? x.published) {
    const name = data.name ?? x.name, company = data.company ?? x.company, quote = (data.quote ?? x.quote) as Tr;
    if (!name.trim() || !company.trim() || !anyLang(quote)) return { ok: false, error: "state" };
    if (data.published && !x.published && (await db.story.count({ where: { published: true } })) >= MAX_STORIES) return { ok: false, error: "state" };
  }
  await db.story.update({ where: { id }, data });
  if (x.published || data.published) updateTag("site");
  refresh();
  return { ok: true };
}

/** Moves a story one place up or down; the home page shows them in this order. */
export async function moveStory(input: { id: string; move: -1 | 1 }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const all = await db.story.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  const i = all.findIndex((x) => x.id === String(input?.id ?? ""));
  const j = i + (input?.move === -1 ? -1 : 1);
  if (i < 0 || j < 0 || j >= all.length) return { ok: false, error: "state" };
  [all[i], all[j]] = [all[j], all[i]];
  await db.$transaction(all.map((x, n) => db.story.update({ where: { id: x.id }, data: { position: n } })));
  if (all[i].published || all[j].published) updateTag("site");
  refresh();
  return { ok: true };
}

/** Fills the missing languages of a story with BJB AI. */
export async function translateStory(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  if (!hasAi()) return { ok: false, error: "noai" };
  const x = await db.story.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  const mets = (x.metrics as Array<{ v: Tr; l: Tr }>) ?? [];
  const items = [x.role as Tr, x.quote as Tr, x.statValue as Tr, x.statLabel as Tr, ...mets.flatMap((m) => [m.v, m.l])];
  const out = await fillTranslations(items, "These come from a client story on the home page. Item 1 is the person's job and company; item 2 is their quote; item 3 is a headline figure and item 4 its short label; the rest are pairs of a result figure (such as '2 weeks' or '31%') and its short label (such as 'ahead of plan'). Write figures the way each language writes numbers and units.");
  if (!out) return { ok: false, error: "state" };
  await db.story.update({ where: { id: x.id }, data: { role: out[0], quote: out[1], statValue: out[2], statLabel: out[3], metrics: mets.map((_, n) => ({ v: out[4 + n * 2], l: out[5 + n * 2] })) } });
  if (x.published) updateTag("site");
  refresh();
  return { ok: true };
}

/** Removes a story's video. */
export async function removeStoryVideo(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.story.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  await db.story.update({ where: { id: x.id }, data: { videoKey: null, videoMime: null, videoName: null, videoSecs: null } });
  if (x.videoKey) await removeFile(x.videoKey).catch(() => {});
  if (x.published) updateTag("site");
  refresh();
  return { ok: true };
}

/** Refreshes the studio after a video upload (the upload itself goes to /api/site/story/[id]/video). */
export async function storyVideoAdded(): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  updateTag("site");
  refresh();
  return { ok: true };
}

/** Deletes a story that is not on the site, with its video. */
export async function deleteStory(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.story.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  if (x.published) return { ok: false, error: "state" };
  await db.story.delete({ where: { id: x.id } });
  if (x.videoKey) await removeFile(x.videoKey).catch(() => {});
  refresh();
  return { ok: true };
}

// ================================================================== site content (draft, then published)

const logoSchema = z.object({ id: z.string().min(1), name: z.string().trim().min(1).max(60).optional(), shown: z.boolean().optional(), move: z.union([z.literal(-1), z.literal(1)]).optional() });

/** Shows, hides, renames or moves a logo in the draft. */
export async function saveLogo(input: z.input<typeof logoSchema>): Promise<Result> {
  const p = logoSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "logo");
  const v = await team();
  if (isResult(v)) return v;
  const all = await db.siteLogo.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  const i = all.findIndex((l) => l.id === p.data.id);
  if (i < 0) return gone;
  if (p.data.move) {
    const j = i + p.data.move;
    if (j < 0 || j >= all.length) return { ok: false, error: "state" };
    [all[i], all[j]] = [all[j], all[i]];
    await db.$transaction(all.map((l, n) => db.siteLogo.update({ where: { id: l.id }, data: { position: n } })));
  }
  if (p.data.name !== undefined || p.data.shown !== undefined) {
    await db.siteLogo.update({ where: { id: p.data.id }, data: { ...(p.data.name !== undefined ? { name: p.data.name } : {}), ...(p.data.shown !== undefined ? { shown: p.data.shown } : {}) } });
  }
  refresh();
  return { ok: true };
}

const LOGO_TYPES: Record<string, string> = { "image/svg+xml": "svg", "image/png": "png", "image/webp": "webp" };

/** Adds a company to the logo strip: a drawn mark, or an uploaded logo file (SVG, PNG or WebP). */
export async function addLogo(form: FormData): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const name = String(form.get("name") ?? "").trim();
  const path = String(form.get("path") ?? "").trim();
  const file = form.get("file");
  if (name.length < 1 || name.length > 60) return { ok: false, error: "invalid", field: "logo.name", issue: name ? "long" : "missing" };
  if (!/^[MLHVCSQTAZmlhvcsqtaz0-9 .,\-]*$/.test(path) || path.length > 400) return { ok: false, error: "invalid", field: "logo.shape", issue: "format" };
  let storageKey: string | undefined, mime: string | undefined;
  if (file instanceof File && file.size > 0) {
    if (!LOGO_TYPES[file.type] || file.size > 1024 * 1024) return { ok: false, error: "invalid", field: "logo.file", issue: "format" };
    storageKey = await putFile(file, "site/logos");
    mime = file.type;
  } else if (!path) return { ok: false, error: "invalid", field: "logo.shape", issue: "missing" };
  const last = await db.siteLogo.findFirst({ orderBy: { position: "desc" } });
  const l = await db.siteLogo.create({ data: { name, path, fill: "none", storageKey, mime, shown: true, position: (last?.position ?? -1) + 1 } });
  refresh();
  return { ok: true, id: l.id };
}

/** Removes a logo and its file, from the draft and right away from the site. */
export async function deleteLogo(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const l = await db.siteLogo.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!l) return gone;
  await db.siteLogo.delete({ where: { id: l.id } });
  const pub = await db.sitePublish.findUnique({ where: { id: 1 } });
  const content = pub?.content as { logos?: Array<{ id: string }> } | null;
  if (pub && content?.logos?.some((g) => g.id === l.id)) {
    await db.sitePublish.update({ where: { id: 1 }, data: { content: { ...content, logos: content.logos.filter((g) => g.id !== l.id) } } });
    updateTag("site");
  }
  if (l.storageKey) await removeFile(l.storageKey).catch(() => {});
  refresh();
  return { ok: true };
}

const statsSchema = z.object({ stats: z.array(z.object({ v: z.string().trim().min(1).max(12), l: trS })).length(4) });

/** Saves the four home page figures in the draft. */
export async function saveStats(input: z.input<typeof statsSchema>): Promise<Result> {
  const p = statsSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "stats");
  const v = await team();
  if (isResult(v)) return v;
  await db.$transaction(p.data.stats.map((s, position) => db.siteStat.upsert({ where: { position }, create: { position, value: s.v, label: s.l }, update: { value: s.v, label: s.l } })));
  refresh();
  return { ok: true };
}

/** Puts the draft logos and figures on the site. Missing label translations are filled by BJB AI when it is set up. */
export async function publishSite(): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const logos = await db.siteLogo.findMany({ where: { shown: true }, orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  let stats = await db.siteStat.findMany({ orderBy: { position: "asc" } });
  const labels = stats.map((s) => s.label as Tr);
  if (hasAi() && labels.some((l) => !l.en.trim() || !l.fr.trim() || !l.ar.trim())) {
    const out = await fillTranslations(labels, "Each item is the short label under a figure on the home page, such as 'Products shipped since 2019'.").catch(() => null);
    if (out) {
      await db.$transaction(out.map((label, position) => db.siteStat.update({ where: { position }, data: { label } })));
      stats = await db.siteStat.findMany({ orderBy: { position: "asc" } });
    }
  }
  const content = {
    logos: logos.map((l) => ({ id: l.id, name: l.name, path: l.path, fill: l.fill, file: !!l.storageKey })),
    stats: stats.map((s) => {
      const l = s.label as Tr;
      const en = l.en || l.fr || l.ar;
      return { v: s.value, l: { en, fr: l.fr || en, ar: l.ar || en } };
    }),
  };
  await db.sitePublish.upsert({ where: { id: 1 }, create: { id: 1, content, by: v.name, publishedAt: new Date() }, update: { content, by: v.name, publishedAt: new Date() } });
  updateTag("site");
  refresh();
  return { ok: true };
}

// ================================================================== sent messages

const retrySchema = z.array(z.string().min(1)).min(1).max(200);

/** Sends again emails and WhatsApp messages that failed or wait for a retry (not one marked as spam). */
export async function retrySend(ids: string[]): Promise<Result> {
  const p = retrySchema.safeParse(ids);
  if (!p.success) return bad(p.error, ids);
  const v = await team();
  if (isResult(v)) return v;
  const rows = await db.outbox.findMany({ where: { id: { in: p.data }, status: { in: ["failed", "bounced", "queued", "local"] } } });
  if (!rows.length) return { ok: false, error: "state" };
  for (const m of rows) await deliver({ ...m, attempts: 0 });
  refresh();
  return { ok: true };
}

/* ---------- Careers: roles and applications ---------- */

const CAREERS_ROLE_EMPTY = { en: "", fr: "", ar: "" };

/** A new role, as a draft at the end of the list. */
export async function newJob(): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const last = await db.jobPost.findFirst({ orderBy: { position: "desc" } });
  const x = await db.jobPost.create({
    data: { slug: `role-${Date.now().toString(36)}`, title: CAREERS_ROLE_EMPTY, summary: CAREERS_ROLE_EMPTY, tasks: CAREERS_ROLE_EMPTY, needs: CAREERS_ROLE_EMPTY, position: (last?.position ?? -1) + 1 },
  });
  refresh();
  return { ok: true, id: x.id };
}

/** Saves a role's texts and details. An open role changes on the Careers page at once. */
export async function saveJob(input: unknown): Promise<Result> {
  const p = jobSchema.safeParse(input);
  if (!p.success) return bad(p.error, input, "job");
  const v = await team();
  if (isResult(v)) return v;
  const x = p.data.id ? await db.jobPost.findUnique({ where: { id: p.data.id } }) : null;
  if (!x) return gone;
  const { id, ...data } = p.data;
  let slug = x.slug;
  if (slug.startsWith("role-")) {
    const base = careerSlug(data.title.en || data.title.fr || data.title.ar);
    slug = base;
    for (let n = 2; await db.jobPost.findFirst({ where: { slug, NOT: { id } } }); n++) slug = `${base}-${n}`;
  }
  await db.jobPost.update({ where: { id }, data: { ...data, slug } });
  if (x.status === "open") updateTag("site");
  refresh();
  return { ok: true };
}

/** Opens a role (it appears on the Careers page and the footer links there), closes it, or takes it back to draft. */
export async function setJobStatus(input: { id: string; status: "draft" | "open" | "closed" }): Promise<Result> {
  const p = z.object({ id: z.string().min(1), status: z.enum(["draft", "open", "closed"]) }).safeParse(input);
  if (!p.success) return bad(p.error, input, "job");
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.jobPost.findUnique({ where: { id: p.data.id } });
  if (!x) return gone;
  if (p.data.status === "open") {
    const ok = jobSchema.safeParse({ ...x, id: x.id });
    if (!ok.success) return bad(ok.error, x, "job");
  }
  const now = new Date();
  await db.jobPost.update({
    where: { id: x.id },
    data: { status: p.data.status, ...(p.data.status === "open" ? { openedAt: now, closedAt: null } : p.data.status === "closed" ? { closedAt: now } : {}) },
  });
  updateTag("site");
  refresh();
  return { ok: true };
}

/** Moves a role one place up or down; the Careers page lists them in this order. */
export async function moveJob(input: { id: string; move: -1 | 1 }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const all = await db.jobPost.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] });
  const i = all.findIndex((x) => x.id === String(input?.id ?? ""));
  const j = i + (input?.move === -1 ? -1 : 1);
  if (i < 0 || j < 0 || j >= all.length) return { ok: false, error: "state" };
  [all[i], all[j]] = [all[j], all[i]];
  await db.$transaction(all.map((x, n) => db.jobPost.update({ where: { id: x.id }, data: { position: n } })));
  updateTag("site");
  refresh();
  return { ok: true };
}

/** Deletes a role. Its applications stay, as open applications. */
export async function deleteJob(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const x = await db.jobPost.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  await db.jobPost.delete({ where: { id: x.id } });
  if (x.status === "open") updateTag("site");
  refresh();
  return { ok: true };
}

/** Fills the languages left empty in a role with BJB AI. */
export async function translateJob(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  if (!hasAi()) return { ok: false, error: "noai" };
  const x = await db.jobPost.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!x) return gone;
  const keys = ["title", "summary", "tasks", "needs"] as const;
  const out = await fillTranslations(keys.map((k) => x[k] as Tr), "These describe one job opening at BJB, a software studio in Nouakchott. Item 1 is the job title, item 2 a one or two line summary, item 3 the tasks (one per line), item 4 what we look for (one per line). Keep one item per line in items 3 and 4.");
  if (!out) return { ok: false, error: "noai" };
  await db.jobPost.update({ where: { id: x.id }, data: Object.fromEntries(keys.map((k, i) => [k, out[i]])) });
  if (x.status === "open") updateTag("site");
  refresh();
  return { ok: true };
}

/** Moves an application to another stage. Moving it renews how long it is kept. */
export async function setStage(input: { id: string; stage: string }): Promise<Result> {
  const p = z.object({ id: z.string().min(1), stage: z.enum(STAGES) }).safeParse(input);
  if (!p.success) return bad(p.error, input, "apply");
  const v = await team();
  if (isResult(v)) return v;
  const a = await db.application.findUnique({ where: { id: p.data.id } });
  if (!a) return gone;
  const now = new Date();
  await db.application.update({ where: { id: a.id }, data: { stage: p.data.stage, stageAt: now, keepUntil: keepUntil(now) } });
  refresh();
  return { ok: true };
}

/** Adds a private note to an application; only the team sees it. */
export async function noteApplication(input: { id: string; text: string }): Promise<Result> {
  const p = z.object({ id: z.string().min(1), text: z.string().trim().min(1).max(2000) }).safeParse(input);
  if (!p.success) return bad(p.error, input, "note");
  const v = await team();
  if (isResult(v)) return v;
  const a = await db.application.findUnique({ where: { id: p.data.id } });
  if (!a) return gone;
  const notes = [...(Array.isArray(a.notes) ? (a.notes as object[]) : []), { by: v.name, at: new Date().toISOString(), t: p.data.text }];
  await db.application.update({ where: { id: a.id }, data: { notes } });
  refresh();
  return { ok: true };
}

/**
 * Writes to an applicant in their language: an interview invitation, a "not retained" answer or a
 * plain message. Inviting moves them to Interview; declining moves them to Not retained.
 */
export async function replyApplicant(input: { id: string; kind: string; text?: string }): Promise<Result> {
  const p = z.object({ id: z.string().min(1), kind: z.enum(["interview", "declined", "message"]), text: z.string().trim().max(3000).optional().default("") })
    .refine((x) => x.kind === "declined" || x.text.length > 0, { path: ["text"], message: "missing" })
    .safeParse(input);
  if (!p.success) return bad(p.error, input, "applyReply");
  const v = await team();
  if (isResult(v)) return v;
  const a = await db.application.findUnique({ where: { id: p.data.id }, include: { job: true } });
  if (!a) return gone;
  const l = asLocale(a.locale);
  const kind = p.data.kind;
  await sendNotice({
    to: a.email, kind: kind === "interview" ? "apply.interview" : kind === "declined" ? "apply.declined" : "apply.message", locale: l,
    vars: { ref: a.ref, first: a.name.split(/\s+/)[0], role: a.job ? careerPick(a.job.title as Tr, l) : "" },
    quote: p.data.text || undefined, by: p.data.text ? `${v.name} · BJB` : undefined,
  });
  const now = new Date();
  const replies = [...(Array.isArray(a.replies) ? (a.replies as object[]) : []), { by: v.name, at: now.toISOString(), kind, t: p.data.text }];
  const stage = kind === "interview" ? "interview" : kind === "declined" ? "declined" : a.stage;
  await db.application.update({ where: { id: a.id }, data: { replies, stage, ...(stage !== a.stage ? { stageAt: now } : {}), keepUntil: keepUntil(now) } });
  refresh();
  return { ok: true };
}

/** Deletes an application and its CV now, for example when the person asks. */
export async function deleteApplication(input: { id: string }): Promise<Result> {
  const v = await team();
  if (isResult(v)) return v;
  const a = await db.application.findUnique({ where: { id: String(input?.id ?? "") } });
  if (!a) return gone;
  if (a.cvKey) await removeFile(a.cvKey).catch(() => {});
  await db.application.delete({ where: { id: a.id } });
  refresh();
  return { ok: true };
}
