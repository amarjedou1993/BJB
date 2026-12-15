"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { canSeeProject, getViewer, isTeam, type Viewer } from "@/lib/access";
import { db } from "@/lib/db";
import { notifyTeam } from "@/lib/notify";

type Result = { ok: true } | { ok: false; error: "auth" | "forbidden" | "invalid" | "state" };

async function viewerFor(projectId: string): Promise<Viewer | Result> {
  const v = await getViewer();
  if (!v) return { ok: false, error: "auth" };
  if (!(await canSeeProject(v, projectId))) return { ok: false, error: "forbidden" };
  return v;
}
const isResult = (x: Viewer | Result): x is Result => "ok" in x;

async function threadFor(threadId: string) {
  return db.thread.findUnique({ where: { id: threadId }, include: { milestone: true } });
}

/** Marks an inbox topic as read for the signed-in person. */
export async function markRead(threadId: string): Promise<Result> {
  const t = await threadFor(threadId);
  if (!t) return { ok: false, error: "invalid" };
  const v = await viewerFor(t.projectId);
  if (isResult(v)) return v;
  await db.threadRead.upsert({ where: { userId_threadId: { userId: v.id, threadId } }, create: { userId: v.id, threadId }, update: { readAt: new Date() } });
  return { ok: true };
}

const replySchema = z.object({ threadId: z.string().min(1), body: z.string().trim().min(1).max(5000), changes: z.boolean().optional() });

/** Replies in an inbox topic. With `changes`, it also asks for changes on the milestone under review. */
export async function reply(input: z.input<typeof replySchema>): Promise<Result> {
  const p = replySchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const t = await threadFor(p.data.threadId);
  if (!t) return { ok: false, error: "invalid" };
  const v = await viewerFor(t.projectId);
  if (isResult(v)) return v;
  await db.message.create({ data: { projectId: t.projectId, threadId: t.id, authorId: v.id, body: p.data.body } });
  if (p.data.changes && t.milestone && t.milestone.status === "in_review") {
    await db.milestone.update({ where: { id: t.milestone.id }, data: { status: "in_progress", changeNote: p.data.body } });
  }
  if (!isTeam(v)) {
    await notifyTeam(
      t.projectId,
      p.data.changes ? `Changes asked on ${t.milestone?.title ?? t.subject}` : `New reply from ${v.name}: ${t.subject}`,
      `${v.name} wrote:\n\n${p.data.body}`,
    );
  }
  refresh();
  return { ok: true };
}

/** Approves the milestone attached to an approval topic. */
export async function approve(threadId: string): Promise<Result> {
  const t = await threadFor(threadId);
  if (!t || t.kind !== "approve" || !t.milestone) return { ok: false, error: "invalid" };
  const v = await viewerFor(t.projectId);
  if (isResult(v)) return v;
  if (t.milestone.status !== "in_review") return { ok: false, error: "state" };
  await db.$transaction([
    db.milestone.update({ where: { id: t.milestone.id }, data: { status: "approved", approvedAt: new Date() } }),
    db.milestone.updateMany({
      where: { projectId: t.projectId, position: t.milestone.position + 1, status: "later" },
      data: { status: "in_progress" },
    }),
  ]);
  await notifyTeam(t.projectId, `${t.milestone.title} approved`, `${v.name} approved “${t.milestone.title}”.`);
  refresh();
  return { ok: true };
}

const receiptSchema = z.object({
  invoiceId: z.string().min(1),
  method: z.enum(["bankily", "masrvi", "sedad", "transfer"]),
  fileId: z.string().min(1),
});

