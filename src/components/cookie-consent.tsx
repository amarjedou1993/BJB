"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The cookie banner and its settings panel.
 * Essential cookies (sign-in, security, language) are always on. Statistics and preferences are
 * the visitor's choice; the choice is kept 12 months in the "bjb_consent" cookie. Anything that
 * needs a choice listens for the "bjb:consent" event or reads readConsent().
 * A link to "#cookie-settings" anywhere on the site opens the panel again.
 */

export type Consent = { v: 1; stats: boolean; prefs: boolean; at: string };
const NAME = "bjb_consent";
const YEAR = 365 * 24 * 3600;

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)bjb_consent=([^;]+)/);
  if (!m) return null;
  try {
    const c = JSON.parse(decodeURIComponent(m[1])) as Consent;
    return c && c.v === 1 ? c : null;
  } catch {
    return null;
  }
}

function saveConsent(stats: boolean, prefs: boolean) {
  const c: Consent = { v: 1, stats, prefs, at: new Date().toISOString() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NAME}=${encodeURIComponent(JSON.stringify(c))}; Max-Age=${YEAR}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent("bjb:consent", { detail: c }));
  return c;
}

type L = "en" | "fr" | "ar";
const TX = {
  en: {
    h: "Cookies on BJB", p: "We use the cookies the site needs to work. With your OK, we also count visits (no ads, nothing sold) and remember a few choices for you.",
    accept: "Accept all", decline: "Decline", custom: "Customize", panelH: "Cookie settings",
    panelP: "Choose what we may use. You can change this at any time from the footer.", save: "Save my choices", close: "Close",
    more: "Read the privacy notice", on: "Always on",
    cats: [
      ["essential", "Essential", "Keep you signed in, protect forms and remember your language. The site cannot work without them."],
      ["stats", "Statistics", "Count visits and popular pages, without ads and without following you to other sites."],
      ["prefs", "Preferences", "Remember small choices, like the last tab you opened in your space."],
    ],
  },
  fr: {
    h: "Cookies sur BJB", p: "Nous utilisons les cookies nécessaires au site. Avec votre accord, nous comptons aussi les visites (sans publicité, rien n’est vendu) et retenons quelques choix pour vous.",
    accept: "Tout accepter", decline: "Refuser", custom: "Personnaliser", panelH: "Réglages des cookies",
    panelP: "Choisissez ce que nous pouvons utiliser. Vous pouvez changer d’avis à tout moment depuis le bas de page.", save: "Enregistrer mes choix", close: "Fermer",
    more: "Lire la politique de confidentialité", on: "Toujours actifs",
    cats: [
      ["essential", "Essentiels", "Vous garder connecté, protéger les formulaires et retenir votre langue. Le site ne peut pas fonctionner sans eux."],
      ["stats", "Statistiques", "Compter les visites et les pages les plus vues, sans publicité et sans vous suivre sur d’autres sites."],
      ["prefs", "Préférences", "Retenir de petits choix, comme le dernier onglet ouvert dans votre espace."],
    ],
  },
  ar: {
    h: "ملفات تعريف الارتباط في BJB", p: "نستخدم ملفات تعريف الارتباط التي يحتاجها الموقع ليعمل. وبموافقتك نحصي الزيارات أيضًا (بلا إعلانات ولا نبيع شيئًا) ونتذكّر بعض اختياراتك.",
    accept: "قبول الكل", decline: "رفض", custom: "تخصيص", panelH: "إعدادات ملفات تعريف الارتباط",
    panelP: "اختر ما يمكننا استخدامه. يمكنك تغيير ذلك في أي وقت من أسفل الصفحة.", save: "حفظ اختياراتي", close: "إغلاق",
    more: "اقرأ سياسة الخصوصية", on: "مفعّلة دائمًا",
    cats: [
      ["essential", "الأساسية", "تُبقيك مسجّلًا وتحمي النماذج وتتذكّر لغتك. لا يعمل الموقع بدونها."],
      ["stats", "الإحصاءات", "تحصي الزيارات والصفحات الأكثر زيارة، بلا إعلانات ودون تتبّعك في مواقع أخرى."],
      ["prefs", "التفضيلات", "تتذكّر اختيارات صغيرة، مثل آخر تبويب فتحته في مساحتك."],
    ],
  },
} as const;

