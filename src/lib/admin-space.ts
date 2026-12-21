import "server-only";
import { MAX_SHOTS, SHOT_MAX, SHOT_TYPES, shotsOf } from "@/lib/shots";
import { studyOf } from "@/lib/study";
import { db } from "./db";
import { canSend } from "./outbox";
import { hasAi } from "./ai";
import type { Viewer } from "./access";
import { MAX_STORIES, STORY_ICONS, STORY_SWATCHES, STORY_VIDEO_MAX, STORY_VIDEO_TYPES } from "./story-look";

/**
 * Everything the studio (admin) board shows, read from the database for one team member.
 * Values stay raw here (numbers, ISO dates, ids); the board formats and translates them.
 */

const short = (name: string) => {
  const p = name.replace(/\(.*?\)/g, " ").trim().split(/\s+/);
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0];
};
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const iso = (d: Date | null | undefined) => (d ? d.toISOString() : null);
const fileUrl = (id: string, inline = false) => `/api/files/${id}${inline ? "?inline=1" : ""}`;
const DAY = 864e5;

type Reply = { by: string; at: string; t: string; via?: string };

/** A rough "fit" for a brief from the start form: how close it is to the work BJB does well. */
function fitOf(l: { field: number; kinds: number[]; langs: number[]; launchIn: number; email: string | null; idea: string }) {
  let f = 50;
  if ([0, 1, 2].includes(l.field)) f += 14; // logistics, health, education: our portfolio
  else if ([3, 4, 5].includes(l.field)) f += 8;
  if (l.kinds.some((k) => [1, 2, 5].includes(k))) f += 10; // apps, portals, dashboards
  if (l.kinds.includes(3)) f += 4; // AI assistants
  if (l.langs.includes(0)) f += 8; // Arabic first
  if (l.launchIn === 1 || l.launchIn === 2) f += 6; // a realistic date
  if (l.launchIn === 3) f -= 10; // just exploring
  if (l.idea.length > 120) f += 6; // a clear description
  if (l.email) f += 2;
  return Math.max(20, Math.min(98, f));
}

type Tr = { en: string; fr: string; ar: string };
export type SiteContent = { logos: Array<{ id: string; name: string; path: string; fill: string; file: boolean }>; stats: Array<{ v: string; l: Tr }> };

export type AdminSpaceData = Awaited<ReturnType<typeof loadAdminSpace>>;

