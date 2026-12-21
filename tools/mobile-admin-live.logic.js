// ---- phone studio on real data: written by tools/make-mobile-admin-live.py
const MX = {
  METHOD: { bankily: 'Bankily', masrvi: 'Masrvi', sedad: 'Sedad', transfer: 'Bank transfer' },
  LEAD_ST: { new: 'New lead', contacted: 'Contacted', call_booked: 'Call booked', plan_sent: 'Plan sent', won: 'Won', lost: 'Lost' },
  REQ_K: { feature: 'New feature', change: 'Change', bug: 'Bug', project: 'New project' },
  TILE: ['#29275F', '#0E5A8A', '#C27A00', '#6B3FA0', '#B4462F', '#0D7A50'],
  K: { lead: ['spark', '#3A2A10', '#F0C25A'], receipt: ['receipt', '#1E2A4D', '#A9C4F5'], late: ['flag', '#4A1E14', '#F5A08C'], review: ['star', '#4A3A10', '#F0C25A'], msg: ['msg', '#2A2550', '#C9C8E4'], request: ['plus', '#1E3A4D', '#A8D2E9'] },
  ERR: { net: 'Something went wrong. Check your connection and try again.', state: 'This was already handled. The page now shows the latest state.', note: 'Write at least a few words (5 characters or more).' },
};
const mHash = (s) => { let h = 0; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const mTile = (n) => MX.TILE[mHash(n) % MX.TILE.length];
const mIni = (n) => String(n || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || '?';
const MDAY = 864e5;

class Component extends SampleMobileAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, tab: 'today', sel: '', searchOn: false, q: '', busy: '', err: '', errK: '', drafts: {}, sentK: {}, editing: false };
  }
  get d() { return this.props.data || { me: { name: '', first: '' }, projects: [], invoices: [], leads: [], reviews: [], threads: [], requests: [], stats: { months: [] }, now: new Date().toISOString() }; }
  get act() { return this.props.act || {}; }
  get L() { return this.props.lang || 'fr'; }
  tx(s) { const T = this.props.T; return T ? T(s) : s; }
  tf(s, o) { return String(this.tx(s)).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? o[k] : '')); }
  loc() { return this.L === 'ar' ? 'ar-u-nu-latn' : this.L === 'fr' ? 'fr-FR' : 'en-GB'; }
  money(n) { return Math.round(Number(n) || 0).toLocaleString('en-US'); }
  kMoney(n) { n = Number(n) || 0; return n >= 1e6 ? (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : n >= 1000 ? Math.round(n / 1000) + 'k' : String(n); }
  date(iso, o) { return iso ? new Intl.DateTimeFormat(this.loc(), o || { day: 'numeric', month: 'short' }).format(new Date(iso)) : ''; }
  when(iso) { if (!iso) return ''; const d = new Date(iso), now = new Date(this.d.now); return d.toDateString() === now.toDateString() ? this.date(iso, { hour: '2-digit', minute: '2-digit' }) : now - d < 6 * MDAY ? this.date(iso, { weekday: 'short' }) : this.date(iso); }
  days(a, b) { return Math.round((new Date(b) - new Date(a)) / MDAY); }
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
      this.setState({ busy: '', err: MX.ERR[m] || CODE_ERR[m] ? m : 'net', errK: key, errF: (e && e.field) || '', errI: (e && e.issue) || '' });
      if ((m === 'state' || m === 'gone') && this.act.refresh) this.act.refresh();
      return null;
    }
  }
  errText() { const s = this.state, own = s.err !== 'invalid' && MX.ERR[s.err]; return this.tx(own || formErrText(s.err, s.errF, s.errI) || MX.ERR.net);
  }

  items() {
    const d = this.d, out = [], tf = (a, b) => this.tf(a, b), tx = (a) => this.tx(a);
    (d.leads || []).filter((l) => l.status !== 'lost' && l.status !== 'won').forEach((l) => out.push({ key: 'lead:' + l.id, kind: 'lead', at: l.replies.length ? l.replies[l.replies.length - 1].at : l.at, t: tf('New lead: {b}', { b: l.business }), sub: tf('Fit {f} · {s}', { f: l.fit, s: tx(MX.LEAD_ST[l.status]) }), needs: l.status === 'new' && !l.replies.length, l }));
    (d.invoices || []).filter((i) => i.st === 'receipt' && i.receipt).forEach((i) => out.push({ key: 'rcpt:' + i.id, kind: 'receipt', at: i.receipt.at, t: tf('Receipt from {c}', { c: i.client }), sub: tf('{m} · {a} MRU · {n}', { m: tx(MX.METHOD[i.receipt.method] || i.receipt.method), a: this.money(i.amount - (i.paidPart || 0)), n: i.number }), needs: true, i }));
    (d.invoices || []).filter((i) => i.st === 'late').forEach((i) => out.push({ key: 'late:' + i.id, kind: 'late', at: i.remindedAt || i.dueOn, t: tf(this.days(i.dueOn, d.now) === 1 ? '{n} is {d} day late' : '{n} is {d} days late', { n: i.number, d: this.days(i.dueOn, d.now) }), sub: tf('{c} · {a} MRU', { c: i.client, a: this.money(i.amount) }), needs: !i.remindedAt, i }));
    (d.reviews || []).filter((r) => r.status === 'pending').forEach((r) => out.push({ key: 'review:' + r.id, kind: 'review', at: r.at, t: tf('Review from {n}', { n: r.name }), sub: '★'.repeat(r.stars) + ' · ' + r.project, needs: true, r }));
    (d.threads || []).filter((t) => t.needsReply).forEach((t) => out.push({ key: 'thread:' + t.id, kind: 'msg', at: t.lastAt, t: tf('{n} wrote to you', { n: t.from }), sub: t.subject, needs: true, th: t }));
    (d.requests || []).filter((r) => r.status === 'new').forEach((r) => out.push({ key: 'req:' + r.id, kind: 'request', at: r.at, t: tf('{n} sent a request', { n: r.by }), sub: tx(MX.REQ_K[r.kind] || r.kind) + ' · ' + (r.project || r.client), needs: true, r }));
    return out.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  }
  draftFor(x) {
    if (!x) return '';
    if (this.state.drafts[x.key] !== undefined) return this.state.drafts[x.key];
    const me = this.d.me.first || this.d.me.name;
    if (x.kind === 'lead') {
      const l = x.l, f = l.name.split(' ')[0], sim = l.similar;
      if (l.replyIn === 'fr') return `Bonjour ${f}, merci pour votre message sur ${l.business}. ` + (sim ? `Nous avons construit quelque chose de proche pour ${sim.client}. ` : '') + `Pouvons-nous en parler 30 minutes cette semaine ? Je vous propose jeudi à 11 h. ${me}, BJB`;
      if (l.replyIn === 'ar') return `مرحبًا ${f}، شكرًا على رسالتك بخصوص ${l.business}. ` + (sim ? `أنجزنا مشروعًا قريبًا لـ ${sim.client}. ` : '') + `هل يمكننا الحديث 30 دقيقة هذا الأسبوع؟ أقترح الخميس الساعة 11. ${me}، BJB`;
      return `Hello ${f}, thank you for telling us about ${l.business}. ` + (sim ? `We built something close for ${sim.client}. ` : '') + `Could we talk for 30 minutes this week? I suggest Thursday at 11:00. ${me}, BJB`;
    }
    if (x.kind === 'late') return this.tf('Hi {f}, a quick note that invoice {n} for {t} was due on {d}. If it is already on its way, please ignore this. If anything is holding it up, tell me and we will find a way. Thank you, {me}', { f: x.i.payer ? x.i.payer.split(' ')[0] : x.i.client, n: x.i.number, t: x.i.title, d: this.date(x.i.dueOn, { day: 'numeric', month: 'long' }), me });
    if (x.kind === 'msg') return this.tf('Hi {f}, thank you. {me}', { f: String(x.th.from).split(' ')[0], me });
    if (x.kind === 'request') return this.tf('Hi {f}, thank you for the request. We are looking at it and will send you a scope and a quote within two working days. {me}', { f: String(x.r.by).split(' ')[0], me });
    return '';
  }
  /** The main action of an item: returns the server call, or null when there is none. */
  action(x) {
    if (!x) return null;
    const body = String(this.draftFor(x) || '').trim();
    if (x.kind === 'lead') return () => this.act.replyLead({ leadId: x.l.id, body });
    if (x.kind === 'msg') return () => this.act.replyThread({ threadId: x.th.id, body });
    if (x.kind === 'request') return () => this.act.replyRequest({ requestId: x.r.id, body });
    if (x.kind === 'late') return () => this.act.remind({ invoiceId: x.i.id, body });
    if (x.kind === 'receipt') return () => this.act.confirmReceipt({ invoiceId: x.i.id });
    if (x.kind === 'review' && x.r.publicOk) return () => this.act.setReview({ reviewId: x.r.id, status: 'published' });
    return null;
  }
  async doAct(x, errKey) {
    const fn = this.action(x);
    if (!fn) return;
    const needsText = ['lead', 'msg', 'request', 'late'].includes(x.kind);
    if (needsText && String(this.draftFor(x) || '').trim().length < 5) { this.setState({ err: 'note', errK: errKey }); return; }
    const r = await this.run(errKey + x.key, fn);
    if (r) this.setState((s) => ({ sentK: { ...s.sentK, [x.key]: x.kind }, editing: false }));
    else this.setState((s) => ({ errK: errKey }));
  }
  open(x) { this.setState({ tab: 'lead', sel: x.key, editing: false, err: '', errK: '' }); window.scrollTo(0, 0); }
  async signOut() { try { if (this.props.authClient) await this.props.authClient.signOut(); } catch (e) {} window.location.assign('/' + this.L + '/sign-in/team'); }

  renderVals() {
    const base = super.renderVals();
    const s = this.state, d = this.d, tx = (a) => this.tx(a), tf = (a, b) => this.tf(a, b), set = (o) => () => this.setState(o);
    const all = this.items(), live = all.filter((x) => !s.sentK[x.key]);
    const q = s.q.trim().toLowerCase();
    const shown = live.filter((x) => !q || (x.t + ' ' + x.sub).toLowerCase().includes(q));
    const needs = live.filter((x) => x.needs);
    const x = all.find((it) => it.key === s.sel) || live.find((it) => it.kind === 'lead' && it.needs) || live.find((it) => it.kind === 'lead') || null;
    const now = new Date(d.now), m = 11; // stats.months: the last 12 months, this one last
    const months = (d.stats && d.stats.months && d.stats.months.length) ? d.stats.months : Array.from({ length: 12 }, () => ({ inv: 0, paid: 0 }));
    const mmax = Math.max(1, ...months.map((mo) => mo.inv));
    const thisM = months[m].inv, prevM = m ? months[m - 1].inv : 0, delta = prevM ? Math.round(((thisM - prevM) / prevM) * 100) : null;
    const inv = d.invoices || [], open = inv.filter((i) => ['due', 'late', 'receipt', 'rejected'].includes(i.st)), late = inv.filter((i) => i.st === 'late');
    const active = (d.projects || []).filter((p) => p.active);
    const HL = { ok: 'On track', risk: 'At risk', wait: 'Waiting' };
    const st = { 'On track': ['#1E4D36', '#A8D9BE', '#3FD08B'], 'At risk': ['#4A1E14', '#F5A08C', '#E8664A'], 'Waiting': ['#4A3A10', '#F0C25A', '#E0A526'] };
    const ACT = { lead: 'Reply', receipt: 'Confirm', late: 'Remind', review: 'Approve', msg: 'Answer', request: 'Answer' };
    const k = (it) => MX.K[it.kind] || MX.K.msg;
    const busyK = (key) => s.busy === key;

    // the item on its own
    const sent = x ? s.sentK[x.key] : '';
    const draft = this.draftFor(x);
    const it1 = !x ? { t: '', sub: '', ini: '', bg: '#2A2550', c: '#C9C8E4', isLead: false, notLead: false, hasDraft: false, hasImg: false } : (() => {
      const kk = k(x), b = { t: x.t, sub: x.sub, bg: kk[1], c: kk[2], isLead: x.kind === 'lead', notLead: x.kind !== 'lead', hasDraft: ['lead', 'msg', 'request', 'late'].includes(x.kind), hasImg: false, img: '', imgAlt: '', draftH: tx(x.kind === 'late' ? 'Reminder, you can edit it' : 'Suggested reply, you can edit it') };
      if (x.kind === 'lead') { const l = x.l; return { ...b, t: l.business, ini: mIni(l.business), sub: tf('{s} · {n} · {r}', { s: tx(MX.LEAD_ST[l.status]), n: l.name, r: l.ref }), fit: String(l.fit), dash: ((l.fit / 100) * 182.2).toFixed(1), fitL: tf('Fit score {f} out of 100', { f: l.fit }), sum: l.idea }; }
      if (x.kind === 'receipt') { const i = x.i, r = i.receipt; return { ...b, ini: mIni(i.client), body: tf('{p} uploaded a {m} receipt for {n}. Check that it shows {a} MRU and the reference {n}, then confirm.', { p: i.payerFull || i.payer || i.client, m: tx(MX.METHOD[r.method] || r.method), n: i.number, a: this.money(i.amount - (i.paidPart || 0)) }), hasImg: !!(r.img && r.url), img: r.url, imgAlt: r.name }; }
      if (x.kind === 'late') { const i = x.i; return { ...b, ini: mIni(i.client), body: tf('{n} for {t} was due on {d}.', { n: i.number, t: i.title, d: this.date(i.dueOn, { day: 'numeric', month: 'long' }) }) }; }
      if (x.kind === 'review') { const r = x.r; return { ...b, ini: mIni(r.name), body: '“' + (r.text || tx('No written comment, stars only.')) + '”\n' + (r.publicOk ? tx('They agreed to show their name.') : tx('They asked to keep it for the team.')) }; }
      if (x.kind === 'msg') { const t = x.th; return { ...b, ini: mIni(t.from), sub: t.client + ' · ' + t.subject, body: t.prev }; }
      const r = x.r; return { ...b, ini: mIni(r.by), body: r.description + (r.budget ? '\n' + tf('Budget: {a} MRU', { a: this.money(r.budget) }) : '') };
    })();
    const sendL = !x ? '' : tx({ lead: x.l && x.l.reach === 2 && x.l.email ? 'Send by email' : 'Send on WhatsApp', receipt: 'Confirm payment', late: 'Send reminder', review: 'Approve', msg: 'Send', request: 'Send' }[x.kind]);
    const sentT = !sent ? '' : tx({ lead: 'Reply sent. The lead moves to Contacted.', receipt: 'Payment confirmed. The client sees it as paid.', late: 'Reminder sent. It shows in their client space with a pay button.', review: 'Approved. It shows on the site.', msg: 'Reply sent. It shows in their client space.', request: 'Answered. Your reply is a new topic in their inbox.' }[sent]);

    return {
      ...base,
      title: tx({ today: 'Today', inbox: 'Inbox', lead: x ? ({ lead: 'Lead', receipt: 'Receipt', late: 'Late invoice', review: 'Review', msg: 'Message', request: 'Request' }[x.kind]) : 'Leads', more: 'More' }[s.tab]),
      showBack: s.tab === 'lead' && !!s.sel, back: set({ tab: 'inbox', sel: '' }),
      isToday: s.tab === 'today', isInbox: s.tab === 'inbox', isLead: s.tab === 'lead', isMore: s.tab === 'more',
      searchOn: s.searchOn, q: s.q, onQ: (e) => this.setState({ q: e.target.value, tab: 'inbox' }),
      toggleSearch: () => { this.setState({ searchOn: !s.searchOn, tab: 'inbox', q: s.searchOn ? '' : s.q }); if (!s.searchOn) setTimeout(() => { const el = [...document.querySelectorAll('[id$="m-q"]')].find((y) => y.offsetParent); if (el) el.focus(); }, 50); },
      hero: { lbl: tf('Invoiced in {m}', { m: this.date(d.now, { month: 'long' }) }), total: this.money(thisM), delta: delta === null ? tx('First month with invoices') : tf('{s}{d}% vs last month', { s: delta > 0 ? '+' : '', d: delta }), dc: delta !== null && delta < 0 ? '#F5A08C' : '#A8D9BE' },
      bars: months.map((mo, i) => { const h = (mo.inv / mmax) * 60; return { x: i * 25 + 2, y: 64 - h, h, c: i === m ? '#EF3B42' : 'rgba(201,200,228,.45)' }; }),
      kpis: [[tx('Active'), String(active.length), tf('{n} at risk', { n: active.filter((p) => p.health === 'risk').length }), '#C9C8E4'], [tx('Leads'), String((d.stats && d.stats.leads30) || 0), tx('last 30 days'), '#C9C8E4'], [tx('Unpaid'), this.kMoney(open.reduce((a, i) => a + i.amount - (i.paidPart || 0), 0)), late.length ? tf('{n} late', { n: late.length }) : tx('Nothing late'), late.length ? '#F5A08C' : '#A8D9BE']].map(([l, v, dd, c]) => ({ l, v, d: dd, c })),
      needCount: needs.length, allDone: needs.length === 0,
      needs: needs.slice(0, 6).map((it) => { const kk = k(it); return { t: it.t, d: it.sub, a: tx(ACT[it.kind]), i: IC[kk[0]] || IC.check, bg: kk[1], c: kk[2], busy: busyK('n' + it.key), done: () => (['lead', 'msg', 'request'].includes(it.kind) || (it.kind === 'review' && !it.r.publicOk) ? this.open(it) : this.doAct(it, 'n')), open: () => this.open(it) }; }),
      errToday: s.errK === 'n' && !!s.err, errT: this.errText(),
      noPrj: !active.length,
      projects: active.slice(0, 5).map((p) => { const h = HL[p.health] || 'On track'; return { l: mIni(p.client).slice(0, 1), t: p.title, bg: mTile(p.client), w: p.pct + '%', s: tx(h), sbg: st[h][0], sc: st[h][1], bar: st[h][2] }; }),
      noItems: !shown.length, noItemsT: tx(q ? 'Nothing matches your search.' : 'All caught up. New leads, receipts and messages land here.'),
      items: shown.map((it) => { const kk = k(it); return { t: it.t, d: it.sub, i: IC[kk[0]] || IC.check, bg: kk[1], c: kk[2], time: this.when(it.at), open: () => this.open(it) }; }),
      it1, noIt1: !x, noIt1T: tx('No lead waiting. New briefs from the site show here.'),
      draft, editing: s.editing, notEditing: !s.editing,
      onDraft: (e) => { const key = x && x.key, val = e.target.value; if (key) this.setState((s2) => ({ drafts: { ...s2.drafts, [key]: val } })); },
      toggleEdit: () => { this.setState({ editing: !s.editing }); if (!s.editing) setTimeout(() => { const el = document.getElementById('m-reply'); if (el) el.focus(); }, 50); },
      editL: tx(s.editing ? 'Done' : 'Edit reply'), sendL, send: () => x && this.doAct(x, 'it'), busyIt: !!x && busyK('it' + x.key),
      sent: !!sent, notSent: !sent, sentT, showBar: s.tab === 'lead' && !!x && !sent && !!this.action(x), errIt: s.errK === 'it' && !!s.err,
      desk: [['Pipeline board', 'pipeline'], ['Invoices and cash', 'invoices'], ['Showcases editor', 'showcases'], ['Reviews moderation', 'reviews'], ['Site content', 'site']].map(([t, v]) => ({ t: tx(t), href: '/' + this.L + '/admin?view=' + v })),
      meName: d.me.name, signOut: () => this.signOut(),
      tabs: [['today', 'Today', 'home'], ['inbox', 'Inbox', 'inbox'], ['lead', 'Leads', 'spark'], ['more', 'More', 'more']].map(([kk, t, i]) => ({ t: tx(t), i: IC[i] || IC.check, cls: s.tab === kk ? 'on' : '', cur: s.tab === kk ? 'page' : 'false', go: () => this.setState({ tab: kk, sel: kk === 'lead' ? '' : s.sel, editing: false }), badge: kk === 'inbox' && needs.length > 0, n: needs.length })),
    };
  }
}
