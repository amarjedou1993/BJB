"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { getViewer, isTeam, type Viewer } from "@/lib/access";
import { db } from "@/lib/db";
import { sendMail } from "@/lib/mail";
import { notifyClient, sendWhatsApp } from "@/lib/notify";

type Result = { ok: true; id?: string } | { ok: false; error: "auth" | "forbidden" | "invalid" | "state" };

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
  if (!p.success) return { ok: false, error: "invalid" };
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
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const t = await db.thread.findUnique({ where: { id: p.data.threadId } });
  if (!t) return { ok: false, error: "invalid" };
  await db.message.create({ data: { projectId: t.projectId, threadId: t.id, authorId: v.id, body: p.data.body } });
  await db.inboxMark.upsert({ where: { userId_key: { userId: v.id, key: `thread:${t.id}` } }, create: { userId: v.id, key: `thread:${t.id}`, readAt: new Date() }, update: { readAt: new Date() } });
  await notifyClient(t.projectId, `${v.name.split(" ")[0]} replied: ${t.subject}`, p.data.body);
  refresh();
  return { ok: true };
}

const leadReplySchema = z.object({ leadId: z.string().min(1), body: text });

/** Answers a brief from the start form, on the channel the person chose (WhatsApp, phone or email). */
export async function replyLead(input: z.input<typeof leadReplySchema>): Promise<Result> {
  const p = leadReplySchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const l = await db.lead.findUnique({ where: { id: p.data.leadId } });
  if (!l) return { ok: false, error: "invalid" };
  const byEmail = l.reach === 2 && !!l.email;
  if (byEmail) await sendMail({ to: l.email!, subject: `BJB · ${l.ref}`, text: p.data.body });
  else await sendWhatsApp(l.phone, p.data.body);
  const replies = [...(Array.isArray(l.replies) ? (l.replies as object[]) : []), { by: v.name, at: new Date().toISOString(), t: p.data.body, via: byEmail ? "email" : "whatsapp" }];
  await db.lead.update({ where: { id: l.id }, data: { replies, status: l.status === "new" ? "contacted" : l.status, ownerId: l.ownerId ?? v.id } });
  refresh();
  return { ok: true };
}

const leadStatusSchema = z.object({ leadId: z.string().min(1), status: z.enum(["new", "contacted", "call_booked", "plan_sent", "won", "lost"]) });

/** Moves a brief along: contacted, call booked, plan sent, won or lost. */
export async function setLead(input: z.input<typeof leadStatusSchema>): Promise<Result> {
  const p = leadStatusSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const l = await db.lead.findUnique({ where: { id: p.data.leadId } });
  if (!l) return { ok: false, error: "invalid" };
  await db.lead.update({ where: { id: l.id }, data: { status: p.data.status, ownerId: l.ownerId ?? v.id } });
  refresh();
  return { ok: true };
}

const requestReplySchema = z.object({ requestId: z.string().min(1), body: text });

/** Answers a client's "New request": the answer opens a topic in their inbox. */
export async function replyRequest(input: z.input<typeof requestReplySchema>): Promise<Result> {
  const p = requestReplySchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const r = await db.clientRequest.findUnique({ where: { id: p.data.requestId } });
  if (!r || !r.projectId) return { ok: false, error: "invalid" };
  const subject = `About your request: ${r.description.split(/[.?!\n]/)[0].slice(0, 70)}`;
  await db.thread.create({ data: { projectId: r.projectId, kind: "message", subject, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0] } });
  await db.clientRequest.update({ where: { id: r.id }, data: { status: r.status === "new" ? "scoped" : r.status } });
  await notifyClient(r.projectId, subject, p.data.body);
  refresh();
  return { ok: true };
}

const invoiceIdSchema = z.object({ invoiceId: z.string().min(1) });

/** The receipt is right: the invoice is paid, and the client sees it as paid. */
export async function confirmReceipt(input: z.input<typeof invoiceIdSchema>): Promise<Result> {
  const p = invoiceIdSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId }, include: { receipts: { orderBy: { createdAt: "desc" } } } });
  const r = inv?.receipts[0];
  if (!inv || !r) return { ok: false, error: "invalid" };
  if (inv.status === "paid") return { ok: false, error: "state" };
  await db.$transaction([
    db.receipt.update({ where: { id: r.id }, data: { status: "accepted", checkedAt: new Date() } }),
    db.invoice.update({ where: { id: inv.id }, data: { status: "paid", paidOn: new Date() } }),
  ]);
  await notifyClient(inv.projectId, `Payment confirmed: ${inv.number}`, `We received ${money(inv.amountMru)} MRU for ${inv.number}. Thank you. The invoice now shows as paid, and the receipt is saved in Files under Contracts.`);
  refresh();
  return { ok: true };
}

