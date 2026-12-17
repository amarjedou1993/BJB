import type { Locale } from "./email-layout";

/**
 * Every message the app sends, worded in French, Arabic and English. A notice gives the subject,
 * the title and BJB's own lines; words a person wrote (a reply, a note) come in as `quote` and are
 * sent as written. `cta` is the button; `path` is where it goes (the locale is added in front).
 */
export type Vars = Record<string, string | number>;
type Out = { subject: string; title: string; lines?: string[]; cta?: string; path?: string; note?: string };
type Notice = Record<Locale, (v: Vars) => Out>;

const money = (n: number | string, l: Locale) => Number(n).toLocaleString(l === "fr" ? "fr-FR" : "en-US").replace(/\u202f/g, " ");
const M = (v: Vars, k: string, l: Locale) => money(v[k], l);
const S = (v: Vars, k: string) => String(v[k] ?? "");

export const NOTICES = {
  // ------------------------------------------------------------------ to clients
  "thread.reply": {
    fr: (v) => ({ subject: `${S(v, "first")} a répondu : ${S(v, "subject")}`, title: `${S(v, "first")} vous a répondu`, lines: [`Au sujet de « ${S(v, "subject")} » :`], cta: "Ouvrir la conversation", path: "/client?view=inbox" }),
    ar: (v) => ({ subject: `ردّ ${S(v, "first")}: ${S(v, "subject")}`, title: `ردّ عليك ${S(v, "first")}`, lines: [`بخصوص «${S(v, "subject")}»:`], cta: "افتح المحادثة", path: "/client?view=inbox" }),
    en: (v) => ({ subject: `${S(v, "first")} replied: ${S(v, "subject")}`, title: `${S(v, "first")} replied to you`, lines: [`About “${S(v, "subject")}”:`], cta: "Open the conversation", path: "/client?view=inbox" }),
  },
  "thread.new": {
    fr: (v) => ({ subject: S(v, "subject"), title: S(v, "subject"), lines: [`${S(v, "first")} vous a écrit dans votre espace projet.`], cta: "Lire et répondre", path: "/client?view=inbox" }),
    ar: (v) => ({ subject: S(v, "subject"), title: S(v, "subject"), lines: [`كتب لك ${S(v, "first")} في مساحة مشروعك.`], cta: "اقرأ وردّ", path: "/client?view=inbox" }),
    en: (v) => ({ subject: S(v, "subject"), title: S(v, "subject"), lines: [`${S(v, "first")} wrote to you in your project space.`], cta: "Read and reply", path: "/client?view=inbox" }),
  },
  "request.reply": {
    fr: (v) => ({ subject: `Votre demande : ${S(v, "request")}`, title: "Nous avons répondu à votre demande", lines: [`Au sujet de « ${S(v, "request")} » :`], cta: "Ouvrir la conversation", path: "/client?view=inbox" }),
    ar: (v) => ({ subject: `طلبك: ${S(v, "request")}`, title: "رددنا على طلبك", lines: [`بخصوص «${S(v, "request")}»:`], cta: "افتح المحادثة", path: "/client?view=inbox" }),
    en: (v) => ({ subject: `Your request: ${S(v, "request")}`, title: "We answered your request", lines: [`About “${S(v, "request")}”:`], cta: "Open the conversation", path: "/client?view=inbox" }),
  },
  "invoice.new": {
    fr: (v) => ({ subject: `Facture ${S(v, "number")} : ${M(v, "amount", "fr")} MRU`, title: `Nouvelle facture : ${M(v, "amount", "fr")} MRU`, lines: [`La facture ${S(v, "number")} pour « ${S(v, "title")} » est prête.`, "Vous pouvez la régler depuis votre espace par Bankily, Masrvi, Sedad ou virement, puis y déposer votre reçu."], cta: "Voir la facture", path: "/client?view=invoices" }),
    ar: (v) => ({ subject: `الفاتورة ${S(v, "number")}: ${M(v, "amount", "ar")} أوقية`, title: `فاتورة جديدة: ${M(v, "amount", "ar")} أوقية`, lines: [`الفاتورة ${S(v, "number")} الخاصة بـ «${S(v, "title")}» جاهزة.`, "يمكنك دفعها من مساحتك عبر Bankily أو Masrvi أو Sedad أو تحويل بنكي، ثم رفع الإيصال هناك."], cta: "عرض الفاتورة", path: "/client?view=invoices" }),
    en: (v) => ({ subject: `Invoice ${S(v, "number")}: ${M(v, "amount", "en")} MRU`, title: `New invoice: ${M(v, "amount", "en")} MRU`, lines: [`Invoice ${S(v, "number")} for “${S(v, "title")}” is ready.`, "You can pay it from your space with Bankily, Masrvi, Sedad or a bank transfer, then upload your receipt there."], cta: "See the invoice", path: "/client?view=invoices" }),
  },
  "invoice.reminder": {
    fr: (v) => ({ subject: `Rappel : facture ${S(v, "number")}`, title: `Rappel pour la facture ${S(v, "number")}`, cta: "Voir la facture", path: "/client?view=invoices" }),
    ar: (v) => ({ subject: `تذكير: الفاتورة ${S(v, "number")}`, title: `تذكير بالفاتورة ${S(v, "number")}`, cta: "عرض الفاتورة", path: "/client?view=invoices" }),
    en: (v) => ({ subject: `Reminder: invoice ${S(v, "number")}`, title: `A reminder about invoice ${S(v, "number")}`, cta: "See the invoice", path: "/client?view=invoices" }),
  },
  "payment.confirmed": {
    fr: (v) => ({ subject: `Paiement confirmé : ${S(v, "number")}`, title: "Paiement reçu, merci", lines: [`Nous avons bien reçu ${M(v, "amount", "fr")} MRU pour la facture ${S(v, "number")}. Elle apparaît maintenant comme payée, et le reçu est rangé dans Fichiers, rubrique Contrats.`], cta: "Voir mes factures", path: "/client?view=invoices" }),
    ar: (v) => ({ subject: `تأكيد الدفع: ${S(v, "number")}`, title: "وصلنا الدفع، شكرًا", lines: [`استلمنا ${M(v, "amount", "ar")} أوقية للفاتورة ${S(v, "number")}. تظهر الآن مدفوعة، والإيصال محفوظ في الملفات ضمن العقود.`], cta: "عرض فواتيري", path: "/client?view=invoices" }),
    en: (v) => ({ subject: `Payment confirmed: ${S(v, "number")}`, title: "Payment received, thank you", lines: [`We received ${M(v, "amount", "en")} MRU for invoice ${S(v, "number")}. It now shows as paid, and the receipt is saved in Files under Contracts.`], cta: "See my invoices", path: "/client?view=invoices" }),
  },
  "payment.part": {
    fr: (v) => ({ subject: `Paiement partiel reçu : ${S(v, "number")}`, title: "Paiement partiel reçu, merci", lines: [`Nous avons reçu ${M(v, "amount", "fr")} MRU pour la facture ${S(v, "number")}. Il reste ${M(v, "left", "fr")} MRU à régler, depuis la facture dans votre espace.`], cta: "Voir la facture", path: "/client?view=invoices" }),
    ar: (v) => ({ subject: `استلام دفعة جزئية: ${S(v, "number")}`, title: "وصلتنا دفعة جزئية، شكرًا", lines: [`استلمنا ${M(v, "amount", "ar")} أوقية للفاتورة ${S(v, "number")}. يتبقى ${M(v, "left", "ar")} أوقية يمكنك دفعها من الفاتورة في مساحتك.`], cta: "عرض الفاتورة", path: "/client?view=invoices" }),
    en: (v) => ({ subject: `Part payment received: ${S(v, "number")}`, title: "Part payment received, thank you", lines: [`We received ${M(v, "amount", "en")} MRU for invoice ${S(v, "number")}. ${M(v, "left", "en")} MRU is still due; you can pay it from the invoice in your space.`], cta: "See the invoice", path: "/client?view=invoices" }),
  },
  "receipt.rejected": {
    fr: (v) => ({ subject: `Reçu non accepté : ${S(v, "number")}`, title: `Nous n’avons pas pu accepter votre reçu`, lines: [`Pour la facture ${S(v, "number")}, voici pourquoi :`], cta: "Déposer un nouveau reçu", path: "/client?view=invoices" }),
    ar: (v) => ({ subject: `لم يُقبل الإيصال: ${S(v, "number")}`, title: "لم نتمكن من قبول إيصالك", lines: [`بخصوص الفاتورة ${S(v, "number")}، السبب:`], cta: "ارفع إيصالًا جديدًا", path: "/client?view=invoices" }),
    en: (v) => ({ subject: `Receipt not accepted: ${S(v, "number")}`, title: "We could not accept your receipt", lines: [`For invoice ${S(v, "number")}, here is why:`], cta: "Upload a new receipt", path: "/client?view=invoices" }),
  },
  "receipt.note": {
    fr: (v) => ({ subject: `Au sujet de votre reçu : ${S(v, "number")}`, title: `Au sujet de votre reçu pour ${S(v, "number")}`, cta: "Ouvrir la facture", path: "/client?view=invoices" }),
    ar: (v) => ({ subject: `بخصوص إيصالك: ${S(v, "number")}`, title: `بخصوص إيصالك للفاتورة ${S(v, "number")}`, cta: "افتح الفاتورة", path: "/client?view=invoices" }),
    en: (v) => ({ subject: `About your receipt: ${S(v, "number")}`, title: `About your receipt for ${S(v, "number")}`, cta: "Open the invoice", path: "/client?view=invoices" }),
  },
  "review.ask": {
    fr: () => ({ subject: "Nous écririez-vous un court avis ?", title: "Votre avis compte pour nous", cta: "Écrire un avis", path: "/client?view=feedback" }),
    ar: () => ({ subject: "هل تكتب لنا تقييمًا قصيرًا؟", title: "رأيك يهمنا", cta: "اكتب تقييمًا", path: "/client?view=feedback" }),
    en: () => ({ subject: "Would you write us a short review?", title: "Your opinion matters to us", cta: "Write a review", path: "/client?view=feedback" }),
  },
  "space.ready": {
    fr: (v) => ({ subject: `Votre espace projet BJB est prêt : ${S(v, "project")}`, title: `Bienvenue, ${S(v, "first")}`, lines: [`Votre espace pour « ${S(v, "project")} » est ouvert : le plan, les écrans à valider, les fichiers et les factures, au même endroit.`, "Connectez-vous avec cette adresse e-mail : nous vous envoyons un lien, sans mot de passe."], cta: "Ouvrir mon espace" }),
    ar: (v) => ({ subject: `مساحة مشروعك على BJB جاهزة: ${S(v, "project")}`, title: `مرحبًا ${S(v, "first")}`, lines: [`مساحتك الخاصة بـ «${S(v, "project")}» مفتوحة: الخطة والشاشات للموافقة والملفات والفواتير في مكان واحد.`, "سجّل الدخول بهذا البريد، فنرسل إليك رابطًا دون كلمة مرور."], cta: "افتح مساحتي" }),
    en: (v) => ({ subject: `Your BJB project space is ready: ${S(v, "project")}`, title: `Welcome, ${S(v, "first")}`, lines: [`Your space for “${S(v, "project")}” is open: the plan, the screens to approve, the files and the invoices, in one place.`, "Sign in with this email address and we send you a link. No password needed."], cta: "Open my space" }),
  },
  "auth.link": {
    fr: () => ({ subject: "Votre lien de connexion BJB", title: "Votre lien de connexion", lines: ["Ouvrez ce lien pour vous connecter à votre espace client BJB."], cta: "Me connecter", note: "Le lien est valable 15 minutes et une seule fois. Si vous n’avez rien demandé, ignorez cet e-mail." }),
    ar: () => ({ subject: "رابط الدخول إلى BJB", title: "رابط الدخول", lines: ["افتح هذا الرابط لتسجيل الدخول إلى مساحتك على BJB."], cta: "سجّل الدخول", note: "الرابط صالح لمدة 15 دقيقة ولمرة واحدة. إن لم تطلب ذلك، تجاهل هذه الرسالة." }),
    en: () => ({ subject: "Your BJB sign-in link", title: "Your sign-in link", lines: ["Open this link to sign in to your BJB client space."], cta: "Sign in", note: "It works for 15 minutes and only once. If you did not ask for it, ignore this email." }),
  },
  "lead.reply": {
    fr: (v) => ({ subject: `BJB · ${S(v, "ref")}`, title: "Réponse à votre projet", lines: [`Référence ${S(v, "ref")}.`], note: "Répondez simplement à cet e-mail pour nous écrire." }),
    ar: (v) => ({ subject: `BJB · ${S(v, "ref")}`, title: "ردّ على مشروعك", lines: [`المرجع ${S(v, "ref")}.`], note: "يكفي أن تردّ على هذه الرسالة لتكتب لنا." }),
    en: (v) => ({ subject: `BJB · ${S(v, "ref")}`, title: "About your project", lines: [`Reference ${S(v, "ref")}.`], note: "Just reply to this email to write to us." }),
  },

  // ------------------------------------------------------------------ to the team
  "team.reply": {
    fr: (v) => ({ subject: `Nouvelle réponse de ${S(v, "name")} : ${S(v, "subject")}`, title: `${S(v, "name")} a répondu`, lines: [`Dans « ${S(v, "subject")} » :`], cta: "Ouvrir dans le studio", path: "/admin?view=inbox" }),
    ar: (v) => ({ subject: `ردّ جديد من ${S(v, "name")}: ${S(v, "subject")}`, title: `ردّ ${S(v, "name")}`, lines: [`في «${S(v, "subject")}»:`], cta: "افتح في الاستوديو", path: "/admin?view=inbox" }),
    en: (v) => ({ subject: `New reply from ${S(v, "name")}: ${S(v, "subject")}`, title: `${S(v, "name")} replied`, lines: [`In “${S(v, "subject")}”:`], cta: "Open in the studio", path: "/admin?view=inbox" }),
  },
  "team.changes": {
    fr: (v) => ({ subject: `Modifications demandées : ${S(v, "title")}`, title: `${S(v, "name")} demande des modifications`, lines: [`Sur « ${S(v, "title")} » :`], cta: "Ouvrir dans le studio", path: "/admin?view=inbox" }),
    ar: (v) => ({ subject: `طلب تعديلات: ${S(v, "title")}`, title: `يطلب ${S(v, "name")} تعديلات`, lines: [`على «${S(v, "title")}»:`], cta: "افتح في الاستوديو", path: "/admin?view=inbox" }),
    en: (v) => ({ subject: `Changes asked on ${S(v, "title")}`, title: `${S(v, "name")} asked for changes`, lines: [`On “${S(v, "title")}”:`], cta: "Open in the studio", path: "/admin?view=inbox" }),
  },
  "team.approved": {
    fr: (v) => ({ subject: `${S(v, "title")} validé`, title: `${S(v, "name")} a validé « ${S(v, "title")} »`, cta: "Ouvrir dans le studio", path: "/admin?view=inbox" }),
    ar: (v) => ({ subject: `تمت الموافقة على ${S(v, "title")}`, title: `وافق ${S(v, "name")} على «${S(v, "title")}»`, cta: "افتح في الاستوديو", path: "/admin?view=inbox" }),
    en: (v) => ({ subject: `${S(v, "title")} approved`, title: `${S(v, "name")} approved “${S(v, "title")}”`, cta: "Open in the studio", path: "/admin?view=inbox" }),
  },
  "team.receipt": {
    fr: (v) => ({ subject: `Reçu pour ${S(v, "number")}`, title: `${S(v, "name")} a envoyé un reçu`, lines: [`Reçu ${S(v, "method")} pour la facture ${S(v, "number")} (${M(v, "amount", "fr")} MRU). À vérifier dans le studio.`], cta: "Vérifier le reçu", path: "/admin?view=invoices" }),
    ar: (v) => ({ subject: `إيصال للفاتورة ${S(v, "number")}`, title: `أرسل ${S(v, "name")} إيصالًا`, lines: [`إيصال ${S(v, "method")} للفاتورة ${S(v, "number")} (${M(v, "amount", "ar")} أوقية). راجعه في الاستوديو.`], cta: "راجع الإيصال", path: "/admin?view=invoices" }),
    en: (v) => ({ subject: `Receipt for ${S(v, "number")}`, title: `${S(v, "name")} sent a receipt`, lines: [`A ${S(v, "method")} receipt for invoice ${S(v, "number")} (${M(v, "amount", "en")} MRU). Check it in the studio.`], cta: "Check the receipt", path: "/admin?view=invoices" }),
  },
  "team.request": {
    fr: (v) => ({ subject: `Nouvelle demande de ${S(v, "name")}`, title: `${S(v, "name")} a fait une demande`, lines: [`${S(v, "project")} · ${S(v, "kind")} · budget ${M(v, "budget", "fr")} MRU · ${S(v, "timing")}`], cta: "Ouvrir dans le studio", path: "/admin?view=inbox" }),
    ar: (v) => ({ subject: `طلب جديد من ${S(v, "name")}`, title: `قدّم ${S(v, "name")} طلبًا`, lines: [`${S(v, "project")} · ${S(v, "kind")} · الميزانية ${M(v, "budget", "ar")} أوقية · ${S(v, "timing")}`], cta: "افتح في الاستوديو", path: "/admin?view=inbox" }),
    en: (v) => ({ subject: `New request from ${S(v, "name")}`, title: `${S(v, "name")} asked for something`, lines: [`${S(v, "project")} · ${S(v, "kind")} · budget ${M(v, "budget", "en")} MRU · ${S(v, "timing")}`], cta: "Open in the studio", path: "/admin?view=inbox" }),
  },
  "team.review": {
    fr: (v) => ({ subject: `Nouvel avis ${S(v, "stars")} étoiles de ${S(v, "name")}`, title: `${S(v, "name")} a laissé un avis : ${S(v, "stars")}/5`, cta: "Voir les avis", path: "/admin?view=reviews" }),
    ar: (v) => ({ subject: `تقييم جديد ${S(v, "stars")} نجوم من ${S(v, "name")}`, title: `ترك ${S(v, "name")} تقييمًا: ${S(v, "stars")}/5`, cta: "عرض التقييمات", path: "/admin?view=reviews" }),
    en: (v) => ({ subject: `New ${S(v, "stars")}-star review from ${S(v, "name")}`, title: `${S(v, "name")} left a review: ${S(v, "stars")}/5`, cta: "See the reviews", path: "/admin?view=reviews" }),
  },
  "team.file": {
    fr: (v) => ({ subject: `Nouveau fichier de ${S(v, "name")} : ${S(v, "file")}`, title: `${S(v, "name")} a partagé un fichier`, lines: [`« ${S(v, "file")} » dans ${S(v, "folder")}.`], cta: "Ouvrir dans le studio", path: "/admin?view=inbox" }),
    ar: (v) => ({ subject: `ملف جديد من ${S(v, "name")}: ${S(v, "file")}`, title: `شارك ${S(v, "name")} ملفًا`, lines: [`«${S(v, "file")}» في ${S(v, "folder")}.`], cta: "افتح في الاستوديو", path: "/admin?view=inbox" }),
    en: (v) => ({ subject: `New file from ${S(v, "name")}: ${S(v, "file")}`, title: `${S(v, "name")} shared a file`, lines: [`“${S(v, "file")}” in ${S(v, "folder")}.`], cta: "Open in the studio", path: "/admin?view=inbox" }),
  },
  "team.brief": {
    fr: (v) => ({ subject: `Nouveau projet ${S(v, "ref")} : ${S(v, "business")}`, title: `Nouveau projet de ${S(v, "name")}`, lines: [`${S(v, "business")} · ${S(v, "contact")} · réponse en ${S(v, "replyIn")}`], cta: "Ouvrir le pipeline", path: "/admin?view=pipeline" }),
    ar: (v) => ({ subject: `مشروع جديد ${S(v, "ref")}: ${S(v, "business")}`, title: `مشروع جديد من ${S(v, "name")}`, lines: [`${S(v, "business")} · ${S(v, "contact")} · الرد بـ ${S(v, "replyIn")}`], cta: "افتح مسار الصفقات", path: "/admin?view=pipeline" }),
    en: (v) => ({ subject: `New project brief ${S(v, "ref")}: ${S(v, "business")}`, title: `New project from ${S(v, "name")}`, lines: [`${S(v, "business")} · ${S(v, "contact")} · reply in ${S(v, "replyIn")}`], cta: "Open the pipeline", path: "/admin?view=pipeline" }),
  },
  "team.contact": {
    fr: (v) => ({ subject: `Nouveau message ${S(v, "ref")} de ${S(v, "name")}`, title: `Message de ${S(v, "name")}`, lines: [`${S(v, "contact")} · réponse en ${S(v, "replyIn")}`], cta: "Ouvrir le pipeline", path: "/admin?view=pipeline" }),
    ar: (v) => ({ subject: `رسالة جديدة ${S(v, "ref")} من ${S(v, "name")}`, title: `رسالة من ${S(v, "name")}`, lines: [`${S(v, "contact")} · الرد بـ ${S(v, "replyIn")}`], cta: "افتح مسار الصفقات", path: "/admin?view=pipeline" }),
    en: (v) => ({ subject: `New message ${S(v, "ref")} from ${S(v, "name")}`, title: `Message from ${S(v, "name")}`, lines: [`${S(v, "contact")} · reply in ${S(v, "replyIn")}`], cta: "Open the pipeline", path: "/admin?view=pipeline" }),
  },
} satisfies Record<string, Notice>;

export type NoticeKind = keyof typeof NOTICES;

export function noticeFor(kind: NoticeKind, l: Locale, v: Vars = {}): Out {
  return (NOTICES[kind] as Notice)[l](v);
}

export const asLocale = (x: unknown): Locale => (x === "ar" || x === "en" ? x : "fr");
