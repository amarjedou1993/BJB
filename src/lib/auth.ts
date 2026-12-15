import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins/magic-link";
import { twoFactor } from "better-auth/plugins/two-factor";
import { db } from "./db";
import { sendMail } from "./mail";

const SUBJECT: Record<string, string> = {
  fr: "Votre lien de connexion BJB",
  ar: "رابط الدخول إلى BJB",
  en: "Your BJB sign-in link",
};
const BODY: Record<string, (url: string) => string> = {
  fr: (u) => `Bonjour,\n\nOuvrez ce lien pour vous connecter à votre espace client BJB. Il est valable 15 minutes et une seule fois.\n\n${u}\n\nSi vous n’avez rien demandé, ignorez cet e-mail.`,
  ar: (u) => `مرحبًا،\n\nافتح هذا الرابط لتسجيل الدخول إلى مساحتك على BJB. الرابط صالح لمدة 15 دقيقة ولمرة واحدة.\n\n${u}\n\nإن لم تطلب ذلك، تجاهل هذه الرسالة.`,
  en: (u) => `Hello,\n\nOpen this link to sign in to your BJB client space. It works for 15 minutes and only once.\n\n${u}\n\nIf you did not ask for it, ignore this email.`,
};

function localeOf(url: string) {
  const cb = new URL(url).searchParams.get("callbackURL") ?? "";
  const m = cb.match(/^\/(fr|ar|en)(\/|$)/);
  return m ? m[1] : "fr";
}

/**
 * Sign-in for BJB.
 * - Clients get an email link (no password). Only people a project lead invited can sign in.
 * - The team signs in with a password and a 6-digit code from an authenticator app.
 * Nobody can create an account from the site; accounts are made by the team (see prisma/seed.ts).
 */
export const auth = betterAuth({
  appName: "BJB",
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 10 },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "client", input: false },
      locale: { type: "string", defaultValue: "fr", input: false },
    },
  },
  session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
  plugins: [
    magicLink({
      expiresIn: 15 * 60,
      disableSignUp: true,
      sendMagicLink: async ({ email, url }) => {
        const l = localeOf(url);
        await sendMail({ to: email, subject: SUBJECT[l], text: BODY[l](url), link: url });
      },
    }),
    twoFactor({ issuer: "BJB" }),
    nextCookies(),
  ],
});

export type Session = typeof auth.$Infer.Session;
