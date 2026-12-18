/**
 * Local sample data: `pnpm db:seed`.
 *
 * Makes:
 *  - a team admin who signs in with a password and a 6-digit authenticator code
 *  - the BJB team on the sample project (they do not sign in)
 *  - a client user who signs in with an email link (read it at /dev/outbox), with a full
 *    sample project: milestones, timeline, inbox topics, files (in .storage/) and invoices
 *  - a second client with its own small project, to check clients never see each other's work
 *
 * The admin's authenticator secret and backup codes are written to .local/team-2fa.txt
 * (git ignores it). Running the seed again keeps what already exists; `SEED_RESET=1` rebuilds the
 * two sample projects from scratch (what clients did in them is lost).
 */
import { sampleStudy, slugify } from "../src/lib/study";
import "dotenv/config";
import { copyFileSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { twoFactor } from "better-auth/plugins/two-factor";
import { PrismaClient } from "../src/generated/prisma/client";

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL ?? "admin@bjb.local";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "bjb-admin-2026";
const CLIENT_EMAIL = process.env.SEED_CLIENT_EMAIL ?? "client@bjb.local";
const CLIENT2_EMAIL = process.env.SEED_CLIENT2_EMAIL ?? "client2@bjb.local";
/** Used only by the end-to-end tests, which rebuild its project on every run. */
const E2E_EMAIL = "e2e@bjb.local";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

// Same secret and tables as the app, but sign-up is open here so the seed can make accounts.
const seedAuth = betterAuth({
  appName: "BJB",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true, minPasswordLength: 10 },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "client", input: false },
      locale: { type: "string", defaultValue: "fr", input: false },
    },
  },
  plugins: [twoFactor({ issuer: "BJB", skipVerificationOnEnable: true })],
});

async function seedAdmin() {
  const existing = await db.user.findUnique({ where: { email: ADMIN_EMAIL } });
  if (existing) {
    console.log(`• Admin ${ADMIN_EMAIL} already exists (2FA details are in .local/team-2fa.txt).`);
    return existing;
  }
  const res = await seedAuth.api.signUpEmail({
    body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: "Amar (BJB)" },
    asResponse: true,
  });
  if (!res.ok) throw new Error(`Could not create admin: ${res.status} ${await res.text()}`);
  const cookie = res.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
  const tf = await seedAuth.api.enableTwoFactor({
    body: { password: ADMIN_PASSWORD },
    headers: new Headers({ cookie }),
  });
  if (tf.method !== "totp") throw new Error("Expected an authenticator (TOTP) setup");
  const user = await db.user.update({
    where: { email: ADMIN_EMAIL },
    data: { role: "admin", emailVerified: true, twoFactorEnabled: true },
  });
  await db.session.deleteMany({ where: { userId: user.id } });

  const secret = new URL(tf.totpURI).searchParams.get("secret");
  const note = [
    "BJB local team sign-in (keep private, for this computer only)",
    "",
    `Page:       ${process.env.BETTER_AUTH_URL ?? "http://localhost:3000"}/fr/sign-in/team`,
    `Email:      ${ADMIN_EMAIL}`,
    `Password:   ${ADMIN_PASSWORD}`,
    "",
    "Add this key to an authenticator app (Google Authenticator, 1Password, Authy...):",
    `Secret:     ${secret}`,
    `URI:        ${tf.totpURI}`,
    "",
    "Backup codes (each works once):",
    ...tf.backupCodes.map((c) => `  ${c}`),
    "",
  ].join("\n");
  mkdirSync(".local", { recursive: true });
  writeFileSync(".local/team-2fa.txt", note, { mode: 0o600 });
  console.log(`• Admin ${ADMIN_EMAIL} created with 2FA.\n\n${note}`);
  return user;
}

const STORAGE = path.resolve(process.env.STORAGE_DIR ?? ".storage");
const ASSETS = path.resolve("prisma/seed-assets");
const MIME: Record<string, string> = { png: "image/png", pdf: "application/pdf", yaml: "text/yaml", csv: "text/csv" };

/** Copies a sample file into local storage the way an upload would, and returns its row data. */
function stored(projectId: string, asset: string, name: string, body?: string) {
  const key = `${projectId}/${crypto.randomUUID()}-${name.replace(/[^\p{L}\p{N}._ -]+/gu, "_")}`;
  const full = path.join(STORAGE, key);
  mkdirSync(path.dirname(full), { recursive: true });
  if (body !== undefined) writeFileSync(full, body);
  else copyFileSync(path.join(ASSETS, asset), full);
  const ext = name.split(".").pop()!.toLowerCase();
  return { projectId, name, size: statSync(full).size, mime: MIME[ext] ?? "application/octet-stream", storageKey: key };
}

const TEAM = [
  { email: "moussa@bjb.local", name: "Moussa Kane", title: "Product lead", avatar: 4, presence: "online", status: null },
  { email: "aicha@bjb.local", name: "Aïcha Bâ", title: "UI/UX designer", avatar: 3, presence: "online", status: null },
  { email: "yahya@bjb.local", name: "Yahya Sall", title: "Full-stack engineer", avatar: 0, presence: "away", status: "Back at 14:00" },
  { email: "salma@bjb.local", name: "Salma Hamady", title: "Project manager", avatar: 5, presence: "busy", status: "In a call" },
  { email: "mariem@bjb.local", name: "Mariem Diallo", title: "Finance", avatar: 6, presence: "away", status: null },
];

