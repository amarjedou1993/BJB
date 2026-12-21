// Generated from StartLive.dc.html by v13tools/dc2jsx.py. Do not edit by hand.
// @ts-nocheck
/* eslint-disable */
"use client";
import * as React from "react";
import { DCLogic, H, L, LogoMark, idT } from "../runtime";
import { DatePick, Pick } from "@/components/ui/pick";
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
const CSS = ".sp{margin:0;background:#E7E7EB}.sp *{box-sizing:border-box}.sp .m{font-family:'Instrument Sans Variable','Tajawal',system-ui,sans-serif;color:#14132E;background:#EFEFF4;-webkit-font-smoothing:antialiased;font-size:16px;max-width:430px;margin:0 auto;min-height:100vh;position:relative;overflow-x:clip}.sp .m[dir=rtl]{font-family:'Tajawal','Instrument Sans Variable',sans-serif}.sp .d{font-family:'Archivo Variable','Tajawal',sans-serif;font-stretch:112%;font-weight:760;letter-spacing:-0.025em}.sp .m[dir=rtl] .d{font-family:'Tajawal','Tajawal',sans-serif;font-stretch:100%;font-weight:700;letter-spacing:0}.sp a{color:#29275F;text-decoration:none}.sp button,.sp input,.sp textarea,.sp select{font-family:inherit;color:inherit}.sp :focus-visible{outline:3px solid #EF3B42;outline-offset:2px}.sp svg.i{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.sp .row{display:flex;align-items:center}.sp .noscroll{scrollbar-width:none}.sp .noscroll::-webkit-scrollbar{display:none}.sp .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:600;border:1px solid transparent;cursor:pointer;text-decoration:none}.sp .bp{background:#29275F;color:#FFFFFF}.sp .bo{background:#FFFFFF;color:#14132E;border-color:#D3D3DF}.sp .bg{background:#CA2228;color:#FFFFFF}.sp .box{margin:8px 8px 0;border-radius:28px;background:#FFFFFF;padding:36px 20px}.sp .tag{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:999px;font-size:12.5px;font-weight:600;white-space:nowrap}.sp .ib{width:44px;height:44px;border-radius:999px;border:none;display:grid;place-items:center;cursor:pointer;background:transparent;color:inherit}.sp .sheet{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:430px;z-index:60;background:#FFFFFF;border-radius:28px 28px 0 0;box-shadow:0 -20px 60px -20px rgba(20,19,46,.4);animation:shup .35s cubic-bezier(.2,.8,.2,1)}.sp .scrim{position:fixed;inset:0;z-index:55;background:rgba(20,19,46,.45)}@keyframes shup{from{transform:translate(-50%,40px);opacity:0}}@media (prefers-reduced-motion:reduce){.sp *{animation:none !important;transition:none !important}}.sp.ph{max-width:430px;margin:0 auto}.sp .ph .foot{max-width:430px;margin:0 auto}.sp{font-family:'Instrument Sans Variable','Tajawal',system-ui,sans-serif;color:#14132E;background:#EBEAF3;min-height:100vh;-webkit-font-smoothing:antialiased}.sp .top{position:sticky;top:0;z-index:30;background:rgba(235,234,243,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}.sp .topin{max-width:1180px;margin:0 auto;height:68px;padding:0 16px;display:flex;align-items:center;gap:12px}.sp .bar{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:1180px;margin:0 auto;padding:0 16px 12px}.sp .bar span{height:6px;border-radius:6px;background:#D0CFDA}.sp .bar span.on{background:#29275F}.sp .grid{max-width:1180px;margin:0 auto;padding:8px 12px 120px;display:grid;gap:16px;grid-template-columns:1fr}.sp .card{border-radius:28px;background:#FFFFFF;padding:24px 20px;display:flex;flex-direction:column;gap:18px}.sp .aside{display:none}.sp .lbl{font-size:14px;font-weight:600;display:flex;flex-direction:column;gap:8px}.sp .inp{height:54px;border-radius:14px;border:1px solid #C7C7CE;padding:0 16px;font-size:16px;font-weight:400;background:#FFFFFF;width:100%}.sp .inp.bad{border-color:#B3261E;box-shadow:0 0 0 1px #B3261E}.sp .ta{border-radius:16px;border:1px solid #C7C7CE;padding:14px 16px;font-size:16px;font-weight:400;line-height:1.5;background:#FFFFFF;resize:vertical;width:100%}.sp .chips{display:flex;flex-wrap:wrap;gap:8px}.sp .chip{min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #C7C7CE;background:#FFFFFF;font-size:14.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px}.sp .chip[aria-pressed=true]{background:#29275F;border-color:#29275F;color:#FFFFFF}.sp .foot{position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 -1px 0 rgba(20,19,46,.08)}.sp .footin{max-width:1180px;margin:0 auto;padding:12px 16px 18px;display:flex;gap:10px;align-items:center}.sp .ai{border-radius:22px;background:linear-gradient(160deg,#29275F 0%,#15143A 100%);color:#FFFFFF;padding:20px;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:12px}.sp .li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.45}.sp .dot{width:22px;height:22px;border-radius:999px;display:grid;place-items:center;flex:none;font-size:11px;font-weight:700}.sp .sum{border-radius:18px;background:#EFEFF5;padding:16px;display:flex;flex-direction:column;gap:6px}.sp .err{color:#B3261E;font-size:13.5px;font-weight:600;display:flex;gap:6px;align-items:center}.sp .inline-ai{display:flex}@media (min-width:900px){.sp:not(.ph) .topin,.sp:not(.ph) .bar{padding-left:32px;padding-right:32px}.sp:not(.ph) .grid{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);padding:16px 32px 140px;gap:24px;align-items:start}.sp:not(.ph) .card{padding:40px;gap:22px}.sp:not(.ph) .aside{display:flex;flex-direction:column;gap:14px;position:sticky;top:110px}.sp:not(.ph) .inline-ai{display:none}.sp:not(.ph) .footin{padding:14px 32px 18px}.sp:not(.ph) h1.h{font-size:44px !important}\n}\n";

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
<div className={`sp ${v.rootCls ?? ''}`} dir={v.__dir}>{" "}<header className="top"><div className="topin"><L href={H("Main.dc.html")} aria-label={T("BJB home")} className="row" style={{"gap": "10px", "color": "#14132E"}}><LogoMark tone="color" cap={18} /></L>{" "}<span style={{"flex": "1"}}></span>{" "}{v.notSent ? <><span style={{"fontSize": "14px", "color": "#5D5C75", "fontWeight": "600"}}>{T("Step ")}{T(v.stepN)}{T(" of 4")}</span></> : null}{" "}<L href={H("Main.dc.html")} className="btn bo" style={{"minHeight": "44px", "padding": "0 16px", "fontSize": "14px"}}>{T(v.closeT)}</L></div>{" "}{v.notSent ? <><div className="bar" role="progressbar" aria-label={T("Progress")} aria-valuemin="1" aria-valuemax="4" aria-valuenow={v.stepN}>{(v.segs || []).map((g, g__i) => <React.Fragment key={g__i}><span className={g?.c}></span></React.Fragment>)}</div></> : null}{" "}</header>{" "}{v.notSent ? <>{" "}<div data-main="" className="grid">{" "}<form className="card" onSubmit={v.noop}>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><span style={{"fontSize": "13px", "fontWeight": "700", "letterSpacing": ".08em", "textTransform": "uppercase", "color": "#29275F"}}>{T(v.kicker)}</span><h1 className="d h" style={{"margin": "0", "fontSize": "30px", "lineHeight": "1.08"}}>{T(v.heading)}</h1><p style={{"margin": "0", "fontSize": "15.5px", "lineHeight": "1.55", "color": "#4A4964"}}>{T(v.sub)}</p></div>{" "}{v.s1 ? <>{" "}<label className="lbl">{T("Describe your idea in your own words")}<textarea className={`ta ${v.ideaCls ?? ''}`} rows="5" value={v.f?.idea} onChange={v.onIdea} maxLength="4000" aria-invalid={v.ideaBad} aria-describedby="ideaerr" placeholder={T("For example: a booking app for our 3 clinics. Patients book in Arabic or French and get a WhatsApp reminder.")} /><span style={{"fontSize": "13px", "fontWeight": "400", "color": "#5D5C75"}}>{T("Arabic, French or English. A voice note works too.")}</span>{v.ideaBad ? <><span className="err" id="ideaerr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Describe your idea in a sentence or two.")}</span></> : null}</label>{" "}<div className="row" style={{"gap": "10px", "flexWrap": "wrap"}}><button type="button" className="btn bg" onClick={v.draft} style={{"minHeight": "48px"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.spark}></path></svg>{T(" Draft my scope")}</button><L className="btn bo" href={H(v.waVoice)} style={{"minHeight": "48px"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.mic}></path></svg>{T(" Record a voice note")}</L></div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><b style={{"fontSize": "14px"}}>{T("Or pick what fits (any number)")}</b><div className="chips" role="group" aria-label={T(v.t?.kindsL)}>{(v.kinds || []).map((c, c__i) => <React.Fragment key={c__i}><button type="button" className="chip" aria-pressed={c?.on} onClick={c?.pick}>{T(c?.t)}</button></React.Fragment>)}</div></div>{" "}<div className="inline-ai"><div className="ai"><svg width="100%" height="100%" aria-hidden="true" style={{"position": "absolute", "inset": "0"}}><defs><pattern id="mlat" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4 40 22 22 40 4 22Z" fill="none" stroke="#FFFFFF" strokeOpacity=".08"></path></pattern></defs><rect width="100%" height="100%" fill="url(#mlat)"></rect></svg><div style={{"position": "relative", "display": "flex", "flexDirection": "column", "gap": "12px"}}>{" "}<div className="row" style={{"gap": "8px"}}><span className="tag" style={{"background": "rgba(239,59,66,.18)", "color": "#EE6A70"}}><svg className="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.spark}></path></svg>{T(" BJB AI \u00b7 draft scope")}</span></div>{" "}{v.noDraft ? <><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "1.55", "color": "#D5D5DE"}}>{T("Describe your idea and press ")}<b style={{"color": "#FFFFFF"}}>{T("Draft my scope")}</b>{T(". You get a first list of features and a likely size in a few seconds.")}</p></> : null}{" "}{v.drafting ? <><p role="status" style={{"margin": "0", "fontSize": "15px", "color": "#D5D5DE"}}>{T("Reading your idea\u2026")}</p></> : null}{" "}{v.hasDraft ? <>{" "}<b className="d" style={{"fontSize": "22px"}}>{T(v.dTitle)}</b>{" "}<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "9px"}}>{(v.scope || []).map((s, s__i) => <React.Fragment key={s__i}><li className="li"><span className="dot" style={{"background": "#CA2228", "color": "#FFFFFF"}}>{T("\u2713")}</span><span><b>{T(s?.t)}</b><br /><span style={{"color": "#C8C7D3", "fontSize": "13.5px"}}>{T(s?.d)}</span></span></li></React.Fragment>)}</ul>{" "}<div className="row" style={{"gap": "10px", "flexWrap": "wrap", "paddingTop": "4px", "borderTop": "1px solid rgba(255,255,255,.12)"}}><span className="tag" style={{"background": "rgba(255,255,255,.12)", "color": "#FFFFFF"}}>{T(v.dPkg)}</span><span className="tag" style={{"background": "rgba(255,255,255,.12)", "color": "#FFFFFF"}}>{T(v.dWeeks)}</span></div>{" "}<span style={{"fontSize": "12.5px", "color": "#C8C7D3"}}>{T("This is a draft. A person at BJB checks it before we reply, and you can change it on the call.")}</span>{" "}</> : null}{" "}</div></div></div>{" "}</> : null}{v.s2 ? <>{" "}<label className="lbl">{T("Business or organisation name")}<input className={`inp ${v.orgCls ?? ''}`} value={v.f?.org} onChange={v.onOrg} autoComplete="organization" maxLength="200" aria-invalid={v.orgBad} aria-describedby="orgerr" />{v.orgBad ? <><span className="err" id="orgerr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Write the name of your business or organisation.")}</span></> : null}</label>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><b style={{"fontSize": "14px"}}>{T("Your field")}</b><div className="chips" role="group" aria-label={T(v.t?.fieldsL)} tabIndex="-1" aria-invalid={v.fieldBad} aria-describedby="fielderr">{(v.fields || []).map((c, c__i) => <React.Fragment key={c__i}><button type="button" className="chip" aria-pressed={c?.on} onClick={c?.pick}>{T(c?.t)}</button></React.Fragment>)}</div>{v.fieldBad ? <><span className="err" id="fielderr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Pick the field closest to your business.")}</span></> : null}</div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><b style={{"fontSize": "14px"}}>{T("Languages your users need")}</b><div className="chips" role="group" aria-label={T(v.t?.langsL)} tabIndex="-1" aria-invalid={v.langsBad} aria-describedby="langserr">{(v.langsUse || []).map((c, c__i) => <React.Fragment key={c__i}><button type="button" className="chip" aria-pressed={c?.on} onClick={c?.pick}>{T(c?.t)}</button></React.Fragment>)}</div>{v.langsBad ? <><span className="err" id="langserr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Pick at least one language your users need.")}</span></> : null}</div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><b style={{"fontSize": "14px"}}>{T("When do you want to launch?")}</b><div className="chips" role="group" aria-label={T(v.t?.whenL)}>{(v.whens || []).map((c, c__i) => <React.Fragment key={c__i}><button type="button" className="chip" aria-pressed={c?.on} onClick={c?.pick}>{T(c?.t)}</button></React.Fragment>)}</div></div>{" "}<div className="row" style={{"gap": "10px", "padding": "14px 16px", "borderRadius": "16px", "background": "#E9E9F3", "fontSize": "14px", "lineHeight": "1.45", "alignItems": "flex-start"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{"color": "#29275F", "marginTop": "1px"}}><path d={v.ic?.help}></path></svg><span>{T("We do not ask for a budget here. After the call we send a written plan with a fixed price.")}</span></div>{" "}</> : null}{v.s3 ? <>{" "}<label className="lbl">{T("Your full name")}<input className={`inp ${v.nameCls ?? ''}`} value={v.f?.name} onChange={v.onName} autoComplete="name" maxLength="120" aria-invalid={v.nameBad} aria-describedby="nameerr" />{v.nameBad ? <><span className="err" id="nameerr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Write your full name, so we know who to ask for.")}</span></> : null}</label>{" "}<label className="lbl">{T("WhatsApp number")}<span className="row" dir="ltr" style={{"gap": "8px"}}><span className="inp row" style={{"width": "auto", "flex": "none", "gap": "6px", "fontWeight": "600"}}>{T("+222")}</span><input className={`inp ${v.phoneCls ?? ''}`} value={v.f?.phone} onChange={v.onPhone} inputMode="tel" dir="ltr" autoComplete="tel" aria-invalid={v.phoneBad} aria-describedby="pherr" /></span>{" "}{v.phoneBad ? <><span className="err" id="pherr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Enter the 8 digits of your WhatsApp number.")}</span></> : null}</label>{" "}<label className="lbl">{T("Email ")}<span style={{"fontWeight": "400", "color": "#5D5C75"}}>{T("(optional)")}</span><input className={`inp ${v.emailCls ?? ''}`} type="email" value={v.f?.email} onChange={v.onEmail} placeholder={T("you@example.mr")} autoComplete="email" dir="ltr" maxLength="200" aria-invalid={v.emailBad} aria-describedby="emailerr" />{v.emailBad ? <><span className="err" id="emailerr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Check the email address, for example you@example.mr, or leave it empty.")}</span></> : null}</label>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><b style={{"fontSize": "14px"}}>{T("Reply to me in")}</b><div className="chips" role="group" aria-label={T(v.t?.replyL)}>{(v.replyIn || []).map((c, c__i) => <React.Fragment key={c__i}><button type="button" className="chip" aria-pressed={c?.on} onClick={c?.pick}>{T(c?.t)}</button></React.Fragment>)}</div></div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}><b style={{"fontSize": "14px"}}>{T("Best way to reach you")}</b><div className="chips" role="group" aria-label={T(v.t?.reachL)}>{(v.reach || []).map((c, c__i) => <React.Fragment key={c__i}><button type="button" className="chip" aria-pressed={c?.on} onClick={c?.pick}>{T(c?.t)}</button></React.Fragment>)}</div></div>{" "}<label className="row" style={{"gap": "12px", "fontSize": "14px", "lineHeight": "1.45", "alignItems": "flex-start", "cursor": "pointer"}}><input type="checkbox" checked={v.f?.consent} onChange={v.onConsent} aria-invalid={v.consentBad} aria-describedby="consenterr" style={{"width": "22px", "height": "22px", "accentColor": "#29275F", "margin": "0", "flex": "none"}} /><span>{T("BJB may contact me about this project. See the ")}<L href={H("Privacy.dc.html")}>{T("privacy notice")}</L>{T(".")}</span></label>{v.consentBad ? <><span className="err" id="consenterr"><svg className="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.flag}></path></svg>{T(" Tick this box so we can contact you about your project.")}</span></> : null}{" "}</> : null}{v.s4 ? <>{" "}{(v.summary || []).map((m, m__i) => <React.Fragment key={m__i}><div className="sum"><div className="row" style={{"gap": "8px"}}><b style={{"flex": "1", "fontSize": "13px", "textTransform": "uppercase", "letterSpacing": ".06em", "color": "#5D5C75"}}>{T(m?.h)}</b><button type="button" onClick={m?.edit} style={{"minHeight": "44px", "padding": "0 8px", "border": "none", "background": "transparent", "color": "#29275F", "fontWeight": "600", "fontSize": "14px", "cursor": "pointer"}}>{T("Edit")}</button></div><span style={{"fontSize": "15px", "lineHeight": "1.5"}}>{T(m?.v)}</span></div></React.Fragment>)}{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "12px"}}><b className="d" style={{"fontSize": "20px"}}>{T("What happens next")}</b>{" "}<ol style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "12px"}}>{(v.next || []).map((n, n__i) => <React.Fragment key={n__i}><li className="li"><span className="dot" style={{"background": "#29275F", "color": "#FFFFFF"}}>{T(n?.n)}</span><span><b>{T(n?.t)}</b><br /><span style={{"color": "#5D5C75", "fontSize": "13.5px"}}>{T(n?.d)}</span></span></li></React.Fragment>)}</ol></div>{" "}</> : null}{" "}</form>{" "}<aside className="aside" aria-label={T("Your draft scope")}><div className="ai"><svg width="100%" height="100%" aria-hidden="true" style={{"position": "absolute", "inset": "0"}}><defs><pattern id="mlat" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 4 40 22 22 40 4 22Z" fill="none" stroke="#FFFFFF" strokeOpacity=".08"></path></pattern></defs><rect width="100%" height="100%" fill="url(#mlat)"></rect></svg><div style={{"position": "relative", "display": "flex", "flexDirection": "column", "gap": "12px"}}>{" "}<div className="row" style={{"gap": "8px"}}><span className="tag" style={{"background": "rgba(239,59,66,.18)", "color": "#EE6A70"}}><svg className="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.spark}></path></svg>{T(" BJB AI \u00b7 draft scope")}</span></div>{" "}{v.noDraft ? <><p style={{"margin": "0", "fontSize": "15px", "lineHeight": "1.55", "color": "#D5D5DE"}}>{T("Describe your idea and press ")}<b style={{"color": "#FFFFFF"}}>{T("Draft my scope")}</b>{T(". You get a first list of features and a likely size in a few seconds.")}</p></> : null}{" "}{v.drafting ? <><p role="status" style={{"margin": "0", "fontSize": "15px", "color": "#D5D5DE"}}>{T("Reading your idea\u2026")}</p></> : null}{" "}{v.hasDraft ? <>{" "}<b className="d" style={{"fontSize": "22px"}}>{T(v.dTitle)}</b>{" "}<ul style={{"margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "9px"}}>{(v.scope || []).map((s, s__i) => <React.Fragment key={s__i}><li className="li"><span className="dot" style={{"background": "#CA2228", "color": "#FFFFFF"}}>{T("\u2713")}</span><span><b>{T(s?.t)}</b><br /><span style={{"color": "#C8C7D3", "fontSize": "13.5px"}}>{T(s?.d)}</span></span></li></React.Fragment>)}</ul>{" "}<div className="row" style={{"gap": "10px", "flexWrap": "wrap", "paddingTop": "4px", "borderTop": "1px solid rgba(255,255,255,.12)"}}><span className="tag" style={{"background": "rgba(255,255,255,.12)", "color": "#FFFFFF"}}>{T(v.dPkg)}</span><span className="tag" style={{"background": "rgba(255,255,255,.12)", "color": "#FFFFFF"}}>{T(v.dWeeks)}</span></div>{" "}<span style={{"fontSize": "12.5px", "color": "#C8C7D3"}}>{T("This is a draft. A person at BJB checks it before we reply, and you can change it on the call.")}</span>{" "}</> : null}{" "}</div></div>{" "}<div className="card" style={{"padding": "22px", "gap": "10px"}}><b style={{"fontSize": "15px"}}>{T("Prefer to talk first?")}</b><span style={{"fontSize": "14px", "color": "#4A4964", "lineHeight": "1.5"}}>{T("Message us on WhatsApp and we fill this in with you.")}</span><L className="btn bo" href={H("Contact.dc.html")} style={{"minHeight": "48px"}}><svg className="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic?.msg}></path></svg>{T(" WhatsApp BJB")}</L></div>{" "}</aside>{" "}</div>{" "}<div className="foot"><div className="footin">{" "}{v.canBack ? <><button type="button" className="btn bo" onClick={v.back} style={{"minHeight": "52px"}}>{T("Back")}</button></> : null}{" "}<span style={{"flex": "1", "fontSize": "13px", "color": v.saveC}} className="saved" role="status">{T(v.saveT)}</span>{" "}<button type="button" className="btn bp" onClick={v.next2} disabled={v.busy} aria-busy={v.busy} style={{"minHeight": "52px", "minWidth": "150px"}}>{T(v.nextT)}</button>{" "}</div></div>{" "}</> : null}{" "}{v.sent ? <><div data-main="" style={{"padding": "8px 12px 60px"}}><div className="card" style={{"maxWidth": "640px", "margin": "24px auto 0", "textAlign": "center", "alignItems": "center"}}>{" "}<LogoMark tone="color" size={84} />{" "}<h1 className="d h" style={{"margin": "0", "fontSize": "32px", "lineHeight": "1.08"}}>{T(v.thanks)}</h1>{" "}<p style={{"margin": "0", "fontSize": "16px", "lineHeight": "1.6", "color": "#3B3B42"}}>{T(v.sentLine)}</p>{" "}<div className="sum" style={{"width": "100%", "textAlign": "start"}}><span style={{"fontSize": "13px", "color": "#5D5C75"}}>{T("Your reference")}</span><b className="d" style={{"fontSize": "22px", "letterSpacing": ".04em"}} dir="ltr">{T(v.ref)}</b><span style={{"fontSize": "13.5px", "color": "#5D5C75"}}>{T("Keep this reference. We use it in every message about your project.")}</span></div>{" "}<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "width": "100%"}}><L className="btn bp" href={H("SignIn.dc.html")} style={{"minHeight": "54px"}}>{T("Create your client space")}</L><L className="btn bo" href={H("WorkIndex.dc.html")} style={{"minHeight": "54px"}}>{T("See similar projects while you wait")}</L><L href={H("Main.dc.html")} style={{"minHeight": "44px", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "600"}}>{T("Back to home")}</L></div>{" "}</div></div></> : null}{" "}</div>
</>);
  }
}