const rejectSchema = z.object({ invoiceId: z.string().min(1), note: z.string().trim().min(5).max(500) });

/** The receipt does not match: the client is told why and asked for a new one. */
export async function rejectReceipt(input: z.input<typeof rejectSchema>): Promise<Result> {
  const p = rejectSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId }, include: { receipts: { orderBy: { createdAt: "desc" } } } });
  const r = inv?.receipts[0];
  if (!inv || !r) return { ok: false, error: "invalid" };
  if (inv.status !== "receipt_uploaded") return { ok: false, error: "state" };
  await db.$transaction([
    db.receipt.update({ where: { id: r.id }, data: { status: "rejected", note: p.data.note, checkedAt: new Date() } }),
    db.invoice.update({ where: { id: inv.id }, data: { status: "rejected" } }),
  ]);
  await notifyClient(inv.projectId, `Receipt not accepted: ${inv.number}`, `${p.data.note}\n\nPlease upload a new receipt from the invoice in your client space.`);
  refresh();
  return { ok: true };
}

const remindSchema = z.object({ invoiceId: z.string().min(1), body: text });

/** A friendly reminder for an unpaid invoice: it shows in the client's inbox with the pay button. */
export async function remind(input: z.input<typeof remindSchema>): Promise<Result> {
  const p = remindSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId } });
  if (!inv || inv.status === "paid" || inv.status === "draft") return { ok: false, error: "state" };
  await db.thread.create({ data: { projectId: inv.projectId, kind: "invoice", invoiceId: inv.id, subject: `Reminder: ${inv.number}`, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0] } });
  await notifyClient(inv.projectId, `Reminder: ${inv.number}`, p.data.body);
  refresh();
  return { ok: true };
}

const reviewSchema = z.object({ reviewId: z.string().min(1), status: z.enum(["pending", "published", "featured", "hidden"]) });

/** Shows a client review on the site, features it on the home page, or hides it. */
export async function setReview(input: z.input<typeof reviewSchema>): Promise<Result> {
  const p = reviewSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const r = await db.review.findUnique({ where: { id: p.data.reviewId } });
  if (!r) return { ok: false, error: "invalid" };
  if ((p.data.status === "published" || p.data.status === "featured") && !r.publicOk) return { ok: false, error: "state" };
  await db.review.update({ where: { id: r.id }, data: { status: p.data.status } });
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
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const project = await db.project.findUnique({ where: { id: p.data.projectId }, include: { milestones: true } });
  if (!project) return { ok: false, error: "invalid" };
  const ms = p.data.kind === "approve" ? project.milestones.find((m) => m.id === p.data.milestoneId) : undefined;
  if (p.data.kind === "approve" && (!ms || ms.status === "approved")) return { ok: false, error: "state" };
  const t = await db.thread.create({
    data: { projectId: project.id, kind: p.data.kind, subject: p.data.subject, body: p.data.body, authorId: v.id, sign: v.name.split(" ")[0], milestoneId: ms?.id },
  });
  if (ms) await db.milestone.update({ where: { id: ms.id }, data: { status: "in_review", sentAt: new Date() } });
  if (p.data.fileIds.length) {
    await db.fileAsset.updateMany({ where: { id: { in: p.data.fileIds }, projectId: project.id }, data: { threadId: t.id, ...(ms ? { folder: "Designs" } : {}) } });
  }
  await notifyClient(project.id, p.data.subject, p.data.body);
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
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await team();
  if (isResult(v)) return v;
  const project = await db.project.findUnique({ where: { id: p.data.projectId }, include: { milestones: true } });
  if (!project) return { ok: false, error: "invalid" };
  const ms = p.data.milestoneId ? project.milestones.find((m) => m.id === p.data.milestoneId) : undefined;
  if (p.data.milestoneId && !ms) return { ok: false, error: "invalid" };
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
      await notifyClient(project.id, `Invoice ${number}: ${money(amount)} MRU`, `A new invoice is ready for ${p.data.title}: ${money(amount)} MRU.`);
      refresh();
      return { ok: true, id: inv.id };
    } catch (e) {
      if ((e as { code?: string }).code !== "P2002") throw e;
    }
  }
  return { ok: false, error: "state" };
}
