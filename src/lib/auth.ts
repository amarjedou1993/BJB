import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins/magic-link";
import { twoFactor } from "better-auth/plugins/two-factor";
import { db } from "./db";
import { sendNotice } from "./mail";
import { asLocale } from "./notices";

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
        await sendNotice({ to: email, kind: "auth.link", locale: asLocale(l), url });
      },
    }),
    twoFactor({ issuer: "BJB" }),
    nextCookies(),
  ],
});

export type Session = typeof auth.$Infer.Session;
