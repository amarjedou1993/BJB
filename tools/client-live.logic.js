// ---- desktop client space: written by tools/make-client-live.py
const KIND = { approve: 'approve', invoice: 'invoice', build: 'build', summary: 'ai', design: 'pins', note: 'note', message: 'msg' };
const BOXES = [['needs', 'Needs you', 'flag', '#E0A526'], ['design', 'Design', 'pentool', '#8C5CC4'], ['build', 'Builds', 'code', '#2D7FB8'], ['billing', 'Billing', 'receipt', '#D0632F'], ['ai', 'From BJB AI', 'spark', '#0D5C3F']];
const BOX_OF = { approve: ['design'], design: ['design'], build: ['build'], invoice: ['billing'], summary: ['ai'] };
const CHIP_C = { approve: ['#FBF1DA', '#8A5E00'], ok: ['#E4F4EC', '#0A5E3E'], due: ['#FDECEC', '#B4462F'], build: ['#E6F1F7', '#0E5A8A'], design: ['#F1ECFB', '#6B3FA0'], summary: ['#E6F0EA', '#0D5C3F'] };
const QUICK = {
  approve: ['Looks great, approving now', 'Can we go through it on a call?', 'I have one change'],
  ai: ['Can we book a call?', 'What could delay the next milestone?', 'Thanks, all clear'],
  invoice: ['Paying today', 'Can you split it in two payments?', 'Please copy our accountant'],
  build: ['Works well on my phone', 'We will test it tomorrow', 'I found a bug, sending a video'],
  pins: ['Love it', 'Can we see another option?', 'Send me the source file'],
  note: ['Thanks, all clear', 'Can we add a goal?', 'Share with my team'],
  msg: ['Thanks!', 'Can we talk on a call?', 'Noted, thank you'],
};
const FOLDERS = [['all', 'All'], ['Requirements', 'Requirements'], ['Designs', 'Designs'], ['Builds', 'Builds'], ['Contracts', 'Contracts']];
const REQ_KINDS = [['feature', 'New feature', 'Add something to an app we built', 'plus'], ['change', 'Change', 'Adjust a screen or a flow', 'pen'], ['bug', 'Bug', 'Something does not work', 'flag'], ['project', 'New project', 'Start something new with us', 'zap']];
const WHENS = [['asap', 'As soon as possible'], ['month', 'This month'], ['quarter', 'Next quarter'], ['none', 'No date yet']];
const REQ_CHIPS = {
  feature: ['Works offline', 'Arabic and French', 'Notifications', 'Photo upload'],
  change: ['Simpler screen', 'Bigger text', 'Fewer steps', 'New wording'],
  bug: ['Happens every time', 'Only on some phones', 'Started this week', 'Screenshot attached'],
  project: ['Mobile app', 'Website', 'Dashboard', 'Arabic first'],
};
const ASPECTS = [['communication', 'Communication', 'msg'], ['design', 'Design quality', 'pentool'], ['on_time', 'On time', 'clock']];
const STAR_T = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
const AI_K = { done: ['check', '#1FA971', '#FFFFFF'], watch: ['clock', '#F2C45A', '#07140E'], next: ['eye', 'rgba(255,255,255,.14)', '#FFFFFF'] };
const DOT = { online: '#1FA971', busy: '#E0A526', away: '#C7CCC5' };
const GANTT_C = { done: ['#0D7A50', '#E4F4EC'], review: ['#C98A12', '#FBF1DA'], active: ['#0D5C3F', '#E6F0EA'], planned: ['#0D5C3F', '#F2F3EF'] };
const MS_C = { done: ['#0D7A50', '#E4F4EC', '#0A5E3E'], review: ['#E0A526', '#FBF1DA', '#8A5E00'], active: ['#0D5C3F', '#E6F0EA', '#0D5C3F'], planned: ['#D3D7D1', '#F2F3EF', '#5B635E'] };
const PAY_C = { paid: '#0D7A50', checking: '#0E5A8A', due: '#8A5E00', rejected: '#B4462F', none: '#5D5C75' };
const INV_C = { due: ['#FBF1DA', '#8A5E00', 'DUE', '#C27A00'], checking: ['#E6F1F7', '#0E5A8A', 'CHECKING', '#0E5A8A'], paid: ['#E4F4EC', '#0A5E3E', 'PAID', '#0D7A50'], rejected: ['#FDECEC', '#B4462F', 'REJECTED', '#B4462F'] };
const HEALTH_C = { ok: ['#E4F4EC', '#0A5E3E'], wait: ['#FBF1DA', '#8A5E00'], risk: ['#FDECEC', '#B4462F'] };