async function seedTeam() {
  const out: Record<string, string> = {};
  for (const t of TEAM) {
    const u = await db.user.upsert({
      where: { email: t.email },
      update: { name: t.name, title: t.title, avatar: t.avatar },
      create: { id: crypto.randomUUID(), email: t.email, name: t.name, title: t.title, avatar: t.avatar, role: "team", emailVerified: true },
    });
    out[t.email.split("@")[0]] = u.id;
  }
  return out;
}

async function clientUser(email: string, name: string, clientId: string, avatar: number) {
  return db.user.upsert({
    where: { email },
    update: { name, clientId, avatar, role: "client" },
    create: { id: crypto.randomUUID(), name, email, emailVerified: true, role: "client", locale: "fr", clientId, avatar },
  });
}

/** Removes an older, smaller sample project so the full one can take its place. */
async function clearOldSample(clientId: string) {
  const old = await db.project.findMany({ where: { clientId }, include: { _count: { select: { threads: true } } } });
  if (!old.length) return true;
  if (process.env.SEED_RESET !== "1" && old.some((p) => p._count.threads > 0)) return false;
  await dropProjects(clientId);
  return true;
}

/** Deletes a client's projects and their stored files. */
async function dropProjects(clientId: string) {
  const ps = await db.project.findMany({ where: { clientId }, select: { id: true } });
  await db.project.deleteMany({ where: { clientId } });
  for (const p of ps) rmSync(path.join(STORAGE, p.id), { recursive: true, force: true });
}