export function CookieConsent({ locale }: { locale: string }) {
  const l = (["en", "fr", "ar"].includes(locale) ? locale : "fr") as L;
  const t = TX[l];
  const [ready, setReady] = useState(false);
  const [banner, setBanner] = useState(false);
  const [panel, setPanel] = useState(false);
  const [stats, setStats] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const dlg = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null);

  const openPanel = useCallback(() => {
    const c = readConsent();
    setStats(c?.stats ?? false);
    setPrefs(c?.prefs ?? false);
    back.current = document.activeElement as HTMLElement | null;
    setPanel(true);
  }, []);

  const close = useCallback(() => {
    setPanel(false);
    back.current?.focus?.();
  }, []);

  useEffect(() => {
    // after the first paint, so the page never waits for the banner
    const raf = requestAnimationFrame(() => {
      setReady(true);
      // the client space and the studio only use the cookies they need: the banner is for the site
      const app = /^\/(fr|ar|en)\/(admin|client)(\/|$)/.test(location.pathname);
      if (!readConsent() && !app) setBanner(true);
      if (location.hash === "#cookie-settings") openPanel();
    });
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href$="#cookie-settings"]');
      if (!a) return;
      e.preventDefault();
      openPanel();
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
    };
  }, [openPanel]);

  useEffect(() => {
    if (!panel) return;
    dlg.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !dlg.current) return;
      const f = [...dlg.current.querySelectorAll<HTMLElement>("button, a[href], input")].filter((x) => !x.hasAttribute("disabled"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel, close]);

  const choose = (s: boolean, p: boolean) => {
    saveConsent(s, p);
    setBanner(false);
    setPanel(false);
  };

  if (!ready || (!banner && !panel)) return null;
  const dir = l === "ar" ? "rtl" : "ltr";
  const toggles = { stats: [stats, setStats], prefs: [prefs, setPrefs] } as const;

  return (
    <>
      <style>{CSS}</style>
      {banner && !panel && (
        <section className="ckb" role="region" aria-label={t.h} dir={dir} lang={l}>
          <span className="ckb-ic" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.5A9 9 0 1 1 11.5 3a3 3 0 0 0 3.5 3.5 3 3 0 0 0 3.5 3.5 3 3 0 0 0 2.5 2.5z" /><path d="M8.5 9.5h.01M12 15h.01M8 14.5h.01M15.5 16h.01" /></svg>
          </span>
          <div className="ckb-t">
            <b>{t.h}</b>
            <p>{t.p} <a href={`/${l}/privacy#cookies`}>{t.more}</a></p>
          </div>
          <div className="ckb-a">
            <button type="button" className="ck-btn ck-p" onClick={() => choose(true, true)}>{t.accept}</button>
            <button type="button" className="ck-btn ck-o" onClick={() => choose(false, false)}>{t.decline}</button>
            <button type="button" className="ck-link" onClick={openPanel}>{t.custom}</button>
          </div>
        </section>
      )}
      {panel && (
        <div className="ckm" dir={dir} lang={l} onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div className="ckm-d" role="dialog" aria-modal="true" aria-labelledby="ckm-h" ref={dlg}>
            <div className="ckm-h">
              <span>
                <b id="ckm-h">{t.panelH}</b>
                <p>{t.panelP}</p>
              </span>
              <button type="button" className="ckm-x" onClick={close} aria-label={t.close}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <div className="ckm-s">
              {t.cats.map(([k, name, d]) => {
                const tg = k === "essential" ? null : toggles[k as "stats" | "prefs"];
                const on = tg ? tg[0] : true;
                return (
                  <label key={k} className={`ckc ${tg ? "" : "ckc-lock"}`}>
                    <span>
                      <b>{name}</b>
                      <small>{d}</small>
                    </span>
                    {tg ? (
                      <input type="checkbox" role="switch" className="ck-sw" checked={on} onChange={(e) => tg[1](e.target.checked)} aria-label={name} />
                    ) : (
                      <em>{t.on}</em>
                    )}
                  </label>
                );
              })}
            </div>
            <div className="ckm-f">
              <a href={`/${l}/privacy#cookies`} onClick={() => setPanel(false)}>{t.more}</a>
              <span>
                <button type="button" className="ck-btn ck-o" onClick={() => choose(stats, prefs)}>{t.save}</button>
                <button type="button" className="ck-btn ck-p" onClick={() => choose(true, true)}>{t.accept}</button>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const CSS = `
.ckb,.ckm{font-family:var(--font-sans);color:#14132E;-webkit-font-smoothing:antialiased}
[lang="ar"].ckb,[lang="ar"].ckm{font-family:var(--font-arabic)}
.ckb{position:fixed;z-index:2147482000;inset-inline-start:20px;bottom:20px;width:min(460px,calc(100vw - 40px));display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px 14px;padding:20px;border-radius:22px;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);box-shadow:0 0 0 1px rgba(20,19,46,.08),0 30px 60px -24px rgba(20,19,46,.45);animation:ckin .5s cubic-bezier(.2,.8,.2,1) both}
.ckb-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:#E9E9F3;color:#29275F}
.ckb-t{display:flex;flex-direction:column;gap:6px;min-width:0}
.ckb-t b{font-family:var(--font-display);font-size:17px;line-height:1.25}
[lang="ar"] .ckb-t b{font-family:var(--font-arabic-display)}
.ckb-t p{margin:0;font-size:14px;line-height:1.55;color:#4A4964}
.ckb-t a,.ckm-f a{color:#29275F;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.ckb-a{grid-column:1 / -1;display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center}
.ck-btn{min-height:44px;padding:0 18px;border-radius:99px;font:inherit;font-size:14px;font-weight:650;cursor:pointer;transition:transform .15s,background .2s,border-color .2s;white-space:nowrap}
.ck-btn:active{transform:scale(.98)}
.ck-p{border:1.5px solid #29275F;background:#29275F;color:#FFFFFF}
.ck-p:hover{background:#1D1B4A;border-color:#1D1B4A}
.ck-o{border:1.5px solid #29275F;background:#FFFFFF;color:#29275F}
.ck-o:hover{background:#F3F3F9}
.ck-link{min-height:44px;padding:0 10px;border:none;background:transparent;font:inherit;font-size:14px;font-weight:650;color:#29275F;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.ck-btn:focus-visible,.ck-link:focus-visible,.ckm-x:focus-visible,.ck-sw:focus-visible{outline:2px solid #CA2228;outline-offset:2px}
.ckm{position:fixed;inset:0;z-index:2147482500;display:grid;place-items:center;padding:20px;background:rgba(20,19,46,.5);backdrop-filter:blur(6px);animation:ckfade .25s ease both}
.ckm-d{width:min(560px,100%);max-height:calc(100dvh - 40px);display:flex;flex-direction:column;border-radius:24px;background:#FFFFFF;box-shadow:0 40px 80px -30px rgba(20,19,46,.6);overflow:hidden;animation:ckin .35s cubic-bezier(.2,.8,.2,1) both}
.ckm-h{display:flex;gap:16px;align-items:flex-start;padding:24px 24px 16px}
.ckm-h>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.ckm-h b{font-family:var(--font-display);font-size:22px;line-height:1.2}
[lang="ar"] .ckm-h b{font-family:var(--font-arabic-display)}
.ckm-h p{margin:0;font-size:14px;line-height:1.55;color:#4A4964}
.ckm-x{flex:none;width:38px;height:38px;border-radius:12px;border:none;background:#F3F3F7;color:#29275F;display:grid;place-items:center;cursor:pointer}
.ckm-x:hover{background:#E9E9F3}
.ckm-s{display:flex;flex-direction:column;gap:10px;padding:0 24px 8px;overflow:auto}
.ckm-s>*{flex-shrink:0}
.ckc{display:flex;align-items:center;gap:16px;padding:16px;border-radius:16px;border:1px solid #E6E6EE;cursor:pointer;transition:border-color .2s,background .2s}
.ckc:hover{border-color:#C9C8DA}
.ckc.ckc-lock{cursor:default;background:#F8F8FB}
.ckc>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.ckc b{font-size:15px}
.ckc small{font-size:13.5px;line-height:1.5;color:#5D5C75}
.ckc em{flex:none;font-style:normal;font-size:12px;font-weight:650;padding:5px 10px;border-radius:99px;background:#E4F4EC;color:#0A5E3E;white-space:nowrap}
.ck-sw{flex:none;appearance:none;-webkit-appearance:none;width:46px;height:28px;margin:0;border-radius:99px;background:#D3D3DF;position:relative;cursor:pointer;transition:background .2s}
.ck-sw::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:22px;height:22px;border-radius:50%;background:#FFFFFF;box-shadow:0 2px 4px rgba(20,19,46,.25);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.ck-sw:checked{background:#29275F}
.ck-sw:checked::after{transform:translateX(18px)}
[dir="rtl"] .ck-sw:checked::after{transform:translateX(-18px)}
.ckm-f{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:16px 24px 22px;border-top:1px solid #F0F0F5;margin-top:8px}
.ckm-f a{font-size:13.5px}
.ckm-f>span{display:flex;gap:8px;flex-wrap:wrap}
@keyframes ckin{from{opacity:0;transform:translateY(16px)}}
@keyframes ckfade{from{opacity:0}}
@media (max-width:560px){.ckb{inset-inline:10px;bottom:10px;width:auto;padding:16px;border-radius:20px}.ckb-a{grid-template-columns:1fr 1fr}.ck-link{grid-column:1 / -1;min-height:36px}.ckm{padding:0;place-items:end stretch}.ckm-d{width:100%;border-radius:24px 24px 0 0;max-height:92dvh}.ckm-f>span{width:100%}.ckm-f>span>.ck-btn{flex:1}}
@media (prefers-reduced-motion:reduce){.ckb,.ckm,.ckm-d{animation:none}.ck-sw::after{transition:none}}
`;

/**
 * Loads Umami visit statistics only for visitors who accepted them, and only once
 * NEXT_PUBLIC_UMAMI_SRC and NEXT_PUBLIC_UMAMI_ID are set (at deploy).
 */
export function StatsScript() {
  useEffect(() => {
    const src = process.env.NEXT_PUBLIC_UMAMI_SRC, id = process.env.NEXT_PUBLIC_UMAMI_ID;
    if (!src || !id) return;
    const load = () => {
      if (!readConsent()?.stats || document.getElementById("bjb-stats")) return;
      const s = document.createElement("script");
      s.id = "bjb-stats";
      s.defer = true;
      s.src = src;
      s.dataset.websiteId = id;
      document.head.appendChild(s);
    };
    load();
    window.addEventListener("bjb:consent", load);
    return () => window.removeEventListener("bjb:consent", load);
  }, []);
  return null;
}
