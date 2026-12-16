"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LogoMark } from "@/components/logo";

/**
 * The error pages: 404, 403, 401, 500, 503 and offline. One layout in the site's identity
 * (navy and red, the diamond lattice), an animated scene for each case, the three languages,
 * and a clear way back for each situation.
 */

export type ErrorCode = "404" | "403" | "401" | "500" | "503" | "offline";
type Lang = "fr" | "ar" | "en";

type Copy = { chip: string; title: string; text: string; primary: string; secondary?: string };
const COPY: Record<Lang, Record<ErrorCode, Copy>> = {
  en: {
    "404": { chip: "Error 404 · Page not found", title: "This page went off the map.", text: "The link may be old, or the page has moved. Here are the places people usually look for.", primary: "Go home", secondary: "Start a project" },
    "403": { chip: "Error 403 · Access denied", title: "This door is for someone else.", text: "You are signed in, but this space belongs to another account. If you think you should have access, write to us and we will check.", primary: "Go to my space", secondary: "Use another account" },
    "401": { chip: "Error 401 · Sign-in needed", title: "This sign-in link has expired.", text: "To keep your space safe, each link works once and for 15 minutes. Ask for a new one: it arrives in a few seconds.", primary: "Send me a new link", secondary: "Team sign-in" },
    "500": { chip: "Error 500 · Something broke", title: "Something broke on our side.", text: "It is not you. Try again in a moment. If it keeps happening, send us the reference below and we will look into it.", primary: "Try again", secondary: "Go home" },
    "503": { chip: "Error 503 · Maintenance", title: "We are improving the site. Back very soon.", text: "A short update is under way. Your projects, files and invoices are safe. Please come back in a few minutes.", primary: "Try again", secondary: "Email us" },
    offline: { chip: "No connection", title: "You are offline.", text: "Check your Wi-Fi or mobile data. This page reloads by itself as soon as you are back online.", primary: "Try again" },
  },
  fr: {
    "404": { chip: "Erreur 404 · Page introuvable", title: "Cette page est sortie de la carte.", text: "Le lien est peut-être ancien, ou la page a changé d’adresse. Voici les pages que l’on cherche le plus souvent.", primary: "Retour à l’accueil", secondary: "Démarrer un projet" },
    "403": { chip: "Erreur 403 · Accès refusé", title: "Cette porte est réservée à quelqu’un d’autre.", text: "Vous êtes connecté, mais cet espace appartient à un autre compte. Si vous pensez devoir y accéder, écrivez-nous et nous vérifierons.", primary: "Aller à mon espace", secondary: "Changer de compte" },
    "401": { chip: "Erreur 401 · Connexion requise", title: "Ce lien de connexion a expiré.", text: "Pour protéger votre espace, chaque lien ne sert qu’une fois et pendant 15 minutes. Demandez-en un nouveau : il arrive en quelques secondes.", primary: "Recevoir un nouveau lien", secondary: "Connexion équipe" },
    "500": { chip: "Erreur 500 · Problème technique", title: "Quelque chose a cassé de notre côté.", text: "Ce n’est pas vous. Réessayez dans un instant. Si cela continue, envoyez-nous la référence ci-dessous et nous regarderons.", primary: "Réessayer", secondary: "Retour à l’accueil" },
    "503": { chip: "Erreur 503 · Maintenance", title: "Nous améliorons le site. De retour très vite.", text: "Une courte mise à jour est en cours. Vos projets, fichiers et factures sont en sécurité. Revenez dans quelques minutes.", primary: "Réessayer", secondary: "Nous écrire" },
    offline: { chip: "Pas de connexion", title: "Vous êtes hors ligne.", text: "Vérifiez votre Wi-Fi ou vos données mobiles. La page se recharge toute seule dès que la connexion revient.", primary: "Réessayer" },
  },
  ar: {
    "404": { chip: "خطأ 404 · الصفحة غير موجودة", title: "هذه الصفحة خرجت عن الخريطة.", text: "ربما الرابط قديم أو تغيّر عنوان الصفحة. إليك الصفحات التي يبحث عنها الناس عادةً.", primary: "العودة إلى الرئيسية", secondary: "ابدأ مشروعًا" },
    "403": { chip: "خطأ 403 · الدخول غير مسموح", title: "هذا الباب مخصّص لشخص آخر.", text: "أنت مسجّل الدخول، لكن هذه المساحة تخص حسابًا آخر. إذا كنت تعتقد أنه يحق لك الدخول، راسلنا وسنتحقق من ذلك.", primary: "إلى مساحتي", secondary: "الدخول بحساب آخر" },
    "401": { chip: "خطأ 401 · يلزم تسجيل الدخول", title: "انتهت صلاحية رابط الدخول هذا.", text: "حفاظًا على أمان مساحتك، يعمل كل رابط مرة واحدة ولمدة 15 دقيقة. اطلب رابطًا جديدًا وسيصلك خلال ثوانٍ.", primary: "أرسل لي رابطًا جديدًا", secondary: "دخول الفريق" },
    "500": { chip: "خطأ 500 · عطل تقني", title: "حدث عطل من جهتنا.", text: "المشكلة ليست منك. أعد المحاولة بعد لحظات، وإذا تكرر الأمر أرسل إلينا المرجع أدناه وسنتابعه.", primary: "أعد المحاولة", secondary: "العودة إلى الرئيسية" },
    "503": { chip: "خطأ 503 · صيانة", title: "نعمل على تحسين الموقع. نعود قريبًا جدًا.", text: "يجري الآن تحديث قصير. مشاريعك وملفاتك وفواتيرك في أمان. عُد بعد بضع دقائق.", primary: "أعد المحاولة", secondary: "راسلنا" },
    offline: { chip: "لا يوجد اتصال", title: "أنت غير متصل بالإنترنت.", text: "تحقق من شبكة الواي فاي أو بيانات الهاتف. ستُحمَّل الصفحة من جديد تلقائيًا عند عودة الاتصال.", primary: "أعد المحاولة" },
  },
};