/** The full sample project. The end-to-end tests get their own copy (SEED_E2E=1 rebuilds it). */
async function seedSample(team: Record<string, string>, o: { company: string; email: string; person: string; reset?: boolean; series?: string }) {
  let client = await db.client.findFirst({ where: { name: o.company } });
  if (!client) client = await db.client.create({ data: { name: o.company, field: "logistics" } });
  const user = await clientUser(o.email, o.person, client.id, 1);
  console.log(`• Client user ${o.email} (${o.person}) signs in with an email link.`);
  if (o.reset) await dropProjects(client.id);
  if (!(await clearOldSample(client.id))) {
    console.log(`• ${o.company} sample project already exists.`);
    return;
  }
  const now = Date.now();
  const day = (n: number, h = 10, m = 0) => { const d = new Date(now + n * 86_400_000); d.setUTCHours(h, m, 0, 0); return d; };
  const ago = (hours: number) => new Date(now - hours * 3_600_000);
  const weeks = [4, 8, 10, 12, 11, 15, 14, 18, 17, 22, 20, 24, 26, 25].map((n, i, a) => ({ w: day(-7 * (a.length - 1 - i)).toISOString().slice(0, 10), n }));

  const p = await db.project.create({
    data: {
      clientId: client.id,
      title: "Driver dispatch app",
      status: "design",
      startedAt: day(-56),
      launchOn: day(50),
      contractMru: 900_000,
      nextNote: "Next demo Friday at 11:00.",
      goals: [
        { t: "Deliveries 20% faster", s: "Within 3 months of launch" },
        { t: "Every stop confirmed with a photo", s: "No more lost parcels" },
        { t: "Arabic and French from day one", s: "For drivers, shops and dispatchers" },
      ],
      doneByWeek: weeks,
      members: {
        create: TEAM.map((t, i) => ({ userId: team[t.email.split("@")[0]], role: t.title, presence: t.presence, status: t.status, position: i })),
      },
      workstreams: {
        create: [
          { position: 1, title: "Discovery", startOn: day(-56), endOn: day(-42), progress: 100, state: "done", ownerId: team.yahya },
          { position: 2, title: "UX and flows", startOn: day(-46), endOn: day(-28), progress: 100, state: "done", ownerId: team.aicha },
          { position: 3, title: "Key screens", startOn: day(-30), endOn: day(2), progress: 90, state: "review", ownerId: team.aicha },
          { position: 4, title: "Driver app", startOn: day(-20), endOn: day(36), progress: 50, state: "active", ownerId: team.yahya },
          { position: 5, title: "Dispatch web board", startOn: day(-15), endOn: day(34), progress: 42, state: "active", ownerId: team.yahya },
          { position: 6, title: "AI matching", startOn: day(6), endOn: day(30), progress: 0, state: "planned", ownerId: team.salma },
          { position: 7, title: "Beta and launch", startOn: day(30), endOn: day(50), progress: 0, state: "planned", ownerId: team.moussa },
        ],
      },
    },
  });

  const ms = [];
  for (const m of [
    { position: 1, title: "Discovery", status: "approved", startOn: day(-56), dueOn: day(-49), approvedAt: day(-49), amountMru: 90_000 },
    { position: 2, title: "UX and flows", status: "approved", startOn: day(-46), dueOn: day(-29), approvedAt: day(-29), amountMru: 135_000 },
    { position: 3, title: "Key screens v3", status: "in_review", startOn: day(-30), dueOn: day(2), sentAt: ago(3), amountMru: 135_000 },
    { position: 4, title: "Beta release", status: "later", startOn: day(3), dueOn: day(36), amountMru: 270_000 },
    { position: 5, title: "Launch", status: "later", startOn: day(36), dueOn: day(50), amountMru: 90_000 },
  ] as const) ms.push(await db.milestone.create({ data: { ...m, projectId: p.id } }));

  const inv = async (number: string, title: string, amountMru: number, issued: number, due: number, status: "paid" | "sent", milestoneId: string | null, lines: [string, string, number][]) =>
    db.invoice.create({
      data: {
        projectId: p.id, number: number.replace("INV", o.series ?? "INV"), title, amountMru, issuedOn: day(issued), dueOn: day(due), status, milestoneId,
        paidOn: status === "paid" ? day(due) : null,
        lines: { create: lines.map(([t, d, a], i) => ({ position: i, title: t, detail: d, amountMru: a })) },
      },
    });
  await inv("INV-0040", "Deposit", 180_000, -56, -55, "paid", null, [["Project deposit", "20% of the 900,000 MRU contract", 180_000]]);
  await inv("INV-0041", "Milestone 1 · Discovery", 90_000, -49, -47, "paid", ms[0].id, [["Discovery workshops", "2 days with your team", 50_000], ["Technical plan", "Architecture and estimate", 40_000]]);
  await inv("INV-0042", "Milestone 2 · UX and flows", 135_000, -29, -27, "paid", ms[1].id, [["Driver and dispatcher research", "12 interviews and 2 ride-alongs", 60_000], ["Flows and wireframes", "38 screens", 75_000]]);
  const i43 = await inv("INV-0043", "Milestone 3 · Key screens", 135_000, -8, 5, "sent", ms[2].id, [["Key screens design", "14 screens in Arabic, French and English", 95_000], ["Clickable prototype", "Tested with 5 of your drivers", 40_000]]);

  const thread = (data: Parameters<typeof db.thread.create>[0]["data"]) => db.thread.create({ data: { ...data, projectId: p.id } as never });
  const tApprove = await thread({
    kind: "approve", authorId: team.moussa, createdAt: ago(3), toLine: "you, Aïcha B. and Yahya S.", flagged: true, milestoneId: ms[2].id,
    subject: "Key screens v3 are ready for your review",
    body: "Hi Aminata, the 14 key screens for the driver app are ready. We kept your drivers’ feedback in mind: the map now keeps the next stop on screen while they zoom, and every stop card has a call button so the shop’s number stays private.\n\nTap through the prototype on your phone if you can. It works best in Arabic, the way most of your drivers will use it.",
    sign: "Moussa", meta: { title: "Key screens v3 · 14 screens", badge: "Prototype ready" },
  } as never);
  const tAi = await thread({
    kind: "summary", authorId: null, createdAt: ago(4), toLine: "you",
    subject: "Your week: 6% closer to the Beta release",
    body: "Here is what moved on the driver dispatch app this week, written from the project board, the builds and your messages with the team.\n\nReply to this message to ask a question about the project. Moussa sees every question you ask here.",
    sign: "BJB AI, for the Fleetline team",
    meta: {
      delta: "+6%",
      rows: [
        { k: "done", t: "Key screens v3 shared for your review", s: "Aïcha and Moussa finished all 14 screens, two days early." },
        { k: "watch", t: "One date to watch", s: "AI matching starts in 6 days, with one day of slack before the Beta." },
        { k: "next", t: "Your approval unlocks the Beta build", s: "If you approve the key screens by Friday, the Beta stays on time." },
      ],
    },
  } as never);
  const tInv = await thread({
    kind: "invoice", authorId: team.mariem, createdAt: day(-4, 15, 2), toLine: "you", invoiceId: i43.id,
    subject: "Invoice INV-0043 for milestone 3",
    body: "Hi Aminata, the invoice for milestone 3, Key screens, is ready. You can pay by Bankily, Masrvi, Sedad or bank transfer, then upload the receipt here.\n\nOnce you upload the receipt, I will confirm the payment within one working day. Thank you!",
    sign: "Mariem",
  } as never);
  const tBuild = await thread({
    kind: "build", authorId: team.yahya, createdAt: day(-5, 18, 40), toLine: "you and the build team",
    subject: "Staging 0.9.4 is live with the map fix",
    body: "Hi Aminata, version 0.9.4 is on staging. It fixes the map issue your drivers found last week and makes the app much faster on 4G.\n\nIf something looks wrong, tap Report a bug and record your screen. It comes straight to me with the phone model and the app version.",
    sign: "Yahya",
    meta: {
      version: "0.9.4", url: "https://staging.example.com/fleetline",
      changes: ["The next stop stays on screen while drivers zoom the map", "Stop cards have a call button, numbers stay private", "The app opens in 0.9 s on a 4G phone", "Arabic street names on every pin"],
      stats: [{ v: "0.9 s", l: "to open on 4G" }, { v: "99.8%", l: "sessions without a crash" }, { v: "212", l: "tests passed" }],
    },
  } as never);
  const tPins = await thread({
    kind: "design", authorId: team.aicha, createdAt: day(-6, 11, 26), toLine: "you and Moussa K.",
    subject: "Arabic labels on the map pins",
    body: "Hi Aminata, as promised, the map pins now show street names in Arabic first, with French below in a lighter weight. Drivers told us they read the Arabic name first, so it is the bigger one.\n\nThere is a night version too, for the evening shift. I will add it to the next prototype.",
    sign: "Aïcha",
    meta: {
      label: "Arabic first, French below · Tevragh Zeina",
      pins: [
        { ar: "شارع الاستقلال", fr: "Av. de l’Indépendance", x: "27%", y: "38%" },
        { ar: "سوق العاصمة", fr: "Marché Capitale", x: "62%", y: "30%" },
        { ar: "متجر عالي", fr: "Boutique Ely", x: "44%", y: "74%" },
        { ar: "صيدلية النور", fr: "Pharmacie Nour", x: "82%", y: "68%" },
      ],
    },
  } as never);
  const tNote = await thread({
    kind: "note", authorId: team.salma, createdAt: day(-42, 16, 10), toLine: "the whole team",
    subject: "Kickoff notes and the goals we agreed on",
    body: "Thank you all for a great kickoff. The notes are attached, with every decision we made and who owns what.\n\nWe will check these three goals at every demo, so we always know if the project is on track.",
    sign: "Salma", meta: { pages: 4 },
  } as never);

  await db.message.createMany({
    data: [
      { projectId: p.id, threadId: tApprove.id, authorId: team.aicha, body: "The Arabic labels on the map pins are in. Tap any pin in the prototype to see them.", createdAt: day(-2, 16, 2) },
      { projectId: p.id, threadId: tApprove.id, authorId: user.id, body: "This looks great. Can drivers also see the shop’s phone number on the stop card?", createdAt: day(-2, 16, 40) },
      { projectId: p.id, threadId: tApprove.id, authorId: team.moussa, body: "Yes. We will add a call button on each stop card, so the number itself stays private.", createdAt: day(-2, 17, 5) },
    ],
  });
  await db.threadRead.createMany({ data: [tBuild, tPins, tNote].map((t) => ({ userId: user.id, threadId: t.id })) });

  const files: Parameters<typeof db.fileAsset.create>[0]["data"][] = [
    { ...stored(p.id, "driver-map.png", "Driver map.png"), folder: "Designs", uploadedBy: team.aicha, threadId: tApprove.id, note: "The map keeps the next stop on screen.", createdAt: ago(3.003) },
    { ...stored(p.id, "stop-card.png", "Stop card.png"), folder: "Designs", uploadedBy: team.aicha, threadId: tApprove.id, note: "Call button, number stays private.", createdAt: ago(3.002) },
    { ...stored(p.id, "arabic-orders.png", "Arabic orders.png"), folder: "Designs", uploadedBy: team.aicha, threadId: tApprove.id, note: "The Arabic version of the orders list.", createdAt: ago(3.001) },
    { projectId: p.id, name: "Key screens v3.fig", size: 0, mime: "text/uri-list", storageKey: "", url: "https://www.figma.com/", folder: "Designs", uploadedBy: team.aicha, threadId: tApprove.id, note: "14 screens · Figma", createdAt: ago(3) },
    { ...stored(p.id, "invoice-0043.pdf", "INV-0043.pdf"), folder: "Contracts", uploadedBy: team.mariem, threadId: tInv.id, createdAt: day(-4, 15, 2) },
    { ...stored(p.id, "staging-094.png", "Staging 0.9.4.png"), folder: "Builds", uploadedBy: team.yahya, threadId: tBuild.id, note: "Install it with the QR code in Yahya’s message.", createdAt: day(-5, 18, 40) },
    { ...stored(p.id, "map-pins.png", "Map pins.png"), folder: "Designs", uploadedBy: team.aicha, threadId: tPins.id, note: "Day version. The night version comes next.", createdAt: day(-6, 11, 26) },
    { ...stored(p.id, "", "API spec.yaml", "openapi: 3.1.0\ninfo:\n  title: Fleetline dispatch (sample)\n  version: 0.9.4\npaths: {}\n"), folder: "Builds", uploadedBy: team.yahya, note: "For your IT team, if they want to connect the dispatch board.", createdAt: day(-6) },
    { ...stored(p.id, "", "Test plan.csv", "Test,Who,Status\nConfirm a delivery with a photo,Drivers,Planned\nCall a shop from the stop card,Drivers,Planned\n"), folder: "Builds", uploadedBy: team.salma, note: "The tests drivers will run in the Beta.", createdAt: day(-14) },
    { ...stored(p.id, "kickoff-notes.pdf", "Kickoff notes.pdf"), folder: "Requirements", uploadedBy: team.salma, threadId: tNote.id, createdAt: day(-42, 16, 10) },
    { ...stored(p.id, "brief-v2.pdf", "Brief v2.pdf"), folder: "Requirements", uploadedBy: user.id, note: "The brief we started from.", createdAt: day(-43) },
    { ...stored(p.id, "signed-contract.pdf", "Signed contract.pdf"), folder: "Contracts", uploadedBy: team.mariem, note: "Signed by both sides.", createdAt: day(-56) },
  ];
  for (const f of files) await db.fileAsset.create({ data: f as never });
  void tAi;
  console.log(`• Project "${p.title}" for ${o.company}: 5 team members, 6 inbox topics, ${files.length} files, 4 invoices.`);
}

