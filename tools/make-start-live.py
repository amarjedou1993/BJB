#!/usr/bin/env python3
"""Builds design/v13/StartLive.dc.html: the v13 Start a project board with real inputs,
validation, a local draft scope and a real submit, keeping its look unchanged."""
import re, sys
src = open("design/v13/StartProject.dc.html", encoding="utf-8").read()

def rep(old, new, count=1):
    global src
    if src.count(old) < count:
        sys.exit("not found: " + old[:80])
    src = src.replace(old, new)

rep('<textarea class="ta" rows="5">A booking app for our 3 clinics in Nouakchott. Patients book in Arabic or French, staff see the day\'s list, and patients get a WhatsApp reminder the day before.</textarea>',
    '<textarea class="ta {{ideaCls}}" rows="5" value="{{f.idea}}" onChange="{{onIdea}}" maxlength="4000" aria-invalid="{{ideaBad}}" aria-describedby="ideaerr" placeholder="For example: a booking app for our 3 clinics. Patients book in Arabic or French and get a WhatsApp reminder."></textarea>')
rep('A voice note works too.</span></label>',
    'A voice note works too.</span><sc-if value="{{ideaBad}}"><span class="err" id="ideaerr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Describe your idea in a sentence or two.</span></sc-if></label>')
rep('<button type="button" class="btn bo" style="min-height: 48px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.mic}}"></path></svg> Record a voice note</button>',
    '<a class="btn bo" href="{{waVoice}}" style="min-height: 48px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.mic}}"></path></svg> Record a voice note</a>')
rep('<input class="inp" value="Clinique Al Amal"></label>',
    '<input class="inp {{orgCls}}" value="{{f.org}}" onChange="{{onOrg}}" autocomplete="organization" maxlength="200" aria-invalid="{{orgBad}}" aria-describedby="orgerr"><sc-if value="{{orgBad}}"><span class="err" id="orgerr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Write the name of your business or organisation.</span></sc-if></label>')
rep('<div class="chips" role="group" aria-label="{{t.fieldsL}}">',
    '<div class="chips" role="group" aria-label="{{t.fieldsL}}" tabindex="-1" aria-invalid="{{fieldBad}}" aria-describedby="fielderr">')
rep('<button type="button" class="chip" aria-pressed="{{c.on}}" onClick="{{c.pick}}">{{c.t}}</button></sc-for></div></div>\n<div style="display: flex; flex-direction: column; gap: 10px"><b style="font-size: 14px">Languages your users need</b>',
    '<button type="button" class="chip" aria-pressed="{{c.on}}" onClick="{{c.pick}}">{{c.t}}</button></sc-for></div><sc-if value="{{fieldBad}}"><span class="err" id="fielderr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Pick the field closest to your business.</span></sc-if></div>\n<div style="display: flex; flex-direction: column; gap: 10px"><b style="font-size: 14px">Languages your users need</b>')
rep('<div class="chips" role="group" aria-label="{{t.langsL}}">',
    '<div class="chips" role="group" aria-label="{{t.langsL}}" tabindex="-1" aria-invalid="{{langsBad}}" aria-describedby="langserr">')
rep('<button type="button" class="chip" aria-pressed="{{c.on}}" onClick="{{c.pick}}">{{c.t}}</button></sc-for></div></div>\n<div style="display: flex; flex-direction: column; gap: 10px"><b style="font-size: 14px">When do you want to launch?</b>',
    '<button type="button" class="chip" aria-pressed="{{c.on}}" onClick="{{c.pick}}">{{c.t}}</button></sc-for></div><sc-if value="{{langsBad}}"><span class="err" id="langserr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Pick at least one language your users need.</span></sc-if></div>\n<div style="display: flex; flex-direction: column; gap: 10px"><b style="font-size: 14px">When do you want to launch?</b>')