const LINKS: Record<Lang, Record<string, [string, string]>> = {
  en: { work: ["Our work", "Apps we built in Mauritania"], services: ["Services", "Web, mobile and AI"], how: ["How we work", "From idea to launch"], contact: ["Contact", "We reply within one working day"], space: ["Client space", "Follow your project"], privacy: ["Privacy", "Your data, protected"], home: ["Home", "Start again from the top"], signin: ["Sign in", "With a link sent by email"] },
  fr: { work: ["Nos réalisations", "Des applications livrées en Mauritanie"], services: ["Services", "Web, mobile et IA"], how: ["Notre méthode", "De l’idée au lancement"], contact: ["Contact", "Réponse sous un jour ouvré"], space: ["Espace client", "Suivez votre projet"], privacy: ["Confidentialité", "Vos données protégées"], home: ["Accueil", "Repartir du début"], signin: ["Connexion", "Avec un lien reçu par e-mail"] },
  ar: { work: ["أعمالنا", "تطبيقات أنجزناها في موريتانيا"], services: ["الخدمات", "ويب وجوال وذكاء اصطناعي"], how: ["طريقة عملنا", "من الفكرة إلى الإطلاق"], contact: ["اتصل بنا", "نرد خلال يوم عمل واحد"], space: ["مساحة العميل", "تابع مشروعك"], privacy: ["الخصوصية", "كيف نحمي بياناتك"], home: ["الرئيسية", "ابدأ من جديد"], signin: ["تسجيل الدخول", "برابط يصلك بالبريد"] },
};
const UI: Record<Lang, { more: string; ref: string; back: string; lang: string; online: string }> = {
  en: { more: "Where to next", ref: "Reference", back: "BJB home", lang: "Language", online: "Back online. Reloading…" },
  fr: { more: "Où aller maintenant", ref: "Référence", back: "Accueil BJB", lang: "Langue", online: "Connexion rétablie. Rechargement…" },
  ar: { more: "إلى أين الآن", ref: "المرجع", back: "الصفحة الرئيسية لـ BJB", lang: "اللغة", online: "عاد الاتصال. جارٍ التحميل…" },
};

const PATHS: Record<string, string> = { work: "/work", services: "/services", how: "/how-we-work", contact: "/contact", space: "/client-space", privacy: "/privacy", home: "/", signin: "/sign-in" };
const PICKS: Record<ErrorCode, string[]> = {
  "404": ["work", "services", "how", "contact"],
  "403": ["home", "space", "contact", "privacy"],
  "401": ["home", "space", "contact", "privacy"],
  "500": ["home", "work", "contact", "services"],
  "503": [],
  offline: [],
};
const ICON: Record<string, string> = {
  work: "M3 7h18v13H3zM8 7V4h8v3",
  services: "M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  how: "M4 6h16M4 12h10M4 18h6",
  contact: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  space: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  privacy: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  signin: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3",
};