/** A second client, so tests can check that one client never sees another's work. */
async function seedSahel(team: Record<string, string>) {
  let client = await db.client.findFirst({ where: { name: "Sahel Pharma" } });
  if (!client) client = await db.client.create({ data: { name: "Sahel Pharma", field: "health" } });
  await clientUser(CLIENT2_EMAIL, "Khadija Ely", client.id, 3);
  if (!(await clearOldSample(client.id))) return;
  const p = await db.project.create({
    data: {
      clientId: client.id, title: "Pharmacy stock app", status: "discovery", startedAt: new Date(),
      members: { create: [{ userId: team.salma, role: "Project manager", presence: "online", position: 0 }] },
    },
  });
  await db.thread.create({ data: { projectId: p.id, kind: "message", authorId: team.salma, subject: "Welcome to your project space", body: "Hello Khadija, this is where we will share the plan." } });
  await db.fileAsset.create({ data: { ...stored(p.id, "price-list.pdf", "Price list.pdf"), folder: "Requirements", uploadedBy: team.salma } });
  console.log(`• Second client ${CLIENT2_EMAIL} (Sahel Pharma) with its own project.`);
}

/**
 * What the studio inbox and the admin need to look alive locally: briefs from the start form,
 * a receipt to check, a late invoice, a review waiting and a client request. Safe to run again.
 */
