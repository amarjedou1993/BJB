/**
 * Local sample data: `npm run db:seed`.
 *
 * Makes:
 *  - a team admin who signs in with a password and a 6-digit authenticator code
 *  - a client user who signs in with an email link (read it at /dev/outbox)
 *  - a client company with one project, its milestones, a message and an invoice
 *
 * The admin's authenticator secret and backup codes are written to .local/team-2fa.txt
 * (git ignores it). Running the seed again keeps what already exists.
 */
import "dotenv/config";
import { mkdirSync, writeFileSync } from "node:fs";
import { PrismaPg } from "@prisma/adapter-pg";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { twoFactor } from "better-auth/plugins/two-factor";
import { PrismaClient } from "../src/generated/prisma/client";

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL ?? "admin@bjb.local";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "bjb-admin-2026";
const CLIENT_EMAIL = process.env.SEED_CLIENT_EMAIL ?? "client@bjb.local";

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

async function seedClient(adminId: string) {
  let client = await db.client.findFirst({ where: { name: "Fleetline Logistics" } });
  if (!client) client = await db.client.create({ data: { name: "Fleetline Logistics", field: "logistics" } });

  let user = await db.user.findUnique({ where: { email: CLIENT_EMAIL } });
  if (!user) {
    user = await db.user.create({
      data: {
        id: crypto.randomUUID(),
        name: "Mariem Sidi",
        email: CLIENT_EMAIL,
        emailVerified: true,
        role: "client",
        locale: "fr",
        phone: "+222 22 00 00 00",
        clientId: client.id,
      },
    });
    console.log(`• Client user ${CLIENT_EMAIL} created (signs in with an email link).`);
  } else console.log(`• Client user ${CLIENT_EMAIL} already exists.`);

  if (await db.project.count({ where: { clientId: client.id } })) return;
  const now = new Date();
  const day = (n: number) => new Date(now.getTime() + n * 86_400_000);
  const project = await db.project.create({
    data: {
      clientId: client.id,
      title: "Fleetline tracking portal",
      status: "build",
      startedAt: day(-28),
      milestones: {
        create: [
          { position: 1, title: "Discovery and scope", status: "approved", dueOn: day(-21), approvedAt: day(-21) },
          { position: 2, title: "Design: key screens", status: "approved", dueOn: day(-7), approvedAt: day(-8) },
          { position: 3, title: "Build: driver app and dashboard", status: "in_progress", dueOn: day(14) },
          { position: 4, title: "Testing with your drivers", status: "later", dueOn: day(24) },
          { position: 5, title: "Launch and training", status: "later", dueOn: day(30) },
        ],
      },
      messages: {
        create: [{ authorId: adminId, body: "Bonjour Mariem, la maquette du tableau de bord est prête. Dites-nous ce que vous en pensez." }],
      },
      invoices: {
        create: [
          { number: "BJB-F-2612-001", amountMru: 120000, dueOn: day(-20), status: "paid" },
          { number: "BJB-F-2612-002", amountMru: 180000, dueOn: day(10), status: "sent" },
        ],
      },
    },
  });
  console.log(`• Project "${project.title}" created with 5 milestones and 2 invoices.`);
}

async function main() {
  const admin = await seedAdmin();
  await seedClient(admin.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