export async function loadAdminSpace(viewer: Viewer) {
  const now = new Date();
  const [projects, invoices, leads, reviews, threads, requests, marks, team, showcases, logos, figures, published, stories, sent, jobs, apps] = await Promise.all([
    db.project.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        client: { include: { users: { where: { role: "client" }, orderBy: { createdAt: "asc" } } } },
        members: { include: { user: true }, orderBy: { position: "asc" } },
        milestones: { orderBy: { position: "asc" } },
        workstreams: true,
      },
    }),
    db.invoice.findMany({ orderBy: { issuedOn: "desc" }, include: { receipts: { orderBy: { createdAt: "desc" } }, threads: { select: { id: true, kind: true, createdAt: true } }, milestone: true } }),
    db.lead.findMany({ orderBy: { createdAt: "desc" } }),
    db.review.findMany({ orderBy: { createdAt: "desc" }, include: { user: true, milestone: true } }),
    db.thread.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        author: true,
        files: { orderBy: { createdAt: "asc" } },
        messages: { orderBy: { createdAt: "asc" }, include: { author: true } },
      },
    }),
    db.clientRequest.findMany({ orderBy: { createdAt: "desc" }, include: { user: true } }),
    db.inboxMark.findMany({ where: { userId: viewer.id } }),
    db.user.findMany({ where: { role: { in: ["team", "admin"] } }, orderBy: { createdAt: "asc" } }),
    db.showcase.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
    db.siteLogo.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
    db.siteStat.findMany({ orderBy: { position: "asc" } }),
    db.sitePublish.findUnique({ where: { id: 1 } }),
    db.story.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
    db.outbox.findMany({ where: { createdAt: { gte: new Date(Date.now() - 30 * 86_400_000) } }, orderBy: { createdAt: "desc" }, take: 500 }),
    db.jobPost.findMany({ orderBy: [{ position: "asc" }, { createdAt: "asc" }], include: { _count: { select: { apps: true } } } }),
    db.application.findMany({ where: { keepUntil: { gte: now } }, orderBy: { createdAt: "desc" }, take: 500 }),
  ]);
  // The Sent view's overview: messages per day over two weeks, and every status over 30 days
  // (counted in the database, so it stays right past the 500 rows the list shows).
  const [sentDays, sentStatus] = await Promise.all([
    db.$queryRaw<Array<{ d: string; channel: string; n: number }>>`
      select to_char(date_trunc('day', "createdAt"), 'YYYY-MM-DD') as d, channel, count(*)::int as n
      from "Outbox" where "createdAt" >= date_trunc('day', now()) - interval '13 days' group by 1, 2`,
    db.outbox.groupBy({ by: ["status", "channel"], where: { createdAt: { gte: new Date(Date.now() - 30 * 86_400_000) } }, _count: { _all: true } }),
  ]);

  const pById = new Map(projects.map((p) => [p.id, p]));
  const clientOf = (projectId: string) => pById.get(projectId)?.client.name ?? "";
  const titleOf = (projectId: string) => pById.get(projectId)?.title ?? "";
  // receipts and other files are FileAssets: find the file behind a receipt to show it
  const receiptKeys = invoices.flatMap((i) => i.receipts.map((r) => r.storageKey)).filter(Boolean);
  const receiptFiles = receiptKeys.length ? await db.fileAsset.findMany({ where: { storageKey: { in: receiptKeys } }, select: { id: true, storageKey: true, mime: true } }) : [];
  const fileByKey = new Map(receiptFiles.map((f) => [f.storageKey, f]));

  // ---------------------------------------------------------------- invoices
  const inv = invoices.map((i) => {
    const r = i.receipts[0];
    const late = (i.status === "sent" || i.status === "rejected") && i.dueOn.getTime() < now.getTime();
    const st = i.status === "paid" ? "paid" : i.status === "receipt_uploaded" ? "receipt" : i.status === "draft" ? "draft" : late ? "late" : i.status === "rejected" ? "rejected" : "due";
    const reminder = i.threads.filter((t) => t.kind === "invoice" && t.createdAt.getTime() > i.dueOn.getTime()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];
    const p = pById.get(i.projectId);
    const payer = p?.client.users[0];
    const rf = r ? fileByKey.get(r.storageKey) : undefined;
    return {
      id: i.id, number: i.number, projectId: i.projectId, client: clientOf(i.projectId), project: titleOf(i.projectId), title: i.title, amount: i.amountMru,
      issuedOn: iso(i.issuedOn)!, dueOn: iso(i.dueOn)!, paidOn: iso(i.paidOn), st, paidPart: i.status === "paid" ? 0 : i.paidMru, method: r?.method ?? (i.status === "paid" ? "transfer" : ""),
      payer: payer ? short(payer.name) : "", payerFull: payer?.name ?? "",
      milestone: i.milestone?.title ?? "",
      receipt: r ? { id: r.id, method: r.method, status: r.status, note: r.note, amount: r.amountMru, at: iso(r.createdAt)!, name: r.fileName ?? "", url: rf ? fileUrl(rf.id, true) : "", img: !!rf && /^image\//.test(rf.mime), dl: rf ? fileUrl(rf.id) : "" } : null,
      rejectedBefore: i.receipts.filter((x) => x.status === "rejected").length,
      remindedAt: iso(reminder?.createdAt),
      threadIds: i.threads.map((t) => t.id),
    };
  });

  // ---------------------------------------------------------------- projects
  const prj = projects.map((p) => {
    const ms = p.milestones;
    const done = ms.filter((m) => m.status === "approved").length;
    const pct = p.workstreams.length ? Math.round(sum(p.workstreams.map((w) => w.progress)) / p.workstreams.length) : ms.length ? Math.round((done / ms.length) * 100) : 0;
    const lateInv = inv.some((i) => i.projectId === p.id && i.st === "late");
    const lateMs = ms.some((m) => m.status !== "approved" && m.dueOn && m.dueOn.getTime() < now.getTime() - DAY);
    const waiting = ms.some((m) => m.status === "in_review");
    const health = lateInv || lateMs ? "risk" : waiting ? "wait" : "ok";
    const next = ms.find((m) => m.status !== "approved");
    return {
      id: p.id, title: p.title, client: p.client.name, clientId: p.clientId, field: p.client.field ?? "", status: p.status, pct, health,
      due: iso(p.launchOn ?? next?.dueOn ?? null), lead: p.members[0] ? p.members[0].user.avatar : 0, leadName: p.members[0] ? short(p.members[0].user.name) : "",
      contract: p.contractMru ?? 0,
      milestones: ms.map((m) => ({ id: m.id, title: m.title, status: m.status, amount: m.amountMru ?? 0, billed: inv.some((i) => i.projectId === p.id && i.milestone === m.title) })),
      people: p.client.users.map((u) => short(u.name)),
      active: p.status !== "done" && p.status !== "paused",
    };
  });

  // ---------------------------------------------------------------- leads
  const lds = leads.map((l) => ({
    id: l.id, ref: l.ref, status: l.status, name: l.name, business: l.business, field: l.field, kinds: l.kinds, langs: l.langs, launchIn: l.launchIn,
    phone: l.phone, email: l.email ?? "", replyIn: l.replyIn, reach: l.reach, idea: l.idea, at: iso(l.createdAt)!, fit: fitOf(l),
    value: l.valueMru ?? 0, source: l.source, title: l.title ?? "", stageAt: iso(l.stageAt)!, clientId: l.clientId ?? "",
    replies: (Array.isArray(l.replies) ? (l.replies as Reply[]) : []).map((r) => ({ by: r.by, at: r.at, t: r.t, via: r.via ?? "" })),
    similar: (() => {
      const fieldKey = ["logistics", "health", "education", "retail", "energy", "public", ""][l.field];
      const match = fieldKey ? prj.find((p) => p.field.toLowerCase().startsWith(fieldKey)) : undefined;
      return match ? { client: match.client, title: match.title } : null;
    })(),
  }));

  // ---------------------------------------------------------------- reviews
  const rvs = reviews.map((r) => {
    const paid = inv.filter((i) => i.projectId === r.projectId && i.st !== "draft").every((i) => i.st === "paid");
    return {
      id: r.id, projectId: r.projectId, project: titleOf(r.projectId), client: clientOf(r.projectId), name: short(r.user.name), a: r.user.avatar, role: r.user.title ?? "",
      stars: r.stars, aspects: r.aspects, text: r.text, publicOk: r.publicOk, status: r.status, at: iso(r.createdAt)!, milestone: r.milestone?.title ?? "", paid,
      done: r.milestone?.status === "approved",
    };
  });

  // ---------------------------------------------------------------- threads (client conversations)
  const isClient = (u: { role: string } | null | undefined) => !!u && u.role !== "team" && u.role !== "admin";
  const ths = threads
    .filter((t) => t.messages.some((m) => isClient(m.author)) || isClient(t.author))
    .map((t) => {
      const last = t.messages[t.messages.length - 1];
      const lastAt = last ? last.createdAt : t.createdAt;
      const fromClient = last ? isClient(last.author) : isClient(t.author);
      const lastClient = [...t.messages].reverse().find((m) => isClient(m.author));
      return {
        id: t.id, projectId: t.projectId, project: titleOf(t.projectId), client: clientOf(t.projectId), kind: t.kind, subject: t.subject, body: t.body,
        author: t.author ? short(t.author.name) : "BJB AI", authorA: t.author ? t.author.avatar : -1, at: iso(t.createdAt)!, lastAt: iso(lastAt)!,
        from: lastClient ? short(lastClient.author.name) : t.author ? short(t.author.name) : "", fromA: lastClient ? lastClient.author.avatar : 0,
        prev: lastClient ? lastClient.body : t.body,
        needsReply: fromClient,
        invoiceId: t.invoiceId,
        msgs: t.messages.map((m) => ({ by: short(m.author.name), a: m.author.avatar, team: !isClient(m.author), mine: m.authorId === viewer.id, t: m.body, at: iso(m.createdAt)! })),
        files: t.files.map((f) => ({ id: f.id, name: f.name, url: f.url ?? fileUrl(f.id), img: /^image\//.test(f.mime) ? fileUrl(f.id, true) : "" })),
      };
    });

  // ---------------------------------------------------------------- client requests
  const rqs = requests.map((r) => ({
    id: r.id, projectId: r.projectId ?? "", project: r.projectId ? titleOf(r.projectId) : "", client: r.projectId ? clientOf(r.projectId) : "",
    by: short(r.user.name), a: r.user.avatar, kind: r.kind, description: r.description, budget: r.budgetMru, timing: r.timing, status: r.status, at: iso(r.createdAt)!,
  }));

  // ---------------------------------------------------------------- numbers for "Today"
  const year = now.getUTCFullYear();
  // the last 12 months, oldest first: the last one is this month
  const inMonth = (iso: string, y: number, m: number) => { const d = new Date(iso); return d.getUTCFullYear() === y && d.getUTCMonth() === m; };
  const months = Array.from({ length: 12 }, (_, k) => {
    const first = new Date(Date.UTC(year, now.getUTCMonth() - 11 + k, 1));
    const y = first.getUTCFullYear(), m = first.getUTCMonth();
    return {
      y, m,
      inv: sum(inv.filter((i) => i.st !== "draft" && inMonth(i.issuedOn, y, m)).map((i) => i.amount)),
      paid: sum(inv.filter((i) => i.paidOn && inMonth(i.paidOn, y, m)).map((i) => i.amount)),
    };
  });
  const weekly = (dates: string[], n = 8) =>
    Array.from({ length: n }, (_, k) => {
      const end = now.getTime() - (n - 1 - k) * 7 * DAY;
      return dates.filter((d) => { const t = new Date(d).getTime(); return t <= end && t > end - 7 * DAY; }).length;
    });
  const since = (d: string, days: number) => now.getTime() - new Date(d).getTime() < days * DAY;
  const leads30 = lds.filter((l) => since(l.at, 30));
  const langs = { ar: leads30.filter((l) => l.replyIn === "ar").length, fr: leads30.filter((l) => l.replyIn === "fr").length, en: leads30.filter((l) => l.replyIn === "en").length };

  const stage = { contacted: 1, call_booked: 2, plan_sent: 3, won: 4, lost: 1, new: 0 } as const;
  const funnel = { all: lds.length, contacted: lds.filter((l) => stage[l.status] >= 1).length, calls: lds.filter((l) => stage[l.status] >= 2).length, won: lds.filter((l) => l.status === "won").length };

  // team load: the work streams and projects each person carries now
  const load = team.map((u) => {
    const proj = projects.filter((p) => p.status !== "done" && p.members.some((m) => m.userId === u.id));
    const streams = projects.flatMap((p) => p.workstreams).filter((w) => w.ownerId === u.id && (w.state === "active" || w.state === "review")).length;
    return { id: u.id, name: short(u.name), a: u.avatar, projects: proj.length, streams };
  }).filter((u) => u.projects > 0 || u.streams > 0);

  // what happened lately, newest first
  const feed = [
    ...inv.filter((i) => i.receipt).map((i) => ({ k: "receipt", who: i.payer, what: i.number, at: i.receipt!.at })),
    ...inv.filter((i) => i.paidOn).map((i) => ({ k: "paid", who: i.client, what: i.number, at: i.paidOn! })),
    ...rvs.map((r) => ({ k: "review", who: r.name, what: r.project, at: r.at })),
    ...lds.map((l) => ({ k: "lead", who: l.name, what: l.business, at: l.at })),
    ...ths.filter((t) => t.needsReply).map((t) => ({ k: "msg", who: t.from, what: t.subject, at: t.lastAt })),
    ...rqs.map((r) => ({ k: "request", who: r.by, what: r.project, at: r.at })),
    ...projects.flatMap((p) => p.milestones.filter((m) => m.approvedAt).map((m) => ({ k: "approved", who: p.client.name, what: m.title, at: iso(m.approvedAt)! }))),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);

  return {
    now: now.toISOString(),
    ai: hasAi(),
    me: { id: viewer.id, name: short(viewer.name), first: viewer.name.replace(/\(.*?\)/g, " ").trim().split(" ")[0], a: viewer.avatar, title: viewer.title ?? "" },
    team: team.map((u) => ({ id: u.id, name: short(u.name), a: u.avatar })),
    projects: prj,
    invoices: inv,
    leads: lds,
    reviews: rvs,
    threads: ths,
    requests: rqs,
    showcases: showcases.map((x) => ({ id: x.id, client: x.client, category: x.category, swatch: x.swatch, art: x.art, title: x.title as Tr, outcome: x.outcome as Tr, published: x.published, slug: x.slug ?? "", study: studyOf(x.study), shots: shotsOf(x.shots).map((sh, n) => ({ src: `/api/site/showcase/${x.id}/shot/${n}?k=${sh.key.slice(-8)}`, kind: sh.kind, w: sh.w, h: sh.h })), position: x.position, updatedAt: iso(x.updatedAt)! })),
    stories: stories.map((x) => ({
      id: x.id, name: x.name, company: x.company, avatar: x.avatar, swatch: x.swatch, icon: x.icon,
      role: x.role as Tr, quote: x.quote as Tr, statLabel: x.statLabel as Tr, statValue: x.statValue as Tr,
      metrics: (x.metrics as Array<{ v: Tr; l: Tr }>) ?? [], published: x.published, position: x.position,
      video: x.videoKey ? { name: x.videoName ?? "", secs: x.videoSecs ?? 0 } : null, updatedAt: iso(x.updatedAt)!,
    })),
    sent: sent.map((m) => ({
      id: m.id, channel: m.channel, to: m.to, subject: m.subject ?? "", body: m.body, kind: m.kind ?? "", status: m.status,
      attempts: m.attempts, error: m.error ?? "", at: iso(m.createdAt)!, statusAt: iso(m.statusAt), nextTryAt: iso(m.nextTryAt),
      sentAt: iso(m.sentAt), providerId: m.providerId ?? "", link: m.link ?? "", locale: m.locale,
    })),
    sentStats: {
      days: sentDays.map((x) => ({ d: x.d, channel: x.channel, n: Number(x.n) })),
      status: sentStatus.map((x) => ({ status: x.status, channel: x.channel, n: x._count._all })),
    },
    sending: { email: canSend("email"), whatsapp: canSend("whatsapp") },
    jobs: jobs.map((j) => ({
      id: j.id, slug: j.slug, status: j.status, kind: j.kind, place: j.place, team: j.team,
      title: j.title as Tr, summary: j.summary as Tr, tasks: j.tasks as Tr, needs: j.needs as Tr,
      position: j.position, apps: j._count.apps, openedAt: iso(j.openedAt), closedAt: iso(j.closedAt), updatedAt: iso(j.updatedAt)!,
    })),
    apps: apps.map((a) => ({
      id: a.id, ref: a.ref, jobId: a.jobId ?? "", name: a.name, email: a.email, phone: a.phone ?? "", link: a.link ?? "",
      message: a.message, locale: a.locale, cv: a.cvKey ? { name: a.cvName ?? "cv.pdf", size: a.cvSize ?? 0 } : null,
      stage: a.stage, stageAt: iso(a.stageAt)!, at: iso(a.createdAt)!, keepUntil: iso(a.keepUntil)!,
      notes: (Array.isArray(a.notes) ? a.notes : []) as Array<{ by: string; at: string; t: string }>,
      replies: (Array.isArray(a.replies) ? a.replies : []) as Array<{ by: string; at: string; kind: string; t?: string }>,
    })),
    shotLook: { max: MAX_SHOTS, types: SHOT_TYPES, maxBytes: SHOT_MAX },
    storyLook: { swatches: STORY_SWATCHES, icons: STORY_ICONS, max: MAX_STORIES, videoTypes: STORY_VIDEO_TYPES, videoMax: STORY_VIDEO_MAX },
    site: {
      logos: logos.map((l) => ({ id: l.id, name: l.name, path: l.path, fill: l.fill, file: !!l.storageKey, shown: l.shown, position: l.position })),
      stats: figures.map((x) => ({ v: x.value, l: x.label as Tr })),
      published: published ? (published.content as unknown as SiteContent) : null,
      publishedAt: iso(published?.publishedAt ?? null),
      by: published?.by ?? "",
    },
    marks: Object.fromEntries(marks.map((m) => [m.key, { r: iso(m.readAt), ar: iso(m.archivedAt), f: m.flagged }])),
    stats: {
      months,
      leadsWeekly: weekly(lds.map((l) => l.at)),
      leads30: leads30.length,
      leadsPrev30: lds.filter((l) => since(l.at, 60) && !since(l.at, 30)).length,
      langs,
      funnel,
      load,
      feed,
    },
  };
}
