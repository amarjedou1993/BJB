// ---- phone client space: written by tools/make-client-live.py
const TABS = [['home', 'Home', 'home'], ['inbox', 'Inbox', 'inbox'], ['files', 'Files', 'folder'], ['invoices', 'Invoices', 'receipt'], ['more', 'More', 'more']];
const M_TAG = { approve: ['#FBF1DA', '#7A5A12'], ok: ['#E6F0EA', '#0D5C3F'], due: ['#FDECE8', '#8A2A17'], build: ['#E8F1F7', '#0E5A8A'], design: ['#EEE8F7', '#4D2B78'], summary: ['#EEE8F7', '#4D2B78'] };
const M_AV = ['#0E5A8A', '#B57A0E', '#0D7A50', '#B4462F', '#0D5C3F', '#6B3FA0', '#39423D', '#C27A00'];
const M_INV = { due: ['#FBF1DA', '#7A5A12'], checking: ['#E8F1F7', '#0E5A8A'], paid: ['#E6F0EA', '#0D5C3F'], rejected: ['#FDECE8', '#8A2A17'] };
const PREFS = ['WhatsApp updates', 'Email updates', 'Weekly AI summary'];
const ini = (n) => String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const store = (k, v) => { try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) { return null; } return null; };

class Component extends LiveBase {
  constructor(p) {
    super(p);
    this.state = { ...this.baseState(p), tab: null, msg: false, filt: 0, tour: 0, tourDone: true, wa: true, prefs: [true, true, true], offline: false };
    this.lastFiles = null;
  }
  componentDidMount() {
    const prefs = store('bjb-prefs');
    this.setState({ tourDone: store('bjb-tour') === '1', offline: typeof navigator !== 'undefined' && navigator.onLine === false, prefs: prefs ? JSON.parse(prefs) : [true, true, true] });
    this.onNet = () => this.setState({ offline: !navigator.onLine });
    window.addEventListener('online', this.onNet);
    window.addEventListener('offline', this.onNet);
  }
  componentWillUnmount() {
    window.removeEventListener('online', this.onNet);
    window.removeEventListener('offline', this.onNet);
  }
  endTour(tab) { store('bjb-tour', '1'); this.setState({ tourDone: true, ...(tab ? { tab } : {}) }); }
  setPrefs(p) { store('bjb-prefs', JSON.stringify(p)); this.setState({ prefs: p }); }