const noop = () => () => {};
const LANGS: [Lang, string][] = [["fr", "FR"], ["ar", "ع"], ["en", "EN"]];
const asLang = (l: string | undefined): Lang => (l === "ar" || l === "en" ? l : "fr");

export function ErrorPage({ code, locale, digest, onRetry }: { code: ErrorCode; locale?: string; digest?: string; onRetry?: () => void }) {
  // Without a locale (the root 404 and global error), read it from the address once in the browser.
  const [picked, setLang] = useState<Lang | null>(null);
  const found = useSyncExternalStore(
    noop,
    () => asLang(locale ?? window.location.pathname.split("/")[1]),
    () => asLang(locale),
  );
  const lang = picked ?? found;
  const [back, setBack] = useState(false);
  useEffect(() => {
    if (code !== "offline") return;
    const on = () => { setBack(true); setTimeout(() => window.location.reload(), 900); };
    window.addEventListener("online", on);
    return () => window.removeEventListener("online", on);
  }, [code]);

  const c = COPY[lang][code];
  const ui = UI[lang];
  const L = LINKS[lang];
  const href = (p: string) => `/${lang}${p === "/" ? "" : p}`;
  const retry = () => (onRetry ? onRetry() : window.location.reload());
  const primary =
    code === "404" ? { href: href("/") } : code === "403" ? { href: href("/client") } : code === "401" ? { href: href("/sign-in") } : { onClick: retry };
  const secondary =
    code === "404" ? href("/start") : code === "403" ? href("/sign-in") : code === "401" ? href("/sign-in/team") : code === "500" ? href("/") : code === "503" ? "mailto:hello@bjb.mr" : "";
  const otherLang = (l: Lang) => {
    if (typeof window === "undefined") return `/${l}`;
    const parts = window.location.pathname.split("/");
    if (["fr", "ar", "en"].includes(parts[1])) parts[1] = l;
    else return `/${l}`;
    return parts.join("/") + window.location.search;
  };

  return (
    <div className={`ep ep-${code}`} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <style>{CSS}</style>
      <header className="ep-top">
        <a href={href("/")} aria-label={ui.back} className="ep-logo">
          <LogoMark tone="color" title="BJB" className="" style={{ height: 22, width: "auto", display: "block" }} />
        </a>
        <nav className="ep-langs" aria-label={ui.lang}>
          {LANGS.map(([l, t]) => (
            <a key={l} href={otherLang(l)} className={l === lang ? "on" : ""} aria-current={l === lang ? "true" : undefined} lang={l} onClick={(e) => { if (!locale) { e.preventDefault(); setLang(l); } }}>
              {t}
            </a>
          ))}
        </nav>
      </header>

      <main className="ep-main">
        <section className="ep-copy">
          <span className="ep-chip ep-in" style={{ animationDelay: ".05s" }}><i />{c.chip}</span>
          <h1 className="ep-h ep-in" style={{ animationDelay: ".12s" }}>{c.title}</h1>
          <p className="ep-p ep-in" style={{ animationDelay: ".2s" }}>{c.text}</p>
          {back && <p className="ep-online" role="status">{ui.online}</p>}
          <div className="ep-acts ep-in" style={{ animationDelay: ".28s" }}>
            {"href" in primary ? (
              <a className="ep-btn bp" href={primary.href}>{c.primary}<Arrow /></a>
            ) : (
              <button type="button" className="ep-btn bp" onClick={primary.onClick}><Retry />{c.primary}</button>
            )}
            {c.secondary && secondary && <a className="ep-btn bo" href={secondary}>{c.secondary}</a>}
          </div>
          {PICKS[code].length > 0 && (
            <div className="ep-more ep-in" style={{ animationDelay: ".36s" }}>
              <small>{ui.more}</small>
              <div className="ep-links">
                {PICKS[code].map((k, i) => (
                  <a key={k} href={href(PATHS[k])} className="ep-link" style={{ animationDelay: `${0.42 + i * 0.06}s` }}>
                    <i><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={ICON[k]} /></svg></i>
                    <span><b>{L[k][0]}</b><small>{L[k][1]}</small></span>
                    <Arrow />
                  </a>
                ))}
              </div>
            </div>
          )}
          {digest && <p className="ep-ref">{ui.ref}: <code>{digest}</code></p>}
        </section>

        <figure className="ep-art" aria-hidden="true">
          <svg className="ep-lat" width="100%" height="100%">
            <defs>
              <pattern id="eplat" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M28 5 51 28 28 51 5 28Z" fill="none" stroke="#FFFFFF" strokeWidth="1" /></pattern>
              <radialGradient id="epglow" cx=".75" cy=".15" r=".7"><stop offset="0" stopColor="#CA2228" stopOpacity=".38" /><stop offset="1" stopColor="#CA2228" stopOpacity="0" /></radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#eplat)" />
            <rect width="100%" height="100%" fill="url(#epglow)" />
          </svg>
          <svg className="ep-scene" viewBox="0 0 520 520">
            <Numeral code={code} />
            <Scene code={code} />
          </svg>
          <span className="ep-orb o1" /><span className="ep-orb o2" />
        </figure>
      </main>
    </div>
  );
}