/** Sends a payment receipt (a file already uploaded to the project) for an invoice. */
export async function sendReceipt(input: z.input<typeof receiptSchema>): Promise<Result> {
  const p = receiptSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const inv = await db.invoice.findUnique({ where: { id: p.data.invoiceId } });
  if (!inv) return { ok: false, error: "invalid" };
  const v = await viewerFor(inv.projectId);
  if (isResult(v)) return v;
  if (inv.status === "paid" || inv.status === "draft") return { ok: false, error: "state" };
  const f = await db.fileAsset.findUnique({ where: { id: p.data.fileId } });
  if (!f || f.projectId !== inv.projectId) return { ok: false, error: "invalid" };
  await db.$transaction([
    db.fileAsset.update({ where: { id: f.id }, data: { folder: "Contracts", note: `Receipt for ${inv.number}` } }),
    db.receipt.create({ data: { invoiceId: inv.id, method: p.data.method, storageKey: f.storageKey, fileName: f.name, uploadedBy: v.id } }),
    db.invoice.update({ where: { id: inv.id }, data: { status: "receipt_uploaded" } }),
  ]);
  await notifyTeam(inv.projectId, `Receipt for ${inv.number}`, `${v.name} sent a ${p.data.method} receipt for ${inv.number} (${inv.amountMru.toLocaleString("en-US")} MRU). Check it in the admin.`);
  refresh();
  return { ok: true };
}

const requestSchema = z.object({
  projectId: z.string().min(1),
  kind: z.enum(["feature", "change", "bug", "project"]),
  description: z.string().trim().min(10).max(5000),
  budgetMru: z.number().int().min(50_000).max(1_500_000),
  timing: z.enum(["asap", "month", "quarter", "none"]),
  fileIds: z.array(z.string()).max(20),
});

/** "New request": a new feature, a change, a bug or a new project. */
export async function submitRequest(input: z.input<typeof requestSchema>): Promise<Result> {
  const p = requestSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await viewerFor(p.data.projectId);
  if (isResult(v)) return v;
  const project = await db.project.findUniqueOrThrow({ where: { id: p.data.projectId } });
  await db.clientRequest.create({
    data: { ...p.data, clientId: project.clientId, userId: v.id },
  });
  await notifyTeam(
    p.data.projectId,
    `New ${p.data.kind} request from ${v.name}`,
    `${v.name} (${project.title}) asked for a ${p.data.kind}.\nBudget: ${p.data.budgetMru.toLocaleString("en-US")} MRU · When: ${p.data.timing}\n\n${p.data.description}`,
  );
  return { ok: true };
}

const reviewSchema = z.object({
  projectId: z.string().min(1),
  milestoneId: z.string().nullable(),
  stars: z.number().int().min(1).max(5),
  aspects: z.array(z.enum(["communication", "design", "on_time"])).max(3),
  text: z.string().trim().max(2000),
  publicOk: z.boolean(),
});

/** Saves (or updates) the client's review of the last finished milestone. */
export async function submitReview(input: z.input<typeof reviewSchema>): Promise<Result> {
  const p = reviewSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const v = await viewerFor(p.data.projectId);
  if (isResult(v)) return v;
  const existing = await db.review.findFirst({ where: { userId: v.id, projectId: p.data.projectId, milestoneId: p.data.milestoneId } });
  const data = { stars: p.data.stars, aspects: p.data.aspects, text: p.data.text, publicOk: p.data.publicOk, status: "pending" };
  if (existing) await db.review.update({ where: { id: existing.id }, data });
  else await db.review.create({ data: { ...data, projectId: p.data.projectId, milestoneId: p.data.milestoneId, userId: v.id } });
  await notifyTeam(p.data.projectId, `New ${p.data.stars}-star review from ${v.name}`, p.data.text || "(no text)");
  refresh();
  return { ok: true };
}

const threadStateSchema = z.object({ threadId: z.string().min(1), archived: z.boolean().optional(), flagged: z.boolean().optional() });

/** Archives (hides until something new arrives) or flags an inbox topic, for the signed-in person only. */
export async function setThread(input: z.input<typeof threadStateSchema>): Promise<Result> {
  const p = threadStateSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "invalid" };
  const t = await threadFor(p.data.threadId);
  if (!t) return { ok: false, error: "invalid" };
  const v = await viewerFor(t.projectId);
  if (isResult(v)) return v;
  const data = {
    ...(p.data.archived !== undefined ? { archivedAt: p.data.archived ? new Date() : null } : {}),
    ...(p.data.flagged !== undefined ? { flagged: p.data.flagged } : {}),
  };
  await db.threadRead.upsert({ where: { userId_threadId: { userId: v.id, threadId: t.id } }, create: { userId: v.id, threadId: t.id, ...data }, update: data });
  return { ok: true };
}
