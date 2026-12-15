import "server-only";
import { db } from "./db";
import type { Viewer } from "./access";
import QRCode from "qrcode";

/**
 * Everything the client space board shows, read from the database for one signed-in client
 * and one of their projects. Labels that mix words and data (dates, "due 20 Dec") are written
 * here in the viewer's language; fixed words are translated by the board itself.
 */

type Lang = "en" | "fr" | "ar";
const LOCALE: Record<Lang, string> = { en: "en-GB", fr: "fr-FR", ar: "ar-MA" };
const TZ = "Africa/Nouakchott";

const W: Record<Lang, Record<string, string>> = {
  en: {
    today: "Today", morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening",
    phase: "Phase {n} of {t}", launch: "Launch {d}", people: "{n} people on it", person: "1 person on it",
    project: "Project {n} of {t}", due: "{a} MRU due {d}", dueOn: "Due {d}", doneOn: "Done {d}", sentOn: "Sent {d}",
    approvedOn: "Approved {d}", approvedToday: "Approved today", inReview: "Your review", done: "Done", inProgress: "In progress",
    planned: "Planned", starts: "Starts {d}", paid: "Paid", receiptSent: "Receipt sent", notBilled: "Not billed yet",
    rejected: "Receipt not accepted", checking: "Checking", dueSt: "Due", build: "Build {v}", weekly: "Weekly summary",
    design: "Design", needsApproval: "Needs your approval", approved: "Approved", you: "You", to: "you", online: "Online",
    busy: "In a call", away: "Away", onlineNow: "are online now", onlineOne: "is online now", nobody: "The team",
    nobodyTail: "replies within one working day", allTrack: "Everything else is on track.", none: "Nothing yet",
    reviewTag: "Milestone done: {m}", projectReview: "Your project with BJB", payTitle: "Pay {n}", fromYou: "From you",
    waitApprove: "Approve {m}", waitPay: "Pay {n}", waitFrom: "From {w}, {d}", waitDue: "{a} MRU, due {d}",
    approvedLine: "Approved", receiptLine: "Receipt sent, being checked", daysLeft: "days to go", liveOn: "Live on staging",
    week: "Week {n}", sample: "",
    apH: "Your approval moves the project forward", apS: "Once you approve, the team starts the next step. If something is off, ask for changes and {w} will reply today.",
    apBtn: "Approve {m}", apDoneH: "You approved {m}.", apDoneS: "{w} has been told, and the next step starts now.",
    rcpt: "Receipt received.", rcptS: "{w} will confirm the payment within one working day, and the invoice will show as paid.",
    rcptRej: "The receipt was not accepted: {why} Please upload a new one.", payWho: "{w} confirms within one working day.",
    paidOn: "Paid on {d}. The receipt is saved in Files under Contracts.", checkingLine: "Receipt received. {w} will confirm the payment within one working day.",
    dueNote: "{n} · due {d}", nothingDue: "Nothing due", reqSent: "{w} will reply with a scope and quote within one working day.",
    fbThanksPublic: "BJB will check it and may feature it on the website. You can withdraw it at any time.", fbThanksPrivate: "Your review stays private to the BJB team.",
    hiddenName: "Hidden name", onlyBjb: "Shown only to BJB", fbFoot: "Only the BJB team sees it until they publish it.",
    aiH: "About {w} weeks of work for {p} people, inside your budget.", aiHover: "About {w} weeks of work for {p} people. It may need a bigger budget.",
    aiS: "A rough first estimate from your description. {w} will check it before you get a quote.", files1: "1 file attached", filesN: "{n} files attached",
    healthOk: "On track", healthRisk: "At risk", healthWait: "Waiting on you",
  },
  fr: {
    today: "Aujourd’hui", morning: "Bonjour", afternoon: "Bon après-midi", evening: "Bonsoir",
    phase: "Phase {n} sur {t}", launch: "Lancement le {d}", people: "{n} personnes dessus", person: "1 personne dessus",
    project: "Projet {n} sur {t}", due: "{a} MRU à payer le {d}", dueOn: "Échéance {d}", doneOn: "Terminé le {d}", sentOn: "Envoyé le {d}",
    approvedOn: "Validé le {d}", approvedToday: "Validé aujourd’hui", inReview: "À valider", done: "Terminé", inProgress: "En cours",
    planned: "Prévu", starts: "Début le {d}", paid: "Payée", receiptSent: "Reçu envoyé", notBilled: "Pas encore facturé",
    rejected: "Reçu refusé", checking: "Vérification", dueSt: "À payer", build: "Version {v}", weekly: "Résumé de la semaine",
    design: "Design", needsApproval: "À valider", approved: "Validé", you: "Vous", to: "vous", online: "En ligne",
    busy: "En appel", away: "Absent", onlineNow: "sont en ligne", onlineOne: "est en ligne", nobody: "L’équipe",
    nobodyTail: "répond sous un jour ouvré", allTrack: "Tout le reste avance comme prévu.", none: "Rien pour l’instant",
    reviewTag: "Étape terminée : {m}", projectReview: "Votre projet avec BJB", payTitle: "Payer {n}", fromYou: "De vous",
    waitApprove: "Valider {m}", waitPay: "Payer {n}", waitFrom: "De {w}, {d}", waitDue: "{a} MRU, échéance {d}",
    approvedLine: "Validé", receiptLine: "Reçu envoyé, en vérification", daysLeft: "jours restants", liveOn: "En ligne en test",
    week: "Semaine {n}", sample: "",
    apH: "Votre validation fait avancer le projet", apS: "Dès que vous validez, l’équipe lance l’étape suivante. Si quelque chose ne va pas, demandez des changements : {w} vous répond aujourd’hui.",
    apBtn: "Valider {m}", apDoneH: "Vous avez validé {m}.", apDoneS: "{w} est prévenu, et l’étape suivante commence.",
    rcpt: "Reçu bien reçu.", rcptS: "{w} confirme le paiement sous un jour ouvré, puis la facture passe en payée.",
    rcptRej: "Le reçu n’a pas été accepté : {why} Merci d’en envoyer un nouveau.", payWho: "{w} confirme sous un jour ouvré.",
    paidOn: "Payée le {d}. Le reçu est rangé dans Fichiers, dossier Contrats.", checkingLine: "Reçu bien reçu. {w} confirme le paiement sous un jour ouvré.",
    dueNote: "{n} · échéance {d}", nothingDue: "Rien à payer", reqSent: "{w} vous répond avec un périmètre et un devis sous un jour ouvré.",
    fbThanksPublic: "BJB la relit et pourra la publier sur le site. Vous pouvez la retirer à tout moment.", fbThanksPrivate: "Votre avis reste privé, visible seulement par l’équipe BJB.",
    hiddenName: "Nom masqué", onlyBjb: "Visible seulement par BJB", fbFoot: "Seule l’équipe BJB la voit tant qu’elle n’est pas publiée.",
    aiH: "Environ {w} semaines de travail pour {p} personnes, dans votre budget.", aiHover: "Environ {w} semaines de travail pour {p} personnes. Il faudra peut-être un budget plus grand.",
    aiS: "Une première estimation à partir de votre description. {w} la vérifie avant de vous envoyer un devis.", files1: "1 fichier joint", filesN: "{n} fichiers joints",
    healthOk: "Dans les temps", healthRisk: "À surveiller", healthWait: "En attente de vous",
  },
  ar: {
    today: "اليوم", morning: "صباح الخير", afternoon: "مساء الخير", evening: "مساء الخير",
    phase: "المرحلة {n} من {t}", launch: "الإطلاق {d}", people: "{n} أشخاص يعملون عليه", person: "شخص واحد يعمل عليه",
    project: "المشروع {n} من {t}", due: "{a} أوقية مستحقة {d}", dueOn: "الاستحقاق {d}", doneOn: "اكتمل {d}", sentOn: "أُرسل {d}",
    approvedOn: "تمت الموافقة {d}", approvedToday: "تمت الموافقة اليوم", inReview: "بانتظار مراجعتك", done: "مكتمل", inProgress: "قيد التنفيذ",
    planned: "مخطط", starts: "يبدأ {d}", paid: "مدفوعة", receiptSent: "تم إرسال الإيصال", notBilled: "لم تُفوتر بعد",
    rejected: "لم يُقبل الإيصال", checking: "قيد التحقق", dueSt: "مستحقة", build: "إصدار {v}", weekly: "ملخص الأسبوع",
    design: "تصميم", needsApproval: "بانتظار موافقتك", approved: "تمت الموافقة", you: "أنت", to: "أنت", online: "متصل",
    busy: "في مكالمة", away: "غير متصل", onlineNow: "متصلون الآن", onlineOne: "متصل الآن", nobody: "الفريق",
    nobodyTail: "يرد خلال يوم عمل", allTrack: "كل شيء آخر يسير كما هو مخطط.", none: "لا شيء بعد",
    reviewTag: "اكتملت المرحلة: {m}", projectReview: "مشروعك مع BJB", payTitle: "ادفع {n}", fromYou: "منك",
    waitApprove: "الموافقة على {m}", waitPay: "دفع {n}", waitFrom: "من {w}، {d}", waitDue: "{a} أوقية، الاستحقاق {d}",
    approvedLine: "تمت الموافقة", receiptLine: "تم إرسال الإيصال، قيد التحقق", daysLeft: "يومًا متبقيًا", liveOn: "متاح للتجربة",
    week: "الأسبوع {n}", sample: "",
    apH: "موافقتك تنقل المشروع إلى الخطوة التالية", apS: "بمجرد موافقتك يبدأ الفريق الخطوة التالية. إن لم يكن شيء على ما يرام فاطلب تعديلات وسيرد {w} اليوم.",
    apBtn: "الموافقة على {m}", apDoneH: "وافقت على {m}.", apDoneS: "تم إبلاغ {w}، وتبدأ الخطوة التالية الآن.",
    rcpt: "تم استلام الإيصال.", rcptS: "سيؤكد {w} الدفع خلال يوم عمل، وستظهر الفاتورة مدفوعة.",
    rcptRej: "لم يُقبل الإيصال: {why} يرجى رفع إيصال جديد.", payWho: "يؤكد {w} خلال يوم عمل.",
    paidOn: "دُفعت في {d}. الإيصال محفوظ في الملفات ضمن العقود.", checkingLine: "تم استلام الإيصال. سيؤكد {w} الدفع خلال يوم عمل.",
    dueNote: "{n} · الاستحقاق {d}", nothingDue: "لا شيء مستحق", reqSent: "سيرد {w} بنطاق العمل وعرض السعر خلال يوم عمل.",
    fbThanksPublic: "ستراجعه BJB وقد تنشره على موقعها. يمكنك سحبه في أي وقت.", fbThanksPrivate: "يبقى تقييمك خاصًا بفريق BJB.",
    hiddenName: "اسم مخفي", onlyBjb: "يظهر لفريق BJB فقط", fbFoot: "لا يراه إلا فريق BJB حتى ينشره.",
    aiH: "نحو {w} أسابيع عمل لـ{p} أشخاص، ضمن ميزانيتك.", aiHover: "نحو {w} أسابيع عمل لـ{p} أشخاص. قد يحتاج ميزانية أكبر.",
    aiS: "تقدير أولي من وصفك. سيراجعه {w} قبل أن يصلك عرض السعر.", files1: "ملف واحد مرفق", filesN: "{n} ملفات مرفقة",
    healthOk: "في الموعد", healthRisk: "يحتاج متابعة", healthWait: "بانتظارك",
  },
};

