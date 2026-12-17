export type Locale = "fr" | "ar" | "en";
export type EmailContent = {
  locale: Locale;
  /** The big line at the top of the card */
  title: string;
  /** Short paragraphs written by BJB's templates */
  lines?: string[];
  /** Words a person wrote (a reply, a note): shown in a quote box, as written */
  quote?: string;
  /** Who wrote the quote */
  by?: string;
  cta?: { label: string; url: string };
  /** Small print under the button, e.g. "This link works for 15 minutes." */
  note?: string;
};

const SITE = (process.env.PUBLIC_URL ?? process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
const NAVY = "#29275F", RED = "#CA2228", INK = "#1B1A33", MUTED = "#5D5C75", LINE = "#E4E4EC", BG = "#F3F3F7";

const FOOT: Record<Locale, { why: string; addr: string; site: string }> = {
  fr: { why: "Vous recevez cet e-mail parce que vous travaillez avec BJB sur un projet.", addr: "BJB SUARL · Nouakchott, Mauritanie", site: "Ouvrir bjb.mr" },
  ar: { why: "تصلك هذه الرسالة لأنك تعمل مع BJB على مشروع.", addr: "BJB SUARL · نواكشوط، موريتانيا", site: "افتح bjb.mr" },
  en: { why: "You get this email because you work with BJB on a project.", addr: "BJB SUARL · Nouakchott, Mauritania", site: "Open bjb.mr" },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Paragraphs keep the writer's line breaks. */
const para = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

/**
 * The BJB email: a white card on a light background, the navy wordmark, a red rule, the title,
 * the text, an optional quote and one navy button. Tables and inline styles only, so it looks
 * the same in Gmail, Outlook and phone mail apps. Arabic reads right to left.
 */
export function renderEmail(c: EmailContent): { html: string; text: string } {
  const rtl = c.locale === "ar";
  const dir = rtl ? "rtl" : "ltr", align = rtl ? "right" : "left";
  const font = rtl ? "Tajawal,'Segoe UI',Tahoma,Arial,sans-serif" : "'Instrument Sans','Segoe UI',Helvetica,Arial,sans-serif";
  const f = FOOT[c.locale];
  const lines = (c.lines ?? []).map((l) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:${INK}">${para(l)}</p>`).join("");
  const quote = c.quote
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px"><tr><td style="background:${BG};border-${rtl ? "right" : "left"}:3px solid ${RED};border-radius:10px;padding:16px 18px;font-size:15px;line-height:1.6;color:${INK}">${para(c.quote)}${c.by ? `<div style="margin-top:10px;font-size:13px;color:${MUTED}">${esc(c.by)}</div>` : ""}</td></tr></table>`
    : "";
  const cta = c.cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 6px"><tr><td style="border-radius:999px;background:${NAVY}"><a href="${esc(c.cta.url)}" style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:999px;font-family:${font}">${esc(c.cta.label)}</a></td></tr></table>`
    : "";
  const note = c.note ? `<p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:${MUTED}">${para(c.note)}</p>` : "";
  const pre = esc((c.lines?.[0] ?? c.quote ?? "").replace(/\s+/g, " ").slice(0, 120));

  const html = `<!DOCTYPE html>
<html lang="${c.locale}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(c.title)}</title></head>
<body style="margin:0;padding:0;background:${BG};font-family:${font}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${pre}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="max-width:560px;background:#FFFFFF;border:1px solid ${LINE};border-radius:20px;text-align:${align}">
<tr><td style="padding:28px 32px 0"><img src="${SITE}/brand/bjb-wordmark-email.png" width="80" height="26" alt="BJB" style="display:block;border:0"></td></tr>
<tr><td style="padding:18px 32px 0"><div style="height:3px;width:40px;background:${RED};border-radius:3px;${rtl ? "margin-left:auto" : ""}"></div></td></tr>
<tr><td style="padding:18px 32px 30px;font-family:${font}">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:${NAVY};font-weight:800">${esc(c.title)}</h1>
${lines}${quote}${cta}${note}
</td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="max-width:560px"><tr><td style="padding:18px 32px;font-size:12px;line-height:1.6;color:${MUTED};text-align:${align};font-family:${font}">${esc(f.why)}<br>${esc(f.addr)} · <a href="${SITE}/${c.locale}" style="color:${MUTED}">${esc(f.site)}</a></td></tr></table>
</td></tr></table>
</body></html>`;

  const text = [
    c.title,
    ...(c.lines ?? []),
    ...(c.quote ? [c.quote + (c.by ? `\n— ${c.by}` : "")] : []),
    ...(c.cta ? [`${c.cta.label}: ${c.cta.url}`] : []),
    ...(c.note ? [c.note] : []),
    `${f.addr}`,
  ].join("\n\n");
  return { html, text };
}
