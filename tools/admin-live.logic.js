// ---- studio (admin) on real data: written by tools/make-admin-live.py
// The sample board above (SampleAdmin) still drives the pipeline, showcases, reviews and site
// views. This class swaps in real values for Today, the studio inbox and the invoices.
const LX = {
  KINDS: ['Website', 'Mobile app', 'Client portal', 'AI assistant', 'Booking system', 'Dashboard', 'Automation', 'Not sure yet'],
  FIELDS: ['Logistics', 'Health', 'Education', 'Retail', 'Energy and mining', 'Public sector', 'Other'],
  LANGS: ['Arabic', 'French', 'English', 'Hassaniya (voice)'],
  WHENS: ['As soon as possible', 'In 1 to 3 months', 'In 3 to 6 months', 'Just exploring'],
  REACH: ['WhatsApp', 'Phone call', 'Email'],
  LEAD_ST: { new: 'New lead', contacted: 'Contacted', call_booked: 'Call booked', plan_sent: 'Plan sent', won: 'Won', lost: 'Lost' },
  REQ_K: { feature: 'New feature', change: 'Change', bug: 'Bug', project: 'New project' },
  REQ_W: { asap: 'As soon as possible', month: 'This month', quarter: 'Next quarter', none: 'No date yet' },
  METHOD: { bankily: 'Bankily', masrvi: 'Masrvi', sedad: 'Sedad', transfer: 'Bank transfer', '': '—' },
  METHOD_C: { bankily: '#5B9BE8', masrvi: '#F0965E', sedad: '#3EDC97', transfer: '#9FB5A9' },
  TILE: ['#0D5C3F', '#0E5A8A', '#C27A00', '#6B3FA0', '#B4462F', '#0D7A50'],
  ERR: { forbidden: 'This browser is now signed in with an account outside the BJB team, maybe a client link you opened. Sign out, then sign in again with your team account.', net: 'Something went wrong. Check your connection and try again.', invalid: 'Check the fields and try again.', state: 'This was already handled. The page now shows the latest state.', note: 'Write at least a few words for the client (5 characters or more).', nvProject: 'Pick the project to invoice.', amount: 'Write the amount in MRU, numbers only, at least 1,000.', amountMax: 'The amount can be 100,000,000 MRU at most.', title: 'Give the invoice a title (2 letters or more).', due: 'Pick a due date.' },
};
const LDAY = 864e5;
const hashN = (s) => { let h = 0; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const tileOf = (name) => LX.TILE[hashN(name) % LX.TILE.length];
const ini = (name) => (String(name || '?').trim()[0] || '?').toUpperCase();

class LiveAdmin extends SampleAdmin {
  constructor(p) {
    super(p);
    this.state = {
      ...this.state, view: 'today', q: '', mf: 'all', sel: '', mk: 0, unreadOnly: false,
      busy: '', err: '', errK: '', draft: '', rep: {}, readL: [], unreadL: [], gone: [], flagL: {},
      done: {}, rejOpen: false, rejNote: '', ltDraft: {}, invFilt: 'all', invCl: 'all',
      sheet: false, nvP: '', nvM: '', nvT: '', nvA: '', nvD: '', nvErr: '',
    };
  }
  get d() { return this.props.data || { me: { name: '', first: '', a: 0, title: '' }, team: [], projects: [], invoices: [], leads: [], reviews: [], threads: [], requests: [], marks: {}, stats: { months: [], leadsWeekly: [], langs: {}, funnel: {}, load: [], feed: [] }, now: new Date().toISOString() }; }
  get act() { return this.props.act || {}; }
  get L() { return this.props.lang || 'fr'; }
  tx(s) { const T = this.props.T; return T ? T(s) : s; }
  tf(s, o) { return String(this.tx(s)).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? o[k] : '')); }
  loc() { return this.L === 'ar' ? 'ar-u-nu-latn' : this.L === 'fr' ? 'fr-FR' : 'en-GB'; }
  money(n) { return Math.round(Number(n) || 0).toLocaleString('en-US'); }
  kMoney(n) { n = Number(n) || 0; return n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 2).replace(/\.?0+$/, '') + 'M' : n >= 1000 ? Math.round(n / 1000) + 'k' : String(n); }
  date(iso, o) { return iso ? new Intl.DateTimeFormat(this.loc(), o || { day: 'numeric', month: 'long' }).format(new Date(iso)) : ''; }
  when(iso) {
    if (!iso) return '';
    const d = new Date(iso), now = new Date(this.d.now);
    if (d.toDateString() === now.toDateString()) return this.date(iso, { hour: '2-digit', minute: '2-digit' });
    if (now - d < 6 * LDAY) return this.date(iso, { weekday: 'short' });
    return this.date(iso, { day: 'numeric', month: 'short' });
  }
  day(iso) { return iso ? this.date(iso, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : ''; }
  pl(n, one, many) { return this.tf(n === 1 ? one : many, { n }); }
  /** A short list of names: duplicates once, at most four, then "and N more". */
  names(list) { const u = list.filter((v, i, a) => a.indexOf(v) === i); return u.length > 4 ? u.slice(0, 4).join(', ') + ' ' + this.tf('and {n} more', { n: u.length - 4 }) : u.join(', '); }
  lateL(due) { const n = this.daysBetween(due, this.d.now); return this.tf(n === 1 ? '{d} day late' : '{d} days late', { d: n }); }
  daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / LDAY); }

  /** Runs one server call; `key` names the busy button and where an error shows. */
  async run(key, fn) {
    this.setState({ busy: key, err: '', errK: '', errF: '', errI: '' });
    try {
      const r = await fn();
      if (r && r.ok === false) { const e = new Error(r.error || 'net'); e.field = r.field; e.issue = r.issue; throw e; }
      this.setState({ busy: '' });
      if (this.act.refresh) this.act.refresh();
      return r || { ok: true };
    } catch (e) {
      const m = e && e.message;
      this.setState({ busy: '', err: LX.ERR[m] || CODE_ERR[m] ? m : 'net', errK: key, errF: (e && e.field) || '', errI: (e && e.issue) || '' });
      if ((m === 'state' || m === 'gone') && this.act.refresh) this.act.refresh();
      return null;
    }
  }
  errText() { const s = this.state, own = s.err !== 'invalid' && LX.ERR[s.err]; return this.tx(own || formErrText(s.err, s.errF, s.errI) || LX.ERR.net); }

  // ------------------------------------------------------------ studio inbox items
  items() {
    const d = this.d, s = this.state, marks = d.marks || {};
    const out = [];
    const inv = d.invoices || [];
    (d.leads || []).filter((l) => l.status !== 'lost').forEach((l) => out.push({ key: 'lead:' + l.id, kind: 'lead', box: 'leads', at: l.replies.length ? l.replies[l.replies.length - 1].at : l.at, from: l.name, a: hashN(l.name) % 8, subj: l.business + ' · ' + this.tx(LX.KINDS[l.kinds[0]] || 'Project'), prev: l.idea, needs: l.status === 'new' && !l.replies.length, l }));
    inv.filter((i) => i.receipt && (i.st === 'receipt' || (i.receipt.status !== 'waiting' && this.daysBetween(i.receipt.at, d.now) < 14))).forEach((i) => out.push({ key: 'rcpt:' + i.id + ':' + i.receipt.id, kind: 'receipt', box: 'money', at: i.receipt.at, from: i.payer || i.client, a: hashN(i.payer) % 8, subj: this.tf('Receipt for {n}', { n: i.number }), prev: this.tf('{m} · {a} MRU · {c}', { m: this.tx(LX.METHOD[i.receipt.method] || i.receipt.method), a: this.money(i.amount), c: i.client }), needs: i.st === 'receipt', att: i.receipt.name, i }));
    inv.filter((i) => i.st === 'late').forEach((i) => out.push({ key: 'late:' + i.id, kind: 'late', box: 'money', at: i.remindedAt || i.dueOn, from: i.client, a: hashN(i.client) % 8, subj: this.tf(this.daysBetween(i.dueOn, d.now) === 1 ? '{n} is {d} day late' : '{n} is {d} days late', { n: i.number, d: this.daysBetween(i.dueOn, d.now) }), prev: this.tf('{a} MRU · {t}', { a: this.money(i.amount), t: i.title }), needs: !i.remindedAt, i }));
    (d.reviews || []).filter((r) => r.status === 'pending' || this.daysBetween(r.at, d.now) < 14).forEach((r) => out.push({ key: 'review:' + r.id, kind: 'review', box: 'clients', at: r.at, from: r.name, a: r.a, subj: this.tf('New review for {p}', { p: r.project }), prev: r.text, needs: r.status === 'pending', r }));
    (d.threads || []).forEach((t) => out.push({ key: 'thread:' + t.id, kind: 'msg', box: 'clients', at: t.lastAt, from: t.from, a: t.fromA, subj: t.subject, prev: t.prev, needs: t.needsReply, att: t.files.length ? t.files[0].name : '', t }));
    (d.requests || []).forEach((r) => out.push({ key: 'req:' + r.id, kind: 'request', box: 'clients', at: r.at, from: r.by, a: r.a, subj: this.tf('New request: {k}', { k: this.tx(LX.REQ_K[r.kind] || r.kind) }), prev: r.description, needs: r.status === 'new', r }));
    const sum = this.summary();
    if (sum) out.push({ key: 'ai:' + sum.week, kind: 'ai', box: 'all', at: sum.at, from: 'BJB', a: -1, subj: sum.subj, prev: sum.prev, needs: false, sum });
    out.forEach((x) => {
      const m = marks[x.key] || {};
      x.read = s.unreadL.includes(x.key) ? false : !!m.r || s.readL.includes(x.key);
      x.archived = !!m.ar || s.gone.includes(x.key);
      x.flag = s.flagL[x.key] !== undefined ? s.flagL[x.key] : !!m.f;
      if (x.needs && s.done[x.key]) x.needs = false;
    });
    return out.filter((x) => !x.archived).sort((a, b) => String(b.at).localeCompare(String(a.at)));
  }
  shown(all) {
    const s = this.state, q = s.q.trim().toLowerCase();
    return all.filter((x) => (s.mf === 'all' || x.box === s.mf) && (!s.unreadOnly || !x.read) && (!q || (x.from + ' ' + x.subj + ' ' + x.prev).toLowerCase().includes(q)));
  }
  summary() {
    const d = this.d, now = new Date(d.now).getTime(), inv = d.invoices || [];
    const paidIn = (from, to) => inv.filter((i) => i.paidOn && new Date(i.paidOn).getTime() > from && new Date(i.paidOn).getTime() <= to);
    const week = paidIn(now - 7 * LDAY, now);
    const series = Array.from({ length: 9 }, (_, k) => { const end = now - (8 - k) * 7 * LDAY; return paidIn(end - 7 * LDAY, end).reduce((a, i) => a + i.amount, 0); });
    const risk = (d.projects || []).filter((p) => p.active && p.health === 'risk');
    const leads = (d.leads || []).filter((l) => now - new Date(l.at).getTime() < 7 * LDAY);
    const rcpt = inv.filter((i) => i.st === 'receipt');
    const cash = week.reduce((a, i) => a + i.amount, 0);
    const mon = new Date(now); mon.setUTCHours(7, 0, 0, 0); mon.setUTCDate(mon.getUTCDate() - ((mon.getUTCDay() + 6) % 7));
    return {
      week: mon.toISOString().slice(0, 10), at: mon.toISOString(), cash, n: week.length, series, risk, leads, rcpt,
      subj: this.tf('Your week: {c} MRU collected, {r} at risk', { c: this.kMoney(cash), r: risk.length }),
      prev: this.tf('{n} invoices paid, {l} new leads, {k} receipts to check.', { n: week.length, l: leads.length, k: rcpt.length }),
    };
  }
  cur(all) {
    const s = this.state;
    return all.find((x) => x.key === s.sel) || all[0] || null;
  }
  open(x) {
    if (!x) return;
    this.setState((s) => ({ view: 'inbox', sel: x.key, mk: s.mk + 1, draft: '', rejOpen: false, rejNote: '', err: '', errK: '', unreadL: s.unreadL.filter((k) => k !== x.key) }));
    this.markRead(x);
  }
  markRead(x) {
    if (!x || x.read) return;
    this.setState((s) => ({ readL: s.readL.includes(x.key) ? s.readL : [...s.readL, x.key] }));
    if (this.act.mark) this.act.mark({ key: x.key, read: true });
  }
  componentDidMount() {
    const v = new URLSearchParams(window.location.search).get('view');
    if (v && ['today', 'inbox', 'pipeline', 'careers', 'invoices', 'sent', 'showcases', 'stories', 'reviews', 'site'].includes(v)) this.setState({ view: v });
  }
  componentDidUpdate(pp, ps) {
    if (this.state.view === 'inbox' && (ps.view !== 'inbox' || ps.sel !== this.state.sel)) {
      const x = this.cur(this.shown(this.items()));
      if (x && !x.read) this.markRead(x);
    }
  }
  suggestion(x) {
    if (!x) return '';
    const me = this.d.me.first || this.d.me.name;
    const first = String(x.from || '').split(' ')[0];
    if (x.kind === 'lead') {
      const l = x.l, sim = l.similar;
      const lang = l.replyIn;
      if (lang === 'fr') return `Bonjour ${first}, merci pour votre message sur ${l.business}. ` + (sim ? `Nous avons construit quelque chose de proche pour ${sim.client}. ` : '') + `Pouvons-nous en parler 30 minutes cette semaine ? Je vous propose jeudi à 11 h. ${me}, BJB`;
      if (lang === 'ar') return `مرحبًا ${first}، شكرًا على رسالتك بخصوص ${l.business}. ` + (sim ? `أنجزنا مشروعًا قريبًا لـ ${sim.client}. ` : '') + `هل يمكننا الحديث 30 دقيقة هذا الأسبوع؟ أقترح الخميس الساعة 11. ${me}، BJB`;
      return `Hello ${first}, thank you for telling us about ${l.business}. ` + (sim ? `We built something close for ${sim.client}. ` : '') + `Could we talk for 30 minutes this week? I suggest Thursday at 11:00. ${me}, BJB`;
    }
    if (x.kind === 'late') return this.tf('Hi {f}, a quick note that invoice {n} for {t} was due on {d}. If it is already on its way, please ignore this. If anything is holding it up, tell me and we will find a way. Thank you, {me}', { f: x.i.payer ? x.i.payer.split(' ')[0] : x.i.client, n: x.i.number, t: x.i.title, d: this.date(x.i.dueOn), me });
    if (x.kind === 'request') return this.tf('Hi {f}, thank you for the request. We are looking at it and will send you a scope and a quote within two working days. {me}', { f: first, me });
    return this.tf('Hi {f}, thank you. {me}', { f: first, me });
  }
  quick(x) {
    if (!x) return [];
    const Q = {
      lead: ['Thank you, can we call this week?', 'Could you tell us how it works today?', 'We will send you a short plan'],
      receipt: ['Thank you, payment confirmed', 'Could you send a clearer screenshot?', 'We will send the receipt to your accountant'],
      msg: ['Thank you, noted', 'We will come back to you today', 'Can we talk on a call?'],
      request: ['Thank you, we are on it', 'Can we talk on a call?', 'Could you share a screenshot?'],
    }[x.kind];
    return (Q || []).map((t) => ({ t: this.tx(t), pick: () => this.setState({ draft: this.tx(t) }) }));
  }
  async send(x) {
    const body = String(this.state.draft || '').trim();
    if (!x || !body) return;
    const map = { lead: () => this.act.replyLead({ leadId: x.l.id, body }), msg: () => this.act.replyThread({ threadId: x.t.id, body }), request: () => this.act.replyRequest({ requestId: x.r.id, body }) };
    if (!map[x.kind]) return;
    this.setState((s) => ({ rep: { ...s.rep, [x.key]: [...(s.rep[x.key] || []), body] }, draft: '' }));
    const r = await this.run('rp', map[x.kind]);
    this.setState((s) => { const rep = { ...s.rep }; if (!r) { rep[x.key] = (rep[x.key] || []).filter((b) => b !== body); return { rep, draft: body }; } return { rep, done: { ...s.done, [x.key]: 'replied' } }; });
  }

  // ------------------------------------------------------------ invoices
  invState(i) {
    const dn = this.state.done['inv:' + i.id];
    return dn === 'paid' ? 'paid' : dn === 'rejected' ? 'rejected' : i.st;
  }
  exportInv() {
    const q = (x) => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"';
    const rows = [['Number', 'Client', 'Project', 'Title', 'Amount (MRU)', 'Issued', 'Due', 'Paid', 'Status', 'Method'].map((x) => q(this.tx(x)))];
    (this.d.invoices || []).forEach((i) => rows.push([i.number, i.client, i.project, i.title, i.amount, i.issuedOn.slice(0, 10), i.dueOn.slice(0, 10), i.paidOn ? i.paidOn.slice(0, 10) : '', this.invState(i), i.method].map(q)));
    const blob = new Blob(['﻿' + rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'bjb-invoices-' + this.d.now.slice(0, 10) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  openSheet() {
    const p = (this.d.projects || []).find((x) => x.active) || (this.d.projects || [])[0];
    const due = new Date(new Date(this.d.now).getTime() + 14 * LDAY).toISOString().slice(0, 10);
    this.setState({ sheet: true, nvP: p ? p.id : '', nvM: '', nvT: '', nvA: '', nvD: due, nvErr: '', err: '', errK: '' });
  }
  async sendInvoice() {
    const s = this.state;
    const amount = Number(String(s.nvA).replace(/[^\d]/g, ''));
    const err = !s.nvP ? 'nvProject' : !s.nvT.trim() || s.nvT.trim().length < 2 ? 'title' : !amount || amount < 1000 ? 'amount' : amount > 100000000 ? 'amountMax' : !s.nvD ? 'due' : '';
    if (err) { this.setState({ err, errK: 'nv' }); return; }
    const r = await this.run('nv', () => this.act.createInvoice({ projectId: s.nvP, milestoneId: s.nvM || undefined, title: s.nvT.trim(), dueOn: s.nvD, lines: [{ title: s.nvT.trim(), amount }] }));
    if (r) this.setState({ sheet: false, view: 'invoices', invFilt: 'all', invCl: 'all' });
  }
  async signOut() {
    try { if (this.props.authClient) await this.props.authClient.signOut(); } catch (e) {}
    window.location.assign('/' + this.L + '/sign-in/team');
  }

  renderVals() {
    const base = super.renderVals();
    const s = this.state, d = this.d, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const set = (o) => () => this.setState(o);
    const now = new Date(d.now);
    const inv = d.invoices || [];
    const all = this.items();
    const rows0 = this.shown(all);
    const x = this.cur(rows0);
    const unread = all.filter((i) => !i.read).length;
    const needItems = all.filter((i) => i.needs);
    const ic = { ...IC, x: 'M6 6l12 12M18 6 6 18', checkc: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3', alert: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z' };
    const busy = (k) => s.busy === k;
    const errOn = (k) => s.errK === k && !!s.err;

    // ---------------------------------------------------------- sidebar
    const views = ['today', 'inbox', 'pipeline', 'careers', 'invoices', 'sent', 'showcases', 'stories', 'reviews', 'site'];
    const v = {}, go = {}; views.forEach((k) => { v[k] = s.view === k; go[k] = set({ view: k }); });
    const nv = (k, label, icon, badge, bc) => ({ label: tx(label), icon, badge: badge ? String(badge) : '', bd: badge ? 'inline-grid' : 'none', bc: bc || '#1FA971', cls: s.view === k ? 'on' : '', cur: s.view === k ? 'page' : 'false', pick: set({ view: k }) });
    const toCheck = inv.filter((i) => this.invState(i) === 'receipt').length;
    const st = d.stats || {};
    const langs = st.langs || {}, lsum = (langs.ar || 0) + (langs.fr || 0) + (langs.en || 0);
    const pc = (n) => (lsum ? Math.round((n / lsum) * 100) : 0) + '%';
    const lw = st.leadsWeekly && st.leadsWeekly.length > 1 ? st.leadsWeekly : [0, 0];
    const lmax = Math.max(1, ...lw);
    const sparkL = lw.map((val, i) => `${i ? 'L' : 'M'}${((i * 96) / (lw.length - 1)).toFixed(1)} ${(30 - (val / lmax) * 26).toFixed(1)}`).join(' ');
    const team = d.team || [];

    // ---------------------------------------------------------- today
    const months = st.months && st.months.length ? st.months : Array.from({ length: 12 }, (_, k) => ({ m: (now.getUTCMonth() + 1 + k) % 12, inv: 0, paid: 0 }));
    const m = months.length - 1;
    const six = months.slice(-6);
    const mmax = Math.max(1, ...six.map((x2) => Math.max(x2.inv, x2.paid)));
    const MN = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(this.loc(), { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, i, 15))));
    const thisM = months[m].inv, prevM = m ? months[m - 1].inv : 0;
    const delta = prevM ? Math.round(((thisM - prevM) / prevM) * 100) : null;
    const monthName = this.date(now.toISOString(), { month: 'long' });
    const open = inv.filter((i) => ['due', 'late', 'receipt', 'rejected'].includes(this.invState(i)));
    const lateInv = inv.filter((i) => this.invState(i) === 'late');
    const lateCl = lateInv.map((i) => i.client).filter((c, i2, a2) => a2.indexOf(c) === i2);
    const active = (d.projects || []).filter((p) => p.active);
    const spark = (vals) => { const vs = vals.length > 1 ? vals : [0, 0]; const max = Math.max(...vs), min = Math.min(...vs), stp = 90 / (vs.length - 1); return vs.map((val, i) => `${i ? 'L' : 'M'}${(i * stp).toFixed(1)} ${(30 - ((val - min) / (max - min || 1)) * 26).toFixed(1)}`).join(' '); };
    const openSeries = Array.from({ length: 8 }, (_, k) => { const t = now.getTime() - (7 - k) * 7 * LDAY; return inv.filter((i) => new Date(i.issuedOn).getTime() <= t && (!i.paidOn || new Date(i.paidOn).getTime() > t) && i.st !== 'draft').reduce((a, i) => a + i.amount, 0); });
    const ICK = { lead: [IC.target, '#E4F4EC', '#0A5E3E'], receipt: [IC.receipt, '#E6F1F7', '#0E5A8A'], late: [IC.flag, '#FDECEC', '#B4462F'], review: [IC.star, '#FBF1DA', '#C27A00'], msg: [IC.msg, '#F1ECFB', '#6B3FA0'], request: [IC.plus, '#E6F0EA', '#0D5C3F'] };
    const needT = (it) => ({
      lead: () => [tf('New lead with a fit of {f}', { f: it.l && it.l.fit }), (it.l && it.l.business) + ' · ' + it.from, 'Reply'],
      receipt: () => [tf('Confirm a {m} receipt', { m: tx(LX.METHOD[it.i && it.i.receipt && it.i.receipt.method] || '') }), it.i && tf('{c}, {a} MRU', { c: it.i.client, a: this.money(it.i.amount) }), 'Confirm'],
      late: () => [it.subj, it.i && it.i.client, 'Remind'],
      review: () => [tf('Review from {n}', { n: it.from }), it.r && it.r.project, 'Review'],
      msg: () => [tf('{n} wrote to you', { n: it.from }), it.subj, 'Answer'],
      request: () => [tf('{n} sent a request', { n: it.from }), it.r && (it.r.client || it.r.project), 'Answer'],
    })[it.kind]();
    const needs = needItems.slice(0, 4).map((it) => { const k = ICK[it.kind], tt = needT(it); return { icon: k[0], bg: k[1], fg: k[2], t: tt[0], s: tt[1] || '', cta: tx(tt[2]), cls: '', pick: () => this.open(it) }; });
    if (!needs.length) needs.push({ icon: IC.check, bg: '#E4F4EC', fg: '#0D7A50', t: tx('Nothing needs you right now'), s: tx('New leads, receipts and client messages show up here.'), cta: '', cls: 'done', pick: set({ view: 'inbox' }) });
    const HC = { ok: ['On track', '#E4F4EC', '#0A5E3E', '#1FA971'], wait: ['Waiting', '#FBF1DA', '#8A5E00', '#E0A526'], risk: ['At risk', '#FDECEC', '#B4462F', '#E5484D'] };
    const fn = st.funnel || {}, fAll = Math.max(1, fn.all || 0);
    const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0) + '%';
    const loadMax = Math.max(1, ...(st.load || []).map((u) => u.streams * 2 + u.projects));
    const top = (st.load || []).slice().sort((a, b) => (b.streams * 2 + b.projects) - (a.streams * 2 + a.projects))[0];
    const FK = { receipt: [IC.receipt, '#E6F1F7', '#0E5A8A', '{w} sent a receipt for {x}'], paid: [IC.check, '#E4F4EC', '#0A5E3E', '{w} paid {x}'], review: [IC.star, '#FBF1DA', '#C27A00', '{w} posted a review on {x}'], lead: [IC.spark, '#E4F4EC', '#0A5E3E', '{w} sent a brief for {x}'], msg: [IC.msg, '#F1ECFB', '#6B3FA0', '{w} wrote: {x}'], request: [IC.plus, '#E6F0EA', '#0D5C3F', '{w} sent a request for {x}'], approved: [IC.eye, '#EEF0EC', '#39423D', '{w} approved {x}'] };
    const feed = (st.feed || []).map((f, i) => { const k = FK[f.k] || FK.msg; return { icon: k[0], bg: k[1], fg: k[2], t: tf(k[3], { w: f.who, x: f.what }), time: this.when(f.at), d: (0.3 + i * 0.12).toFixed(2) + 's' }; });
    const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Africa/Nouakchott' }).format(now));
    const greet = tf(hour < 12 ? 'Good morning, {n}.' : hour < 18 ? 'Good afternoon, {n}.' : 'Good evening, {n}.', { n: d.me.first || d.me.name });

    // ---------------------------------------------------------- reader
    const TAGS = { lead: ['Lead', IC.target, '#E4F4EC', '#0A5E3E'], ai: ['Only the team', IC.lock, '#F1F2EE', '#47504B'], late: ['Team · Finance', IC.lock, '#F1F2EE', '#47504B'] };
    const clientOf = (it) => (it.i && it.i.client) || (it.r && it.r.client) || (it.t && it.t.client) || '';
    const tag = x ? TAGS[x.kind] || [clientOf(x) ? tf('Client · {c}', { c: clientOf(x) }) : tx('Client'), IC.users, '#F1F2EE', '#47504B'] : ['', '', '', ''];
    const chipOf = (it) => {
      const dn = s.done[it.key];
      if (it.kind === 'lead') { const l = it.l; return dn === 'replied' && l.status === 'new' ? [tx('Contacted'), '#E4F4EC', '#0A5E3E'] : l.status === 'new' ? [tf('New lead · fit {f}', { f: l.fit }), '#E4F4EC', '#0A5E3E'] : [tx(LX.LEAD_ST[l.status]), '#EEF0EC', '#39423D']; }
      if (it.kind === 'receipt') { const stt = this.invState(it.i); if (stt === 'due' && it.i.receipt.status === 'accepted') return [tx('Part payment'), '#E9E9F3', '#29275F']; return stt === 'paid' ? [tx('Payment confirmed'), '#E4F4EC', '#0A5E3E'] : stt === 'rejected' ? [tx('Receipt rejected'), '#FDECEC', '#B4462F'] : [tx('Receipt to check'), '#E6F1F7', '#0E5A8A']; }
      if (it.kind === 'late') return it.i.remindedAt || dn ? [tx('Reminder sent'), '#E4F4EC', '#0A5E3E'] : [this.lateL(it.i.dueOn), '#FDECEC', '#B4462F'];
      if (it.kind === 'review') { const rs = s.done[it.key] || it.r.status; return rs === 'pending' ? [tx('Review waiting'), '#FBF1DA', '#8A5E00'] : [tx(rs === 'featured' ? 'Featured' : rs === 'hidden' ? 'Hidden' : 'Approved'), '#E4F4EC', '#0A5E3E']; }
      if (it.kind === 'msg') return it.needs ? [tx('Waiting for you'), '#F1ECFB', '#6B3FA0'] : [tx('Answered'), '#EEF0EC', '#39423D'];
      if (it.kind === 'request') return it.needs ? [tx('New request'), '#E6F0EA', '#0D5C3F'] : [tx('Answered'), '#EEF0EC', '#39423D'];
      return [tx('Weekly summary'), '#E6F0EA', '#0D5C3F'];
    };
    const rows = rows0.map((it, n) => { const c = chipOf(it); return { kind: it.kind, from: it.from, time: this.when(it.at), subj: it.subj, prev: it.prev, av: AV(Math.max(0, it.a)), ai: it.a < 0, person: it.a >= 0, uo: it.read ? 0 : 1, fd: it.flag ? 'inline' : 'none', chip: c[0], cb: c[1], cf: c[2], att: it.att || '', ad: it.att ? 'inline-flex' : 'none', cls: x && x.key === it.key ? 'on' : '', d: (0.05 + Math.min(n, 12) * 0.04).toFixed(2) + 's', pick: () => this.open(it) }; });
    const kinds = ['lead', 'receipt', 'review', 'proposal', 'ai', 'late', 'msg', 'request'], k = {}; kinds.forEach((kk) => { k[kk] = !!x && x.kind === kk; });
    const me = d.me;
    const mm = !x ? { from: '', role: '', to: '', day: '', subj: '', p1: '', p2: '', sign: '', av: AV(0), ai: false, person: false } : (() => {
      const base2 = { from: x.from, day: this.day(x.at), subj: x.subj, av: AV(Math.max(0, x.a)), ai: x.a < 0, person: x.a >= 0, to: tx('To BJB Studio'), p2: '', sign: '' };
      if (x.kind === 'lead') { const l = x.l; return { ...base2, role: tf('{b} · brief from the site', { b: l.business }), p1: l.idea, sign: [l.name, l.business].join(', ') }; }
      if (x.kind === 'receipt') { const i = x.i; return { ...base2, role: i.client + ' · ' + i.project, p1: tf('{p} uploaded a {m} receipt for {n}, {a} MRU, from the client space.', { p: i.payerFull || i.payer, m: tx(LX.METHOD[i.receipt.method] || ''), n: i.number, a: this.money(i.amount) }) }; }
      if (x.kind === 'late') { const i = x.i; return { ...base2, from: i.client, role: i.project, to: tx('To the team'), p1: tf(this.daysBetween(i.dueOn, d.now) === 1 ? '{n} for {t} was due on {d}. It is 1 day late.' : '{n} for {t} was due on {d}. It is {k} days late.', { n: i.number, t: i.title, d: this.date(i.dueOn), k: this.daysBetween(i.dueOn, d.now) }) }; }
      if (x.kind === 'review') { const r = x.r; return { ...base2, role: r.client + ' · ' + r.project, p1: tf('{n} posted a review from the client space.', { n: r.name }), p2: tx('Approve it to show it on the site, or feature it on the home page. They can withdraw it at any time.') }; }
      if (x.kind === 'msg') { const t = x.t; return { ...base2, role: t.client + ' · ' + t.project, p1: t.body, sign: t.author }; }
      if (x.kind === 'request') { const r = x.r; return { ...base2, role: [r.client, r.project].filter(Boolean).join(' · '), p1: r.description }; }
      return { ...base2, from: tx('Studio summary'), role: tx('Every Monday, from your data'), to: tf('To {n}', { n: me.name }), p1: tx('Here is the studio this week, from the invoices, projects and leads.') };
    })();
    const repMeta = (r) => tf('{w} · {t}', { w: r.by, t: this.when(r.at) }) + (r.via ? ' · ' + tx(r.via === 'email' ? 'Email' : 'WhatsApp') : '');
    const sent = x ? (s.rep[x.key] || []).map((t) => ({ t, meta: tf('You · {t} · Sending', { t: this.when(new Date().toISOString()) }) })) : [];
    const reps = x && x.kind === 'lead' ? [...x.l.replies.map((r) => ({ t: r.t, meta: repMeta(r) })), ...sent] : sent;

    // lead
    const l = x && x.kind === 'lead' ? x.l : null;
    const LNEXT = { new: ['contacted', 'Mark as contacted'], contacted: ['plan_sent', 'Mark plan as sent'], call_booked: ['plan_sent', 'Mark plan as sent'], plan_sent: ['won', 'Mark as won'] };
    const ld = l ? {
      fit: String(l.fit), dash: ((l.fit / 100) * 132).toFixed(1), aria: tf('Fit score {f} out of 100', { f: l.fit }), src: tx('Brief from the start form'),
      h: tf('What {n} described', { n: l.name.split(' ')[0] }), ref: l.ref,
      sim: !!l.similar, simI: l.similar ? ini(l.similar.client) : '', simT: l.similar ? tf('Close to {c}', { c: l.similar.client }) : '', simS: l.similar ? tf('Same field as {t}. We can reuse part of that work.', { t: l.similar.title }) : '',
      via: tf('Goes by {c} to {to}', { c: tx(l.reach === 2 && l.email ? 'Email' : 'WhatsApp'), to: l.reach === 2 && l.email ? l.email : '+' + l.phone }),
      nextD: LNEXT[l.status] ? 'inline-flex' : 'none', callOff: l.status === 'call_booked' || l.status === 'won',
    } : { fit: '', dash: '0', aria: '', src: '', h: '', ref: '', sim: false, simI: '', simT: '', simS: '', via: '', nextD: 'none', callOff: true };
    const scope = l ? [[IC.building, 'Business', l.business + (LX.FIELDS[l.field] ? ' · ' + tx(LX.FIELDS[l.field]) : '')], [IC.phone, 'What to build', l.kinds.map((i) => tx(LX.KINDS[i])).join(', ') || tx('Not sure yet')], [IC.cal, 'Launch', tx(LX.WHENS[l.launchIn] || '')], [IC.msg, 'Reply in', { ar: 'العربية', fr: 'Français', en: 'English' }[l.replyIn] || l.replyIn]].map(([icon, kk, val], i) => ({ icon, k: tx(kk), v: val, d: (0.15 + i * 0.08).toFixed(2) + 's' })) : [];
    const feats = l ? l.langs.map((i) => tx(LX.LANGS[i])).filter(Boolean) : [];

    // receipt
    const ri = x && x.kind === 'receipt' ? x.i : null;
    const rst = ri ? this.invState(ri) : '';
    const rc = ri ? (() => {
      const r = ri.receipt, early = this.daysBetween(r.at, ri.dueOn);
      return {
        img: !!r.img && !!r.url, noImg: !(r.img && r.url), url: r.url, dl: r.dl || r.url, name: r.name, nameShort: r.name.length > 26 ? r.name.slice(0, 24) + '…' : r.name,
        method: tx(LX.METHOD[r.method] || r.method), amt: this.money(ri.amount), no: ri.number, at: this.date(r.at, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
        h: tf('Check against {n}', { n: ri.number }), pill: early >= 0 ? tx('On time') : tx('After the due date'), pb: early >= 0 ? '#E4F4EC' : '#FBF1DA', pf: early >= 0 ? '#0A5E3E' : '#8A5E00',
        checks: [
          [IC.dollar, 'Amount to find', tf('{a} MRU, the same as the invoice', { a: this.money(ri.amount) }), '#29275F'],
          [IC.pen, 'Reference to find', tf('{n} in the note of the transfer', { n: ri.number }), '#29275F'],
          [IC.card, 'Paid with', tf('{m}, to the BJB SUARL account', { m: tx(LX.METHOD[r.method] || r.method) }), '#29275F'],
          early >= 0 ? [IC.check, 'On time', early === 0 ? tx('Sent on the due date') : tf('Sent {d} days before the due date', { d: early }), '#1FA971'] : [IC.clock || IC.cal, 'After the due date', tf('Sent {d} days after the due date', { d: -early }), '#E0A526'],
        ].concat(ri.rejectedBefore ? [[IC.flag, 'Earlier receipts', tf('{n} receipt was not accepted before', { n: ri.rejectedBefore }), '#E5484D']] : []),
        doneT: tf('{n} shows as paid in the client space, and the client gets an email.', { n: ri.number }),
        rejT: tx('Receipt not accepted. The client was told why and can upload a new one from the invoice.'),
      };
    })() : { img: false, noImg: true, url: '', dl: '', name: '', nameShort: '', method: '', amt: '', no: '', at: '', h: '', pill: '', pb: '', pf: '', checks: [], doneT: '', rejT: '' };

    // review
    const rr = x && x.kind === 'review' ? x.r : null;
    const rs = rr ? s.done[x.key] || rr.status : 'pending';
    const tStyle = { pending: ['Waiting', '#FBF1DA', '#8A5E00'], published: ['Approved', '#E6F0EA', '#0D5C3F'], featured: ['Featured', '#E4F4EC', '#0A5E3E'], hidden: ['Hidden', '#F2F3EF', '#5B635E'] };
    const setRv = (stt) => async () => { const key = x.key; const r = await this.run('rv', () => this.act.setReview({ reviewId: rr.id, status: stt })); if (r) this.setState((s2) => ({ done: { ...s2.done, [key]: stt } })); };
    const rv = rr ? {
      q: rr.text, n: rr.name, role: rr.client, proj: rr.project, av: AV(rr.a), stars: '★'.repeat(rr.stars) + '☆'.repeat(5 - rr.stars), starsL: tf('{n} out of 5 stars', { n: rr.stars }),
      status: tx(tStyle[rs][0]), sb: tStyle[rs][1], sf: tStyle[rs][2],
      apd: rr.publicOk && (rs === 'pending' || rs === 'hidden') ? 'inline-flex' : 'none', hd: rs === 'hidden' ? 'none' : 'inline-flex', ftd: rr.publicOk ? 'inline-flex' : 'none',
      featLabel: tx(rs === 'featured' ? 'Remove from the home page' : 'Feature on the home page'),
      approve: setRv('published'), hide: setRv('hidden'), feature: setRv(rs === 'featured' ? 'published' : 'featured'),
    } : { ...base.rv, stars: '', starsL: '', ftd: 'none' };
    const ok = (b) => (b ? [IC.check, '#1FA971'] : [IC.flag, '#E0A526']);
    const rvChecks = rr ? [
      [rr.publicOk, rr.publicOk ? tf('{n} agreed to show their name', { n: rr.name }) : tf('{n} did not agree to show it', { n: rr.name }), rr.publicOk ? tx('They ticked it when posting from the client space') : tx('Keep it for the team only, or ask them first')],
      [rr.paid, rr.paid ? tx('Project invoices are paid') : tx('An invoice is still open'), rr.project],
      [rr.done, rr.done ? tf('{m} is approved', { m: rr.milestone || tx('The milestone') }) : tx('The milestone is not approved yet'), (rr.aspects || []).map((a) => tx({ communication: 'Communication', design: 'Design quality', on_time: 'On time' }[a] || a)).join(', ')],
    ].map(([b, t, sub]) => ({ icon: ok(b)[0], c: ok(b)[1], t, s: sub })) : [];

    // weekly summary
    const sm = x && x.kind === 'ai' ? x.sum : this.summary();
    const ser = sm.series, smax = Math.max(1, ...ser) * 1.15;
    const pts = ser.map((val, i) => `${i ? 'L' : 'M'}${((i * 380) / (ser.length - 1)).toFixed(0)} ${(110 - (val / smax) * 96).toFixed(0)}`).join(' ');
    const ai = { cash: this.kMoney(sm.cash), cashS: this.pl(sm.n, 'MRU · {n} invoice paid', 'MRU · {n} invoices paid'), line: pts, fill: pts + ' L380 120 L0 120Z' };
    const aiRows = [
      sm.risk.length ? [IC.flag, 'rgba(229,72,77,.18)', '#FF8A80', tf('{n} at risk', { n: sm.risk.map((p) => p.client).join(', ') }), tx('A late invoice or a milestone past its date. Open the project to see what blocks it.')] : [IC.check, 'rgba(62,220,151,.16)', '#3EDC97', tx('No project at risk'), tx('Every active project is on time and paid up.')],
      [IC.receipt, 'rgba(242,196,90,.16)', '#F2C45A', this.pl(sm.rcpt.length, '{n} receipt to check', '{n} receipts to check'), sm.rcpt.length ? this.names(sm.rcpt.map((i) => i.number + ' · ' + i.client)) : tx('All receipts are checked.')],
      [IC.trend, 'rgba(62,220,151,.16)', '#3EDC97', this.pl(sm.leads.length, '{n} new lead this week', '{n} new leads this week'), sm.leads.length ? this.names(sm.leads.map((l2) => l2.business)) : tx('No new brief from the site this week.')],
    ].map(([icon, bg, fg, t, sub], i) => ({ icon, bg, fg, t, s: sub, d: (0.2 + i * 0.1).toFixed(2) + 's' }));
    const firstOf = (kind) => all.find((it) => it.kind === kind && it.needs);
    const aiActs = [['receipt', IC.receipt, 'Check the receipts'], ['late', IC.send, 'Remind a late invoice'], ['lead', IC.target, 'Reply to a new lead']].map(([kind, icon, t]) => ({ kind, icon, t: tx(t), it: firstOf(kind) })).filter((a) => a.it).map((a) => ({ icon: a.icon, t: a.t, pick: () => this.open(a.it) }));

    // late
    const li = x && x.kind === 'late' ? x.i : null;
    const ltd = li ? (s.ltDraft[li.id] !== undefined ? s.ltDraft[li.id] : this.suggestion(x)) : '';
    const reminded = li ? !!(li.remindedAt || s.done[x.key]) : false;
    const lt = li ? {
      c: tileOf(li.client), ini: ini(li.client), no: li.number, sub: li.client + ' · ' + li.title, late: this.lateL(li.dueOn), amt: this.money(li.amount),
      to: tf('Friendly reminder to {n}', { n: li.payer || li.client }), draft: ltd, doneT: tf('It shows in {n}’s client space with a pay button.', { n: li.payer || li.client }),
    } : { c: '', ini: '', no: '', sub: '', late: '', amt: '', to: '', draft: '', doneT: '' };
    const lateTl = li ? [[tx('Invoice sent'), this.date(li.issuedOn), 'done'], [tx('Due date'), this.date(li.dueOn), 'late'], [tx(reminded ? 'Reminder sent' : 'Reminder'), reminded ? this.date(li.remindedAt || d.now) : tx('Not sent yet'), reminded ? 'done' : '']].map(([t, sub, cls]) => ({ t, s: sub, cls })) : [];

    // conversation and request
    const tt = x && x.kind === 'msg' ? x.t : null;
    const cv = tt ? { hasFiles: tt.files.length > 0, files: tt.files.map((f) => ({ name: f.name, url: f.url })), msgs: tt.msgs.map((mg) => ({ cls: mg.team ? 'team' : '', av: AV(Math.max(0, mg.a)), t: mg.t, meta: (mg.mine ? tx('You') : mg.by) + ' · ' + this.when(mg.at) })) } : { hasFiles: false, files: [], msgs: [] };
    const rq0 = x && x.kind === 'request' ? x.r : null;
    const rq = rq0 ? { kind: tx(LX.REQ_K[rq0.kind] || rq0.kind), budget: rq0.budget ? this.money(rq0.budget) + ' MRU' : tx('Not given'), when: tx(LX.REQ_W[rq0.timing] || rq0.timing || 'No date yet'), answered: rq0.status !== 'new' || !!s.done[x.key], doneT: tx('Answered. Your reply is a new topic in their inbox.') } : { kind: '', budget: '', when: '', answered: false, doneT: '' };
    const canReply = !!x && ['lead', 'msg', 'request'].includes(x.kind);
    const viaT = !x ? '' : x.kind === 'lead' ? ld.via : x.kind === 'msg' ? tf('{c} sees it in the client space and gets an email.', { c: x.t.client }) : x.kind === 'request' ? tx('It opens a topic in their inbox, and they get an email.') : '';

    // ---------------------------------------------------------- invoices view
    const IS = { receipt: ['Receipt to check', '#E6F1F7', '#0E5A8A'], due: ['Due', '#FBF1DA', '#8A5E00'], paid: ['Paid', '#E4F4EC', '#0A5E3E'], late: ['Late', '#FDECEC', '#B4462F'], rejected: ['Receipt rejected', '#FDECEC', '#B4462F'], draft: ['Draft', '#F2F3EF', '#5B635E'] };
    const q = s.q.trim().toLowerCase();
    const invRows = inv.map((i) => ({ i, stt: this.invState(i) })).filter(({ i, stt }) => (s.invCl === 'all' || i.client === s.invCl) && (s.invFilt === 'all' || (s.invFilt === 'open' ? ['due', 'late', 'receipt', 'rejected'].includes(stt) : stt === s.invFilt)) && (!q || (i.number + ' ' + i.client + ' ' + i.title).toLowerCase().includes(q)));
    const itemFor = (prefix, i) => all.find((it) => it.key.startsWith(prefix + i.id));
    const monthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
    const inMonth = (iso) => iso && new Date(iso).getTime() >= monthStart;
    const paidM = inv.filter((i) => this.invState(i) === 'paid' && inMonth(i.paidOn || d.now));
    const waitL = inv.filter((i) => ['due', 'receipt', 'rejected'].includes(this.invState(i)));
    const sumA = (a) => a.reduce((t, i) => t + i.amount - (this.invState(i) === 'paid' ? 0 : i.paidPart || 0), 0);
    const payDays = inv.filter((i) => i.paidOn).map((i) => Math.max(0, this.daysBetween(i.issuedOn, i.paidOn)));
    const avgDays = payDays.length ? Math.round(payDays.reduce((a2, b2) => a2 + b2, 0) / payDays.length) : 0;
    const seg = [['Paid', sumA(paidM), '#1FA971'], ['Waiting', sumA(waitL), '#F2C45A'], ['Late', sumA(lateInv), '#E5484D']];
    const tot = seg.reduce((a2, sg) => a2 + sg[1], 0);
    let acc = 0;
    const donut = seg.map(([n, val, c], i) => { const p = tot ? (val / tot) * 100 : 0; const o = { n: tx(n), v: this.kMoney(val), c, da: p.toFixed(2) + ' ' + (100 - p).toFixed(2), off: (25 - acc).toFixed(2), d: (0.2 + i * 0.15).toFixed(2) + 's' }; acc += p; return o; });
    const paidAll = inv.filter((i) => this.invState(i) === 'paid' && i.method);
    const mixT = paidAll.reduce((a2, i) => a2 + i.amount, 0);
    const methodsMix = Object.keys(LX.METHOD_C).map((mk) => { const a2 = paidAll.filter((i) => i.method === mk).reduce((t, i) => t + i.amount, 0); return [mk, mixT ? Math.round((a2 / mixT) * 100) : 0]; }).filter(([, p]) => p > 0).sort((a2, b2) => b2[1] - a2[1]).map(([mk, p]) => ({ n: tx(LX.METHOD[mk]), p: p + '%', w: p + '%', c: LX.METHOD_C[mk] }));

    // ---------------------------------------------------------- new invoice sheet
    const projs = d.projects || [];
    const pSel = projs.find((p) => p.id === s.nvP);
    const nvv = {
      project: s.nvP, projects: projs.map((p) => ({ id: p.id, t: p.client + ' · ' + p.title })),
      ms: s.nvM, mss: pSel ? pSel.milestones.filter((mi) => !mi.billed).map((mi) => ({ id: mi.id, t: mi.title + (mi.amount ? ' · ' + this.money(mi.amount) + ' MRU' : '') })) : [],
      title: s.nvT, amount: s.nvA, due: s.nvD, err: this.errText(),
      onProject: (e) => this.setState({ nvP: e.target.value, nvM: '' }),
      onMs: (e) => { const mi = pSel && pSel.milestones.find((z) => z.id === e.target.value); this.setState({ nvM: e.target.value, ...(mi ? { nvT: mi.title, nvA: mi.amount ? String(mi.amount) : s.nvA } : {}) }); },
      onTitle: (e) => this.setState({ nvT: e.target.value }), onAmount: (e) => this.setState({ nvA: e.target.value }), onDue: (e) => this.setState({ nvD: e.target.value }),
      send: () => this.sendInvoice(),
    };

    const confirm = async () => { const key = x.key; const r = await this.run('cf', () => this.act.confirmReceipt({ invoiceId: ri.id })); if (r) this.setState((s2) => ({ done: { ...s2.done, [key]: 'paid', ['inv:' + ri.id]: 'paid' } })); };
    const reject = async () => { const note = s.rejNote.trim(); if (note.length < 5) { this.setState({ err: 'note', errK: 'cf' }); return; } const key = x.key; const r = await this.run('rj', () => this.act.rejectReceipt({ invoiceId: ri.id, note })); if (r) this.setState((s2) => ({ rejOpen: false, rejNote: '', done: { ...s2.done, [key]: 'rejected', ['inv:' + ri.id]: 'rejected' } })); };
    const remind = async () => { const body = String(ltd || '').trim(); if (body.length < 5) { this.setState({ err: 'note', errK: 'lt' }); return; } const key = x.key; const r = await this.run('lt', () => this.act.remind({ invoiceId: li.id, body })); if (r) this.setState((s2) => ({ done: { ...s2.done, [key]: 'reminded' } })); };
    const setLead = (status) => async () => { const key = x.key; const r = await this.run('ld', () => this.act.setLead({ leadId: l.id, status })); if (r) this.setState((s2) => ({ done: { ...s2.done, [key]: status } })); };

    return {
      ...base,
      dir: this.L === 'ar' ? 'rtl' : 'ltr', lang: this.L, ic, v, go,
      q: s.q, onQ: (e) => this.setState({ q: e.target.value }),
      nav: [nv('today', 'Today', IC.home), nv('inbox', 'Inbox', IC.inbox, unread), nv('pipeline', 'Pipeline', IC.kanban, base.nav[2].badge), nv('careers', 'Careers', IC.brief, (d.apps || []).filter((a) => a.stage === 'new').length, '#29275F'), nv('invoices', 'Invoices', IC.receipt, toCheck, '#2D7FB8'), nv('sent', 'Sent', IC.send, (d.sent || []).filter((m) => ['failed', 'bounced', 'complained'].includes(m.status)).length, '#EF3B42')],
      sl: { n: String(st.leads30 || 0), sub: tf('{n} the month before', { n: st.leadsPrev30 || 0 }), spark: sparkL, ar: tx('Arabic') + ' ' + pc(langs.ar || 0), fr: tx('French') + ' ' + pc(langs.fr || 0), en: tx('English') + ' ' + pc(langs.en || 0) },
      crew: team.slice(0, 3).map((u) => ({ av: AV(u.a) })), crewT: tf('{n} people on the team', { n: team.length }),
      meN: { name: me.name, sub: me.title || tx('BJB team') }, me: AV(me.a), signOut: () => this.signOut(),
      unread: String(unread), ubd: unread ? 'inline-block' : 'none',
      // today
      today: this.date(d.now, { weekday: 'long', day: 'numeric', month: 'long' }), greet,
      hero: { lbl: tf('Invoiced in {m}', { m: monthName }), total: this.money(thisM), aria: tx('Invoiced and paid per month, last 6 months'), unit: tx('MRU per month, last 6 months'), delta: delta === null ? '' : tf('{s}{d}% vs last month', { s: delta > 0 ? '+' : '', d: delta }), dd: delta === null ? 'none' : 'inline-flex', db: delta !== null && delta < 0 ? 'rgba(229,72,77,.16)' : 'rgba(62,220,151,.14)', dc: delta !== null && delta < 0 ? '#FF8A80' : '#3EDC97', di: IC.trend },
      rev: six.map((mo, n) => ({ m: MN[mo.m], ih: ((mo.inv / mmax) * 100).toFixed(1) + '%', ph: ((mo.paid / mmax) * 100).toFixed(1) + '%', d: (0.1 + n * 0.05).toFixed(2) + 's' })),
      kpis: [
        [tx('Active projects'), String(active.length), tf('{n} at risk', { n: active.filter((p) => p.health === 'risk').length }), (d.projects || []).map(() => active.length), '#3EDC97', active.some((p) => p.health === 'risk') ? '#FF8A80' : '#3EDC97', 'today'],
        [tx('New leads, 30 days'), String(st.leads30 || 0), tf('{n} the month before', { n: st.leadsPrev30 || 0 }), lw, '#3EDC97', '#3EDC97', 'inbox'],
        [tx('Unpaid'), this.kMoney(sumA(open)), lateInv.length ? this.pl(lateInv.length, '{n} invoice late', '{n} invoices late') : tx('Nothing late'), openSeries, '#F2C45A', lateInv.length ? '#FF8A80' : '#3EDC97', 'invoices'],
      ].map(([kk, val, dd, vals, c, dc, to], i) => ({ k: kk, v: val, dd, c, dc, spark: spark(vals), d: (0.2 + i * 0.1).toFixed(2) + 's', pick: to === 'inbox' ? () => this.setState({ view: 'inbox', mf: 'leads' }) : set({ view: to }) })),
      needs, needN: String(needItems.length),
      projects: active.slice(0, 5).map((p) => { const hc = HC[p.health] || HC.ok; return { n: p.title, client: p.client, ini: ini(p.client), c: tileOf(p.client), av: AV(p.lead), pr: p.pct + '%', h: tx(hc[0]), due: '', sub: p.due ? tf('{c} · due {d}', { c: p.client, d: this.date(p.due, { day: 'numeric', month: 'short' }) }) : p.client, hb: hc[1], hf: hc[2], hc: hc[3] }; }),
      noPrj: !active.length, prjShown: tf('{a} of {b} shown', { a: Math.min(5, active.length), b: active.length }),
      funnel: [['Briefs received', fn.all || 0, 'From the start form', '#CFE3D7'], ['Contacted', fn.contacted || 0, pct(fn.contacted, fn.all) + ' ' + tx('of briefs'), '#9CC7AE'], ['Calls and plans', fn.calls || 0, pct(fn.calls, fn.contacted) + ' ' + tx('of contacted'), '#3E8A63'], ['Projects won', fn.won || 0, pct(fn.won, fn.calls) + ' ' + tx('of calls'), '#0D5C3F']].map(([n, val, r, c], i) => ({ n: tx(n), v: String(val), r, w: Math.max(8, Math.round((val / fAll) * 100)) + '%', c, d: (0.2 + i * 0.12).toFixed(2) + 's' })),
      funSpan: tx('Since the start'), funNote: tf('{w} of {n} briefs became projects.', { w: fn.won || 0, n: fn.all || 0 }),
      util: (st.load || []).slice(0, 4).map((u) => { const w = Math.round(((u.streams * 2 + u.projects) / loadMax) * 100); return { n: u.name, av: AV(u.a), w: tf('{p} projects · {s} tasks', { p: u.projects, s: u.streams }), bw: w + '%', c: w > 85 ? '#E0A526' : '#1FA971', tc: '#47504B' }; }),
      utilNote: top ? tf('{n} carries the most work right now.', { n: top.name }) : tx('No active work yet.'),
      feed, noFeed: !feed.length,
      // inbox
      mfs: [['all', 'All'], ['leads', 'Leads'], ['clients', 'Clients'], ['money', 'Money']].map(([kk, label]) => ({ label: tx(label), cls: s.mf === kk ? 'on' : '', pick: set({ mf: kk }) })),
      boxSub: tf(unread ? '{u} unread · {n} need a decision' : 'All read · {n} need a decision', { u: unread, n: needItems.length }),
      unreadOnly: s.unreadOnly, unreadCls: s.unreadOnly ? 'on' : '', toggleUnread: set({ unreadOnly: !s.unreadOnly }),
      rows, noRows: rows.length === 0, hasMsg: !!x, noMsg: !x,
      emptyT: tx(all.length ? 'Nothing matches' : 'All caught up'), emptyS: tx(all.length ? 'Try another filter or search.' : 'Leads, receipts and client messages land here.'),
      archive: () => { if (!x) return; this.setState((s2) => ({ gone: [...s2.gone, x.key], sel: '' })); if (this.act.mark) this.act.mark({ key: x.key, archived: true }); },
      markUnread: () => { if (!x) return; this.setState((s2) => ({ unreadL: [...s2.unreadL, x.key], readL: s2.readL.filter((kk) => kk !== x.key) })); if (this.act.mark) this.act.mark({ key: x.key, read: false }); },
      flagOn: !!(x && x.flag), flagCls: x && x.flag ? 'on' : '',
      toggleFlag: () => { if (!x) return; const f = !x.flag; this.setState((s2) => ({ flagL: { ...s2.flagL, [x.key]: f } })); if (this.act.mark) this.act.mark({ key: x.key, flagged: f }); },
      focusReply: () => { const el = document.getElementById('xreply'); if (el) el.focus(); },
      forward: () => { if (x) window.location.href = 'mailto:?subject=' + encodeURIComponent(x.subj) + '&body=' + encodeURIComponent(mm.p1 || x.prev); },
      print: () => window.print(),
      m: { ...mm, tag: tag[0], tagi: tag[1], tagb: tag[2], tagf: tag[3] }, k, rpAnim: s.mk % 2 ? 'xa' : 'xb',
      ld, scope, feats, leadDraft: x && x.kind === 'lead' ? this.suggestion(x) : '', useDraft: () => this.setState({ draft: this.suggestion(x) }),
      bookCall: l ? setLead('call_booked') : () => {}, callLabel: tx(l && (l.status === 'call_booked' || s.done[x.key] === 'call_booked') ? 'Call booked' : 'Mark call as booked'),
      toScoping: l && LNEXT[l.status] ? setLead(LNEXT[l.status][0]) : () => {}, scopeLabel: l && LNEXT[l.status] ? tx(LNEXT[l.status][1]) : '',
      rc, checks: rc.checks.map(([icon, t, sub, c], i) => ({ icon, t: tx(t), s: sub, c, d: (0.2 + i * 0.1).toFixed(2) + 's' })),
      rcOpen: rst === 'receipt', confirmed: rst === 'paid', rejected: rst === 'rejected', confirm: ri ? confirm : () => {}, busyCf: busy('cf'), busyRj: busy('rj'), errCf: errOn('cf') || errOn('rj'),
      rejOpen: s.rejOpen, toggleRej: set({ rejOpen: !s.rejOpen }), rejNote: s.rejNote, onRejNote: (e) => this.setState({ rejNote: e.target.value }), reject: ri ? reject : () => {},
      rv, rvChecks, errRv: errOn('rv'),
      ai, aiRows, aiActs,
      lt, lateTl, onLtDraft: (e) => { const id = li && li.id; if (id) this.setState((s2) => ({ ltDraft: { ...s2.ltDraft, [id]: e.target.value } })); },
      remOpen: !!li && !reminded, reminded, remind: li ? remind : () => {}, busyLt: busy('lt'), errLt: errOn('lt'),
      cv, rq, reps: reps.map((r) => ({ t: r.t, meta: r.meta })),
      canReply, viaT, quick: this.quick(x), suggest: () => this.setState({ draft: this.suggestion(x) }),
      draft: s.draft, onDraft: (e) => this.setState({ draft: e.target.value }), replyPh: x ? tf('Reply to {n}', { n: x.from }) : '',
      draftKey: (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); this.send(x); } },
      send: () => this.send(x), busyRp: busy('rp'), errRp: errOn('rp') || errOn('ld'), errT: this.errText(),
      // invoices
      invKpis: [['Paid this month', this.kMoney(sumA(paidM)) + ' MRU', this.pl(paidM.length, '{n} invoice', '{n} invoices'), paidM.length ? '#0D7A50' : '#5D5C75'], ['Waiting for payment', this.kMoney(sumA(waitL)) + ' MRU', this.pl(waitL.length, '{n} invoice', '{n} invoices'), waitL.length ? '#8A5E00' : '#5D5C75'], ['Late', this.kMoney(sumA(lateInv)) + ' MRU', lateCl.length > 1 ? tf('{n} clients', { n: lateCl.length }) : lateCl[0] || tx('Nothing late'), lateInv.length ? '#B4462F' : '#5D5C75'], ['Average time to pay', payDays.length ? this.pl(avgDays, '{n} day', '{n} days') : '–', payDays.length ? tf('Over {n} paid invoices', { n: payDays.length }) : tx('No paid invoice yet'), '#5D5C75']].map(([kk, val, dd, c]) => ({ k: tx(kk), v: val, d: dd, c })),
      invH: tx('All invoices'),
      invFilters: [['all', 'All'], ['open', 'Due'], ['paid', 'Paid'], ['late', 'Late']].map(([kk, label]) => ({ label: tx(label), cls: s.invFilt === kk ? 'on' : '', pick: set({ invFilt: kk }) })),
      invCl: s.invCl, onInvCl: (e) => this.setState({ invCl: e.target.value }),
      invClients: [{ v: 'all', t: tx('All clients') }, ...inv.map((i) => i.client).filter((c, i2, a2) => c && a2.indexOf(c) === i2).sort().map((c) => ({ v: c, t: c }))],
      needMore: needItems.length > 4, needMoreT: tf('See all {n} in the inbox', { n: needItems.length }), needAll: set({ view: 'inbox' }),
      invRows: invRows.map(({ i, stt }, n) => {
        const lateD = stt === 'late' ? this.daysBetween(i.dueOn, d.now) : 0;
        const sty = IS[stt] || IS.due;
        const it = stt === 'receipt' ? itemFor('rcpt:', i) : stt === 'late' ? itemFor('late:', i) : null;
        return { id: i.number, client: i.client, ini: ini(i.client), c: tileOf(i.client), what: i.title + (i.paidPart ? ' · ' + tf('{a} MRU paid', { a: this.money(i.paidPart) }) : ''), amt: this.money(i.amount), method: i.method ? tx(LX.METHOD[i.method] || i.method) : '—', mc: i.method ? '' : 'none', late: stt === 'late', lw: Math.min(100, Math.round((lateD / 30) * 100)) + '%', lateT: stt === 'late' ? this.lateL(i.dueOn) : '', state: stt === 'due' ? tf('Due {d}', { d: this.date(i.dueOn, { day: 'numeric', month: 'short' }) }) : stt === 'late' ? this.lateL(i.dueOn) : tx(sty[0]), pb: sty[1], pf: sty[2], btn: tx(stt === 'receipt' ? 'Check' : 'Remind'), bc: stt === 'receipt' ? 'bp' : 'bo', cv: it ? 'visible' : 'hidden', ti: it ? '0' : '-1', confirm: () => it && this.open(it), d: (0.05 + Math.min(n, 12) * 0.04).toFixed(2) + 's' };
      }),
      noInv: !invRows.length,
      donut, cashTotal: this.kMoney(tot), cashH: tf('Cash in {m}', { m: monthName }), cashS: '', methodsMix, noMix: !methodsMix.length,
      exportInv: () => this.exportInv(),
      // new invoice
      sheetOn: s.sheet, openSheet: () => this.openSheet(), closeSheet: set({ sheet: false }), sheetBg: (e) => { if (e.target === e.currentTarget) this.setState({ sheet: false }); },
      nv: nvv, busyNv: busy('nv'), errNv: errOn('nv'),
    };
  }
}