rep('<input class="inp" value="Aminata Ba" autocomplete="name"></label>',
    '<input class="inp {{nameCls}}" value="{{f.name}}" onChange="{{onName}}" autocomplete="name" maxlength="120" aria-invalid="{{nameBad}}" aria-describedby="nameerr"><sc-if value="{{nameBad}}"><span class="err" id="nameerr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Write your full name, so we know who to ask for.</span></sc-if></label>')
rep('value="{{phoneVal}}" inputmode="tel"', 'value="{{f.phone}}" onChange="{{onPhone}}" inputmode="tel" dir="ltr"')
rep('WhatsApp number<span class="row" style="gap: 8px">', 'WhatsApp number<span class="row" dir="ltr" style="gap: 8px">')
rep('<input class="inp" type="email" placeholder="you@example.mr" autocomplete="email"></label>',
    '<input class="inp {{emailCls}}" type="email" value="{{f.email}}" onChange="{{onEmail}}" placeholder="you@example.mr" autocomplete="email" dir="ltr" maxlength="200" aria-invalid="{{emailBad}}" aria-describedby="emailerr"><sc-if value="{{emailBad}}"><span class="err" id="emailerr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Check the email address, for example you@example.mr, or leave it empty.</span></sc-if></label>')
rep('<input type="checkbox" checked style=', '<input type="checkbox" checked="{{f.consent}}" onChange="{{onConsent}}" aria-invalid="{{consentBad}}" aria-describedby="consenterr" style=')
rep('<a href="Privacy.dc.html">privacy notice</a>.</span></label>',
    '<a href="Privacy.dc.html">privacy notice</a>.</span></label><sc-if value="{{consentBad}}"><span class="err" id="consenterr"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg> Tick this box so we can contact you about your project.</span></sc-if>')
rep('<b class="d" style="font-size: 22px">Clinic booking app</b>', '<b class="d" style="font-size: 22px">{{dTitle}}</b>', 2)
rep('<span class="tag" style="background: rgba(255,255,255,.12); color: #FFFFFF">Likely package: Standard</span><span class="tag" style="background: rgba(255,255,255,.12); color: #FFFFFF">About 8 to 10 weeks</span>',
    '<span class="tag" style="background: rgba(255,255,255,.12); color: #FFFFFF">{{dPkg}}</span><span class="tag" style="background: rgba(255,255,255,.12); color: #FFFFFF">{{dWeeks}}</span>', 2)
rep('<h1 class="d h" style="margin: 0; font-size: 32px; line-height: 1.08">Thank you, Aminata. Your project is with us.</h1>',
    '<h1 class="d h" style="margin: 0; font-size: 32px; line-height: 1.08">{{thanks}}</h1>')
rep('<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #3B423E">We will message you on WhatsApp at <b>+222 •• •• 45 12</b> by <b>tomorrow, 12:00</b>, in French, to book a 30 minute call.</p>',
    '<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #3B423E">{{sentLine}}</p>')
rep('<b class="d" style="font-size: 22px; letter-spacing: .04em">BJB-2612-031</b>', '<b class="d" style="font-size: 22px; letter-spacing: .04em" dir="ltr">{{ref}}</b>')
rep('<span style="font-size: 13.5px; color: #5B635E">We also sent a copy of your answers and the draft scope to WhatsApp.</span>',
    '<span style="font-size: 13.5px; color: #5B635E">Keep this reference. We use it in every message about your project.</span>')
rep('<span style="flex: 1; font-size: 13px; color: #5B635E" class="saved">Saved on this device</span>',
    '<span style="flex: 1; font-size: 13px; color: {{saveC}}" class="saved" role="status">{{saveT}}</span>')
rep('<button type="button" class="btn bp" onClick="{{next2}}" style="min-height: 52px; min-width: 150px">{{nextT}}</button>',
    '<button type="button" class="btn bp" onClick="{{next2}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 52px; min-width: 150px">{{nextT}}</button>')