async function seedStudio(team: Record<string, string>) {
  const now = Date.now();
  const ago = (hours: number) => new Date(now - hours * 3_600_000);
  const inDays = (n: number) => { const d = new Date(now + n * 86_400_000); d.setUTCHours(12, 0, 0, 0); return d; };
  const leads = [
    { ref: "BJB-2612-901", status: "new" as const, name: "Salem Brahim", business: "Coopérative maraîchère de Rosso", field: 6, kinds: [1, 5], langs: [0, 3], launchIn: 1, phone: "22334455", email: null, replyIn: "ar", reach: 0, locale: "ar", createdAt: ago(2),
      idea: "We are 140 farmers around Rosso. We want buyers in Nouakchott to see what is ready this week, order from us and pay on delivery. Many members use older Android phones and read Arabic best." },
    { ref: "BJB-2612-902", status: "new" as const, name: "Fatimetou Ahmed", business: "Atlantic Gate Logistics", field: 0, kinds: [0, 4, 5], langs: [1, 0], launchIn: 2, phone: "36451278", email: "fatimetou@example.com", replyIn: "fr", reach: 2, locale: "fr", createdAt: ago(26),
      idea: "Nous voulons que les transporteurs réservent un créneau d'entrée au terminal en ligne, au lieu de faire la queue. Il faut un tableau de bord pour nos agents et des rappels par SMS." },
    { ref: "BJB-2612-903", status: "contacted" as const, name: "Cheikh Ahmed", business: "Pharmacies Nour", field: 1, kinds: [5, 6], langs: [1], launchIn: 0, phone: "44120987", email: null, replyIn: "fr", reach: 1, locale: "fr", createdAt: ago(75),
      idea: "Six pharmacies, one stock. We want an alert before a medicine runs out, and a weekly order list for our supplier.",
      replies: [{ by: "Salma Hamady", at: ago(50).toISOString(), t: "Bonjour Cheikh, merci pour votre demande. Pouvons-nous vous appeler jeudi à 11 h ?", via: "phone" }] },
  ];
  for (const { replies, ...l } of leads) {
    await db.lead.upsert({ where: { ref: l.ref }, update: {}, create: { ...l, replies: replies ?? undefined } });
  }
  // What the pipeline shows for these briefs: a value, a short name and where the lead came from.
  const deal = { "BJB-2612-901": [600_000, "Farm co-op marketplace app", "site"], "BJB-2612-902": [1_200_000, "Port gate booking system", "referral"], "BJB-2612-903": [250_000, "Stock alerts for 6 pharmacies", "site"] } as const;
  for (const [ref, [valueMru, title, source]] of Object.entries(deal)) {
    await db.lead.updateMany({ where: { ref, valueMru: null }, data: { valueMru, title, source, stageAt: ref === "BJB-2612-903" ? ago(50) : undefined } });
  }

  const sahel = await db.project.findFirst({ where: { client: { name: "Sahel Pharma" } }, include: { client: true } });
  const khadija = await db.user.findUnique({ where: { email: CLIENT2_EMAIL } });
  if (sahel && khadija && !(await db.invoice.findUnique({ where: { number: "INV-0044" } }))) {
    await db.invoice.create({
      data: { number: "INV-0044", projectId: sahel.id, title: "Discovery sprint", amountMru: 120_000, issuedOn: inDays(-18), dueOn: inDays(-4), status: "sent",
        lines: { create: [{ position: 0, title: "Discovery sprint", detail: "Two weeks: interviews, flows and a fixed plan", amountMru: 120_000 }] } },
    });
    const i45 = await db.invoice.create({
      data: { number: "INV-0045", projectId: sahel.id, title: "Deposit", amountMru: 60_000, issuedOn: inDays(-3), dueOn: inDays(10), status: "receipt_uploaded",
        lines: { create: [{ position: 0, title: "Deposit for the build", detail: "Paid before the build starts", amountMru: 60_000 }] } },
    });
    const f = await db.fileAsset.create({ data: { ...stored(sahel.id, "receipt-sample.png", "Bankily receipt.png"), folder: "Contracts", uploadedBy: khadija.id, note: "Receipt for INV-0045", createdAt: ago(1.5) } });
    await db.receipt.create({ data: { invoiceId: i45.id, method: "bankily", storageKey: f.storageKey, fileName: f.name, uploadedBy: khadija.id, createdAt: ago(1.5) } });
    const welcome = await db.thread.findFirst({ where: { projectId: sahel.id } });
    if (welcome) await db.message.create({ data: { projectId: sahel.id, threadId: welcome.id, authorId: khadija.id, body: "Thank you Salma. We sent the deposit with Bankily this morning, the screenshot is in the invoice.", createdAt: ago(1.4) } });
    console.log("• Sahel Pharma: a late invoice (INV-0044) and a receipt to check (INV-0045).");
  }

  const fleet = await db.project.findFirst({ where: { client: { name: "Fleetline Logistics" } }, include: { milestones: { orderBy: { position: "asc" } } } });
  const aminata = await db.user.findUnique({ where: { email: CLIENT_EMAIL } });
  if (fleet && aminata) {
    if (!(await db.review.count({ where: { projectId: fleet.id } })) && fleet.milestones[0]) {
      await db.review.create({ data: { projectId: fleet.id, milestoneId: fleet.milestones[0].id, userId: aminata.id, stars: 5, aspects: ["communication", "design"], publicOk: true, createdAt: ago(5),
        text: "We see every milestone, every file and every invoice in one place. It is the first agency where I never had to chase an update." } });
    }
    if (!(await db.clientRequest.count({ where: { projectId: fleet.id } }))) {
      await db.clientRequest.create({ data: { clientId: fleet.clientId, projectId: fleet.id, userId: aminata.id, kind: "feature", budgetMru: 150_000, timing: "month", fileIds: [], createdAt: ago(20),
        description: "Our drivers work at night too. Can the driver app get a dark mode that switches on by itself after sunset?" } });
    }
  }
  const fleetClient = await db.client.findFirst({ where: { name: "Fleetline Logistics" } });
  const sahelClient = await db.client.findFirst({ where: { name: "Sahel Pharma" } });
  const later = [
    { ref: "BJB-2611-874", status: "plan_sent" as const, name: "Khadija Ely", business: "Sahel Pharma", field: 1, kinds: [0], langs: [1, 0], launchIn: 1, phone: "41223344", email: CLIENT2_EMAIL, replyIn: "fr", reach: 1, locale: "fr", createdAt: ago(24 * 20), stageAt: ago(24 * 9),
      clientId: sahelClient?.id, valueMru: 900_000, title: "Pharmacy stock app", source: "client", idea: "One app for our pharmacies: stock per branch, alerts before a medicine runs out and the weekly order to the supplier." },
    { ref: "BJB-2610-812", status: "won" as const, name: "Aminata Sow", business: "Fleetline Logistics", field: 0, kinds: [0, 2], langs: [0, 1], launchIn: 1, phone: "22445566", email: CLIENT_EMAIL, replyIn: "fr", reach: 0, locale: "fr", createdAt: ago(24 * 70), stageAt: ago(24 * 60),
      clientId: fleetClient?.id, valueMru: 900_000, title: "Driver dispatch app", source: "referral", idea: "Our dispatchers call each driver to give them the next order. We want an app that sends each order to the closest driver and lets shops follow it." },
  ];
  for (const l of later) await db.lead.upsert({ where: { ref: l.ref }, update: {}, create: l });
  void team;
}