class ClientMain extends LiveBase {
  constructor(p) {
    super(p);
    const d = p.data || {};
    const firstDue = (d.invoices || []).find((i) => i.st === 'due' || i.st === 'rejected') || (d.invoices || [])[0];
    this.state = {
      ...this.baseState(p),
      view: 'inbox', box: 'all', mf: 'all', q: '', range: 'w12', ck: 0, inv: firstDue ? firstDue.id : '', ik: 0, folder: 'all', drag: false, copied: '',
      step: 0, kind: 0, desc: '', budget: 400, when: 1, reqSent: false, reqFiles: [],
    };
  }
  componentDidMount() {
    const v = new URLSearchParams(window.location.search).get('view');
    if (v && ['home', 'inbox', 'project', 'files', 'invoices', 'request', 'feedback'].includes(v)) this.setState({ view: v });
    else if (this.state.tid) this.markRead(this.state.tid);
  }
  componentWillUnmount() { if (this.rec) this.rec.stop(); }
  exportPlan() {
    const d = this.d, q = (x) => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"';
    const rows = [['Milestone', 'Status', 'Date', 'Amount (MRU)', 'Payment'].map((x) => q(this.tx(x)))];
    (d.ms || []).forEach((m) => rows.push([m.name, m.state, m.date, m.amt, m.pay].map(q)));
    rows.push([]);
    rows.push([q(this.tx('Timeline')), q(this.tx('Progress'))]);
    (d.gantt || []).forEach((g) => rows.push([q(g.n), q(g.label)]));
    const blob = new Blob(['﻿' + rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (d.P.title || 'plan').replace(/[^\w\- ]+/g, '') + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async sendRequest() {
    const s = this.state;
    const r = await this.run('rq', () => this.act.submitRequest({
      projectId: this.d.P.id, kind: REQ_KINDS[s.kind][0], description: s.desc.trim(), budgetMru: s.budget * 1000, timing: WHENS[s.when][0], fileIds: s.reqFiles.map((f) => f.id),
    }));
    if (r) this.setState({ reqSent: true });
  }
  async reqUpload(files) {
    const list = Array.from(files || []);
    if (!list.length) return;
    await this.run('rqf', async () => {
      for (const f of list) {
        const up = await this.put(f, { projectId: this.d.P.id, folder: 'Requirements', silent: true });
        this.setState((s) => ({ reqFiles: [...s.reqFiles, up] }));
      }
      return { ok: true };
    });
  }
  async postReview() {
    const s = this.state, fb = this.d.fb || {};
    if (!s.stars) { this.setState({ err: 'stars', errK: 'fb' }); return; }
    const r = await this.run('fb', () => this.act.submitReview({
      projectId: this.d.P.id, milestoneId: fb.milestoneId || undefined, stars: s.stars, aspects: s.aspects.map((i) => ASPECTS[i][0]), text: s.review.trim(), publicOk: s.consent,
    }));
    if (r) this.setState({ fbDone: true });
  }
  async archive(t, on) {
    if (!t) return;
    const s = this.state;
    const rest = this.d.threads.filter((x) => x.id !== t.id && !s.gone.includes(x.id));
    this.setState({ gone: [...s.gone, t.id], tid: rest[0] ? rest[0].id : '', mk: s.mk + 1 });
    if (this.act.setThread) await this.act.setThread({ threadId: t.id, archived: on !== false });
  }
  async flag(t) {
    if (!t) return;
    const on = !(t.id in this.state.flagL ? this.state.flagL[t.id] : t.myFlag);
    this.setState((s) => ({ flagL: { ...s.flagL, [t.id]: on } }));
    if (this.act.setThread) await this.act.setThread({ threadId: t.id, flagged: on });
  }

  renderVals() {
    const s = this.state, d = this.d, set = (o) => () => this.setState(o), tx = (x) => this.tx(x), tf = (a, o) => this.tf(a, o);
    const lang = this.props.lang || d.lang || 'fr';
    const meN = { name: d.me ? d.me.name : '', sub: d.me ? d.me.sub : '' };
    const base = { ic: IC, xi: XI, dir: lang === 'ar' ? 'rtl' : 'ltr', lang, me: AV(d.me ? d.me.a : 1), meN, signOut: () => this.signOut(), q: s.q, onQ: () => {} };
    if (d.empty) {
      return { ...base, isEmpty: true, v: {}, go: {}, P: { client: meN.sub, title: '' }, onl: { names: '', tail: '' }, team0: AV(4), team1: AV(3), team2: AV(0), nav: [], boxes: [], acts: [] };
    }
    const views = ['home', 'inbox', 'project', 'files', 'invoices', 'request', 'feedback'];
    const v = {}; views.forEach((k) => { v[k] = s.view === k; });
    const go = {}; views.forEach((k) => { go[k] = set(k === 'inbox' ? { view: k, box: 'all' } : { view: k }); });
    const P = d.P;
    const invs = d.invoices || [];
    const invOf = (id) => invs.find((i) => i.id === id);
    const TH = (d.threads || []).filter((t) => !s.gone.includes(t.id));
    const open = (id) => () => { this.setState({ view: 'inbox', box: 'all', mf: 'all', tid: id, mk: s.mk + 1, draft: '', chg: false, err: '' }); this.markRead(id); };
    const needs = (t) => this.threadNeeds(t);
    const myFlag = (t) => (t.id in s.flagL ? s.flagL[t.id] : t.myFlag);
    const inBox = (t, b) => b === 'all' || (b === 'needs' ? needs(t) : (BOX_OF[t.kind] || []).includes(b));
    const ql = s.q.trim().toLowerCase();
    const match = (t) => !ql || [t.subj, t.from, t.prev, t.p1].some((x) => String(x || '').toLowerCase().includes(ql));
    const unread = TH.filter((t) => !this.isRead(t)).length;
    const chipOf = (t) => {
      if (t.kind === 'approve' && s.okL.includes(t.id)) return { k: 'ok', t: 'Approved' };
      if (t.kind === 'invoice' && s.paidL.includes(t.invoiceId)) return { k: 'ok', t: 'Receipt sent' };
      return t.chip;
    };
    const rowsT = TH.filter((t) => inBox(t, s.box) && match(t) && (s.mf === 'all' || (s.mf === 'unread' ? !this.isRead(t) : needs(t))));
    const rows = rowsT.map((t, n) => {
      const c = chipOf(t), cc = c ? CHIP_C[c.k] || CHIP_C.summary : null;
      return {
        from: t.from, time: t.time, subj: t.subj, prev: t.prev, av: AV(Math.max(0, t.a)), ai: t.a < 0, person: t.a >= 0, cls: s.tid === t.id ? 'on' : '', uo: this.isRead(t) ? 0 : 1,
        fd: (t.flag && needs(t)) || myFlag(t) ? 'block' : 'none', chip: c ? c.t : '', cb: cc ? cc[0] : '', cf: cc ? cc[1] : '', cd: c ? 'inline-flex' : 'none',
        att: t.atts[0] ? t.atts[0].n : '', ad: t.atts.length ? 'inline-flex' : 'none', d: (0.05 + n * 0.05).toFixed(2) + 's', pick: open(t.id),
      };
    });
    const M = TH.find((t) => t.id === s.tid) || TH[0];
    const kk = M ? KIND[M.kind] || 'msg' : '';
    const k = {}; ['approve', 'ai', 'invoice', 'build', 'pins', 'note'].forEach((x) => { k[x] = kk === x; });
    const meta = (M && M.meta) || {};
    const imgs = M ? M.atts.filter((a) => a.img) : [];
    const look = (a) => { const [ic, bg, fg] = EXT_LOOK(a.ext); return { n: a.n, s: a.s, href: a.link ? a.url : a.view, icon: IC[ic], bg, fg, arrow: a.link || a.img ? IC.upr : IC.download }; };
    const attsList = M ? (kk === 'approve' || kk === 'pins' ? M.atts.filter((a, i) => !a.img || (kk === 'pins' && i > 0 && a !== imgs[0])) : M.atts).map(look) : [];
    const nI = imgs.length;
    const gal = { on: nI > 0, title: meta.title || (M ? M.subj : ''), badge: meta.badge || tx('Ready for your review'), d1: nI > 1 ? 'block' : 'none', v1: nI > 1 ? 'visible' : 'hidden' };
    const order = nI === 1 ? [imgs[0], imgs[0], imgs[0]] : nI ? [imgs[0], imgs[1], imgs[2 % nI]] : [];
    [0, 1, 2].forEach((i) => { const a = order[i]; gal['p' + i] = a ? a.view : ''; gal['h' + i] = a ? a.view : '#'; gal['l' + i] = a ? noExt(a.n) : ''; });
    const mile = M && M.milestone;
    const approvedNow = !!(M && M.kind === 'approve' && (s.okL.includes(M.id) || (mile && mile.status === 'approved')));
    const lead = (mile && mile.lead) || (d.ap && d.ap.lead) || 'BJB';
    const ap = {
      h: d.ap ? d.ap.h : '', s: d.ap ? d.ap.s : '',
      btn: tf(d.apL ? d.apL.btn : 'Approve {m}', { m: mile ? mile.title : '' }), doneH: tf(d.apL ? d.apL.doneH : '', { m: mile ? mile.title : '' }), doneS: d.apL ? d.apL.doneS : '',
    };
    // invoice paper and payment box
    const paper = (i) => {
      if (!i) return { lines: [] };
      const st = this.invStateL(i), c = INV_C[st] || INV_C.due;
      return { id: i.no, date: i.date, dueL: st === 'paid' ? 'Paid on' : 'Due', due: st === 'paid' ? i.paidOn : i.due, state: tx(c[2]), sc: c[3], total: i.amt, lines: i.lines };
    };
    const payInv = v.invoices ? invOf(s.inv) : M && M.invoiceId ? invOf(M.invoiceId) : null;
    const pst = this.invStateL(payInv);
    const pay = d.pay || {};
    const method = PAY_METHODS.find((m) => m[0] === s.method) || PAY_METHODS[0];
    const help = payInv ? tf(PAY_HELP[method[0]], { a: payInv.amt, n: payInv.no, code: pay.bankily, num: pay.masrvi, iban: pay.iban }) : '';
    const tInv = M && M.invoiceId ? invOf(M.invoiceId) : null;
    const tSt = this.invStateL(tInv);
    const pd = tSt === 'paid' ? { h: '', s: tInv.doneText } : { h: pay.rcpt, s: pay.rcptS };
    // build
    const B = (M && M.build) || {};
    const bImg = imgs[0];
    const bd = { ver: B.ver || '', when: B.when || '', url: B.url || '#', qr: B.qr || '', qrView: B.qrView || '0 0 1 1', img: bImg ? bImg.view : '', noImg: !bImg };
    // weekly summary
    const ai = { delta: meta.delta ? tf('{d} this week', { d: meta.delta }) : '', dd: meta.delta ? 'inline' : 'none' };
    const lastBuild = TH.find((t) => t.kind === 'build');
    const aiActs = [
      ...(d.waits || []).filter((w) => !w.done).map((w) => ({ icon: w.k === 'pay' ? IC.receipt : IC.check, t: w.t, pick: w.tid ? open(w.tid) : set({ view: 'invoices', inv: w.iid, ik: s.ik + 1 }) })),
      ...(lastBuild && lastBuild.build ? [{ icon: IC.code, t: tf('Try build {v}', { v: lastBuild.build.ver }), pick: open(lastBuild.id) }] : []),
    ].slice(0, 3);
    // design pins
    const pm = { img: imgs[0] ? imgs[0].view : '', noImg: !imgs[0], lbl: meta.label || (imgs[0] ? noExt(imgs[0].n) : '') };
    // note
    const docA = M && M.atts[0];
    const doc = docA ? { t: noExt(docA.n), sub: `${P.client} × BJB · ${String(M.day).replace(/,\s*\d{1,2}:\d{2}$/, '')}`, em: meta.pages ? `${docA.ext} · ${tf('{n} pages', { n: meta.pages })}` : `${docA.ext} · ${docA.s}`, href: docA.view } : { t: M ? M.subj : '', sub: `${P.client} × BJB`, em: '', href: '#' };
    // conversation
    const thr = M ? M.replies.map((r) => ({ who: r.who, time: r.time, t: r.t, av: AV(r.a) })) : [];
    const reps = M ? (s.rep[M.id] || []).map((t) => ({ t, meta: tf('You · {t} · Sending', { t: tx('now') }) })) : [];
    const sendText = (txt, chg) => this.replyT(M, txt, chg);
    const busy = (x) => s.busy === x;
    const errOn = (x) => !!s.err && s.errK === x;
    // home
    const nm = d.nm || { t: tx('Nothing planned yet'), days: '0', date: '', pct: '100%', from: '', to: '' };
    const ser = (d.chart && d.chart[s.range]) || { v: [0, 0], l: [''] };
    const total = ser.v.reduce((a, b) => a + b, 0);
    const team = d.team || [];
    const tAv = (i) => AV(team[i] ? team[i].a : [4, 3, 0][i]);
    const hero = { img: P.hero ? P.hero.view : '', noImg: !P.hero, chip: P.hero ? P.hero.chip : '', cd: P.hero ? 'inline-flex' : 'none' };
    const waits = (d.waits || []).map((w) => {
      const done = w.done || (w.k === 'approve' && s.okL.includes(w.tid)) || (w.k === 'pay' && s.paidL.includes(w.iid));
      const look = w.k === 'pay' ? [IC.receipt, '#FDECEC', '#B4462F', 'Pay'] : [IC.eye, '#FBF1DA', '#C27A00', 'Review'];
      return { icon: look[0], bg: done ? '#E4F4EC' : look[1], fg: done ? '#0D7A50' : look[2], t: w.t, s: done && !w.done ? tx(w.k === 'pay' ? 'Receipt sent, being checked' : 'Approved today') : w.s, cta: done ? 'Done' : look[3], cls: done ? 'done' : '', pick: w.tid ? open(w.tid) : set({ view: 'invoices', inv: w.iid, ik: s.ik + 1 }) };
    });
    const nWait = waits.filter((w) => !w.cls).length;
    // files
    const fAll = d.files || [];
    const fRows = fAll.filter((f) => s.folder === 'all' || f.folder === s.folder);
    const fi = Math.min(s.fsel, Math.max(0, fRows.length - 1)), F = fRows[fi];
    const fLook = (f) => { const [ic, bg, fg] = EXT_LOOK(f.ext, f.folder); return { icon: IC[ic], bg, fg }; };
    const up = s.upl;
    const drop = s.busy === 'up' ? { t: tf('Uploading {n}…', { n: up ? up.n : '' }), s: tx('Keep this page open until it is done.'), icon: IC.upload, bd: '#0D5C3F', bg: '#E6F0EA' }
      : up && up.k === 'done' ? { t: up.many ? tf('{n} files uploaded', { n: up.n }) : tf('{n} uploaded', { n: up.n }), s: tx('The team has been told. Drop more files any time.'), icon: IC.check, bd: '#7FCBA6', bg: '#F1FAF5' }
      : up && up.k === 'fail' ? { t: tf('{n} did not upload', { n: up.n }), s: this.errText(), icon: IC.flag, bd: '#E8A99B', bg: '#FDF3F1' }
      : { t: tx('Drop files here or click to upload'), s: tx('Requirements, brand files, screenshots or contracts. Up to 50 MB each.'), icon: IC.upload, bd: '#CFE3D7', bg: '#F7FAF8' };
    const upFolder = s.folder === 'all' ? 'Requirements' : s.folder;
    // invoices
    const selInv = invOf(s.inv) || invs[0];
    const selSt = this.invStateL(selInv);
    const rej = (i) => { const st = i ? this.invStateL(i) : null; return { on: st === 'rejected', t: st === 'rejected' ? i.rcptLine : '' }; };
    // request
    const rk = REQ_KINDS[s.kind][0];
    const weeks = Math.max(1, Math.round(s.budget / 150)), people = s.budget >= 600 ? 3 : 2;
    const req = d.req || {};
    // review
    const fb = d.fb || {};
    const reviewPh = tx('What went well? What could be better?');

    return {
      ...base, isEmpty: false, v, go, P, onl: d.onl || { names: '', tail: '' },
      q: s.q, onQ: (e) => this.setState({ q: e.target.value, view: 'inbox', box: 'all' }),
      nextProject: () => { const ps = d.projects || []; if (ps.length < 2 || !this.act.project) return; const i = ps.findIndex((p) => p.on); this.act.project(ps[(i + 1) % ps.length].id); },
      team0: tAv(0), team1: tAv(1), team2: tAv(2),
      nav: [['home', 'Home', IC.home], ['inbox', 'Inbox', IC.inbox, unread ? String(unread) : ''], ['project', 'Project', IC.kanban], ['files', 'Files', IC.folder], ['invoices', 'Invoices', IC.receipt, (() => { const n = invs.filter((i) => ['due', 'rejected'].includes(this.invStateL(i))).length; return n ? String(n) : ''; })()]].map(([key, label, icon, badge]) => { const on = s.view === key && (key !== 'inbox' || s.box === 'all'); return { label, icon, badge: badge || '', cls: on ? 'on' : '', cur: on ? 'page' : 'false', pick: go[key] }; }),
      boxes: BOXES.map(([key, label, icon, c]) => { const n = key === 'needs' ? TH.filter(needs).length : TH.filter((t) => (BOX_OF[t.kind] || []).includes(key) && !this.isRead(t)).length; const on = s.view === 'inbox' && s.box === key; return { label, icon: IC[icon], c, badge: n ? String(n) : '', cls: on ? 'on' : '', cur: on ? 'page' : 'false', pick: set({ view: 'inbox', box: key, mf: 'all' }) }; }),
      acts: [['request', 'New request', IC.plus], ['feedback', 'Write a review', IC.star]].map(([key, label, icon]) => ({ label, icon, cls: s.view === key ? 'on' : '', cur: s.view === key ? 'page' : 'false', pick: go[key] })),
      boxTitle: s.box === 'all' ? 'Inbox' : BOXES.find((b) => b[0] === s.box)[1],
      boxSub: (rows.length === 1 ? tx('1 message') : tf('{n} messages', { n: rows.length })) + (unread ? ', ' + tf('{n} unread', { n: unread }) : ''),
      mfs: [['all', 'All'], ['unread', 'Unread'], ['needs', 'Needs you']].map(([key, label]) => ({ label, cls: s.mf === key ? 'on' : '', pick: set({ mf: key }) })),
      rows, noRows: rows.length === 0, hasMsg: !!M, noMsg: !M,
      m: M ? { from: M.from, role: M.role, day: M.day, to: tf('To {w}', { w: M.to }), subj: M.subj, p1: M.p1, p2: M.p2, sign: M.sign, av: AV(Math.max(0, M.a)), ai: M.a < 0, person: M.a >= 0 } : {},
      k, rpAnim: s.mk % 2 ? 'xa' : 'xb',
      archive: () => this.archive(M), focusReply: () => { const el = document.getElementById('xreply'); if (el) el.focus(); },
      forward: () => { if (!M) return; window.location.href = 'mailto:?subject=' + encodeURIComponent('Fwd: ' + M.subj) + '&body=' + encodeURIComponent([M.p1, M.p2, '— ' + M.from].filter(Boolean).join('\n\n')); },
      toggleFlag: () => this.flag(M), flagOn: !!(M && myFlag(M)), flagCls: M && myFlag(M) ? 'on' : '', print: () => window.print(),
      gal, atts: attsList, attsOn: attsList.length > 0, attsPlain: !!M && !['approve', 'pins', 'note'].includes(kk) && attsList.length > 0,
      needApprove: !!(M && M.kind === 'approve' && mile && !approvedNow), approved: approvedNow, ap, busyAp: busy('ap'),
      approve: () => this.approveT(M),
      askChanges: () => { this.setState({ draft: tx('Could we change this: '), chg: true }); setTimeout(() => { const el = document.getElementById('xreply'); if (el) el.focus(); }, 30); },
      hasThr: thr.length > 0, thr, reps,
      quick: (QUICK[kk] || QUICK.msg).map((t) => ({ t, pick: () => sendText(tx(t), false) })),
      draft: s.draft, onDraft: (e) => this.setState({ draft: e.target.value, chg: s.chg && !!e.target.value }),
      draftKey: (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); sendText(s.draft, s.chg); } },
      send: () => sendText(s.draft, s.chg), busyRp: busy('rp'), cboxCls: busy('rp') ? 'xbusy' : '',
      replyPh: !M ? '' : M.a < 0 ? tx('Ask a question about the project') : tf('Reply to {n}', { n: M.from.split(' ')[0] }),
      onAttach: (e) => { const f = e.target.files; this.attachT(M, f); e.target.value = ''; },
      onMic: () => this.micT(M), recOn: s.recOn, micCls: s.recOn ? 'rec' : '', micL: s.recOn ? 'Stop and send the voice note' : 'Record a voice note',
      errOn: errOn('rp'), errT: this.errText(),
      ivm: paper(tInv), dueOpen: k.invoice && ['due', 'rejected'].includes(tSt), paidSent: k.invoice && ['checking', 'paid'].includes(tSt), pd,
      payTitle: payInv ? payInv.payTitle : '', rej: rej(payInv), pay,
      methods: PAY_METHODS.map(([key, n, note, l, c]) => ({ n, note, l, c, on: s.method === key, cls: s.method === key ? 'on' : '', pick: set({ method: key }) })), methodHelp: help,
      onReceipt: (e) => { const f = e.target.files; this.receipt(payInv, s.method, f); e.target.value = ''; }, busyRc: busy('rc'), rcptCls: busy('rc') ? 'xbusy' : '', errRc: errOn('rc'),
      bd, changes: (B.changes || []).map((t, i) => ({ t, d: (0.2 + i * 0.1).toFixed(1) + 's' })), bstats: B.stats || [], reportBug: () => this.setState({ draft: tx('I found a bug: ') }),
      ai, aiChart: area(d.chart ? d.chart.w12.v : [0, 0], 380, 120, 10),
      aiRows: (meta.rows || []).map((r, i) => { const c = AI_K[r.k] || AI_K.done; return { icon: IC[c[0]], bg: c[1], fg: c[2], t: r.t, s: r.s, d: (0.3 + i * 0.12).toFixed(2) + 's' }; }),
      aiActs,
      pm, pins: (meta.pins || []).map((p, i) => ({ ar: p.ar, fr: p.fr, x: p.x, y: p.y, c: p.c || ['#0D5C3F', '#E0A526', '#B4462F', '#0E5A8A'][i % 4], d: (0.2 + i * 0.12).toFixed(2) + 's' })),
      doc, goals: P.goals || [],
      unread: String(unread), ubd: unread ? 'inline-block' : 'none',
      today: d.today, greet: d.greet, ringL: tf('{n} percent complete', { n: P.pct }), hero,
      phases: d.phases || [],
      waitTitle: nWait ? 'Waiting on you' : 'All clear', waitN: String(nWait), waits,
      nm, bud: d.bud || {}, budOf: tf('of {n} MRU', { n: d.bud ? d.bud.contract : '0' }),
      ranges: [['w4', '4 weeks'], ['w12', '12 weeks'], ['all', 'All']].map(([key, label]) => ({ label, cls: s.range === key ? 'on' : '', pick: set({ range: key, ck: s.ck + 1 }) })),
      chart: area(ser.v, 640, 170, 14), chartLabels: ser.l.map((t) => ({ t })), chartTotalL: total === 1 ? tx('1 task closed') : tf('{n} tasks closed', { n: total }), chartKey: s.ck % 2 ? 'cA' : 'cB',
      mini: TH.slice(0, 3).map((t) => ({ from: t.from, time: t.time, subj: t.subj, av: AV(Math.max(0, t.a)), ai: t.a < 0, person: t.a >= 0, uo: this.isRead(t) ? 0 : 1, pick: open(t.id) })),
      team: team.slice(0, 4).map((t) => ({ n: t.n, r: t.r, dot: DOT[t.presence] || DOT.away, st: t.st, av: AV(t.a) })),
      health: { bg: HEALTH_C[P.health.k][0], fg: HEALTH_C[P.health.k][1] }, exportPlan: () => this.exportPlan(),
      axis: (d.axis || []).map((a) => ({ t: a.t, c: a.on ? '#0D5C3F' : 'inherit', w: a.on ? '700' : '400' })), todayPos: d.todayPos || '0', todayD: (d.gantt || []).length ? 'block' : 'none',
      gantt: (d.gantt || []).map((g) => { const c = GANTT_C[g.st] || GANTT_C.active; return { n: g.n, x: g.x, w: g.w, p: g.p + '%', c: c[0], bg: c[1], label: g.label, av: AV(g.a), tf: g.p > 35 ? '#FFFFFF' : '#39423D' }; }),
      ms: (d.ms || []).map((m) => { const st = m.st === 'review' && s.okL.length && TH.some((t) => t.milestone && t.milestone.id === m.id && s.okL.includes(t.id)) ? 'done' : m.st; const c = MS_C[st] || MS_C.planned; return { name: m.name, date: m.date, state: st === m.st ? m.state : tx('Approved today'), amt: m.amt, pay: m.pay, payc: PAY_C[m.payK] || PAY_C.none, dot: st === 'done' ? '#0D7A50' : '#FFFFFF', ring: c[0], ck: st === 'done' ? 'block' : 'none', pb: c[1], pf: c[2] }; }),
      folders: FOLDERS.map(([key, label]) => ({ label, cls: s.folder === key ? 'on' : '', pick: set({ folder: key, fsel: 0, fk: s.fk + 1 }) })),
      fileCount: fRows.length === 1 ? tx('1 file') : tf('{n} files', { n: fRows.length }),
      onFiles: (e) => { const f = e.target.files; this.uploadFiles(f, upFolder); e.target.value = ''; },
      dragOver: (e) => { e.preventDefault(); if (!s.drag) this.setState({ drag: true }); }, dragLeave: () => this.setState({ drag: false }),
      onDrop: (e) => { e.preventDefault(); this.setState({ drag: false }); this.uploadFiles(e.dataTransfer.files, upFolder); },
      dropCls: s.drag ? 'over' : '', upCls: busy('up') ? 'xbusy' : '', drop,
      files: fRows.map((f, i) => ({ n: f.n, d: f.d, s: f.s, ...fLook(f), img: f.img ? f.view : '', ext: f.ext, nd: f.isNew ? 'inline-block' : 'none', cls: i === fi ? 'on' : '', dl: (0.04 * i).toFixed(2) + 's', pick: set({ fsel: i, fk: s.fk + 1 }) })),
      hasFile: !!F,
      ql: F ? { n: F.n, folder: tx(F.folder), by: F.by, av: AV(F.a), d: F.d, s: F.s, ...fLook(F), img: F.img ? F.view : '', ext: F.ext, note: F.note, noNote: !F.note, url: F.url, dlL: F.ext === 'LINK' ? tx('Open') : tx('Download') } : {}, qlAnim: s.fk % 2 ? 'xa' : 'xb',
      share: () => { if (!F) return; const url = F.ext === 'LINK' ? F.url : window.location.origin + F.url; if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => { this.setState({ copied: F.n }); setTimeout(() => this.setState({ copied: '' }), 2200); }); },
      shareL: F && s.copied === F.n ? 'Link copied' : 'Copy a link for the team', shareIc: F && s.copied === F.n ? IC.check : IC.link,
      invoices: invs.map((I) => { const st = this.invStateL(I), c = INV_C[st] || INV_C.due; return { id: I.no, what: I.what, amt: I.amt, state: st === I.st ? I.stL : tx('Checking'), pb: c[0], pf: c[1], cls: selInv && selInv.id === I.id ? 'on' : '', pick: set({ inv: I.id, ik: s.ik + 1 }) }; }),
      hasInv: !!selInv, noInv: !selInv,
      ivs: paper(selInv), ivAnim: s.ik % 2 ? 'xa' : 'xb',
      selDue: ['due', 'rejected'].includes(selSt), selDone: ['checking', 'paid'].includes(selSt),
      sel: { doneText: selSt === 'checking' && selInv && selInv.st !== 'checking' ? `${pay.rcpt} ${pay.rcptS}` : selInv ? selInv.doneText : '' },
      dueAmt: d.bud ? d.bud.dueAmt : '0', dueNote: d.bud ? d.bud.dueNote : '',
      stepper: ['Describe', 'Budget and files', 'Review'].map((t, i) => ({ n: i + 1, t, bg: s.step > i || s.reqSent ? '#0D5C3F' : s.step === i ? '#FFFFFF' : '#F2F3EF', fg: s.step > i || s.reqSent ? '#FFFFFF' : s.step === i ? '#0D5C3F' : '#646C67', bd: s.step >= i || s.reqSent ? '#0D5C3F' : '#E3E5E1', tc: s.step >= i ? '#0E1512' : '#646C67', line: s.step > i || s.reqSent ? '#0D5C3F' : '#E3E5E1' })),
      st: { s0: !s.reqSent && s.step === 0, s1: !s.reqSent && s.step === 1, s2: !s.reqSent && s.step === 2 },
      kinds: REQ_KINDS.map(([key, t, dd, icon], i) => ({ t, d: dd, icon: IC[icon], on: s.kind === i, cls: s.kind === i ? 'on' : '', pick: set({ kind: i }) })),
      desc: s.desc, onDesc: (e) => this.setState({ desc: e.target.value, err: '' }),
      aiChips: REQ_CHIPS[rk].map((t) => ({ t, pick: () => this.setState({ desc: (s.desc ? s.desc.replace(/\s*$/, ' ') : '') + tx(t) + '.' }) })),
      budget: s.budget, budgetLabel: (s.budget * 1000).toLocaleString('en-US'), onBudget: (e) => this.setState({ budget: Number(e.target.value) }),
      whens: WHENS.map(([key, t], i) => ({ t, cls: s.when === i ? 'on' : '', pick: set({ when: i }) })),
      onReqFiles: (e) => { const f = e.target.files; this.reqUpload(f); e.target.value = ''; }, reqUpCls: busy('rqf') ? 'xbusy' : '',
      reqTagD: s.reqFiles.length ? 'inline-flex' : 'none', reqTag: s.reqFiles.length === 1 ? req.files1 : tf(req.filesN || '{n} files attached', { n: s.reqFiles.length }),
      summary: [['Type', tx(REQ_KINDS[s.kind][1])], ['Description', s.desc.trim()], ['Budget', (s.budget * 1000).toLocaleString('en-US') + ' MRU'], ['When', tx(WHENS[s.when][1])], ['Files', s.reqFiles.length ? s.reqFiles.map((f) => f.name).join(', ') : tx('None yet')]].map(([key, val]) => ({ k: key, v: val })),
      aiFirst: { h: tf(req.aiH || '', { w: weeks, p: people }), s: req.aiS || '' }, reqSentT: req.sent || '',
      sentReq: s.reqSent, navd: s.reqSent ? 'none' : 'flex', backVis: s.step ? 'visible' : 'hidden',
      prevStep: set({ step: Math.max(0, s.step - 1), err: '' }),
      nextStep: () => { if (s.step === 0 && s.desc.trim().length < 10) { this.setState({ err: 'desc', errK: 'rq' }); return; } if (s.step < 2) this.setState({ step: s.step + 1, err: '' }); else this.sendRequest(); },
      nextLabel: s.step < 2 ? 'Continue' : 'Send request', busyRq: busy('rq'), errReq: errOn('rq') || errOn('rqf'),
      resetReq: set({ reqSent: false, step: 0, desc: '', reqFiles: [] }),
      fb, fbOpen: !s.fbDone, fbDone: s.fbDone,
      stars: [1, 2, 3, 4, 5].map((n) => ({ on: s.stars === n, label: n === 1 ? '1 star' : tf('{n} stars', { n }), fill: n <= s.stars ? '#E0A526' : '#FFFFFF', stroke: n <= s.stars ? '#E0A526' : '#C7CCC5', pick: set({ stars: n }) })),
      starText: STAR_T[s.stars],
      aspects: ASPECTS.map(([key, t, icon], i) => { const on = s.aspects.includes(i); return { t, icon: IC[icon], on, cls: on ? 'on' : '', pick: () => this.setState({ aspects: on ? s.aspects.filter((x) => x !== i) : [...s.aspects, i] }) }; }),
      review: s.review, onReview: (e) => this.setState({ review: e.target.value }), reviewPh,
      consent: s.consent, toggleConsent: set({ consent: !s.consent }),
      submitReview: () => this.postReview(), editReview: set({ fbDone: false }), busyFb: busy('fb'), errFb: errOn('fb'),
      fbThanks: s.consent ? fb.thanksPublic : fb.thanksPrivate,
      reviewPreview: s.review.trim() || tx('Your words will show here.'),
      previewName: s.consent ? fb.name : fb.hiddenName, previewRole: s.consent ? fb.role : fb.onlyBjb,
    };
  }
}
