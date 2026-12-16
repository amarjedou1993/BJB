"use client";
import { useEffect, useState } from "react";

/**
 * The studio's loading and error states, drawn from the AdminStates board: the same dark sidebar
 * and page frame as the studio, with skeletons while the data loads (after 8 seconds it says what
 * is slow), and a clear message with "Try again" when loading fails.
 */
const TX = {
  en: { loading: "Loading the studio", slow: "This is taking longer than usual. The database is slow to answer; the page keeps trying.", errT: "We could not load the studio", errS: "The data did not arrive. Nothing was changed and nothing was sent to clients.", retry: "Try again", home: "Go to the site", ref: "Error reference" },
  fr: { loading: "Chargement du studio", slow: "C’est plus long que d’habitude. La base de données tarde à répondre ; la page continue d’essayer.", errT: "Nous n’avons pas pu charger le studio", errS: "Les données ne sont pas arrivées. Rien n’a été modifié et rien n’a été envoyé aux clients.", retry: "Réessayer", home: "Aller sur le site", ref: "Référence de l’erreur" },
  ar: { loading: "جارٍ تحميل الاستوديو", slow: "يستغرق الأمر وقتًا أطول من المعتاد. قاعدة البيانات بطيئة في الرد، والصفحة تواصل المحاولة.", errT: "تعذّر تحميل الاستوديو", errS: "لم تصل البيانات. لم يتغير شيء ولم يُرسل شيء إلى العملاء.", retry: "أعد المحاولة", home: "اذهب إلى الموقع", ref: "مرجع الخطأ" },
};
type L = keyof typeof TX;

const CSS = `
.ast{min-height:100dvh;display:grid;grid-template-columns:280px minmax(0,1fr);background:#F4F4F7;font-family:'Instrument Sans',system-ui,sans-serif;color:#14132E}
.ast[dir=rtl]{font-family:'IBM Plex Sans Arabic','Instrument Sans',sans-serif}
.ast-sb{background:#14132E;padding:20px 14px;display:flex;flex-direction:column;gap:10px}
.ast-main{padding:36px 40px;display:flex;flex-direction:column;gap:18px;min-width:0}
.ast-sk{display:block;border-radius:12px;background:linear-gradient(90deg,#E6E6EE 0%,#F1F1F6 40%,#E6E6EE 80%);background-size:300% 100%;animation:ast-sh 1.4s ease-in-out infinite}
.ast-sb .ast-sk{background:linear-gradient(90deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,.13) 40%,rgba(255,255,255,.07) 80%);background-size:300% 100%}
.ast-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.ast-note{font-size:13.5px;color:#5D5C75}
.ast-err{display:flex;gap:14px;align-items:flex-start;max-width:640px;padding:20px;border-radius:20px;background:#FDECEC;box-shadow:inset 0 0 0 1px rgba(202,34,40,.3)}
.ast-err b{display:block;font-size:18px;margin-bottom:4px}
.ast-err p{margin:0;font-size:14.5px;line-height:1.5;color:#3B3A55}
.ast-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:99px;font:inherit;font-weight:600;font-size:14.5px;cursor:pointer;border:1px solid #29275F;text-decoration:none}
.ast-p{background:#29275F;color:#FFFFFF}.ast-o{background:#FFFFFF;color:#29275F;border-color:#D3D5DE}
@keyframes ast-sh{0%{background-position:100% 0}100%{background-position:0 0}}
@media (prefers-reduced-motion:reduce){.ast-sk{animation:none}}
@media (max-width:1180px){.ast{grid-template-columns:240px minmax(0,1fr)}}
@media (max-width:640px){.ast{grid-template-columns:minmax(0,1fr)}.ast-sb{display:none}.ast-main{padding:24px 18px}.ast-grid{grid-template-columns:minmax(0,1fr)}}
`;

function Shell({ lang, children, busy }: { lang: L; children: React.ReactNode; busy?: boolean }) {
  return (
    <div className="ast" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} aria-busy={busy || undefined}>
      <style>{CSS}</style>
      <aside className="ast-sb" aria-hidden="true">
        <span className="ast-sk" style={{ height: 52 }} />
        <span className="ast-sk" style={{ height: 36, marginBottom: 14 }} />
        {Array.from({ length: 7 }, (_, i) => <span key={i} className="ast-sk" style={{ height: 34, width: `${70 - (i % 3) * 10}%` }} />)}
      </aside>
      <main className="ast-main">{children}</main>
    </div>
  );
}

const pickLang = (l?: string): L => (l === "ar" || l === "en" ? l : "fr");

export function AdminSkeleton({ locale }: { locale?: string }) {
  const lang = pickLang(locale);
  const [slow, setSlow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setSlow(true), 8000); return () => clearTimeout(t); }, []);
  return (
    <Shell lang={lang} busy>
      <span className="ast-sk" style={{ height: 14, width: 180 }} />
      <span className="ast-sk" style={{ height: 40, width: 320 }} />
      <div className="ast-grid">
        {[0, 1, 2].map((i) => <span key={i} className="ast-sk" style={{ height: 120, borderRadius: 22 }} />)}
      </div>
      <span className="ast-sk" style={{ height: 260, borderRadius: 26 }} />
      <span className="ast-note" role="status">{slow ? TX[lang].slow : TX[lang].loading}</span>
    </Shell>
  );
}

export function AdminError({ locale, digest, onRetry }: { locale?: string; digest?: string; onRetry: () => void }) {
  const lang = pickLang(locale);
  const t = TX[lang];
  return (
    <Shell lang={lang}>
      <div className="ast-err" role="alert">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#CA2228" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>
        <span><b>{t.errT}</b><p>{t.errS}</p></span>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button type="button" className="ast-btn ast-p" onClick={onRetry}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5" /></svg>
          {t.retry}
        </button>
        <a className="ast-btn ast-o" href={`/${lang}`}>{t.home}</a>
      </div>
      {digest ? <span className="ast-note">{t.ref}: {digest}</span> : null}
    </Shell>
  );
}