/** The public site's showcases, logos and home page figures, as the studio edits them. */
async function seedSite() {
  const msg = (lang: string) => JSON.parse(readFileSync(`messages/v13/${lang}.json`, "utf8")) as Record<string, string>;
  const fr = msg("fr"), ar = msg("ar");
  const tr = (en: string) => ({ en, fr: fr[en] ?? en, ar: ar[en] ?? en });
  if (!(await db.showcase.count())) {
    const SC: Array<[string, number, number, string, boolean, [string, string], [string, string], [string, string]]> = [
      ["Fleetline", 1, 0, "map", true, ["Dispatch app that sends each order to the closest driver", "Orders reach a driver in under a minute instead of a phone call."], ["Application qui envoie chaque commande au chauffeur le plus proche", "Les commandes trouvent un chauffeur en moins d’une minute."], ["تطبيق يرسل كل طلب إلى أقرب سائق", "يصل الطلب إلى السائق في أقل من دقيقة."]],
      ["Kitab", 0, 2, "learn", true, ["Learning platform with offline lessons", "Lessons download once and work without a connection."], ["Plateforme d’apprentissage hors ligne", ""], ["", ""]],
      ["Ksar Telecom", 2, 1, "chat", true, ["AI support assistant in Hassaniya Arabic", "Most billing questions are answered without an agent."], ["Assistant IA en hassanya", "La plupart des questions sont traitées sans agent."], ["مساعد دعم ذكي بالحسانية", "تتم الإجابة عن معظم أسئلة الفواتير دون موظف."]],
      ["Saltpan Energy", 2, 3, "energy", true, ["Solar site monitoring with AI fault alerts", "Faults are flagged before the morning shift."], ["Supervision solaire avec alertes IA", "Les pannes sont signalées avant l’équipe du matin."], ["مراقبة محطات شمسية بتنبيهات ذكية", ""]],
      ["Sihha", 1, 5, "health", true, ["Patient booking for 12 clinics", "Patients book a visit in three taps."], ["Prise de rendez-vous pour 12 cliniques", "Les patients réservent en trois gestes."], ["حجز المواعيد في 12 عيادة", "يحجز المريض موعده بثلاث نقرات."]],
      ["Medina Ed", 3, 4, "ds", false, ["A design system shared by four school apps", "New screens ship in days instead of weeks."], ["", ""], ["", ""]],
    ];
    for (const [i, [client, category, swatch, art, published, en, f, a]] of SC.entries()) {
      await db.showcase.create({ data: { client, category, swatch, art, published, position: i, title: { en: en[0], fr: f[0], ar: a[0] }, outcome: { en: en[1], fr: f[1], ar: a[1] } } });
    }
  }
  // case study pages: an address for every showcase, and the mockup's case study on the Fleetline sample
  for (const x of await db.showcase.findMany({ where: { slug: null } })) {
    const base = slugify(x.client) || "project";
    let slug = base, n = 2;
    while (await db.showcase.findUnique({ where: { slug } })) slug = `${base}-${n++}`;
    await db.showcase.update({ where: { id: x.id }, data: { slug } });
  }
  const fleet = await db.showcase.findFirst({ where: { client: "Fleetline" } });
  if (fleet && !Object.keys((fleet.study ?? {}) as object).length) await db.showcase.update({ where: { id: fleet.id }, data: { study: sampleStudy(tr) } });
  if (!(await db.siteLogo.count())) {
    const LOGOS: Array<[string, string, string, boolean]> = [
      ["Fleetline", "M6 28 L20 10 L34 28 Z M13 28 L20 19 L27 28", "none", true],
      ["Sihha", "M20 6 V34 M6 20 H34", "none", true],
      ["Kitab", "M8 9 H20 V31 H8 Z M20 9 H32 V31 H20", "none", true],
      ["Dunefield", "M4 28 C12 18 18 18 22 24 S32 30 36 22", "none", true],
      ["Saltpan Energy", "M20 5 L12 22 H20 L16 35 L30 16 H21 L26 5 Z", "#EF3B42", true],
      ["Harbor Nine", "M7 12 H33 M7 20 H33 M7 28 H33", "none", false],
      ["Ksar Telecom", "M20 6 a14 14 0 1 0 0.1 0 M20 13 a7 7 0 1 0 0.1 0", "none", true],
      ["Medina Ed", "M6 30 L20 8 L34 30 M12 22 H28", "none", true],
    ];
    for (const [position, [name, path, fill, shown]] of LOGOS.entries()) await db.siteLogo.create({ data: { name, path, fill, shown, position } });
  }
  if (!(await db.siteStat.count())) {
    const STATS = [["48", "Products shipped since 2019"], ["31", "Clients we work with today"], ["94%", "Milestones delivered on time"], ["4.9", "Average client rating"]];
    for (const [position, [value, label]] of STATS.entries()) await db.siteStat.create({ data: { position, value, label: tr(label) } });
  }
  if (!(await db.sitePublish.count())) {
    const logos = await db.siteLogo.findMany({ where: { shown: true }, orderBy: { position: "asc" } });
    const stats = await db.siteStat.findMany({ orderBy: { position: "asc" } });
    await db.sitePublish.create({ data: { content: { logos: logos.map((l) => ({ id: l.id, name: l.name, path: l.path, fill: l.fill, file: !!l.storageKey })), stats: stats.map((x) => ({ v: x.value, l: x.label })) } } });
  }
  if (!(await db.story.count())) {
    // The four stories drawn in the mockup, to replace with real ones before the site goes live
    const ST: Array<{ name: string; company: string; avatar: number; swatch: number; icon: string; role: string; quote: string; stat: [string, string]; mets: Array<[string, string]> }> = [
      { name: "Aminata S.", company: "Fleetline", avatar: 1, swatch: 0, icon: "target", role: "Operations lead, Fleetline", quote: "We see every milestone, every file and every invoice in one place. It is the first agency where I never had to chase an update.", stat: ["-31%", "Late deliveries"], mets: [["31%", "fewer late deliveries"], ["2 weeks", "ahead of plan"], ["4.8", "driver app rating"]] },
      { name: "Dr. Brahim O.", company: "Sihha", avatar: 4, swatch: 1, icon: "cal", role: "Founder, Sihha", quote: "They designed in Arabic first, not as an afterthought. Our patients noticed the difference in the first week.", stat: ["12,000", "Visits booked"], mets: [["12,000", "visits booked online"], ["68%", "of bookings made in Arabic"], ["0.9 s", "to open the app"]] },
      { name: "Khadija M.", company: "Kitab", avatar: 5, swatch: 2, icon: "users", role: "Product manager, Kitab", quote: "The AI scope got us most of the way. One call with their lead settled the rest in half an hour.", stat: ["3,400", "Students"], mets: [["9 days", "from idea to plan"], ["3,400", "students in the first month"], ["92%", "finish their first course"]] },
      { name: "Sidi A.", company: "Saltpan Energy", avatar: 2, swatch: 3, icon: "zap", role: "CTO, Saltpan Energy", quote: "Clear weekly demos and honest timelines. When something slipped, we knew the same day and why.", stat: ["99.9%", "Uptime"], mets: [["24", "weekly demos, none missed"], ["99.9%", "uptime since launch"], ["18", "sites on one dashboard"]] },
    ];
    for (const [position, x] of ST.entries()) {
      await db.story.create({ data: { name: x.name, company: x.company, avatar: x.avatar, swatch: x.swatch, icon: x.icon, role: tr(x.role), quote: tr(x.quote), statValue: tr(x.stat[0]), statLabel: tr(x.stat[1]), metrics: x.mets.map(([v, l]) => ({ v: tr(v), l: tr(l) })), published: true, position } });
    }
  }
  if (!(await db.jobPost.count())) {
    // Two sample roles, as drafts: the Careers page shows nothing until the team opens one
    const T = (en: string, fr: string, ar: string) => ({ en, fr, ar });
    await db.jobPost.create({ data: {
      slug: "flutter-developer", status: "draft", kind: "full", place: "onsite", team: "engineering", position: 0,
      title: T("Flutter developer", "Développeur Flutter", "مطوّر Flutter"),
      summary: T("Build the mobile apps our clients use every day, in Arabic, French and English, on weak networks too.", "Construisez les applications mobiles que nos clients utilisent chaque jour, en arabe, français et anglais, même sur un réseau faible.", "ابنِ تطبيقات الهاتف التي يستخدمها عملاؤنا كل يوم، بالعربية والفرنسية والإنجليزية، حتى مع شبكة ضعيفة."),
      tasks: T("Build new screens from our Figma designs\nMake apps work offline and on slow 3G\nWrite tests and ship weekly builds to clients\nReview code with the team", "Construire de nouveaux écrans à partir de nos maquettes Figma\nFaire fonctionner les applications hors ligne et en 3G lente\nÉcrire des tests et livrer une version chaque semaine aux clients\nRelire le code avec l’équipe", "بناء شاشات جديدة من تصاميم Figma\nجعل التطبيقات تعمل دون اتصال وعلى شبكة 3G بطيئة\nكتابة الاختبارات وتسليم نسخة أسبوعية للعملاء\nمراجعة الشيفرة مع الفريق"),
      needs: T("2 years or more with Flutter and Dart\nAn app in a store you can show us\nArabic or French, and enough English to read docs\nCare for details: spacing, motion, right-to-left", "2 ans ou plus avec Flutter et Dart\nUne application en ligne que vous pouvez nous montrer\nArabe ou français, et assez d’anglais pour lire la documentation\nLe souci du détail : espacements, animations, droite à gauche", "سنتان أو أكثر مع Flutter وDart\nتطبيق منشور يمكنك أن تُريَنا إياه\nالعربية أو الفرنسية، وإنجليزية تكفي لقراءة التوثيق\nالاهتمام بالتفاصيل: المسافات والحركة والاتجاه من اليمين إلى اليسار"),
    } });
    await db.jobPost.create({ data: {
      slug: "product-design-intern", status: "draft", kind: "intern", place: "hybrid", team: "design", position: 1,
      title: T("Product design intern", "Stagiaire en design produit", "متدرّب في تصميم المنتجات"),
      summary: T("Six months in the design team: real client projects, weekly critiques and a mentor at your side.", "Six mois dans l’équipe design : de vrais projets clients, des revues chaque semaine et un mentor à vos côtés.", "ستة أشهر في فريق التصميم: مشاريع حقيقية لعملاء، ومراجعات أسبوعية، ومرشد إلى جانبك."),
      tasks: T("Draw flows and screens with a senior designer\nTest designs with real users in Nouakchott\nKeep our design system tidy", "Dessiner des parcours et des écrans avec un designer senior\nTester les maquettes avec de vrais utilisateurs à Nouakchott\nGarder notre design system en ordre", "رسم المسارات والشاشات مع مصمم خبير\nاختبار التصاميم مع مستخدمين حقيقيين في نواكشوط\nالحفاظ على نظام التصميم مرتبًا"),
      needs: T("A portfolio, even from school projects\nFigma basics\nCuriosity about how people use their phones", "Un portfolio, même de projets d’école\nLes bases de Figma\nDe la curiosité pour la façon dont les gens utilisent leur téléphone", "ملف أعمال، ولو من مشاريع الدراسة\nأساسيات Figma\nفضول لمعرفة كيف يستخدم الناس هواتفهم"),
    } });
  }
  console.log("• Site content: showcases, client stories, logos, home page figures and two draft roles.");
}

async function main() {
  await seedAdmin();
  const team = await seedTeam();
  if (process.env.SEED_E2E !== "1") {
    await seedSample(team, { company: "Fleetline Logistics", email: CLIENT_EMAIL, person: "Aminata Sow" });
  }
  await seedSample(team, { company: "Fleetline Logistics (tests)", email: E2E_EMAIL, person: "Aminata Sow", reset: process.env.SEED_E2E === "1", series: "TST" });
  await seedSahel(team);
  await seedStudio(team);
  await seedSite();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
