#!/usr/bin/env python3
"""Builds design/v13/SignInLive.dc.html: the v13 sign-in board wired to Better Auth
(email link for clients, password plus authenticator code for the team), same look."""
import sys
src = open("design/v13/SignIn.dc.html", encoding="utf-8").read()

def rep(old, new, count=1):
    global src
    if src.count(old) < count:
        sys.exit("not found: " + old[:90])
    src = src.replace(old, new)

rep('</style>\n</helmet>', '.code{position:relative}\n.code input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:24px;letter-spacing:2em;border:none;background:transparent;caret-color:transparent}\n.code:focus-within .cell.cur{border-color:#0D5C3F;box-shadow:0 0 0 2px #0D5C3F}\n.ferr{color:#B3261E;font-size:14px;font-weight:600}\n</style>\n</helmet>')
rep('<input class="inp" type="email" value="aminata@fleetline.mr" autocomplete="email" dir="ltr">',
    '<input class="inp" type="email" value="{{email}}" onChange="{{onEmail}}" onKeyDown="{{enterLink}}" autocomplete="email" dir="ltr" aria-invalid="{{emailBad}}" aria-describedby="emerr">')
rep('<button class="btn bp" onClick="{{sendLink}}" style="min-height: 54px">{{t.sendLink}}</button>',
    '<sc-if value="{{emailBad}}"><span class="ferr" id="emerr" role="alert">{{errText}}</span></sc-if><button class="btn bp" onClick="{{sendLink}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 54px">{{t.sendLink}}</button>')
rep('<b dir="ltr">a••••@fleetline.mr</b>', '<b dir="ltr">{{masked}}</b>')
rep('<a class="btn bp" href="Client.dc.html" style="min-height: 54px">{{t.openMail}}</a>', '<a class="btn bp" href="{{mailApp}}" style="min-height: 54px">{{t.openMail}}</a>')
rep('<button class="lnk" disabled style="color: #59615C; cursor: default">{{t.resend}}</button>',
    '<button class="lnk" disabled="{{waitOn}}" onClick="{{resend}}" style="color: {{resendC}}; cursor: {{resendCur}}">{{resendT}}</button>')
rep('<input class="inp" type="email" value="moussa@bjb.mr" autocomplete="username" dir="ltr">',
    '<input class="inp" type="email" value="{{email}}" onChange="{{onEmail}}" autocomplete="username" dir="ltr" aria-invalid="{{passBad}}">')
rep('<a href="#reset" style="font-size: 13.5px">{{t.forgot}}</a>', '<a href="Contact.dc.html" style="font-size: 13.5px">{{t.forgot}}</a>')
rep('<input class="inp" type="password" value="••••••••••••" autocomplete="current-password">',
    '<input class="inp" type="password" value="{{pass}}" onChange="{{onPass}}" onKeyDown="{{enterPass}}" autocomplete="current-password" aria-invalid="{{passBad}}" aria-describedby="pserr">')
rep('<button class="btn bp" onClick="{{toCode}}" style="min-height: 54px">{{t.cont}}</button>',
    '<sc-if value="{{passBad}}"><span class="ferr" id="pserr" role="alert">{{errText}}</span></sc-if><button class="btn bp" onClick="{{toCode}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 54px">{{t.cont}}</button>')
rep('<div class="code {{codeCls}}" role="group" aria-label="{{t.codeL}}"><sc-for list="{{digits}}" as="d" hint-placeholder-count="6"><span class="cell {{d.c}}">{{d.v}}</span></sc-for></div>',
    '<div class="code {{codeCls}}"><sc-for list="{{digits}}" as="d" hint-placeholder-count="6"><span class="cell {{d.c}}" aria-hidden="true">{{d.v}}</span></sc-for><input value="{{code}}" onChange="{{onCode}}" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="{{t.codeL}}" aria-invalid="{{codeBad}}" autofocus></div>')
rep('<a class="btn bp" href="Admin.dc.html" style="min-height: 54px">{{t.verify}}</a>',
    '<button class="btn bp" onClick="{{verify}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 54px">{{t.verify}}</button>')
rep('<input type="checkbox" checked style="width: 22px; height: 22px; accent-color: #0D5C3F; margin: 0">',
    '<input type="checkbox" checked="{{trust}}" onChange="{{onTrust}}" style="width: 22px; height: 22px; accent-color: #0D5C3F; margin: 0">')
rep('<button class="lnk" onClick="{{backPass}}">{{t.backup}}</button>', '<button class="lnk" onClick="{{toBackup}}">{{backupT}}</button>')

start = src.index("class Component extends DCLogic")
end = src.index("</script>", start)
logic = r'''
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
      resendC: s.wait > 0 ? '#59615C' : '#0D5C3F', resendCur: s.wait > 0 ? 'default' : 'pointer',
      backupT: s.backup ? m.totp : m.backup,
      toBackup: () => this.setState({ backup: !s.backup, code: '', err: '' }),
      digits,
    };
  }
}
'''
src = src[:start] + logic.strip() + "\n" + src[end:]
open("design/v13/SignInLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