const fill = (s: string, o: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(o[k] ?? ""));
const money = (n: number) => n.toLocaleString("en-US");
const first = (name: string) => name.split(" ")[0];
const short = (name: string) => {
  const p = name.trim().split(/\s+/);
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0];
};

function fmt(lang: Lang) {
  const loc = LOCALE[lang];
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, { timeZone: TZ, ...o });
  const dayKey = (d: Date) => f({ year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const now = new Date();
  return {
    time: (d: Date) => f({ hour: "2-digit", minute: "2-digit", hour12: false }).format(d),
    dm: (d: Date) => f({ day: "numeric", month: "short" }).format(d),
    dM: (d: Date) => f({ day: "numeric", month: "long" }).format(d),
    full: (d: Date) => f({ weekday: "long", day: "numeric", month: "long" }).format(d),
    /** 09:12 today, "Fri" this week, "3 Nov" before */
    list: (d: Date) => {
      if (dayKey(d) === dayKey(now)) return f({ hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
      if (now.getTime() - d.getTime() < 6 * 864e5) return f({ weekday: "short" }).format(d);
      return f({ day: "numeric", month: "short" }).format(d);
    },
    /** "Today, 09:12", "Friday, 15:02", "3 November, 16:10" */
    long: (d: Date) => {
      const t = f({ hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
      if (dayKey(d) === dayKey(now)) return `${W[lang].today}, ${t}`;
      if (now.getTime() - d.getTime() < 6 * 864e5) return `${f({ weekday: "long" }).format(d)}, ${t}`;
      return `${f({ day: "numeric", month: "long" }).format(d)}, ${t}`;
    },
    isToday: (d: Date) => dayKey(d) === dayKey(now),
    hour: Number(f({ hour: "numeric", hour12: false }).format(now)),
  };
}

const extOf = (name: string) => (name.includes(".") ? name.split(".").pop()!.toUpperCase().slice(0, 5) : "FILE");
const sizeOf = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)} MB` : n >= 1e3 ? `${Math.round(n / 1e3)} KB` : `${n} B`);
const fileUrl = (id: string, inline = false) => `/api/files/${id}${inline ? "?inline=1" : ""}`;

async function qrPath(url: string) {
  const qr = QRCode.create(url, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) d += `M${x} ${y}h1v1h-1z`;
  return { d, view: `0 0 ${n} ${n}` };
}

export type ClientSpaceData = Awaited<ReturnType<typeof loadClientSpace>>;

/** Loads the client space for this viewer. Returns null when they have no project yet. */
export async function loadClientSpace(viewer: Viewer, lang: Lang, projectId?: string) {
  const w = W[lang];
  const F = fmt(lang);
  const where = viewer.role === "client" ? { clientId: viewer.clientId ?? "__none__" } : {};
  const projects = await db.project.findMany({ where, orderBy: { createdAt: "asc" }, select: { id: true, title: true } });
  const me = {
    name: short(viewer.name),
    first: first(viewer.name),
    a: viewer.avatar,
    sub: "",
    email: viewer.email,
  };
  const client = viewer.clientId ? await db.client.findUnique({ where: { id: viewer.clientId } }) : null;
  me.sub = client?.name ?? "BJB";
  if (!projects.length) return { empty: true as const, me, lang };

  const pIdx = Math.max(0, projects.findIndex((p) => p.id === projectId));
  const pid = projects[pIdx].id;
  const p = await db.project.findUniqueOrThrow({
    where: { id: pid },
    include: {
      client: true,
      members: { include: { user: true }, orderBy: { position: "asc" } },
      milestones: { orderBy: { position: "asc" }, include: { invoices: { include: { lines: { orderBy: { position: "asc" } }, receipts: { orderBy: { createdAt: "desc" } } } }, reviews: true } },
      workstreams: { orderBy: { position: "asc" } },
      invoices: { orderBy: { issuedOn: "desc" }, include: { lines: { orderBy: { position: "asc" } }, receipts: { orderBy: { createdAt: "desc" } } } },
      files: { orderBy: { createdAt: "desc" } },
      threads: {
        orderBy: { createdAt: "desc" },
        include: {
          author: true,
          files: { orderBy: { createdAt: "asc" } },
          messages: { orderBy: { createdAt: "asc" }, include: { author: true } },
          reads: { where: { userId: viewer.id } },
        },
      },
      reviews: { where: { userId: viewer.id }, orderBy: { updatedAt: "desc" } },
    },
  });

  const users = new Map<string, { name: string; avatar: number; title: string | null; role: string }>();
  for (const m of p.members) users.set(m.userId, { name: m.user.name, avatar: m.user.avatar, title: m.role, role: m.user.role });
  const uploaderIds = [...new Set(p.files.map((f) => f.uploadedBy).filter(Boolean) as string[])].filter((id) => !users.has(id));
  if (uploaderIds.length) {
    for (const u of await db.user.findMany({ where: { id: { in: uploaderIds } } })) users.set(u.id, { name: u.name, avatar: u.avatar, title: u.title, role: u.role });
  }
  const who = (id: string | null | undefined) => (id === viewer.id ? w.you : id && users.get(id) ? short(users.get(id)!.name) : "BJB");
  const lead = p.members[0]?.user ? first(p.members[0].user.name) : "BJB";
  const finance = p.members.find((m) => /financ|compta|مال/i.test(m.role))?.user;
  const financeName = finance ? first(finance.name) : lead;

  // invoices
  const invState = (i: (typeof p.invoices)[number]) => {
    if (i.status === "paid") return "paid";
    if (i.status === "receipt_uploaded") return "checking";
    if (i.status === "rejected") return "rejected";
    return "due";
  };
  const visibleInv = p.invoices.filter((i) => i.status !== "draft");
  const invoices = visibleInv.map((i) => {
    const st = invState(i);
    const rej = i.receipts.find((r) => r.status === "rejected");
    return {
      id: i.id,
      no: i.number,
      what: i.title || i.number,
      date: F.dm(i.issuedOn),
      due: F.dm(i.dueOn),
      paidOn: i.paidOn ? F.dm(i.paidOn) : F.dm(i.dueOn),
      amt: money(i.amountMru),
      amount: i.amountMru,
      st,
      stL: st === "paid" ? w.paid : st === "checking" ? w.checking : st === "rejected" ? w.rejected : w.dueSt,
      lines: i.lines.length ? i.lines.map((l) => ({ t: l.title, d: l.detail ?? "", a: money(l.amountMru) })) : [{ t: i.title || i.number, d: "", a: money(i.amountMru) }],
      rejWhy: st === "rejected" ? rej?.note ?? "" : "",
      payTitle: fill(w.payTitle, { n: i.number }),
      doneText:
        st === "paid" ? fill(w.paidOn, { d: F.dm(i.paidOn ?? i.dueOn) }) : st === "checking" ? fill(w.checkingLine, { w: financeName }) : "",
      rcptLine: st === "rejected" ? fill(w.rcptRej, { why: rej?.note ?? "" }) : "",
      chip: st === "due" || st === "rejected" ? fill(w.due, { a: money(i.amountMru), d: F.dm(i.dueOn) }) : st === "checking" ? w.receiptSent : w.paid,
    };
  });
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  const billed = sum(visibleInv.map((i) => i.amountMru));
  const paid = sum(visibleInv.filter((i) => i.status === "paid").map((i) => i.amountMru));
  const dueNow = visibleInv.filter((i) => i.status !== "paid");
  const due = sum(dueNow.map((i) => i.amountMru));
  const contract = p.contractMru ?? Math.max(billed, sum(p.milestones.map((m) => m.amountMru ?? 0)));
  const rest = Math.max(0, contract - billed);
  const pc = (n: number) => (contract ? `${Math.round((n / contract) * 100)}%` : "0%");
  const firstDue = [...dueNow].sort((a, b) => +a.dueOn - +b.dueOn)[0];

  // milestones
  const msState = (m: (typeof p.milestones)[number]) =>
    m.status === "approved" ? "done" : m.status === "in_review" ? "review" : m.status === "in_progress" ? "active" : "planned";
  const ms = p.milestones.map((m) => {
    const st = msState(m);
    const inv = m.invoices.find((i) => i.status !== "draft");
    const is = inv ? invState(inv) : null;
    return {
      id: m.id,
      name: m.title,
      st,
      state: st === "done" ? w.done : st === "review" ? w.inReview : st === "active" ? w.inProgress : w.planned,
      date:
        st === "done"
          ? m.approvedAt && F.isToday(m.approvedAt) ? w.approvedToday : fill(w.doneOn, { d: F.dm(m.approvedAt ?? m.dueOn ?? new Date()) })
          : st === "review" ? fill(w.sentOn, { d: F.dm(m.sentAt ?? new Date()) }) : m.dueOn ? fill(w.dueOn, { d: F.dM(m.dueOn) }) : "",
      amt: money(m.amountMru ?? inv?.amountMru ?? 0),
      pay: !inv ? w.notBilled : is === "paid" ? w.paid : is === "checking" ? w.receiptSent : fill(w.dueOn, { d: F.dm(inv.dueOn) }),
      payK: !inv ? "none" : is,
    };
  });
  const nDone = ms.filter((m) => m.st === "done").length;
  const cur = ms.findIndex((m) => m.st !== "done");
  const phaseIdx = cur < 0 ? ms.length : cur + 1;
  const phases = ms.map((m) => ({
    t: m.name,
    s: m.st === "done" ? w.done : m.st === "review" ? w.inReview : m.st === "active" ? w.inProgress : p.milestones.find((x) => x.id === m.id)?.dueOn ? F.dm(p.milestones.find((x) => x.id === m.id)!.dueOn!) : "",
    cls: m.st === "done" ? "done" : m.st === "review" || m.st === "active" ? "now" : "",
  }));

  // progress
  const ws = p.workstreams;
  const pct = ws.length
    ? Math.round(sum(ws.map((x) => x.progress)) / ws.length)
    : ms.length ? Math.round((nDone / ms.length) * 100) : 0;

  // next milestone
  const nextM = p.milestones.find((m) => m.status !== "approved");
  const prevM = nextM ? [...p.milestones].reverse().find((m) => m.position < nextM.position) : undefined;
  let nm = null as null | { t: string; days: string; date: string; pct: string; from: string; to: string };
  if (nextM?.dueOn) {
    const start = prevM?.approvedAt ?? prevM?.dueOn ?? p.startedAt ?? p.createdAt;
    const total = Math.max(1, +nextM.dueOn - +start);
    const done = Math.min(1, Math.max(0, (Date.now() - +start) / total));
    nm = {
      t: nextM.title,
      days: String(Math.max(0, Math.ceil((+nextM.dueOn - Date.now()) / 864e5))),
      date: F.dM(nextM.dueOn),
      pct: `${Math.round(done * 100)}%`,
      from: prevM?.title ?? "",
      to: nextM.title,
    };
  }

  // gantt
  let gantt: { n: string; a: number; x: string; w: string; p: number; st: string; label: string }[] = [];
  let axis: { t: string; on: boolean }[] = [];
  let todayPos = "0";
  if (ws.length) {
    const t0 = Math.min(...ws.map((x) => +x.startOn));
    const t1 = Math.max(...ws.map((x) => +x.endOn));
    const span = Math.max(1, t1 - t0);
    gantt = ws.map((x) => ({
      n: x.title,
      a: x.ownerId ? users.get(x.ownerId)?.avatar ?? 0 : 0,
      x: `${(((+x.startOn - t0) / span) * 100).toFixed(1)}%`,
      w: `${Math.max(4, ((+x.endOn - +x.startOn) / span) * 100).toFixed(1)}%`,
      p: x.state === "done" ? 100 : x.progress,
      st: x.state,
      label:
        x.state === "done" ? w.done : x.state === "review" ? w.inReview : x.state === "planned" ? (+x.startOn > Date.now() ? fill(w.starts, { d: F.dm(x.startOn) }) : w.planned) : `${x.progress}%`,
    }));
    const now = (Date.now() - t0) / span;
    todayPos = Math.min(1, Math.max(0, now)).toFixed(3);
    axis = Array.from({ length: 8 }, (_, i) => {
      const d = new Date(t0 + (span * i) / 7);
      return { t: F.dm(d), on: Math.abs(i / 7 - now) < 1 / 14 };
    });
  }

  // team
  const team = p.members.map((m) => ({
    id: m.userId,
    n: short(m.user.name),
    r: m.role,
    a: m.user.avatar,
    presence: m.presence,
    st: m.status ?? (m.presence === "online" ? w.online : m.presence === "busy" ? w.busy : w.away),
  }));
  const onlineNames = team.filter((t) => t.presence === "online").map((t) => first(t.n));
  const onl =
    onlineNames.length === 0
      ? { names: w.nobody, tail: w.nobodyTail }
      : { names: onlineNames.slice(0, 2).join(lang === "ar" ? " و" : lang === "fr" ? " et " : " and "), tail: onlineNames.length === 1 ? w.onlineOne : w.onlineNow };

  // files
  const files = p.files.map((f) => {
    const img = f.mime.startsWith("image/");
    return {
      id: f.id,
      n: f.name,
      folder: f.folder,
      by: who(f.uploadedBy),
      a: f.uploadedBy ? users.get(f.uploadedBy)?.avatar ?? viewer.avatar : 0,
      d: F.list(f.createdAt),
      s: f.url ? "Link" : sizeOf(f.size),
      ext: f.url ? "LINK" : extOf(f.name),
      mime: f.mime,
      img,
      url: f.url ?? fileUrl(f.id),
      view: f.url ?? fileUrl(f.id, true),
      note: f.note ?? "",
      isNew: Date.now() - +f.createdAt < 2 * 864e5,
      mine: f.uploadedBy === viewer.id,
    };
  });

  // threads
  const threads = await Promise.all(
    p.threads.map(async (t) => {
      const mile = t.milestoneId ? p.milestones.find((m) => m.id === t.milestoneId) : undefined;
      const inv = t.invoiceId ? invoices.find((i) => i.id === t.invoiceId) : undefined;
      const needs = (t.kind === "approve" && mile?.status === "in_review") || (t.kind === "invoice" && !!inv && (inv.st === "due" || inv.st === "rejected"));
      const paras = t.body.split(/\n\s*\n/);
      const author = t.author;
      const meta = (t.meta ?? {}) as Record<string, unknown>;
      let chip: { k: string; t: string } | null = null;
      if (t.kind === "approve") chip = mile?.status === "approved" ? { k: "ok", t: w.approved } : { k: "approve", t: w.needsApproval };
      else if (t.kind === "invoice" && inv) chip = { k: inv.st === "paid" || inv.st === "checking" ? "ok" : "due", t: inv.chip };
      else if (t.kind === "build") chip = { k: "build", t: fill(w.build, { v: String(meta.version ?? "") }) };
      else if (t.kind === "design") chip = { k: "design", t: w.design };
      else if (t.kind === "summary") chip = { k: "summary", t: w.weekly };
      const atts = t.files.map((f) => ({
        id: f.id,
        n: f.name,
        s: f.note || (f.url ? "Link" : sizeOf(f.size)),
        ext: f.url ? "LINK" : extOf(f.name),
        img: f.mime.startsWith("image/"),
        url: f.url ?? fileUrl(f.id),
        view: f.url ?? fileUrl(f.id, true),
        link: !!f.url,
      }));
      let build = null as null | { ver: string; when: string; url: string; qr: string; qrView: string; changes: string[]; stats: { v: string; l: string }[] };
      if (t.kind === "build") {
        const url = String(meta.url ?? "");
        const q = url ? await qrPath(url) : { d: "", view: "0 0 1 1" };
        build = {
          ver: String(meta.version ?? ""),
          when: F.long(t.createdAt),
          url,
          qr: q.d,
          qrView: q.view,
          changes: Array.isArray(meta.changes) ? (meta.changes as string[]) : [],
          stats: Array.isArray(meta.stats) ? (meta.stats as { v: string; l: string }[]) : [],
        };
      }
      return {
        id: t.id,
        kind: t.kind,
        from: author ? short(author.name) : "BJB AI",
        role: author ? users.get(author.id)?.title ?? author.title ?? "BJB" : w.weekly,
        a: author ? author.avatar : -1,
        time: F.list(t.createdAt),
        day: F.long(t.createdAt),
        to: t.toLine ?? w.to,
        subj: t.subject,
        prev: paras[0].slice(0, 160),
        p1: paras[0],
        p2: paras.slice(1).join("\n\n"),
        sign: t.sign ?? (author ? first(author.name) : ""),
        flag: t.flagged && needs,
        read: t.reads.length > 0,
        myFlag: t.reads[0]?.flagged ?? false,
        archived: (() => {
          const at = t.reads[0]?.archivedAt;
          if (!at) return false;
          const last = t.messages.length ? t.messages[t.messages.length - 1].createdAt : t.createdAt;
          return +at >= +last;
        })(),
        needs,
        chip,
        atts,
        meta,
        build,
        milestone: mile ? { id: mile.id, title: mile.title, status: mile.status, lead } : null,
        invoiceId: inv?.id ?? null,
        replies: t.messages.map((m) => ({ id: m.id, who: m.authorId === viewer.id ? w.you : short(m.author.name), a: m.author.avatar, time: F.list(m.createdAt), t: m.body, mine: m.authorId === viewer.id })),
      };
    }),
  );

  const inbox = threads.filter((t) => !t.archived);

  // waiting on you
  const waits = [
    ...threads
      .filter((t) => t.kind === "approve" && t.milestone)
      .slice(0, 3)
      .map((t) => ({
        k: "approve",
        tid: t.id,
        t: fill(w.waitApprove, { m: t.milestone!.title }),
        s: t.needs ? fill(w.waitFrom, { w: first(t.from), d: t.day }) : w.approvedLine,
        done: !t.needs,
      })),
    ...invoices
      .filter((i) => i.st !== "paid")
      .map((i) => ({
        k: "pay",
        tid: threads.find((t) => t.invoiceId === i.id)?.id ?? "",
        iid: i.id,
        t: fill(w.waitPay, { n: i.no }),
        s: i.st === "checking" ? w.receiptLine : fill(w.waitDue, { a: i.amt, d: i.due }),
        done: i.st === "checking",
      })),
  ];

  // chart (tasks closed per week)
  const weeks = Array.isArray(p.doneByWeek) ? (p.doneByWeek as { w: string; n: number }[]) : [];
  const series = (k: "w4" | "w12" | "all") => {
    const xs = k === "w4" ? weeks.slice(-4) : k === "w12" ? weeks.slice(-12) : weeks;
    const v = xs.length > 1 ? xs.map((x) => x.n) : [0, 0];
    const step = Math.max(1, Math.ceil(xs.length / 6));
    const l = xs.filter((_, i) => i % step === 0).map((x) => F.dm(new Date(x.w)));
    return { v, l: l.length ? l : [""] };
  };

  // review
  const lastDone = [...p.milestones].reverse().find((m) => m.status === "approved");
  const myReview = p.reviews.find((r) => (lastDone ? r.milestoneId === lastDone.id : !r.milestoneId));

  // health
  const late = p.milestones.some((m) => m.status !== "approved" && m.dueOn && +m.dueOn < Date.now());
  const waitingOnYou = threads.some((t) => t.needs);
  const health = late ? { t: w.healthRisk, k: "risk" } : waitingOnYou ? { t: w.healthWait, k: "wait" } : { t: w.healthOk, k: "ok" };

  const heroImg = files.find((f) => f.img && f.folder === "Designs") ?? files.find((f) => f.img);
  const lastBuild = threads.find((t) => t.kind === "build");
  const greetW = F.hour < 12 ? w.morning : F.hour < 18 ? w.afternoon : w.evening;

  return {
    empty: false as const,
    lang,
    me,
    projects: projects.map((x, i) => ({ id: x.id, t: x.title, on: i === pIdx })),
    P: {
      id: p.id,
      client: p.client.name,
      title: p.title,
      subtitle: p.subtitle ?? "",
      phaseLine: ms.length ? `${fill(w.phase, { n: Math.min(phaseIdx, ms.length), t: ms.length })} · ${ms[Math.min(phaseIdx, ms.length) - 1]?.name ?? ""}` : "",
      metaLine: [p.client.name, p.launchOn ? fill(w.launch, { d: F.dM(p.launchOn) }) : "", team.length === 1 ? w.person : team.length ? fill(w.people, { n: team.length }) : ""].filter(Boolean).join(" · "),
      projLine: `${p.client.name} · ${fill(w.project, { n: pIdx + 1, t: projects.length })}`,
      pct,
      dash: ((pct / 100) * 132).toFixed(1),
      waitFoot: [w.allTrack, p.nextNote ?? ""].filter(Boolean).join(" "),
      health,
      goals: Array.isArray(p.goals) ? (p.goals as { t: string; s: string }[]) : [],
      hero: heroImg ? { view: heroImg.view, chip: lastBuild?.build ? fill(w.build, { v: lastBuild.build.ver }) : heroImg.n } : null,
    },
    greet: `${greetW}, ${me.first}.`,
    today: F.full(new Date()),
    onl,
    team,
    threads: inbox,
    waits,
    ms,
    phases,
    nm,
    bud: {
      contract: money(contract),
      billed: money(billed),
      paid: money(paid),
      due: money(due),
      rest: money(rest),
      dueL: firstDue ? fill(w.dueOn, { d: F.dm(firstDue.dueOn) }) : w.nothingDue,
      wPaid: pc(paid),
      wDue: pc(due),
      wRest: pc(rest),
      dueAmt: money(due),
      dueNote: firstDue ? fill(w.dueNote, { n: firstDue.number, d: F.dM(firstDue.dueOn) }) : w.nothingDue,
    },
    gantt,
    axis,
    todayPos,
    files,
    invoices,
    chart: { w4: series("w4"), w12: series("w12"), all: series("all") },
    pay: {
      who: fill(w.payWho, { w: financeName }),
      rcpt: w.rcpt,
      rcptS: fill(w.rcptS, { w: financeName }),
      bankily: process.env.PAY_BANKILY ?? "[CODE]",
      masrvi: process.env.PAY_MASRVI ?? "[NUMBER]",
      iban: process.env.PAY_IBAN ?? "[IBAN]",
    },
    ap: {
      lead,
      h: w.apH,
      s: fill(w.apS, { w: lead }),
    },
    apL: { btn: w.apBtn, doneH: w.apDoneH, doneS: fill(w.apDoneS, { w: lead }) },
    fb: {
      milestoneId: lastDone?.id ?? null,
      tag: lastDone ? fill(w.reviewTag, { m: lastDone.title }) : w.projectReview,
      review: myReview ? { stars: myReview.stars, aspects: myReview.aspects, text: myReview.text, publicOk: myReview.publicOk } : null,
      name: viewer.name,
      role: client?.name ?? "",
      hiddenName: w.hiddenName,
      onlyBjb: w.onlyBjb,
      thanksPublic: w.fbThanksPublic,
      thanksPrivate: w.fbThanksPrivate,
      foot: w.fbFoot,
    },
    req: { sent: fill(w.reqSent, { w: lead }), aiH: w.aiH, aiHover: w.aiHover, aiS: fill(w.aiS, { w: lead }), files1: w.files1, filesN: w.filesN },
  };
}