# logic: replace the Component class
start = src.index("class Component extends DCLogic")
end = src.index("</script>", start)
logic = r'''
const KINDS = ['Website', 'Mobile app', 'Client portal', 'AI assistant', 'Booking system', 'Dashboard', 'Automation', 'Not sure yet'];
const FIELDS = ['Logistics', 'Health', 'Education', 'Retail', 'Energy and mining', 'Public sector', 'Other'];
const LANGS = ['Arabic', 'French', 'English', 'Hassaniya (voice)'];
const WHENS = ['As soon as possible', 'In 1 to 3 months', 'In 3 to 6 months', 'Just exploring'];
const REPLY = ['العربية', 'Français', 'English'], REPLY_K = ['ar', 'fr', 'en'];
const REACH = ['WhatsApp', 'Phone call', 'Email'];
// Features each project type usually needs: the local draft until the AI draft is connected.
const KIND_SCOPE = [
  [['Pages in three languages', 'Arabic, French and English, right to left included'], ['Contact and lead forms', 'Sent to your team on WhatsApp and email']],
  [['iOS and Android app', 'One code base, fast on 4G'], ['Sign-in by phone number', 'One-time code by SMS or WhatsApp']],
  [['Client accounts', 'Each client sees only their own data'], ['Files and messages', 'Shared in one place, every version kept']],
  [['WhatsApp assistant', 'Answers from your own documents'], ['Hand-off to your team', 'A person takes over when it is unsure']],
  [['Online booking', 'Choose the place, the person and the time'], ['Reminders', 'Sent the day before, with a link to change the time']],
  [['Live dashboard', 'Your key numbers, refreshed every few seconds'], ['Weekly reports', 'Sent to managers every Monday']],
  [['Automated steps', 'Repetitive work done before your team arrives'], ['Checks by a person', 'Anything unusual waits for approval']],
  [['Discovery sprint', 'Two weeks to agree what to build first']],
];
const COMMON = [['Admin space', 'Your team manages content, users and settings'], ['Hosting and monitoring', 'Backups, alerts and updates after launch']];
const KEY = 'bjb-start-v13';
const EMPTY = { idea: '', org: '', name: '', phone: '', email: '', consent: true };

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { step: 1, drafted: false, drafting: false, k: [], f: -1, l: [0, 1], w: 1, r: 1, re: 0, tried: 0, form: { ...EMPTY }, busy: false, ref: '', failed: false, saved: false };
  }
  componentDidMount() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) { const d = JSON.parse(raw); this.setState({ ...d, form: { ...EMPTY, ...(d.form || {}) }, step: Math.min(d.step || 1, 4), busy: false, ref: '', tried: 0, saved: true }); }
      else if (this.props.lang) { this.setState({ r: Math.max(0, REPLY_K.indexOf(this.props.lang)) }); }
    } catch (e) { /* storage blocked: start empty */ }
  }
  persist(patch) {
    this.setState(patch, () => {
      try {
        const s = this.state;
        window.localStorage.setItem(KEY, JSON.stringify({ step: s.step, drafted: s.drafted, k: s.k, f: s.f, l: s.l, w: s.w, r: s.r, re: s.re, form: s.form }));
        if (!this.state.saved) this.setState({ saved: true });
      } catch (e) { /* ignore */ }
    });
  }
  setField(key) { return (e) => this.persist({ form: { ...this.state.form, [key]: key === 'consent' ? e.target.checked : e.target.value } }); }
  errors(step) {
    const f = this.state.form, e = {};
    if (step === 1 && f.idea.trim().length < 10) e.idea = 1;
    if (step === 2) { if (f.org.trim().length < 2) e.org = 1; if (this.state.f < 0) e.field = 1; if (!this.state.l.length) e.langs = 1; }
    if (step === 3) {
      if (f.name.trim().length < 2) e.name = 1;
      if (!/^\d{8}$/.test(f.phone.replace(/\D/g, ''))) e.phone = 1;
      if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 1;
      if (!f.consent) e.consent = 1;
    }
    return e;
  }
  focusFirstError() {
    setTimeout(() => { const el = document.querySelector('.sp [aria-invalid="true"]'); if (el && el.focus) el.focus(); }, 30);
  }
  draftScope() {
    const s = this.state, ks = s.k.length ? s.k : [7];
    const items = [];
    ks.forEach(i => (KIND_SCOPE[i] || []).forEach(x => { if (items.length < 5 && !items.some(y => y[0] === x[0])) items.push(x); }));
    COMMON.forEach(x => { if (items.length < 5) items.push(x); });
    const n = ks.filter(i => i !== 7).length;
    const size = n <= 1 ? ['Starter', '4 to 6 weeks'] : n <= 3 ? ['Standard', '8 to 10 weeks'] : ['Premium', '12 to 16 weeks'];
    const title = ks.filter(i => i !== 7).map(i => KINDS[i]).join(' + ') || 'Your project';
    return { items: items.map(([t, d]) => ({ t, d })), pkg: 'Likely package: ' + size[0], weeks: 'About ' + size[1], title };
  }
  async send() {
    const s = this.state, f = s.form;
    const payload = { idea: f.idea.trim(), kinds: s.k, business: f.org.trim(), field: s.f, langs: s.l, when: s.w, name: f.name.trim(), phone: f.phone.replace(/\D/g, ''), email: f.email.trim(), replyIn: REPLY_K[s.r], reach: s.re, consent: f.consent === true, locale: this.props.lang || 'fr' };
    this.setState({ busy: true, failed: false, srvBad: false });
    try {
      const res = this.props.submit ? await this.props.submit(payload) : { ok: false };
      if (res && res.ok) {
        try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
        this.setState({ busy: false, ref: res.ref, step: 5 });
        window.scrollTo({ top: 0 });
      } else if (res && res.error === 'invalid') {
        const st = { idea: 1, kinds: 1, business: 2, field: 2, langs: 2, when: 2, name: 3, phone: 3, email: 3, replyIn: 3, reach: 3, consent: 3 }[res.field] || 1;
        this.persist({ step: st, tried: st }); this.setState({ busy: false, failed: false, srvBad: true }); this.focusFirstError();
      } else this.setState({ busy: false, failed: true });
    } catch (e) { this.setState({ busy: false, failed: true }); }
  }
  renderVals() {
    const s = this.state, P = this.props, f = s.form, step = s.step;
    const T = P.T || (x => x);
    const err = s.tried === step ? this.errors(step) : {};
    const multi = (key, arr) => arr.map((t, i) => ({ t, on: s[key].includes(i), pick: () => this.persist({ [key]: s[key].includes(i) ? s[key].filter(x => x !== i) : s[key].concat(i) }) }));
    const one = (key, arr) => arr.map((t, i) => ({ t, on: s[key] === i, pick: () => this.persist({ [key]: i }) }));
    const H = [null,
      ['What are you building', 'Tell us your idea', 'Two or three sentences are enough. BJB AI turns them into a first scope you can check.'],
      ['About you', 'A little about your business', 'This helps us bring the right people and examples to the call.'],
      ['How we reach you', 'Where should we reply?', 'We reply within one working day, on the channel you choose.'],
      ['Check and send', 'Check your project', 'Nothing to pay and nothing to sign yet.']];
    const go = (n) => () => { this.persist({ step: n, tried: 0 }); window.scrollTo({ top: 0 }); };
    const d = this.draftScope();
    const phone = f.phone.replace(/\D/g, '');
    const phoneShown = '+222 ' + phone.replace(/(\d{2})(?=\d)/g, '$1 ');
    const sep = ' · ';
    const tr = (x) => T(x);
    return {
      rootCls: P.phone === 'yes' ? 'ph' : '', ic: IC, t: { kindsL: 'Project type', fieldsL: 'Field', langsL: 'Languages', whenL: 'Launch', replyL: 'Reply language', reachL: 'Contact method' },
      stepN: Math.min(step, 4), notSent: step < 5, sent: step === 5,
      closeT: step === 5 ? 'Close' : 'Save and leave',
      segs: [1, 2, 3, 4].map(n => ({ c: n <= step ? 'on' : '' })),
      kicker: step < 5 ? H[step][0] : '', heading: step < 5 ? H[step][1] : '', sub: step < 5 ? H[step][2] : '',
      s1: step === 1, s2: step === 2, s3: step === 3, s4: step === 4,
      f,
      onIdea: this.setField('idea'), onOrg: this.setField('org'), onName: this.setField('name'), onPhone: this.setField('phone'), onEmail: this.setField('email'), onConsent: this.setField('consent'),
      ideaBad: !!err.idea, ideaCls: err.idea ? 'bad' : '', orgBad: !!err.org, orgCls: err.org ? 'bad' : '', nameBad: !!err.name, nameCls: err.name ? 'bad' : '',
      phoneBad: !!err.phone, phoneCls: err.phone ? 'bad' : '', emailBad: !!err.email, emailCls: err.email ? 'bad' : '',
      fieldBad: !!err.field, langsBad: !!err.langs, consentBad: !!err.consent,
      waVoice: 'Contact.dc.html',
      noDraft: !s.drafted && !s.drafting, drafting: s.drafting, hasDraft: s.drafted && !s.drafting,
      draft: () => { this.setState({ drafting: true }); setTimeout(() => this.persist({ drafting: false, drafted: true }), 700); },
      scope: d.items, dTitle: d.title, dPkg: d.pkg, dWeeks: d.weeks,
      kinds: multi('k', KINDS), fields: one('f', FIELDS), langsUse: multi('l', LANGS), whens: one('w', WHENS), replyIn: one('r', REPLY), reach: one('re', REACH),
      summary: [
        { h: 'Your idea', v: f.idea.trim() + (s.k.length ? sep + s.k.map(i => tr(KINDS[i])).join(', ') : '') + (s.drafted ? sep + tr(d.pkg) + ', ' + tr(d.weeks) : ''), edit: go(1) },
        { h: 'Business', v: [f.org.trim(), s.f >= 0 ? tr(FIELDS[s.f]) : '', s.l.map(i => tr(LANGS[i])).join(', '), tr(WHENS[s.w])].filter(Boolean).join(sep), edit: go(2) },
        { h: 'Contact', v: [f.name.trim(), tr(REACH[s.re]) + ' ' + phoneShown, f.email.trim(), REPLY[s.r]].filter(Boolean).join(sep), edit: go(3) }],
      next: [
        { n: 1, t: 'We read it today', d: 'A person at BJB checks your idea and the draft scope.' },
        { n: 2, t: 'A 30 minute call', d: 'In your language, by WhatsApp or phone, within 2 working days.' },
        { n: 3, t: 'A written plan with a fixed price', d: 'Milestones, team and timeline, within 3 days of the call.' },
        { n: 4, t: 'You decide', d: 'Nothing to pay until you sign.' }],
      canBack: step > 1 && step < 5, back: go(step - 1),
      nextT: s.busy ? 'Sending…' : step === 4 ? 'Send my project' : 'Continue', busy: s.busy,
      saveT: s.failed ? 'Could not send. Check your connection and try again.' : s.srvBad ? 'One answer on this step needs a fix before we can send.' : s.saved ? 'Saved on this device' : '',
      saveC: s.failed || s.srvBad ? '#B3261E' : '#5D5C75',
      next2: () => {
        if (s.busy) return;
        if (step === 4) { this.send(); return; }
        const e = this.errors(step);
        if (Object.keys(e).length) { this.setState({ tried: step }); this.focusFirstError(); return; }
        go(step + 1)();
      },
      thanks: tr('Thank you') + (f.name.trim() ? ', ' + f.name.trim().split(' ')[0] : '') + '. ' + tr('Your project is with us.'),
      sentLine: tr('We reply within one working day, on the channel you choose.') + ' (' + tr(REACH[s.re]) + ', ' + REPLY[s.r] + ')',
      ref: s.ref,
      noop: (e) => { if (e && e.preventDefault) e.preventDefault(); }
    };
  }
}
'''
src = src[:start] + logic.strip() + "\n" + src[end:]
open("design/v13/StartLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