const Arrow = () => (
  <svg className="ep-arr" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const Retry = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M8 16H3v5" /></svg>
);

function Numeral({ code }: { code: ErrorCode }) {
  if (code === "offline") return null;
  return (
    <g className="ep-num">
      <text x="260" y="196" textAnchor="middle" className="ep-num-s">{code}</text>
      <text x="260" y="196" textAnchor="middle" className="ep-num-f">{code}</text>
    </g>
  );
}

function Scene({ code }: { code: ErrorCode }) {
  switch (code) {
    case "404":
      return (
        <g>
          <path className="ep-road" d="M40 470 C 120 430 110 360 190 350 S 300 380 330 320 S 400 250 452 262" />
          <path className="ep-trail" d="M40 470 C 120 430 110 360 190 350 S 300 380 330 320 S 400 250 452 262" />
          <circle cx="40" cy="470" r="7" fill="#FFFFFF" />
          <g className="ep-pulse"><circle cx="452" cy="262" r="18" /><circle cx="452" cy="262" r="18" style={{ animationDelay: "1s" }} /></g>
          <g className="ep-pin"><path d="M452 262c-14-18-22-30-22-42a22 22 0 0 1 44 0c0 12-8 24-22 42z" fill="#CA2228" /><circle cx="452" cy="220" r="8" fill="#FFFFFF" /></g>
          <g className="ep-bubble"><rect x="426" y="132" width="54" height="40" rx="14" fill="#FFFFFF" /><path d="M446 172l6 12 8-12z" fill="#FFFFFF" /><text x="453" y="160" textAnchor="middle" className="ep-q">?</text></g>
          <g className="ep-compass"><circle cx="110" cy="300" r="30" /><path d="M110 278l8 22-8 22-8-22z" className="ep-needle" /></g>
        </g>
      );
    case "403":
      return (
        <g>
          <path className="ep-shackle" d="M214 330v-40a46 46 0 0 1 92 0v40" />
          <rect x="186" y="320" width="148" height="128" rx="26" className="ep-body" />
          <circle cx="260" cy="374" r="14" fill="#29275F" />
          <path d="M254 380h12l4 34h-20z" fill="#29275F" />
          <rect className="ep-scan" x="170" y="318" width="180" height="4" rx="2" />
          <g className="ep-stop"><circle cx="372" cy="318" r="22" fill="#CA2228" /><path d="M362 318h20" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" /></g>
          <g className="ep-dots">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={120 + i * 70} cy="488" r="4" style={{ animationDelay: `${i * 0.18}s` }} />)}</g>
        </g>
      );
    case "401":
      return (
        <g>
          <g className="ep-mail"><rect x="96" y="318" width="178" height="120" rx="18" fill="#FFFFFF" /><path d="M104 330l81 58 81-58" fill="none" stroke="#C9C8E4" strokeWidth="5" strokeLinejoin="round" /></g>
          <g className="ep-link1"><rect x="282" y="364" width="52" height="26" rx="13" className="ep-chain" /></g>
          <g className="ep-link2"><rect x="338" y="364" width="52" height="26" rx="13" className="ep-chain" /></g>
          <g transform="translate(400 300)">
            <circle r="46" className="ep-clock" />
            <path d="M0 -30v30" className="ep-hand h1" />
            <path d="M0 0h22" className="ep-hand h2" />
            <circle r="5" fill="#FFFFFF" />
          </g>
          <text x="400" y="226" textAnchor="middle" className="ep-tag">15:00</text>
        </g>
      );
    case "500":
      return (
        <g>
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(${120 + r * 100} ${292 + (r === 1 ? -18 : 0)})`} className={`ep-rack r${r}`}>
              <rect width="84" height="160" rx="14" className="ep-rackbox" />
              {[0, 1, 2, 3].map((s) => (
                <g key={s} transform={`translate(12 ${14 + s * 36})`}>
                  <rect width="60" height="26" rx="7" className="ep-slot" />
                  <circle cx="12" cy="13" r="4" className={`ep-led ${r === 1 && s === 1 ? "bad" : ""}`} style={{ animationDelay: `${(r * 4 + s) * 0.17}s` }} />
                  <path d="M24 13h26" className="ep-vent" />
                </g>
              ))}
            </g>
          ))}
          <path className="ep-spark" d="M262 250l-14 22h16l-12 24" />
          <path className="ep-smoke" d="M262 230c-10-14 10-20 0-34s10-20 0-32" />
        </g>
      );
    case "503":
      return (
        <g>
          <g className="ep-gear g1" style={{ transformOrigin: "200px 350px" }}><Gear cx={200} cy={350} r={58} /></g>
          <g className="ep-gear g2" style={{ transformOrigin: "306px 404px" }}><Gear cx={306} cy={404} r={40} /></g>
          <rect x="120" y="470" width="280" height="12" rx="6" fill="rgba(255,255,255,.14)" />
          <rect x="120" y="470" width="280" height="12" rx="6" className="ep-prog" />
          <g transform="translate(18 -14)"><g className="ep-wrench"><path d="M380 300l-40 40m48-62a22 22 0 0 0-26 30l-46 46 12 12 46-46a22 22 0 0 0 30-26l-14 14-10-10z" /></g></g>
        </g>
      );
    case "offline":
      return (
        <g>
          <g transform="translate(0 -96)"><g className="ep-cloud"><path d="M150 250a56 56 0 0 1 108-20 46 46 0 0 1 78 36 40 40 0 0 1-8 79H166a48 48 0 0 1-16-95z" /></g></g>
          <g className="ep-wifi" transform="translate(260 430)">
            <path d="M-110 -70a156 156 0 0 1 220 0" style={{ animationDelay: ".6s" }} />
            <path d="M-74 -36a104 104 0 0 1 148 0" style={{ animationDelay: ".3s" }} />
            <path d="M-38 -2a52 52 0 0 1 76 0" style={{ animationDelay: "0s" }} />
            <circle cx="0" cy="28" r="10" fill="#FFFFFF" />
          </g>
          <path className="ep-slash" d="M150 480 370 150" />
        </g>
      );
  }
}

function Gear({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const teeth = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <g>
      {teeth.map((a) => (
        <rect key={a} x={cx - 9} y={cy - r - 12} width="18" height="24" rx="4" transform={`rotate(${a} ${cx} ${cy})`} className="ep-tooth" />
      ))}
      <circle cx={cx} cy={cy} r={r} className="ep-gearbody" />
      <circle cx={cx} cy={cy} r={r * 0.36} fill="#29275F" />
    </g>
  );
}

const CSS = `
.ep{min-height:100vh;min-height:100dvh;display:grid;grid-template-rows:auto 1fr;background:#F6F6F9;color:#14132E;font-family:var(--font-sans,"Instrument Sans Variable",system-ui,sans-serif);overflow-x:hidden}
.ep[dir=rtl]{font-family:var(--font-arabic,"IBM Plex Sans Arabic",system-ui,sans-serif)}
.ep *{box-sizing:border-box}
.ep a{color:inherit;text-decoration:none}
.ep-top{display:flex;align-items:center;justify-content:space-between;padding:22px clamp(20px,4vw,56px)}
.ep-logo{display:inline-flex;padding:8px 0}
.ep-langs{display:flex;gap:4px;padding:4px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E6EE}
.ep-langs a{min-width:38px;height:32px;padding:0 10px;border-radius:999px;display:grid;place-items:center;font-size:13px;font-weight:600;color:#5B5A75;transition:background .2s,color .2s}
.ep-langs a:hover{background:#F1F1F6}.ep-langs a.on{background:#29275F;color:#FFFFFF}
.ep-main{width:100%;max-width:1320px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(28px,5vw,72px);align-items:center;padding:8px clamp(20px,4vw,56px) 48px}
.ep-copy{display:flex;flex-direction:column;gap:20px;min-width:0}
.ep-chip{align-self:flex-start;display:inline-flex;align-items:center;gap:9px;height:34px;padding:0 14px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E6EE;font-size:13px;font-weight:700;color:#29275F;letter-spacing:.01em}
.ep-chip i{width:8px;height:8px;border-radius:50%;background:#CA2228;box-shadow:0 0 0 0 rgba(202,34,40,.5);animation:ep-ping 2s infinite}
.ep-h{margin:0;font-family:var(--font-display,"Archivo Variable",sans-serif);font-weight:800;font-size:clamp(36px,5.2vw,66px);line-height:1.02;letter-spacing:-.025em;color:#14132E;text-wrap:balance}
.ep[dir=rtl] .ep-h{font-family:var(--font-arabic-display,"Reem Kufi Variable",sans-serif);letter-spacing:0;line-height:1.25}
.ep-p{margin:0;max-width:540px;font-size:clamp(16px,1.4vw,18.5px);line-height:1.6;color:#4A4968}
.ep-online{margin:0;font-weight:600;color:#0D7A50}
.ep-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:4px}
.ep-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 24px;border-radius:999px;font-size:15.5px;font-weight:700;cursor:pointer;border:none;font-family:inherit;transition:transform .2s,box-shadow .2s,background .2s}
.ep-btn svg{fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ep-btn.bp{background:#29275F;color:#FFFFFF;box-shadow:0 14px 30px -16px rgba(41,39,95,.8)}
.ep-btn.bp:hover{transform:translateY(-2px);box-shadow:0 20px 36px -16px rgba(41,39,95,.85)}
.ep-btn.bo{background:#FFFFFF;color:#29275F;box-shadow:inset 0 0 0 1.5px #D9D8E6}
.ep-btn.bo:hover{box-shadow:inset 0 0 0 1.5px #29275F}
.ep-btn:focus-visible,.ep-link:focus-visible,.ep-langs a:focus-visible{outline:3px solid #CA2228;outline-offset:3px}
.ep-arr{transition:transform .2s}
.ep[dir=rtl] .ep-arr{transform:scaleX(-1)}
.ep-btn:hover .ep-arr{transform:translateX(3px)}.ep[dir=rtl] .ep-btn:hover .ep-arr{transform:scaleX(-1) translateX(3px)}
.ep-more{display:flex;flex-direction:column;gap:12px;margin-top:10px}
.ep-more>small{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8B8AA3}
.ep[dir=rtl] .ep-more>small{letter-spacing:0}
.ep-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ep-link{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:#FFFFFF;box-shadow:0 0 0 1px #E8E8EF;transition:transform .2s,box-shadow .2s;animation:ep-up .7s cubic-bezier(.2,.8,.2,1) both;min-width:0}
.ep-link:hover{transform:translateY(-2px);box-shadow:0 0 0 1px #D4D3E3,0 14px 26px -18px rgba(41,39,95,.45)}
.ep-link>i{width:40px;height:40px;border-radius:12px;background:#EEEEF6;color:#29275F;display:grid;place-items:center;flex:none}
.ep-link>i svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ep-link>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.ep-link b{font-size:15px}.ep-link small{font-size:12.5px;color:#6E6D88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ep-link .ep-arr{color:#8B8AA3;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ep-link:hover .ep-arr{color:#CA2228;transform:translateX(3px)}.ep[dir=rtl] .ep-link:hover .ep-arr{transform:scaleX(-1) translateX(3px)}
.ep-ref{margin:0;font-size:13px;color:#6E6D88}.ep-ref code{font-family:ui-monospace,monospace;padding:3px 8px;border-radius:8px;background:#EEEEF6;color:#29275F;user-select:all}
.ep-art{position:relative;margin:0;width:100%;aspect-ratio:1/1;max-height:calc(100dvh - 150px);justify-self:center;border-radius:36px;overflow:hidden;background:radial-gradient(120% 120% at 15% 0%,#3A3772 0%,#29275F 42%,#15143A 100%);box-shadow:0 40px 80px -44px rgba(21,20,58,.75),inset 0 0 0 1px rgba(255,255,255,.06);animation:ep-pop .9s cubic-bezier(.2,.8,.2,1) both}
.ep-lat{position:absolute;inset:0;opacity:.07}
.ep-scene{position:relative;width:100%;height:100%;display:block}
.ep-orb{position:absolute;border-radius:50%;filter:blur(40px);opacity:.5;pointer-events:none}
.ep-orb.o1{width:40%;height:40%;left:-10%;bottom:-12%;background:#5B57B8;animation:ep-float 9s ease-in-out infinite}
.ep-orb.o2{width:26%;height:26%;right:6%;top:8%;background:#CA2228;opacity:.28;animation:ep-float 7s ease-in-out infinite reverse}
.ep-num text{font-family:var(--font-display,"Archivo Variable",sans-serif);font-weight:800;font-size:150px;letter-spacing:-6px}
.ep-num-s{fill:none;stroke:rgba(255,255,255,.55);stroke-width:1.6;stroke-dasharray:900;stroke-dashoffset:900;animation:ep-draw 2.2s cubic-bezier(.4,0,.2,1) .2s forwards}
.ep-num-f{fill:#FFFFFF;opacity:0;animation:ep-fill 1s ease 1.6s forwards}
/* 404 */
.ep-road{fill:none;stroke:rgba(255,255,255,.12);stroke-width:18;stroke-linecap:round}
.ep-trail{fill:none;stroke:#FFFFFF;stroke-width:3;stroke-dasharray:10 12;stroke-linecap:round;animation:ep-march 1.6s linear infinite}
.ep-pin{animation:ep-bounce 2.4s cubic-bezier(.3,0,.3,1) infinite;transform-origin:452px 262px}
.ep-pulse circle{fill:none;stroke:#CA2228;stroke-width:2;transform-origin:452px 262px;animation:ep-ring 2s ease-out infinite}
.ep-bubble{animation:ep-bob 3s ease-in-out infinite;transform-origin:453px 172px}
.ep-q{font-family:var(--font-display,"Archivo Variable",sans-serif);font-weight:800;font-size:26px;fill:#29275F}
.ep-compass circle{fill:rgba(255,255,255,.08);stroke:rgba(255,255,255,.3);stroke-width:2}
.ep-needle{fill:#CA2228;transform-origin:110px 300px;animation:ep-wobble 3.2s ease-in-out infinite}
/* 403 */
.ep-shackle{fill:none;stroke:#C9C8E4;stroke-width:18;stroke-linecap:round;animation:ep-lock 2.6s cubic-bezier(.5,0,.2,1) infinite}
.ep-body{fill:#FFFFFF}
.ep-scan{fill:#CA2228;opacity:.85;animation:ep-scan 2.6s ease-in-out infinite}
.ep-stop{transform-origin:372px 318px;animation:ep-beat 1.3s ease-in-out infinite}
.ep-dots circle{fill:#FFFFFF;opacity:.2;animation:ep-blink 1.2s ease-in-out infinite}
/* 401 */
.ep-mail{animation:ep-bob 3.4s ease-in-out infinite;transform-origin:185px 378px}
.ep-chain{fill:none;stroke:#FFFFFF;stroke-width:6}
.ep-link1{animation:ep-apart1 2.8s ease-in-out infinite}.ep-link2{animation:ep-apart2 2.8s ease-in-out infinite}
.ep-clock{fill:rgba(255,255,255,.08);stroke:#FFFFFF;stroke-width:4}
.ep-hand{stroke:#FFFFFF;stroke-width:5;stroke-linecap:round}
.ep-hand.h1{animation:ep-spin 2.4s linear infinite}.ep-hand.h2{stroke:#CA2228;animation:ep-spin 14s linear infinite}
.ep-tag{font-family:ui-monospace,monospace;font-size:18px;font-weight:700;fill:#FF7A80;animation:ep-blink 1s steps(2) infinite}
/* 500 */
.ep-rackbox{fill:rgba(255,255,255,.08);stroke:rgba(255,255,255,.22);stroke-width:2}
.ep-rack.r1 .ep-rackbox{fill:rgba(255,255,255,.14)}
.ep-slot{fill:rgba(10,10,40,.45)}
.ep-led{fill:#3EDC97;animation:ep-blink 1.4s ease-in-out infinite}
.ep-led.bad{fill:#CA2228;animation:ep-blink .45s steps(2) infinite}
.ep-vent{stroke:rgba(255,255,255,.25);stroke-width:3;stroke-dasharray:3 4}
.ep-rack.r1{animation:ep-shake .5s linear infinite;transform-box:fill-box}
.ep-spark{fill:none;stroke:#F2C45A;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;animation:ep-flick 1.1s steps(3) infinite}
.ep-smoke{fill:none;stroke:rgba(255,255,255,.35);stroke-width:4;stroke-linecap:round;stroke-dasharray:6 10;animation:ep-rise 2s linear infinite}
/* 503 */
.ep-tooth,.ep-gearbody{fill:#FFFFFF}
.ep-gear.g2 .ep-tooth,.ep-gear.g2 .ep-gearbody{fill:#C9C8E4}
.ep-gear.g1{animation:ep-spin 7s linear infinite}.ep-gear.g2{animation:ep-spin 5s linear infinite reverse}
.ep-prog{fill:#CA2228;transform-origin:120px 476px;animation:ep-load 3.2s cubic-bezier(.6,0,.3,1) infinite}
.ep-wrench path{fill:none;stroke:#F2C45A;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
.ep-wrench{transform-origin:360px 300px;animation:ep-wobble 2.2s ease-in-out infinite}
/* offline */
.ep-cloud path{fill:rgba(255,255,255,.1);stroke:rgba(255,255,255,.35);stroke-width:3}
.ep-cloud{animation:ep-drift 6s ease-in-out infinite}
.ep-wifi path{fill:none;stroke:#FFFFFF;stroke-width:16;stroke-linecap:round;animation:ep-fade 2.4s ease-in-out infinite}
.ep-slash{stroke:#CA2228;stroke-width:14;stroke-linecap:round;stroke-dasharray:340;stroke-dashoffset:340;animation:ep-draw 1s cubic-bezier(.4,0,.2,1) .6s forwards}
/* entrance */
.ep-in{animation:ep-up .8s cubic-bezier(.2,.8,.2,1) both}
@keyframes ep-up{from{opacity:0;transform:translateY(16px)}}
@keyframes ep-pop{from{opacity:0;transform:translateY(20px) scale(.97)}}
@keyframes ep-ping{0%{box-shadow:0 0 0 0 rgba(202,34,40,.5)}70%,100%{box-shadow:0 0 0 10px rgba(202,34,40,0)}}
@keyframes ep-draw{to{stroke-dashoffset:0}}
@keyframes ep-fill{to{opacity:1}}
@keyframes ep-march{to{stroke-dashoffset:-44}}
@keyframes ep-bounce{0%,100%{transform:translateY(0)}45%{transform:translateY(-16px)}60%{transform:translateY(0) scale(1.04,.96)}}
@keyframes ep-ring{from{transform:scale(.4);opacity:.9}to{transform:scale(3);opacity:0}}
@keyframes ep-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes ep-wobble{0%,100%{transform:rotate(-24deg)}50%{transform:rotate(28deg)}}
@keyframes ep-lock{0%,30%{transform:translateY(-14px)}45%,85%{transform:translateY(0)}100%{transform:translateY(-14px)}}
@keyframes ep-scan{0%,100%{transform:translateY(0)}50%{transform:translateY(126px)}}
@keyframes ep-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes ep-blink{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes ep-apart1{0%,100%{transform:translateX(0)}50%{transform:translateX(-10px) rotate(-6deg)}}
@keyframes ep-apart2{0%,100%{transform:translateX(0)}50%{transform:translateX(12px) rotate(8deg)}}
@keyframes ep-spin{to{transform:rotate(360deg)}}
@keyframes ep-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.5px)}75%{transform:translateX(1.5px)}}
@keyframes ep-flick{0%{opacity:1}50%{opacity:.2}100%{opacity:.9}}
@keyframes ep-rise{to{stroke-dashoffset:-32}}
@keyframes ep-load{0%{transform:scaleX(0)}70%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}
@keyframes ep-drift{0%,100%{transform:translateX(0)}50%{transform:translateX(12px)}}
@keyframes ep-fade{0%,100%{opacity:.15}50%{opacity:1}}
@keyframes ep-float{0%,100%{transform:translate(0,0)}50%{transform:translate(18px,-14px)}}
.ep-hand.h1,.ep-hand.h2{transform-origin:0 0}
.ep-rack{transform-box:fill-box}
@media (max-width:960px){
 .ep-main{grid-template-columns:minmax(0,1fr);gap:28px;padding-top:0}
 .ep-art{order:-1;max-width:420px;max-height:none;aspect-ratio:1/1}
}
@media (max-width:560px){
 .ep-links{grid-template-columns:minmax(0,1fr)}
 .ep-btn{flex:1 1 auto}
 .ep-art{border-radius:28px;max-width:320px}
}
@media (prefers-reduced-motion:reduce){.ep *,.ep *::before,.ep *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition:none!important}}
`;
