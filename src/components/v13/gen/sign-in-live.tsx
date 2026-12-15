// Generated from SignInLive.dc.html by v13tools/dc2jsx.py. Do not edit by hand.
// @ts-nocheck
/* eslint-disable */
"use client";
import * as React from "react";
import { DCLogic, H, L, LogoMark, idT } from "../runtime";
const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const R=(x,y,w,h,r)=>`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const IC={
search:C(11,11,8)+'M21 21l-4.3-4.3',
bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
msg:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
folder:'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
file:'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8',
receipt:'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1ZM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11',
plus:'M5 12h14M12 5v14',down:'M6 9l6 6 6-6',right:'M9 18l6-6-6-6',left:'M15 18l-6-6 6-6',up:'M18 15l-6-6-6 6',
check:'M20 6L9 17l-5-5',checkc:C(12,12,10)+'M9 12l2 2 4-4',
spark:'M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z',
cal:R(3,4,18,18,2)+'M16 2v4M8 2v4M3 10h18',clock:C(12,12,10)+'M12 6v6l4 2',
upload:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12',
download:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'+C(9,7,4)+'M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
grid:R(3,3,7,7,1)+R(14,3,7,7,1)+R(14,14,7,7,1)+R(3,14,7,7,1),
brief:'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'+R(2,6,20,14,2),
globe:C(12,12,10)+'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20',
upr:'M7 7h10v10M7 17L17 7',arrow:'M5 12h14M12 5l7 7-7 7',
filter:'M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4',
more:C(12,12,1)+C(19,12,1)+C(5,12,1),
clip:'M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48',
send:'M22 2l-7 20-4-9-9-4ZM22 2L11 13',
shield:'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4',
zap:'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z',
trend:'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
home:'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
eye:'M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0'+C(12,12,3),
pen:'M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z',
grip:C(9,5,1)+C(9,12,1)+C(9,19,1)+C(15,5,1)+C(15,12,1)+C(15,19,1),
help:C(12,12,10)+'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01',
phone:R(5,2,14,20,2)+'M12 18h.01',monitor:R(2,3,20,14,2)+'M8 21h8M12 17v4',
pentool:'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.59 7.59'+C(11,11,2),
code:'M16 18l6-6-6-6M8 6l-6 6 6 6',
db:'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0',
lock:R(3,11,18,11,2)+'M7 11V7a5 5 0 0 1 10 0v4',x:'M18 6L6 18M6 6l12 12',
image:R(3,3,18,18,2)+C(9,9,2)+'M21 15l-3.09-3.09a2 2 0 0 0-2.82 0L6 21',
card:R(2,5,20,14,2)+'M2 10h20',
building:R(4,2,16,20,2)+'M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01',
video:'M16 13l5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5'+R(2,6,14,12,2),
layers:'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83zM2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17',
chart:'M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3',
settings:'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'+C(12,12,3),
inbox:'M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z',
play:'M6 3l14 9-14 9z',
logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
trash:'M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
star:'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
mic:R(9,2,6,13,3)+'M19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
link:'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
flag:'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
refresh:'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5',
kanban:'M6 5v11M12 5v6M18 5v14',target:C(12,12,10)+C(12,12,6)+C(12,12,2),
dollar:'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
smile:C(12,12,10)+'M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
quote:'M3 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2H4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .01-1 1.03V20c0 1 0 1 1 1zM15 21c3 0 7-1 7-8V5c0-1.25-.76-2.02-2-2h-4c-1.25 0-2 .75-2 1.97V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z',
};

const T = {
 en: { bh: 'Your project, in one place.', bl: ['Approve designs and milestones', 'Message the team in your language', 'Pay invoices with Bankily, Masrvi, Sedad or bank transfer'], help: 'Trouble signing in? WhatsApp +222 [NUMBER]',
  who: 'Who are you?', client: 'Client', team: 'BJB team',
  hC: 'Sign in to your client space', sC: 'We email you a link. No password to remember.',
  hS: 'Check your email', sS: 'Open the link on this phone or computer to sign in.',
  hE: 'This link has expired', sE: 'Sign-in links work for 15 minutes and only once.',
  hT: 'Team sign in', sT: 'Password and a 6 digit code from your authenticator app.',
  hK: 'Enter your 6 digit code', sK: 'From your authenticator app.',
  email: 'Your email', sendLink: 'Email me a sign-in link', waInstead: 'No email? Get a code on WhatsApp', noPass: 'Only people your project lead invited can sign in. Your space stays private.',
  sentTo: 'We sent a link to', valid: 'It works for 15 minutes.', openMail: 'Open my email app', resend: 'Send again in 0:42', otherEmail: 'Use another email', spam: 'Not there after 2 minutes? Look in spam or promotions, or ask for a code on WhatsApp.',
  expiredP: 'No problem. Ask for a new link and use it within 15 minutes.', newLink: 'Send me a new link', needHelp: 'Still stuck? Contact BJB',
  workEmail: 'Work email', password: 'Password', forgot: 'Forgot?', cont: 'Continue', teamNote: 'Team accounts always need a second step. Lost your phone? Ask an admin to reset it.',
  codeP: 'Open your authenticator app and type the code for BJB.', codeL: '6 digit code', badCode: 'That code did not work. 2 tries left.', verify: 'Verify and sign in', trust: 'Trust this computer for 30 days', backup: 'Use a backup code instead',
  newHere: 'New to BJB?', start: 'Start a project' },
 fr: { bh: 'Votre projet, au même endroit.', bl: ['Validez les maquettes et les étapes', 'Écrivez à l’équipe dans votre langue', 'Payez par Bankily, Masrvi, Sedad ou virement'], help: 'Un souci pour vous connecter ? WhatsApp +222 [NUMÉRO]',
  who: 'Qui êtes-vous ?', client: 'Client', team: 'Équipe BJB',
  hC: 'Accédez à votre espace client', sC: 'Nous vous envoyons un lien par e-mail. Aucun mot de passe.',
  hS: 'Regardez vos e-mails', sS: 'Ouvrez le lien sur ce téléphone ou cet ordinateur.',
  hE: 'Ce lien a expiré', sE: 'Un lien fonctionne 15 minutes, une seule fois.',
  hT: 'Connexion équipe', sT: 'Mot de passe et code à 6 chiffres de votre application.',
  hK: 'Saisissez votre code à 6 chiffres', sK: 'Depuis votre application d’authentification.',
  email: 'Votre e-mail', sendLink: 'Recevoir un lien de connexion', waInstead: 'Pas d’e-mail ? Recevoir un code sur WhatsApp', noPass: 'Seules les personnes invitées par votre chef de projet peuvent se connecter.',
  sentTo: 'Nous avons envoyé un lien à', valid: 'Il est valable 15 minutes.', openMail: 'Ouvrir ma messagerie', resend: 'Renvoyer dans 0:42', otherEmail: 'Utiliser un autre e-mail', spam: 'Rien après 2 minutes ? Regardez dans les spams, ou demandez un code WhatsApp.',
  expiredP: 'Pas de souci. Demandez un nouveau lien et utilisez-le sous 15 minutes.', newLink: 'Recevoir un nouveau lien', needHelp: 'Toujours bloqué ? Contactez BJB',
  workEmail: 'E-mail professionnel', password: 'Mot de passe', forgot: 'Oublié ?', cont: 'Continuer', teamNote: 'Les comptes équipe demandent toujours une seconde étape.',
  codeP: 'Ouvrez votre application et saisissez le code BJB.', codeL: 'Code à 6 chiffres', badCode: 'Ce code ne fonctionne pas. 2 essais restants.', verify: 'Vérifier et se connecter', trust: 'Faire confiance à cet ordinateur 30 jours', backup: 'Utiliser un code de secours',
  newHere: 'Nouveau chez BJB ?', start: 'Démarrer un projet' },
 ar: { bh: 'مشروعك في مكان واحد.', bl: ['اعتمد التصاميم والمراحل', 'راسل الفريق بلغتك', 'ادفع عبر بنكيلي أو مصرفي أو سداد أو تحويل بنكي'], help: 'مشكلة في الدخول؟ واتساب ‎+222 [الرقم]',
  who: 'من أنت؟', client: 'عميل', team: 'فريق BJB',
  hC: 'الدخول إلى فضاء العميل', sC: 'نرسل لك رابطا بالبريد. لا كلمة مرور.',
  hS: 'تفقد بريدك', sS: 'افتح الرابط على هذا الهاتف أو الحاسوب.',
  hE: 'انتهت صلاحية الرابط', sE: 'يعمل الرابط 15 دقيقة ومرة واحدة فقط.',
  hT: 'دخول الفريق', sT: 'كلمة المرور ورمز من 6 أرقام من تطبيق المصادقة.',
  hK: 'أدخل الرمز المكون من 6 أرقام', sK: 'من تطبيق المصادقة.',
  email: 'بريدك الإلكتروني', sendLink: 'أرسل لي رابط الدخول', waInstead: 'لا بريد؟ احصل على رمز عبر واتساب', noPass: 'لا يدخل إلا من دعاه مدير مشروعك. فضاؤك خاص.',
  sentTo: 'أرسلنا رابطا إلى', valid: 'يعمل لمدة 15 دقيقة.', openMail: 'افتح تطبيق البريد', resend: 'إعادة الإرسال بعد 0:42', otherEmail: 'استخدم بريدا آخر', spam: 'لم يصل بعد دقيقتين؟ تفقد الرسائل غير المرغوب فيها أو اطلب رمزا عبر واتساب.',
  expiredP: 'لا مشكلة. اطلب رابطا جديدا واستخدمه خلال 15 دقيقة.', newLink: 'أرسل لي رابطا جديدا', needHelp: 'ما زلت عالقا؟ تواصل مع BJB',
  workEmail: 'بريد العمل', password: 'كلمة المرور', forgot: 'نسيتها؟', cont: 'متابعة', teamNote: 'حسابات الفريق تحتاج دائما إلى خطوة ثانية.',
  codeP: 'افتح تطبيق المصادقة واكتب رمز BJB.', codeL: 'رمز من 6 أرقام', badCode: 'الرمز غير صحيح. بقيت محاولتان.', verify: 'تحقق وادخل', trust: 'الوثوق بهذا الحاسوب 30 يوما', backup: 'استخدم رمزا احتياطيا',
  newHere: 'جديد في BJB؟', start: 'ابدأ مشروعا' } };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MSG = {
  en: { email: 'Enter a valid email address.', pass: 'Wrong email or password.', code: 'That code did not work. Try the newest code in your app.', net: 'Something went wrong. Check your connection and try again.', backup: 'Use a backup code instead', totp: 'Use the code from my app' },
  fr: { email: 'Saisissez une adresse e-mail valide.', pass: 'E-mail ou mot de passe incorrect.', code: 'Ce code ne fonctionne pas. Essayez le code le plus récent de votre application.', net: 'Un problème est survenu. Vérifiez votre connexion et réessayez.', backup: 'Utiliser plutôt un code de secours', totp: 'Utiliser le code de mon application' },
  ar: { email: 'أدخل بريدًا إلكترونيًا صحيحًا.', pass: 'البريد أو كلمة المرور غير صحيحة.', code: 'هذا الرمز غير صحيح. جرّب أحدث رمز في تطبيقك.', net: 'حدث خطأ. تحقق من اتصالك وحاول مجددًا.', backup: 'استخدم رمزًا احتياطيًا بدلًا من ذلك', totp: 'استخدم الرمز من تطبيقي' },
};
const WAIT = 45;

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { view: p.view === 'team' ? 'tPass' : 'cEmail', email: '', pass: '', code: '', trust: true, busy: false, err: '', wait: 0, backup: false };
    this.timer = null;
  }
  componentDidMount() {
    const q = new URLSearchParams(window.location.search);
    if (q.get('error')) this.setState({ view: 'cExpired' });
  }
  componentWillUnmount() { clearInterval(this.timer); }
  get auth() { return this.props.authClient; }
  lang() { return this.props.lang || 'en'; }
  countdown() {
    clearInterval(this.timer);
    this.setState({ wait: WAIT });
    this.timer = setInterval(() => this.setState((s) => { if (s.wait <= 1) { clearInterval(this.timer); return { wait: 0 }; } return { wait: s.wait - 1 }; }), 1000);
  }
  async sendLink() {
    const email = this.state.email.trim();
    if (!EMAIL_RE.test(email)) { this.setState({ err: 'email', view: 'cEmail' }); return; }
    this.setState({ busy: true, err: '' });
    const l = this.lang();
    const { error } = await this.auth.signIn.magicLink({ email, callbackURL: '/' + l + '/client', errorCallbackURL: '/' + l + '/sign-in?error=link' });
    // An unknown email gets the same answer as a known one, so nobody can test who has an account.
    if (error && error.status >= 500) { this.setState({ busy: false, err: 'net' }); return; }
    this.setState({ busy: false, view: 'cSent' });
    this.countdown();
  }
  async signInTeam() {
    const email = this.state.email.trim();
    if (!EMAIL_RE.test(email) || !this.state.pass) { this.setState({ err: 'pass' }); return; }
    this.setState({ busy: true, err: '' });
    const { data, error } = await this.auth.signIn.email({ email, password: this.state.pass });
    if (error) { this.setState({ busy: false, err: error.status >= 500 ? 'net' : 'pass' }); return; }
    if (data && data.twoFactorRedirect) { this.setState({ busy: false, view: 'tCode', code: '', pass: '' }); return; }
    window.location.assign('/' + this.lang() + '/admin');
  }
  async verify() {
    const code = this.state.code.trim();
    if (!this.state.backup && !/^\d{6}$/.test(code)) { this.setState({ err: 'code' }); return; }
    this.setState({ busy: true, err: '' });
    const res = this.state.backup
      ? await this.auth.twoFactor.verifyBackupCode({ code, trustDevice: this.state.trust })
      : await this.auth.twoFactor.verifyTotp({ code, trustDevice: this.state.trust });
    if (res.error) { this.setState({ busy: false, err: res.error.status >= 500 ? 'net' : 'code', code: '' }); return; }
    window.location.assign('/' + this.lang() + '/admin');
  }
  renderVals() {
    const s = this.state, P = this.props;
    const lang = this.lang(), t = T[lang] || T.en, m = MSG[lang] || MSG.en;
    const v = s.view;
    const HS = { cEmail: ['hC', 'sC'], cSent: ['hS', 'sS'], cExpired: ['hE', 'sE'], tPass: ['hT', 'sT'], tCode: ['hK', 'sK'] }[v];
    const go = (x) => () => this.setState({ view: x, err: '', busy: false });
    const enter = (fn) => (e) => { if (e.key === 'Enter') { e.preventDefault(); fn(); } };
    const em = s.email.trim(), at = em.indexOf('@');
    const masked = at > 0 ? em[0] + '••••' + em.slice(at) : em;
    const digits = s.backup ? [] : Array.from({ length: 6 }, (_, i) => ({ v: s.code[i] || '', c: i === Math.min(s.code.length, 5) ? 'cur' : '' }));
    const codeBad = s.err === 'code';
    return {
      rootCls: P.phone === 'yes' ? 'ph' : '', ic: IC, t, lang, dir: lang === 'ar' ? 'rtl' : 'ltr',
      langs: [['en', 'EN'], ['fr', 'FR'], ['ar', 'ع']].map(([c, l]) => ({ code: c, t: l, on: lang === c, pick: () => {} })),
      heading: t[HS[0]], sub: t[HS[1]],
      showSeg: v === 'cEmail' || v === 'tPass', isClient: v[0] === 'c', isTeam: v[0] === 't', pickClient: go('cEmail'), pickTeam: go('tPass'),
      cEmail: v === 'cEmail', cSent: v === 'cSent', cExpired: v === 'cExpired', tPass: v === 'tPass', tCode: v === 'tCode',
      showNew: v[0] === 'c',
      email: s.email, onEmail: (e) => this.setState({ email: e.target.value, err: '' }),
      pass: s.pass, onPass: (e) => this.setState({ pass: e.target.value, err: '' }),
      code: s.code, onCode: (e) => { const val = s.backup ? e.target.value.slice(0, 11) : e.target.value.replace(/\D/g, '').slice(0, 6); this.setState({ code: val, err: '' }, () => { if (!this.state.backup && val.length === 6) this.verify(); }); },
      trust: s.trust, onTrust: (e) => this.setState({ trust: e.target.checked }),
      emailBad: s.err === 'email' || (s.err === 'net' && v === 'cEmail'), passBad: s.err === 'pass' || (s.err === 'net' && v === 'tPass'), codeBad, codeCls: codeBad ? 'bad' : '',
      errText: m[s.err] || '',
      busy: s.busy,
      sendLink: () => this.sendLink(), enterLink: enter(() => this.sendLink()),
      toCode: () => this.signInTeam(), enterPass: enter(() => this.signInTeam()),
      verify: () => this.verify(),
      useWa: () => { window.location.assign('/' + lang + '/contact'); },
      other: go('cEmail'), masked,
      mailApp: 'mailto:',
      waitOn: s.wait > 0, resend: () => { if (!s.wait) this.sendLink(); },
      resendT: s.wait > 0 ? t.resend.replace('0:42', '0:' + String(s.wait).padStart(2, '0')) : t.resend.replace(/ (in|dans|بعد) 0:42/, ''),
      resendC: s.wait > 0 ? '#595961' : '#29275F', resendCur: s.wait > 0 ? 'default' : 'pointer',
      backupT: s.backup ? m.totp : m.backup,
      toBackup: () => this.setState({ backup: !s.backup, code: '', err: '' }),
      digits,
    };
  }
}
const CSS = ".si{margin:0;background:#E7E7EB}.si *{box-sizing:border-box}.si .m{font-family:'Instrument Sans Variable','IBM Plex Sans Arabic',system-ui,sans-serif;color:#14132E;background:#EFEFF4;-webkit-font-smoothing:antialiased;font-size:16px;max-width:430px;margin:0 auto;min-height:100vh;position:relative;overflow-x:clip}.si .m[dir=rtl]{font-family:'IBM Plex Sans Arabic','Instrument Sans Variable',sans-serif}.si .d{font-family:'Archivo Variable','IBM Plex Sans Arabic',sans-serif;font-stretch:112%;font-weight:760;letter-spacing:-0.025em}.si .m[dir=rtl] .d{font-family:'Reem Kufi Variable','IBM Plex Sans Arabic',sans-serif;font-stretch:100%;font-weight:700;letter-spacing:0}.si a{color:#29275F;text-decoration:none}.si button,.si input,.si textarea,.si select{font-family:inherit;color:inherit}.si :focus-visible{outline:3px solid #EF3B42;outline-offset:2px}.si svg.i{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.si .row{display:flex;align-items:center}.si .noscroll{scrollbar-width:none}.si .noscroll::-webkit-scrollbar{display:none}.si .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:600;border:1px solid transparent;cursor:pointer;text-decoration:none}.si .bp{background:#29275F;color:#FFFFFF}.si .bo{background:#FFFFFF;color:#14132E;border-color:#D3D3DF}.si .bg{background:#CA2228;color:#FFFFFF}.si .box{margin:8px 8px 0;border-radius:28px;background:#FFFFFF;padding:36px 20px}.si .tag{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:600;white-space:nowrap}.si .ib{width:44px;height:44px;border-radius:999px;border:none;display:grid;place-items:center;cursor:pointer;background:transparent;color:inherit}.si .sheet{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:60;background:#FFFFFF;border-radius:28px 28px 0 0;box-shadow:0 -20px 60px -20px rgba(20,19,46,.4);animation:shup .35s cubic-bezier(.2,.8,.2,1)}.si .scrim{position:fixed;inset:0;z-index:55;background:rgba(20,19,46,.45)}@keyframes shup{from{transform:translate(-50%,40px);opacity:0}}@media (prefers-reduced-motion:reduce){.si *{animation:none !important;transition:none !important}}.si.ph{max-width:430px;margin:0 auto}.si .ph .foot{max-width:430px;margin:0 auto}.si{font-family:'Instrument Sans Variable','IBM Plex Sans Arabic',system-ui,sans-serif;color:#14132E;background:#EBEAF3;min-height:100vh;display:grid;grid-template-columns:1fr;-webkit-font-smoothing:antialiased}.si[dir=rtl]{font-family:'IBM Plex Sans Arabic','Instrument Sans Variable',sans-serif}.si[dir=rtl] .d{font-family:'Reem Kufi Variable','IBM Plex Sans Arabic',sans-serif;font-stretch:100%;font-weight:700;letter-spacing:0}.si .brand{display:none}.si .pane{display:flex;flex-direction:column;padding:0 16px 40px;min-height:100vh}.si .box2{width:100%;max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:18px}.si .seg{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:999px;background:#DAD9E4}.si .seg button{min-height:44px;border:none;border-radius:999px;background:transparent;font-size:14.5px;font-weight:600;cursor:pointer}.si .seg button[aria-pressed=true]{background:#FFFFFF;box-shadow:0 1px 3px rgba(20,19,46,.12)}.si .lsg{display:flex;gap:2px;padding:3px;border-radius:999px;background:#DAD9E4}.si .lsg button{min-width:44px;min-height:36px;border:none;border-radius:999px;background:transparent;font-size:13px;font-weight:700;cursor:pointer}.si .lsg button[aria-pressed=true]{background:#14132E;color:#FFFFFF}.si .lbl{font-size:14px;font-weight:600;display:flex;flex-direction:column;gap:8px}.si .inp{height:54px;border-radius:14px;border:1px solid #C7C7CE;padding:0 16px;font-size:16px;font-weight:400;background:#FFFFFF;width:100%}.si .code{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;direction:ltr}.si .code .cell{height:60px;border-radius:14px;border:1px solid #C7C7CE;background:#FFFFFF;display:grid;place-items:center;font-size:24px;font-weight:700;font-family:'Archivo Variable',sans-serif}.si .code.bad span{border-color:#B3261E;box-shadow:0 0 0 1px #B3261E}.si .code .cell.cur{border-color:#29275F;box-shadow:0 0 0 2px #29275F}.si .note{display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:16px;font-size:14px;line-height:1.45}.si .lnk{min-height:44px;display:inline-flex;align-items:center;justify-content:center;font-weight:600;font-size:14.5px;border:none;background:transparent;color:#29275F;cursor:pointer}@media (min-width:900px){.si:not(.ph){grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.si:not(.ph) .brand{display:flex;position:relative;overflow:hidden;background:linear-gradient(160deg,#29275F 0%,#15143A 100%);color:#FFFFFF;padding:48px;flex-direction:column;justify-content:space-between}.si:not(.ph) .pane{padding:0 48px 48px}.si:not(.ph) .mlogo{visibility:hidden}\n}.si .code{position:relative}.si .code input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:24px;letter-spacing:2em;border:none;background:transparent;caret-color:transparent}.si .code:focus-within .cell.cur{border-color:#29275F;box-shadow:0 0 0 2px #29275F}.si .ferr{color:#B3261E;font-size:14px;font-weight:600}\n";

export default class Board extends Component {
  constructor(p) {
    super(p);
    if (this.state && "lang" in this.state && p.lang) this.state = { ...this.state, lang: p.lang };
  }
  componentDidUpdate(pp) {
    if (pp.lang !== this.props.lang && this.state && "lang" in this.state) this.setState({ lang: this.props.lang });
  }
  render() {
    let v = this.renderVals() || {};
    if (this.props.patch) v = this.props.patch(v, this) || v;
    v.__dir = this.props.lang === "ar" ? "rtl" : "ltr";
    const T = this.props.T || idT;
    return (<>
<style dangerouslySetInnerHTML={{ __html: CSS }} />
<div className={`si ${v.rootCls ?? ''}`} lang={v.lang} dir={v.__dir}>{" "}<aside className="brand" aria-hidden="false"><svg width="100%" height="100%" aria-hidden="true" style={{"position": "absolute", "inset": "0"}}><defs><pattern id="mlat" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4 40 22 22 40 4 22Z" fill="none" stroke="#FFFFFF" strokeOpacity=".08"></path></pattern></defs><rect width="100%" height="100%" fill="url(#mlat)"></rect></svg>{" "}<L href={H("Main.dc.html")} className="row" style={{"position": "relative", "gap": "10px", "color": "#FFFFFF"}}><LogoMark tone="onDark" size={28} /><b className="d" style={{"fontSize": "20px"}}>{T("BJB")}</b></L>{" "}<div style={{"position": "relative", "display": "flex", "flexDirection": "column", "gap": "18px", "maxWidth": "520px"}}>{" "}<h2 className="d" style={{"margin": "0", "fontSize": "44px", "lineHeight": "1.05"}}>{T(v.t?.bh)}</h2>{" "}<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "12px", "fontSize": "16px", "color": "#D5D5DE"}}>{(v.t?.bl || []).map((b, b__i) => <React.Fragment key={b__i}><li className="row" style={{"gap": "10px"}}><span style={{"width": "24px", "height": "24px", "borderRadius": "999px", "background": "#CA2228", "color": "#FFFFFF", "display": "grid", "placeItems": "center", "fontSize": "12px", "fontWeight": "700", "flex": "none"}}>{T("\u2713")}</span>{T(b)}</li></React.Fragment>)}</ul>{" "}</div>{" "}<span style={{"position": "relative", "fontSize": "13px", "color": "#C8C7D3"}}>{T(v.t?.help)}</span>{" "}</aside>{" "}<main className="pane">{" "}<header className="row" style={{"height": "72px", "gap": "10px"}}><L href={H("Main.dc.html")} className="row mlogo" style={{"gap": "10px", "color": "#14132E"}}><LogoMark tone="color" size={28} /><b className="d" style={{"fontSize": "18px"}}>{T("BJB")}</b></L><span style={{"flex": "1"}}></span>{" "}<div className="lsg" role="group" aria-label={T("Language")}>{(v.langs || []).map((l, l__i) => <React.Fragment key={l__i}><button aria-pressed={l?.on} onClick={l?.pick} lang={l?.code}>{T(l?.t)}</button></React.Fragment>)}</div></header>{" "}<div style={{"flex": "1", "display": "flex", "alignItems": "center", "paddingTop": "12px"}}>{" "}<div className="box2">{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><h1 className="d" style={{"margin": "0", "fontSize": "34px", "lineHeight": "1.08"}}>{T(v.heading)}</h1><p style={{"margin": "0", "fontSize": "15.5px", "lineHeight": "1.55", "color": "#4A4964"}}>{T(v.sub)}</p></div>{" "}{v.showSeg ? <><div className="seg" role="group" aria-label={T(v.t?.who)}><button aria-pressed={v.isClient} onClick={v.pickClient}>{T(v.t?.client)}</button><button aria-pressed={v.isTeam} onClick={v.pickTeam}>{T(v.t?.team)}</button></div></> : null}{" "}{v.cEmail ? <>{" "}<label className="lbl">{T(v.t?.email)}<input className="inp" type="email" value={v.email} onChange={v.onEmail} onKeyDown={v.enterLink} autoComplete="email" dir="ltr" aria-invalid={v.emailBad} aria-describedby="emerr" /></label>{" "}{v.emailBad ? <><span className="ferr" id="emerr" role="alert">{T(v.errText)}</span></> : null}<button className="btn bp" onClick={v.sendLink} disabled={v.busy} aria-busy={v.busy} style={{"minHeight": "54px"}}>{T(v.t?.sendLink)}</button>{" "}<button className="lnk" onClick={v.useWa}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.msg}></path></svg>{T(" ")}{T(v.t?.waInstead)}</button>{" "}<div className="note" style={{"background": "#E9E9F3"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{"color": "#29275F", "marginTop": "1px"}}><path d={v.ic?.lock}></path></svg><span>{T(v.t?.noPass)}</span></div>{" "}</> : null}{" "}{v.cSent ? <>{" "}<div style={{"width": "64px", "height": "64px", "borderRadius": "20px", "background": "#E9E9F3", "color": "#29275F", "display": "grid", "placeItems": "center"}}><svg className="i" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.inbox}></path></svg></div>{" "}<p role="status" style={{"margin": "0", "fontSize": "16px", "lineHeight": "1.6", "color": "#2B2B33"}}>{T(v.t?.sentTo)}{T(" ")}<b dir="ltr">{T(v.masked)}</b>{T(". ")}{T(v.t?.valid)}</p>{" "}<L className="btn bp" href={H(v.mailApp)} style={{"minHeight": "54px"}}>{T(v.t?.openMail)}</L>{" "}<div className="row" style={{"justifyContent": "space-between", "flexWrap": "wrap", "gap": "4px"}}><button className="lnk" disabled={v.waitOn} onClick={v.resend} style={{"color": v.resendC, "cursor": v.resendCur}}>{T(v.resendT)}</button><button className="lnk" onClick={v.other}>{T(v.t?.otherEmail)}</button></div>{" "}<div className="note" style={{"background": "#FCEBEC"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{"marginTop": "1px"}}><path d={v.ic?.help}></path></svg><span>{T(v.t?.spam)}</span></div>{" "}</> : null}{" "}{v.cExpired ? <>{" "}<div style={{"width": "64px", "height": "64px", "borderRadius": "20px", "background": "#FBE3DF", "color": "#B3261E", "display": "grid", "placeItems": "center"}}><svg className="i" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg></div>{" "}<p style={{"margin": "0", "fontSize": "16px", "lineHeight": "1.6", "color": "#2B2B33"}}>{T(v.t?.expiredP)}</p>{" "}<button className="btn bp" onClick={v.sendLink} style={{"minHeight": "54px"}}>{T(v.t?.newLink)}</button>{" "}<L className="lnk" href={H("Contact.dc.html")}>{T(v.t?.needHelp)}</L>{" "}</> : null}{v.tPass ? <>{" "}<label className="lbl">{T(v.t?.workEmail)}<input className="inp" type="email" value={v.email} onChange={v.onEmail} autoComplete="username" dir="ltr" aria-invalid={v.passBad} /></label>{" "}<label className="lbl"><span className="row" style={{"justifyContent": "space-between"}}><span>{T(v.t?.password)}</span><L href={H("Contact.dc.html")} style={{"fontSize": "13.5px"}}>{T(v.t?.forgot)}</L></span><input className="inp" type="password" value={v.pass} onChange={v.onPass} onKeyDown={v.enterPass} autoComplete="current-password" aria-invalid={v.passBad} aria-describedby="pserr" /></label>{" "}{v.passBad ? <><span className="ferr" id="pserr" role="alert">{T(v.errText)}</span></> : null}<button className="btn bp" onClick={v.toCode} disabled={v.busy} aria-busy={v.busy} style={{"minHeight": "54px"}}>{T(v.t?.cont)}</button>{" "}<div className="note" style={{"background": "#E7E7EB"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{"marginTop": "1px"}}><path d={v.ic?.shield}></path></svg><span>{T(v.t?.teamNote)}</span></div>{" "}</> : null}{" "}{v.tCode ? <>{" "}<p style={{"margin": "0", "fontSize": "15.5px", "lineHeight": "1.55", "color": "#2B2B33"}}>{T(v.t?.codeP)}</p>{" "}<div className={`code ${v.codeCls ?? ''}`}>{(v.digits || []).map((d, d__i) => <React.Fragment key={d__i}><span className={`cell ${d?.c ?? ''}`} aria-hidden="true">{T(d?.v)}</span></React.Fragment>)}<input value={v.code} onChange={v.onCode} inputMode="numeric" autoComplete="one-time-code" maxLength="6" aria-label={T(v.t?.codeL)} aria-invalid={v.codeBad} autoFocus /></div>{" "}{v.codeBad ? <><span role="alert" style={{"color": "#B3261E", "fontSize": "14px", "fontWeight": "600"}}>{T(v.t?.badCode)}</span></> : null}{" "}<button className="btn bp" onClick={v.verify} disabled={v.busy} aria-busy={v.busy} style={{"minHeight": "54px"}}>{T(v.t?.verify)}</button>{" "}<label className="row" style={{"gap": "10px", "fontSize": "14px", "cursor": "pointer"}}><input type="checkbox" checked={v.trust} onChange={v.onTrust} style={{"width": "22px", "height": "22px", "accentColor": "#29275F", "margin": "0"}} />{T(v.t?.trust)}</label>{" "}<button className="lnk" onClick={v.toBackup}>{T(v.backupT)}</button>{" "}</> : null}{" "}{v.showNew ? <><p style={{"margin": "0", "paddingTop": "6px", "borderTop": "1px solid rgba(20,19,46,.1)", "fontSize": "14.5px", "color": "#4A4964"}}>{T(v.t?.newHere)}{T(" ")}<L href={H("StartProject.dc.html")} style={{"fontWeight": "600"}}>{T(v.t?.start)}</L></p></> : null}{" "}</div></div>{" "}</main>{" "}</div>
</>);
  }
}
