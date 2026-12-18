"use client";

import { useEffect, useState } from "react";

/**
 * Keeps every open tab on the account the browser is signed in with.
 * A browser holds one sign-in per site, so signing in or out in one tab changes it for all tabs.
 * Each tab checks again when it comes back to the front, or when another tab says the sign-in
 * changed, and then goes to the right place instead of failing on its next click.
 */

const CHANNEL = "bjb-auth";
type Who = { id: string; name: string; role: string } | null;

/** Where a signed-in person belongs: the team in the studio, a client in their space. */
export const homeOf = (role: string | undefined, locale: string) => `/${locale}/${role === "team" || role === "admin" ? "admin" : "client"}`;

/** Who is signed in now; undefined when the server cannot be reached (check again later). */
async function whoIsIn(): Promise<Who | undefined> {
  try {
    const res = await fetch("/api/auth/get-session", { cache: "no-store", credentials: "same-origin" });
    if (!res.ok) return res.status === 401 ? null : undefined;
    const s = (await res.json()) as { user?: { id: string; name?: string; role?: string } } | null;
    return s?.user ? { id: s.user.id, name: s.user.name ?? "", role: s.user.role ?? "client" } : null;
  } catch {
    return undefined;
  }
}

/** Tells the other tabs that the sign-in may have changed. */
export function announceSignIn() {
  try {
    const c = new BroadcastChannel(CHANNEL);
    c.postMessage("changed");
    c.close();
  } catch {}
}

const NOTE = {
  in: {
    en: (n: string, r: string) => `This browser is now signed in as ${n} (${r}). Taking you there…`,
    fr: (n: string, r: string) => `Ce navigateur est maintenant connecté en tant que ${n} (${r}). Redirection…`,
    ar: (n: string, r: string) => `هذا المتصفح مسجّل الآن باسم ${n} (${r}). جارٍ نقلك…`,
  },
  out: { en: "You signed out in another tab. Taking you to the sign-in page…", fr: "Vous vous êtes déconnecté dans un autre onglet. Retour à la connexion…", ar: "سجّلت الخروج في تبويب آخر. جارٍ نقلك إلى صفحة الدخول…" },
  role: { en: { team: "team", client: "client" }, fr: { team: "équipe", client: "client" }, ar: { team: "الفريق", client: "عميل" } },
} as const;
type L = "en" | "fr" | "ar";

/** Inside a signed-in page: follows a sign-in or sign-out made in another tab. */
export function SessionFollow({ userId, locale, signIn }: { userId: string; locale: string; signIn: string }) {
  const l = (["en", "fr", "ar"].includes(locale) ? locale : "fr") as L;
  const [note, setNote] = useState("");

  useEffect(() => {
    let gone = false;
    const check = async () => {
      if (gone || document.visibilityState === "hidden") return;
      const who = await whoIsIn();
      if (who === undefined || gone) return;
      if (who && who.id === userId) return;
      gone = true;
      const team = who && (who.role === "team" || who.role === "admin");
      setNote(who ? NOTE.in[l](who.name || "?", NOTE.role[l][team ? "team" : "client"]) : NOTE.out[l]);
      const to = who ? homeOf(who.role, l) : `/${l}${signIn}`;
      setTimeout(() => window.location.replace(to), 1400);
    };
    let ch: BroadcastChannel | null = null;
    try {
      ch = new BroadcastChannel(CHANNEL);
      ch.onmessage = () => void check();
    } catch {}
    const onVis = () => void check();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", onVis);
    // This page just loaded with its sign-in: other tabs may be on another account.
    announceSignIn();
    return () => {
      gone = true;
      ch?.close();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", onVis);
    };
  }, [userId, l, signIn]);

  if (!note) return null;
  return (
    <div className="sfollow" role="status" dir={l === "ar" ? "rtl" : "ltr"}>
      <style>{`.sfollow{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:rgba(20,19,46,.55);backdrop-filter:blur(6px);animation:sfin .25s ease both}
.sfollow>div{max-width:440px;padding:22px 24px;border-radius:20px;background:#fff;color:#14132E;font:600 15.5px/1.55 var(--font-text, system-ui);box-shadow:0 30px 60px -20px rgba(20,19,46,.45);display:flex;gap:14px;align-items:flex-start}
.sfollow i{flex:none;width:22px;height:22px;margin-top:1px;border-radius:50%;border:2.5px solid #E9E9F3;border-top-color:#29275F;animation:sfspin .8s linear infinite}
@keyframes sfin{from{opacity:0}}@keyframes sfspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.sfollow,.sfollow i{animation:none}}`}</style>
      <div>
        <i aria-hidden="true" />
        <span>{note}</span>
      </div>
    </div>
  );
}

/** On a sign-in page: someone already signed in goes straight to their own space. */
export function SignedInSkip({ locale }: { locale: string }) {
  useEffect(() => {
    let off = false;
    const go = async () => {
      const who = await whoIsIn();
      if (!off && who) window.location.replace(homeOf(who.role, ["en", "fr", "ar"].includes(locale) ? locale : "fr"));
    };
    void go();
    // Signed out to get here: the other tabs should follow.
    announceSignIn();
    let ch: BroadcastChannel | null = null;
    try {
      ch = new BroadcastChannel(CHANNEL);
      ch.onmessage = () => void go();
    } catch {}
    return () => {
      off = true;
      ch?.close();
    };
  }, [locale]);
  return null;
}