  renderVals() {
    const s = this.state, d = this.d, set = (o) => () => this.setState(o), tx = (x) => this.tx(x), tf = (a, o) => this.tf(a, o);
    const lang = this.props.lang || d.lang || 'fr';
    const tab = s.tab || 'home';
    const empty = !!d.empty;
    const P = d.P || {};
    const TH = (d.threads || []).filter((t) => !s.gone.includes(t.id));
    const invs = d.invoices || [];
    const invOf = (id) => invs.find((i) => i.id === id);
    const needs = (t) => this.threadNeeds(t);
    const msgs = TH.filter((t) => s.filt === 0 || (s.filt === 1 && !this.isRead(t)) || (s.filt === 2 && needs(t)));
    const openT = (t) => () => {
      if (t.kind === 'invoice' && t.invoiceId) { this.markRead(t.id); this.setState({ tab: 'invoices', msg: false }); return; }
      this.setState({ tab: 'inbox', msg: true, tid: t.id, draft: '', chg: false, err: '' }); this.markRead(t.id); window.scrollTo(0, 0);
    };
    const M = s.msg ? TH.find((t) => t.id === s.tid) : null;
    const mile = M && M.milestone;
    const approvedNow = !!(M && M.kind === 'approve' && (s.okL.includes(M.id) || (mile && mile.status === 'approved')));
    const pic = M ? M.atts.find((a) => a.img) : null;
    const C = 2 * Math.PI * 38, pct = P.pct || 0;
    const team = d.team || [];
    const avC = (a) => (a < 0 ? '#6B3FA0' : M_AV[a % M_AV.length]);
    const chipOf = (t) => (t.kind === 'approve' && s.okL.includes(t.id) ? { k: 'ok', t: 'Approved' } : t.kind === 'invoice' && s.paidL.includes(t.invoiceId) ? { k: 'ok', t: 'Receipt sent' } : t.chip);
    // invoice shown on the invoices tab: the first one still open, else the newest
    const openInv = invs.find((i) => ['due', 'rejected'].includes(this.invStateL(i))) || invs.find((i) => this.invStateL(i) === 'checking');
    const cur = openInv || invs[0];
    const cst = this.invStateL(cur);
    const pay = d.pay || {};
    const method = PAY_METHODS.find((m) => m[0] === s.method) || PAY_METHODS[0];
    const lastBuild = TH.find((t) => t.kind === 'build' && t.build);
    const B = lastBuild ? lastBuild.build : null;
    const waits = (d.waits || []).filter((w) => !(w.done || (w.k === 'approve' && s.okL.includes(w.tid)) || (w.k === 'pay' && s.paidL.includes(w.iid))));
    const up = s.upl;
    const busy = (x) => s.busy === x;
    const errOn = (x) => !!s.err && s.errK === x;
    const unread = TH.filter((t) => !this.isRead(t)).length;
    const nDue = invs.filter((i) => ['due', 'rejected'].includes(this.invStateL(i))).length;
    const titles = { home: P.client || 'Home', inbox: 'Inbox', files: 'Files', invoices: 'Invoices', more: 'More' };
    const lead = (mile && mile.lead) || (d.ap && d.ap.lead) || 'BJB';
    return {
      ic: IC, lang, dir: lang === 'ar' ? 'rtl' : 'ltr', P,
      meN: { name: d.me ? d.me.name : '', ini: ini(d.me ? d.me.name : ''), line: [d.me && d.me.sub, d.me && d.me.email].filter(Boolean).join(' · ') },
      title: s.msg && tab === 'inbox' ? 'Message' : empty && tab === 'home' ? 'Your projects' : titles[tab],
      showBack: s.msg && tab === 'inbox', back: set({ msg: false }), hasUnread: unread > 0, toInbox: set({ tab: 'inbox', msg: false }),
      offline: s.offline, loading: false, noProject: empty, showProject: !empty,
      firstVisit: !empty && !s.tourDone, welcome: tf('Welcome, {n}', { n: d.me ? d.me.first : '' }),
      tour: ['Approve designs and builds from your inbox', 'Follow each milestone on this home screen', 'Pay invoices and upload receipts'].map((t, i) => ({ n: i + 1, t, bg: i <= s.tour ? '#0D5C3F' : '#B8BDB8' })),
      tourBtn: s.tour >= 2 ? 'Open my inbox' : 'Next', nextTour: () => (s.tour >= 2 ? this.endTour('inbox') : this.setState({ tour: s.tour + 1 })), skipTour: () => this.endTour(),
      wa: s.prefs[0], waBg: s.prefs[0] ? '#0D5C3F' : '#C9CDC7', waJust: s.prefs[0] ? 'flex-end' : 'flex-start', toggleWa: () => { const p = s.prefs.slice(); p[0] = !p[0]; this.setPrefs(p); },
      isHome: tab === 'home', pct, ringDash: `${((C * pct) / 100).toFixed(1)} ${C.toFixed(1)}`,
      heroSub: d.nm ? tf('Next: {m}, {d}', { m: d.nm.t, d: d.nm.date }) : P.metaLine,
      stages: (d.phases || []).map((ph) => ({ t: ph.t, m: ph.cls === 'done' ? '✓' : '', bg: ph.cls === 'done' ? '#E0A526' : ph.cls === 'now' ? '#FFFFFF' : 'rgba(255,255,255,.2)', op: ph.cls ? 1 : 0.55 })),
      waiting: waits.map((w) => (w.k === 'pay'
        ? { t: w.t, d: w.s, i: IC.receipt, bg: '#FDECE8', c: '#8A2A17', go: set({ tab: 'invoices', msg: false }) }
        : { t: w.t, d: w.s, i: IC.check, bg: '#FBF1DA', c: '#7A5A12', go: () => { const t = TH.find((x) => x.id === w.tid); if (t) openT(t)(); } })),
      bd: B ? { on: true, t: tf('Test build {v}', { v: B.ver }), when: B.when, url: B.url || '#', qr: B.qr, qrView: B.qrView } : { on: false },
      isInboxList: tab === 'inbox' && !s.msg, isMsg: tab === 'inbox' && !!M, inboxEmpty: msgs.length === 0,
      filters: ['All', 'Unread', 'Needs you'].map((t, i) => ({ t, on: s.filt === i, bg: s.filt === i ? '#0E1512' : '#FFFFFF', c: s.filt === i ? '#FFFFFF' : '#0E1512', pick: set({ filt: i }) })),
      msgs: msgs.map((t) => { const c = chipOf(t), cc = c ? M_TAG[c.k] || M_TAG.summary : ['transparent', 'transparent']; return { from: t.from, in: t.a < 0 ? 'AI' : ini(t.from), av: avC(t.a), time: t.time, subj: t.subj, prev: t.prev, tag: c ? c.t : '', tagBg: cc[0], tagC: cc[1], w: this.isRead(t) ? 500 : 700, open: openT(t) }; }),
      mm: M ? {
        in: M.a < 0 ? 'AI' : ini(M.from), c: avC(M.a), from: M.from, role: M.role, day: M.day, subj: M.subj, p1: M.p1, p2: M.p2,
        pic: pic ? pic.view : '', picL: pic ? noExt(pic.n) : '', band: !pic && !!(M.meta && M.meta.title), bandT: (M.meta && M.meta.title) || '',
        atts: M.atts.filter((a) => a !== pic).map((a) => ({ n: noExt(a.n), href: a.link ? a.url : a.view, icon: IC[a.ext === 'MP4' ? 'play' : a.link ? 'upr' : 'download'] })),
        reps: [...M.replies.map((r) => ({ who: r.who, time: r.time, t: r.t })), ...(s.rep[M.id] || []).map((t) => ({ who: tx('You'), time: tx('Sending'), t }))],
      } : {},
      draft: s.draft, onDraft: (e) => this.setState({ draft: e.target.value, chg: s.chg && !!e.target.value }), send: () => this.replyT(M, s.draft, s.chg),
      replyPh: M ? tf('Reply to {n}', { n: M.from.split(' ')[0] }) : '', busyRp: busy('rp'), errRp: errOn('rp') || errOn('ap'), errT: this.errText(),
      approved: approvedNow, needsApproval: !!(M && M.kind === 'approve' && mile && !approvedNow), approve: () => this.approveT(M), busyAp: busy('ap'),
      askChanges: () => { this.setState({ draft: tx('Could we change this: '), chg: true }); setTimeout(() => { const el = document.getElementById('m-mreply'); if (el) el.focus(); }, 30); },
      ap: { btn: tf(d.apL ? d.apL.btn : 'Approve {m}', { m: mile ? mile.title : '' }), doneH: tf(d.apL ? d.apL.doneH : '', { m: mile ? mile.title : '' }), doneS: d.apL ? d.apL.doneS : tf('{w} has been told.', { w: lead }) },
      isFiles: tab === 'files', filesEmpty: (d.files || []).length === 0,
      onFiles: (e) => { const f = Array.from(e.target.files || []); this.lastFiles = f; this.uploadFiles(f, 'Requirements'); e.target.value = ''; },
      upCls: busy('up') ? 'mbusy' : '', busyUp: busy('up'), upL: busy('up') ? tf('Uploading {n}…', { n: up ? up.n : '' }) : tx('Upload a file'),
      upDone: !!(up && up.k === 'done' && !busy('up')), upDoneT: up ? (up.many ? tf('{n} files uploaded', { n: up.n }) : tf('{n} uploaded', { n: up.n })) + ' ' + tx('The team has been told.') : '',
      uploadFailed: !!(up && up.k === 'fail'), failT: up ? tf('{n} did not upload', { n: up.n }) : '', failS: this.errText() + ' ' + tx('Your file is safe on your phone.'),
      retry: () => { if (this.lastFiles) this.uploadFiles(this.lastFiles, 'Requirements'); }, dismiss: set({ upl: null }),
      files: (d.files || []).map((f) => { const [, bg, c] = EXT_LOOK(f.ext, f.folder); return { n: f.n, ext: f.ext.slice(0, 4), bg, c, m: `${f.by} · ${f.d}`, href: f.ext === 'LINK' ? f.url : f.url, dl: tf('Download {n}', { n: f.n }), icon: f.ext === 'LINK' ? IC.upr : IC.download }; }),
      isInvoices: tab === 'invoices', noInv: !cur, hasCur: !!cur,
      rejected: cst === 'rejected', rejT: cur && cst === 'rejected' ? cur.rejWhy || cur.rcptLine : '',
      cur: cur ? {
        line: `${cur.no} · ${cur.what}`, amt: cur.amt, due: cst === 'paid' ? tf('Paid on {d}', { d: cur.paidOn }) : tf('Due {d}', { d: cur.due }), open: ['due', 'rejected'].includes(cst),
        doneT: cst === 'checking' ? `${pay.rcpt} ${pay.rcptS}` : cst === 'paid' ? cur.doneText : '',
      } : {},
      invTag: cst === 'checking' ? tx('Receipt sent, checking') : cur ? (cst === cur.st ? cur.stL : tx('Checking')) : '', invTagBg: (M_INV[cst] || M_INV.due)[0], invTagC: (M_INV[cst] || M_INV.due)[1],
      methods: PAY_METHODS.map(([key, n]) => ({ t: n, on: s.method === key, sh: s.method === key ? 'inset 0 0 0 2px #0D5C3F' : 'inset 0 0 0 1px #DDDBD3', pick: set({ method: key }) })),
      payHelp: cur ? tf(PAY_HELP[method[0]], { a: cur.amt, n: cur.no, code: pay.bankily, num: pay.masrvi, iban: pay.iban }) : '',
      receiptBtn: busy('rc') ? tx('Sending the receipt…') : cst === 'rejected' ? tx('Upload a new receipt') : tx('Upload the receipt'),
      onReceipt: (e) => { const f = e.target.files; this.receipt(cur, s.method, f); e.target.value = ''; }, rcCls: busy('rc') ? 'mbusy' : '', busyRc: busy('rc'), errRc: errOn('rc'),
      invs: invs.filter((i) => i !== cur).map((i) => { const st = this.invStateL(i), c = M_INV[st] || M_INV.due; return { n: `${i.no} · ${i.what}`, d: st === 'paid' ? tf('Paid on {d}', { d: i.paidOn }) : tf('Due {d}', { d: i.due }), a: `${i.amt} MRU`, st: i.stL, bg: c[0], c: c[1] }; }),
      isMore: tab === 'more',
      langs: [['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']].map(([code, t]) => ({ t, on: lang === code, bg: lang === code ? '#0E1512' : '#F3F1EA', c: lang === code ? '#FFFFFF' : '#0E1512', pick: () => {} })),
      prefs: PREFS.map((t, i) => ({ t, on: s.prefs[i], bg: s.prefs[i] ? '#0D5C3F' : '#C9CDC7', j: s.prefs[i] ? 'flex-end' : 'flex-start', flip: () => { const p = s.prefs.slice(); p[i] = !p[i]; this.setPrefs(p); } })),
      links: [['Team and contacts', 'Contact.dc.html'], ['Privacy', 'Privacy.dc.html'], ['Help', 'Contact.dc.html']].map(([t, h]) => ({ t, h })),
      signOut: () => this.signOut(),
      tabs: TABS.map(([key, t, i]) => ({ t, i: IC[i], cls: tab === key ? 'on' : '', cur: tab === key ? 'page' : 'false', go: set({ tab: key, msg: false }), badge: !empty && ((key === 'inbox' && unread > 0) || (key === 'invoices' && nDue > 0)), n: key === 'inbox' ? unread : nDue })),
      team,
    };
  }
}
