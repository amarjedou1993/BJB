// ---- pipeline, showcases, reviews and site content on real data (tools/admin-live-views.py)
const VX = {
  STAGES: ['New', 'Scoping', 'Proposal', 'Won'],
  COL_OF: { new: 0, contacted: 1, call_booked: 1, plan_sent: 2, won: 3 },
  NEXT: { new: ['contacted', 'Move to Scoping'], contacted: ['plan_sent', 'Move to Proposal'], call_booked: ['plan_sent', 'Move to Proposal'], plan_sent: ['won', 'Mark as won'] },
  COL_STATUS: ['new', 'contacted', 'plan_sent', 'won'],
  SOURCES: [['site', 'Start form on the site'], ['contact', 'Contact page message'], ['referral', 'Referral'], ['whatsapp', 'WhatsApp'], ['client', 'Existing client'], ['other', 'Other']],
  CATS: ['Web platform', 'Mobile app', 'AI assistant', 'Design system'],
  ARTS: [['map', 'Map'], ['learn', 'Lessons'], ['chat', 'Chat'], ['energy', 'Energy dashboard'], ['health', 'Health booking'], ['ds', 'Design kit']],
  SWATCH: [['Navy', '#29275F', '#E9E9F3', '#29275F'], ['Night', '#14132E', '#E4E4EC', '#14132E'], ['Saffron', 'linear-gradient(160deg,#EDC163 0%,#C98A12 100%)', '#FBF1DA', '#C27A00'], ['Sky', 'linear-gradient(160deg,#E3EEF5 0%,#C7DCEA 100%)', '#E6F1F7', '#0E5A8A'], ['Violet', 'linear-gradient(160deg,#EEF2FA 0%,#DCE4F3 100%)', '#F1ECFB', '#6B3FA0'], ['Sand', 'linear-gradient(160deg,#F5EBD6 0%,#E6D3AE 100%)', '#F5EBD6', '#8A6A2F']],
  SHAPES: [['Triangle', 'M6 28 L20 10 L34 28 Z M13 28 L20 19 L27 28'], ['Cross', 'M20 6 V34 M6 20 H34'], ['Book', 'M8 9 H20 V31 H8 Z M20 9 H32 V31 H20'], ['Wave', 'M4 28 C12 18 18 18 22 24 S32 30 36 22'], ['Bolt', 'M20 5 L12 22 H20 L16 35 L30 16 H21 L26 5 Z'], ['Lines', 'M7 12 H33 M7 20 H33 M7 28 H33'], ['Rings', 'M20 6 a14 14 0 1 0 0.1 0 M20 13 a7 7 0 1 0 0.1 0'], ['Peak', 'M6 30 L20 8 L34 30 M12 22 H28']],
  LANGS: [['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']],
  ERR: { noai: 'BJB AI is not set up yet. Add ANTHROPIC_API_KEY to .env.local and restart the app.', needTitle: 'Write a title before you publish.', leadName: 'Write the contact’s name (2 letters or more).', leadBusiness: 'Write the business name (2 letters or more).', leadEmail: 'Write a valid email address, like name@company.mr, or leave it empty.', spName: 'Write the client’s name (2 letters or more).', spCompany: 'Write the company name (2 letters or more).', spProject: 'Write the project name (2 letters or more).', phone: 'Write a phone number with 8 to 16 digits.', email: 'Write the client’s email address, like name@company.mr. The sign-in link goes there.', deal: 'Write what they want to build (2 letters or more).', value: 'Write the value in MRU, numbers only.', file: 'Use an SVG, PNG or WebP file up to 1 MB.', shape: 'Upload a logo file or pick a mark.', figure: 'Each figure needs a value and a label.', logoName: 'Give the logo a name: the company it belongs to.', invProject: 'Pick the project the review is about.', invite: 'Write a short message to the client (5 characters or more).' },
};
Object.assign(LX.ERR, VX.ERR);

class ViewsAdmin extends LiveAdmin {
  constructor(p) {
    super(p);
    this.state = {
      ...this.state, dealId: '', dealOpen: false, loseArm: '', copied: false, sh: '', ls: {}, cs: {}, iv: {}, lgs: {},
      scSel: '', scLang: this.props.lang === 'ar' ? 'ar' : this.props.lang === 'en' ? 'en' : 'fr', scEd: {}, scSave: '', delArm: '',
      tFilt: 'all', stEd: null, rcA: {}, stLang: this.props.lang === 'ar' ? 'ar' : this.props.lang === 'en' ? 'en' : 'fr', lgDel: '',
    };
    this.timers = {};
    this.onKey = (e) => { if (e.key !== 'Escape') return; if (this.state.sh || this.state.sheet) this.closeAll(); else if (this.state.dealOpen) this.setState({ dealOpen: false, loseArm: '' }); };
  }
  componentDidMount() { super.componentDidMount(); window.addEventListener('keydown', this.onKey); }
  componentWillUnmount() { window.removeEventListener('keydown', this.onKey); Object.values(this.timers).forEach(clearTimeout); }
  closeAll() { this.setState({ sh: '', sheet: false, err: '', errK: '' }); this.logoFile = null; }
  age(iso) {
    const ms = new Date(this.d.now) - new Date(iso), h = Math.max(0, Math.round(ms / 36e5));
    if (h < 24) return this.tf('{n} h', { n: Math.max(1, h) });
    const dd = Math.round(h / 24);
    if (dd < 14) return this.tf('{n} d', { n: dd });
    if (dd < 60) return this.tf('{n} w', { n: Math.round(dd / 7) });
    return this.tf('{n} mo', { n: Math.round(dd / 30) });
  }
  mru(n) { return n ? this.kMoney(n) + ' MRU' : this.tx('No value yet'); }

  // ------------------------------------------------------------ pipeline
  deals() { return (this.d.leads || []).filter((l) => l.status !== 'lost'); }
  dealNote(l) {
    const days = this.daysBetween(l.stageAt, this.d.now);
    const sim = l.similar ? ' ' + this.tf('Close to the {c} project: part of that work can be reused.', { c: l.similar.client }) : '';
    if (l.status === 'new') return (l.replies.length ? this.tx('You replied. Book a discovery call to agree the scope.') : this.tx('No reply yet. Briefs answered the same day turn into calls more often.')) + sim;
    if (l.status === 'contacted') return this.tx('Book a discovery call to agree the scope before you write a plan.') + sim;
    if (l.status === 'call_booked') return this.tx('After the call, send a short plan with milestones and a price.') + sim;
    if (l.status === 'plan_sent') return days > 7 ? this.tf('The plan was sent {n} days ago. A follow-up call this week helps close it.', { n: days }) : this.tx('Plan sent. Give them a few days, then follow up.');
    return l.clientId ? this.tx('The client space is open. The project continues in their inbox.') : this.tx('Open their client space to start the project.');
  }
  openLead(status, edit) {
    const l = edit;
    this.setState({ sh: 'lead', err: '', errK: '', ls: l ? { id: l.id, name: l.name, business: l.business, title: l.title || '', value: l.value ? String(l.value) : '' } : { name: '', business: '', phone: '', email: '', title: '', idea: '', value: '', source: 'referral', status: status || 'new', replyIn: this.L } });
  }
  async sendLead() {
    const ls = this.state.ls, value = Number(String(ls.value || '').replace(/[^\d]/g, '') || 0);
    const bad = (err) => this.setState({ err, errK: 'sh' });
    // checked in the order the fields are shown
    if (!ls.id) {
      if (ls.name.trim().length < 2) return bad('leadName');
      if (ls.business.trim().length < 2) return bad('leadBusiness');
      if (!/^[0-9 +]{8,16}$/.test(ls.phone.trim())) return bad('phone');
      if (ls.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ls.email.trim())) return bad('leadEmail');
    }
    if (!ls.title || ls.title.trim().length < 2) return bad('deal');
    if (ls.value && !/^[\d\s,.]+$/.test(ls.value)) return bad('value');
    if (ls.id) {
      const r = await this.run('sh', () => this.act.saveDeal({ leadId: ls.id, title: ls.title.trim(), value }));
      if (r) this.closeAll();
      return;
    }
    const r = await this.run('sh', () => this.act.addLead({ name: ls.name.trim(), business: ls.business.trim(), phone: ls.phone.trim(), email: ls.email.trim(), title: ls.title.trim(), idea: (ls.idea || '').trim().length >= 5 ? ls.idea.trim() : ls.title.trim() + '.', value, source: ls.source, status: ls.status, replyIn: ls.replyIn }));
    if (r) { this.closeAll(); this.setState((s) => ({ dealId: r.id || s.dealId, dk: s.dk + 1, view: 'pipeline' })); }
  }
  async sendSpace() {
    const cs = this.state.cs;
    const bad = (err) => this.setState({ err, errK: 'sh' }), short = (x) => String(x || '').trim().length < 2;
    if (short(cs.name)) return bad('spName');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(cs.email || '').trim())) return bad('email');
    if (short(cs.company)) return bad('spCompany');
    if (short(cs.project)) return bad('spProject');
    const r = await this.run('sh', () => this.act.openClientSpace({ leadId: cs.leadId, email: cs.email.trim(), name: cs.name.trim(), company: cs.company.trim(), project: cs.project.trim(), locale: cs.locale }));
    if (r) this.closeAll();
  }

  // ------------------------------------------------------------ showcases
  scAll() { return (this.d.showcases || []).slice().sort((a, b) => a.position - b.position); }
  scOf(x) { const e = this.state.scEd[x.id] || {}; return { ...x, ...e, title: { ...x.title, ...(e.title || {}) }, outcome: { ...x.outcome, ...(e.outcome || {}) } }; }
  editSc(id, patch, now) {
    this.setState((s) => {
      const cur = s.scEd[id] || {};
      const next = { ...cur, ...patch, ...(patch.title ? { title: { ...(cur.title || {}), ...patch.title } } : {}), ...(patch.outcome ? { outcome: { ...(cur.outcome || {}), ...patch.outcome } } : {}) };
      return { scEd: { ...s.scEd, [id]: next }, scSave: 'dirty' };
    });
    clearTimeout(this.timers.sc);
    this.timers.sc = setTimeout(() => this.saveSc(id), now ? 0 : 700);
  }
  async saveSc(id) {
    const x = (this.d.showcases || []).find((y) => y.id === id);
    const e = this.state.scEd[id];
    if (!x || !e) return;
    const m = this.scOf(x);
    const body = { id, client: (m.client || '').trim() || x.client, category: m.category, swatch: m.swatch, art: m.art, title: m.title, outcome: m.outcome, published: m.published , ...(e.slug !== undefined ? { slug: String(e.slug).replace(/^-+|-+$/g, '') } : {}), ...(e.study ? { study: e.study } : {}) };
    if (body.published && !['en', 'fr', 'ar'].some((k) => (body.title[k] || '').trim())) { this.setState((s) => ({ err: 'needTitle', errK: 'sc', scSave: '', scEd: { ...s.scEd, [id]: { ...s.scEd[id], published: false } } })); return; }
    this.setState({ scSave: 'saving' });
    const sent = JSON.stringify(e);
    const r = await this.run('sc', () => this.act.saveShowcase(body));
    this.setState((s) => {
      const now = s.scEd[id];
      if (!r) return { scSave: '', scEd: { ...s.scEd, [id]: { ...now, published: x.published } } };
      const ed = { ...s.scEd };
      if (JSON.stringify(now) === sent) delete ed[id];
      return { scEd: ed, scSave: 'saved' };
    });
  }
  // ------------------------------------------------------------ site content
  stats() {
    const st = this.state.stEd || (this.d.site && this.d.site.stats) || [];
    return Array.from({ length: 4 }, (_, i) => st[i] || { v: '', l: { en: '', fr: '', ar: '' } });
  }
  editStat(i, patch) {
    const st = this.stats().map((x, j) => (j === i ? { v: patch.v !== undefined ? patch.v : x.v, l: { ...x.l, ...(patch.l || {}) } } : x));
    this.setState({ stEd: st });
    clearTimeout(this.timers.st);
    this.timers.st = setTimeout(async () => {
      const cur = this.stats();
      if (cur.some((x) => !String(x.v).trim() || !String(x.l.en || x.l.fr || x.l.ar).trim())) { this.setState({ err: 'figure', errK: 'st' }); return; }
      const sent = JSON.stringify(cur);
      const r = await this.run('st', () => this.act.saveStats({ stats: cur.map((x) => ({ v: String(x.v).trim(), l: { en: (x.l.en || '').trim(), fr: (x.l.fr || '').trim(), ar: (x.l.ar || '').trim() } })) }));
      if (r) setTimeout(() => this.setState((s) => (JSON.stringify(s.stEd) === sent ? { stEd: null } : null)), 400);
    }, 800);
  }
  async sendLogo() {
    const g = this.state.lgs, f = this.logoFile;
    if (!g.name || !g.name.trim()) return this.setState({ err: 'logoName', errK: 'sh' });
    if (f && (!['image/svg+xml', 'image/png', 'image/webp'].includes(f.type) || f.size > 1024 * 1024)) return this.setState({ err: 'file', errK: 'sh' });
    if (!f && !g.path) return this.setState({ err: 'shape', errK: 'sh' });
    const fd = new FormData();
    fd.set('name', g.name.trim());
    fd.set('path', f ? '' : g.path);
    if (f) fd.set('file', f);
    const r = await this.run('sh', () => this.act.addLogo(fd));
    if (r) this.closeAll();
  }

  renderVals() {
    const base = super.renderVals();
    const s = this.state, d = this.d, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o), set = (o) => () => this.setState(o);
    const busy = (k) => s.busy === k, errOn = (k) => s.errK === k && !!s.err;
    const L = this.L;

    // ---------------------------------------------------------- pipeline
    const deals = this.deals();
    const byCol = [0, 1, 2, 3].map((c) => deals.filter((l) => VX.COL_OF[l.status] === c).sort((a, b) => String(b.stageAt).localeCompare(String(a.stageAt))));
    const dl = deals.find((l) => l.id === s.dealId) || byCol.flat()[0] || null;
    const fitC = (f) => (f >= 85 ? ['#E4F4EC', '#0A5E3E'] : f >= 70 ? ['#E9E9F3', '#29275F'] : ['#FBF1DA', '#8A5E00']);
    const pickDeal = (l) => () => {
      this.setState((s2) => ({ dealId: l.id, dealOpen: true, dk: s2.dk + 1, loseArm: '', err: '', errK: '' }));
    };
    const cols = VX.STAGES.map((n, c) => {
      const ls = byCol[c];
      return {
        n: tx(n), count: ls.length, sum: ls.length ? this.mru(ls.reduce((a, l) => a + (l.value || 0), 0)) : tx('Empty'), dot: ['#8A89A6', '#E0A526', '#29275F', '#1FA971'][c],
        cards: ls.map((l, i) => { const fc = fitC(l.fit); const sel = s.dealOpen && !!dl && dl.id === l.id; const dd = Math.max(0, this.daysBetween(l.stageAt, d.now)); const won = l.status === 'won'; const ac = won ? '#696880' : dd < 7 ? '#13795B' : dd < 14 ? '#C98A0C' : '#C0392F'; return { cls: sel ? 'on' : '', on: sel, who: l.name, whoT: tx((VX.SOURCES.find((x) => x[0] === l.source) || VX.SOURCES[4])[1]), bar: won ? 'none' : 'block', fitL: tf('Fit {f} / 100', { f: l.fit }), ac, ageL: tx(won ? 'Won' : 'Time in this stage'), prog: Math.max(6, Math.min(100, Math.round(dd / 21 * 100))) + '%', client: l.business, fit: String(l.fit), t: l.title || l.idea, val: this.mru(l.value), age: this.age(l.stageAt), fb: fc[0], ff: fc[1], ini: ini(l.business), tc: tileOf(l.business), av: AV(hashN(l.name) % 8), d: (0.04 * Math.min(i, 8)).toFixed(2) + 's', pick: pickDeal(l) }; }),
        none: !ls.length, noneT: tx(c === 3 ? 'Won deals show here' : 'No leads here'),
        add: () => this.openLead(VX.COL_STATUS[c]), addL: tf('Add a lead to {s}', { s: tx(n) }),
      };
    });
    const dc = dl ? VX.COL_OF[dl.status] : 0;
    const item = dl ? this.items().find((it) => it.key === 'lead:' + dl.id) : null;
    const deal = dl ? {
      t: dl.title || dl.idea, client: dl.business, val: this.mru(dl.value), fit: dl.fit, age: this.age(dl.stageAt), ai: this.dealNote(dl), contact: dl.name,
      src: tx((VX.SOURCES.find((x) => x[0] === dl.source) || VX.SOURCES[4])[1]) + ' · ' + dl.ref, stage: tx(VX.STAGES[dc]), ini: ini(dl.business), tc: tileOf(dl.business),
      next: VX.NEXT[dl.status] ? tx(VX.NEXT[dl.status][1]) : '', advd: VX.NEXT[dl.status] ? 'inline-flex' : 'none', wond: dl.status === 'won' ? 'flex' : 'none',
      wonT: dl.clientId ? tx('Their client space is open.') : tx('The client space is ready to open.'), canOpen: dl.status === 'won' && !dl.clientId, canLose: dl.status !== 'won', loseL: tx(s.loseArm === dl.id ? 'Click again to confirm' : 'Mark as lost'),
    } : { t: '', client: '', val: '', fit: '', age: '', ai: '', contact: '', src: '', stage: '', ini: '', tc: '#29275F', next: '', advd: 'none', wond: 'none', wonT: '', canOpen: false, canLose: false };
    const newLeads = deals.filter((l) => l.status === 'new').length;
    const formUrl = (typeof window !== 'undefined' ? window.location.origin : '') + '/' + L + '/start';

    // ---------------------------------------------------------- showcases
    const scs = this.scAll().map((x) => this.scOf(x));
    const sc0 = scs.find((x) => x.id === s.scSel) || scs[0] || null;
    const lk = s.scLang;
    const trP = (x, k) => ((x.title[k] || '').trim() ? 50 : 0) + ((x.outcome[k] || '').trim() ? 50 : 0);
    const trC = (p) => (p === 100 ? '#1FA971' : p ? '#E0A526' : '#E5484D');
    const ph = { en: ['Title in English', 'What changed for the client'], fr: ['Titre en français', 'Ce qui a changé pour le client'], ar: ['العنوان بالعربية', 'ما الذي تغير للعميل'] }[lk];
    const sw = sc0 ? VX.SWATCH[sc0.swatch] || VX.SWATCH[0] : VX.SWATCH[0];
    const pub = !!(sc0 && sc0.published);
    const saveT = { dirty: 'Unsaved changes', saving: 'Saving…', saved: 'Saved' }[s.scSave] || '';
    const sc = sc0 ? {
      title: sc0.title[lk] || '', out: sc0.outcome[lk] || '', clientV: sc0.client, client: sc0.client || tx('New showcase'),
      titleShow: sc0.title[lk] || ph[0], outShow: sc0.outcome[lk] || ph[1], ph1: ph[0], ph2: ph[1],
      more: { en: 'Read the case study', fr: 'Lire l’étude de cas', ar: 'اقرأ دراسة الحالة' }[lk], langName: (VX.LANGS.find((x) => x[0] === lk) || VX.LANGS[0])[1], dir: lk === 'ar' ? 'rtl' : 'ltr',
      cover: sw[2], accent: sw[3], catLabel: tx(VX.CATS[sc0.category] || VX.CATS[0]), pub, pubLabel: tx(pub ? 'Published' : 'Draft'), swbg: pub ? '#29275F' : '#D3D5DE', swx: pub ? '16px' : '0px',
      note: tx(pub ? 'This card is live on the work page and the home page.' : 'Drafts are only visible to the team.'),
      canDel: !pub, delL: tx(s.delArm === sc0.id ? 'Click again to delete' : 'Delete draft'), saveT: tx(saveT),
    } : { title: '', out: '', clientV: '', client: '', titleShow: '', outShow: '', ph1: '', ph2: '', more: '', langName: '', dir: 'ltr', cover: '#E9E9F3', accent: '#29275F', catLabel: '', pub: false, pubLabel: '', swbg: '#D3D5DE', swx: '0px', note: '', canDel: false, delL: '', saveT: '' };
    const scId = sc0 ? sc0.id : '';

    // ---------------------------------------------------------- reviews
    const rvs = (d.reviews || []).slice().sort((a, b) => String(b.at).localeCompare(String(a.at)));
    const RS = { pending: ['Waiting', '#FBF1DA', '#8A5E00'], published: ['Approved', '#E9E9F3', '#29275F'], featured: ['Featured', '#E4F4EC', '#0A5E3E'], hidden: ['Hidden', '#F2F3EF', '#5B635E'] };
    const pendingT = rvs.filter((r) => r.status === 'pending').length;
    const avg = rvs.length ? rvs.reduce((a, r) => a + r.stars, 0) / rvs.length : 0;
    const stars = (n) => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
    const tList = rvs.filter((r) => s.tFilt === 'all' || r.status === s.tFilt).map((r, i) => {
      const st = RS[r.status] || RS.pending, feat = r.status === 'featured';
      const setR = (status) => async () => { await this.run('rv' + r.id, () => this.act.setReview({ reviewId: r.id, status })); };
      return {
        n: r.name, role: [r.role, r.client].filter(Boolean).join(', ') || r.client, proj: r.project, q: r.text || tx('No written comment, stars only.'), date: this.date(r.at, { day: 'numeric', month: 'short', year: 'numeric' }),
        consent: tx(r.publicOk ? 'Client agreed to show their name' : 'Client asked to keep it for the team'), stars: stars(r.stars), starsL: tf('{n} out of 5 stars', { n: r.stars }), av: AV(r.a),
        status: tx(st[0]), sb: st[1], sf: st[2], cls: feat ? 'feat' : r.status === 'pending' ? 'wait' : '',
        apd: r.publicOk && (r.status === 'pending' || r.status === 'hidden') ? 'inline-flex' : 'none', hd: r.status === 'hidden' ? 'none' : 'inline-flex', ftd: r.publicOk && (r.status === 'published' || r.status === 'featured') ? 'inline-flex' : 'none',
        feat, swbg: feat ? '#E0A526' : '#D3D5DE', swx: feat ? '16px' : '0px', busy: busy('rv' + r.id), err: errOn('rv' + r.id),
        approve: setR('published'), hide: setR('hidden'), feature: setR(feat ? 'published' : 'featured'), d: (0.05 * Math.min(i, 8)).toFixed(2) + 's',
      };
    });
    const projs = (d.projects || []);
    const ivProject = projs.find((p) => p.id === s.iv.project);

    // ---------------------------------------------------------- site content
    const site = d.site || { logos: [], stats: [], published: null, publishedAt: null, by: '' };
    const logos = site.logos.slice().sort((a, b) => a.position - b.position);
    const shown = logos.filter((g) => g.shown);
    const st4 = this.stats();
    const pubC = site.published || { logos: [], stats: [] };
    const dirty = JSON.stringify(shown.map((g) => [g.id, g.name, g.path, g.fill, g.file])) !== JSON.stringify((pubC.logos || []).map((g) => [g.id, g.name, g.path, g.fill, g.file]))
      || JSON.stringify(st4.map((x) => [String(x.v).trim(), (x.l.en || '').trim(), (x.l.fr || '').trim(), (x.l.ar || '').trim()])) !== JSON.stringify((pubC.stats || []).map((x) => [x.v, x.l.en, x.l.fr, x.l.ar]))
      || !site.published;
    const imgOf = (g) => (g.file ? '/api/site/logo/' + g.id : '');
    const lgAct = (g, patch) => async () => { await this.run('lg', () => this.act.saveLogo({ id: g.id, ...patch })); };
    const stL = s.stLang;

    // ---------------------------------------------------------- receipt amount check
    const cx = this.cur(this.shown(this.items()));
    const ri = cx && cx.kind === 'receipt' ? cx.i : null;
    const due = ri ? ri.amount - (ri.paidPart || 0) : 0;
    const rk = cx ? cx.key : '';
    const ra = (s.rcA[rk] || { amt: '', ask: false, note: '', sent: false });
    const amt = Number(String(ra.amt).replace(/[^\d]/g, '') || 0);
    const rcOpen = !!ri && this.invState(ri) === 'receipt';
    const mis = rcOpen && amt > 0 && amt !== due;
    const setRa = (patch) => this.setState((s2) => ({ rcA: { ...s2.rcA, [rk]: { ...(s2.rcA[rk] || { amt: '', ask: false, note: '', sent: false }), ...patch } } }));
    const first = ri ? String(ri.payer || ri.client).split(' ')[0] : '';
    const askDefault = ri ? tf('Hello {f}, thank you for the receipt for {n}. It shows {a} MRU and the invoice asks for {b} MRU. Could you tell us about the difference? {me}', { f: first, n: ri.number, a: this.money(amt), b: this.money(due), me: d.me.first || d.me.name }) : '';
    const partDone = !!ri && this.invState(ri) === 'due' && ri.receipt.status === 'accepted' && !!ri.receipt.amount;
    const checks = (base.checks || []).map((c, i) => (i === 0 && ri && ri.paidPart ? { ...c, s: tf('{a} MRU, what is left after {p} MRU already paid', { a: this.money(due), p: this.money(ri.paidPart) }) } : c));

    return {
      ...base,
      nav: base.nav.map((n, i) => (i === 2 ? { ...n, badge: newLeads ? String(newLeads) : '', bd: newLeads ? 'inline-grid' : 'none' } : n)),
      nav2: [['showcases', 'Showcases', IC.image, scs.filter((x) => !x.published).length, '#696880'], ['stories', 'Stories', IC.quote, (d.stories || []).filter((x) => !x.published).length, '#696880'], ['reviews', 'Reviews', IC.star, pendingT, '#E0A526'], ['site', 'Site content', IC.globe, dirty && site.published ? '•' : '', '#EF3B42']].map(([k, label, icon, badge, bc]) => ({ label: tx(label), icon, badge: badge ? String(badge) : '', bd: badge ? 'inline-grid' : 'none', bc, cls: s.view === k ? 'on' : '', cur: s.view === k ? 'page' : 'false', pick: set({ view: k }) })),
      checks, rc: { ...base.rc, amtPh: this.money(due), amtH: tx('Optional. Type the amount you read on the receipt to check it.') },
      rcAmt: ra.amt, onRcAmt: (e) => setRa({ amt: e.target.value }),
      rcMis: mis, rcPartOk: amt > 0 && amt < due, cfOff: busy('cf') || mis,
      rcMisT: tf('Amount is {a} MRU, the invoice asks for {b} MRU', { a: this.money(amt), b: this.money(due) }),
      rcMisS: amt < due ? tf('{c} MRU would still be due. Record it as a part payment, reject it, or ask the client.', { c: this.money(due - amt) }) : tx('The receipt shows more than the invoice. Ask the client before you confirm.'),
      partPay: ri ? async () => { const r = await this.run('pp', () => this.act.recordPartPayment({ invoiceId: ri.id, amount: amt })); if (r) setRa({ amt: '' }); } : () => {}, busyPp: busy('pp'), errPp: errOn('pp') || errOn('ak'),
      askOpen: ra.ask, toggleAsk: () => setRa({ ask: !ra.ask, note: ra.note || askDefault }), askNote: ra.note, onAskNote: (e) => setRa({ note: e.target.value }),
      askSend: ri ? async () => { const body = String(ra.note || '').trim(); if (body.length < 5) { this.setState({ err: 'note', errK: 'ak' }); return; } const r = await this.run('ak', () => this.act.askAboutReceipt({ invoiceId: ri.id, body })); if (r) setRa({ ask: false, sent: true }); } : () => {}, busyAk: busy('ak'), asked: ra.sent,
      partDone, partT: partDone ? tf('Part payment of {a} MRU recorded. {b} MRU is still due, and the client was told.', { a: this.money(ri.receipt.amount), b: this.money(due) }) : '',
      // pipeline
      noDeals: !deals.length, hasDeals: deals.length > 0, cols, deal, dlAnim: s.dk % 2 ? 'xa' : 'xb',
      steps: VX.STAGES.map((t, i) => ({ t: tx(t), cls: i < dc ? 'done' : i === dc ? 'now' : '' })),
      dealOpen: s.dealOpen && !!dl, closeDeal: () => this.setState({ dealOpen: false, loseArm: '' }),
      pkpis: (() => {
        const all = d.leads || [], now = d.now, in30 = (x, a, b) => { const n = this.daysBetween(x, now); return n >= a && n < b; };
        const won = all.filter((l) => l.status === 'won'), lost = all.filter((l) => l.status === 'lost');
        const open = deals.filter((l) => l.status !== 'won');
        const nNew = all.filter((l) => in30(l.at, 0, 30)).length, nPrev = all.filter((l) => in30(l.at, 30, 60)).length;
        const closed = won.length + lost.length;
        const avg = won.length ? Math.round(won.reduce((a, l) => a + Math.max(0, this.daysBetween(l.at, l.stageAt)), 0) / won.length) : null;
        return [
          { cls: 'dark', l: tx('Open value'), v: this.mru(open.reduce((a, l) => a + (l.value || 0), 0)), s: tf(open.length === 1 ? '{n} open lead' : '{n} open leads', { n: open.length }) },
          { cls: '', l: tx('New leads, 30 days'), v: String(nNew), s: tf('{n} the month before', { n: nPrev }) },
          { cls: '', l: tx('Win rate'), v: closed ? Math.round(won.length / closed * 100) + '%' : '–', s: closed ? tf('{w} won of {c} closed', { w: won.length, c: closed }) : tx('No closed leads yet') },
          { cls: '', l: tx('Time to win'), v: avg === null ? '–' : tf(avg === 1 ? '{n} day' : '{n} days', { n: avg }), s: tx('From first contact to won') },
        ];
      })(),
      pipeSum: this.mru(deals.filter((l) => l.status !== 'won').reduce((a, l) => a + (l.value || 0), 0)),
      advance: dl && VX.NEXT[dl.status] ? async () => { await this.run('ad', () => this.act.setLead({ leadId: dl.id, status: VX.NEXT[dl.status][0] })); } : () => {},
      busyAd: busy('ad'), errAd: errOn('ad'),
      loseDeal: dl ? async () => { if (s.loseArm !== dl.id) { this.setState({ loseArm: dl.id }); return; } const r = await this.run('ad', () => this.act.setLead({ leadId: dl.id, status: 'lost' })); if (r) this.setState({ dealId: '', dealOpen: false, loseArm: '' }); } : () => {},
      dealInbox: () => { if (item) this.open(item); },
      editDeal: () => { if (dl) this.openLead('', dl); },
      openSpace: () => { if (dl) this.setState({ sh: 'space', err: '', errK: '', cs: { leadId: dl.id, name: dl.name, email: dl.email || '', company: dl.business, project: dl.title || dl.business, locale: dl.replyIn || L } }); },
      openLead: () => this.openLead('new'),
      copyForm: async () => { try { await navigator.clipboard.writeText(formUrl); } catch (e) { const t = document.createElement('textarea'); t.value = formUrl; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e2) {} t.remove(); } this.setState({ copied: true }); setTimeout(() => this.setState({ copied: false }), 2500); },
      copyLabel: tx(s.copied ? 'Link copied' : 'Copy the project form link'),
      // lead sheet
      leadOn: s.sh === 'lead', leadOnH: tx(s.ls.id ? 'Edit the deal' : 'Add a lead'),
      ls: {
        ...s.ls, edit: !!s.ls.id, isNew: !s.ls.id, sub: tx(s.ls.id ? 'Change what they want to build and its value.' : 'A lead you met in person, by phone or on WhatsApp. It goes to the pipeline like a brief from the site.'),
        sources: VX.SOURCES.map(([k, t]) => ({ k, t: tx(t) })), stages: [['new', 'New'], ['contacted', 'Scoping'], ['plan_sent', 'Proposal'], ['won', 'Won']].map(([k, t], c) => ({ k, t: tx(t), dot: ['#8A89A6', '#E0A526', '#29275F', '#1FA971'][c] })),
        btn: tx(s.ls.id ? 'Save' : 'Add to the pipeline'), send: () => this.sendLead(),
        ...Object.fromEntries(['name', 'business', 'phone', 'email', 'title', 'idea', 'value', 'source', 'status', 'replyIn'].map((k) => ['on' + k[0].toUpperCase() + k.slice(1), (e) => { const val = e.target.value; this.setState((s2) => ({ ls: { ...s2.ls, [k]: val } })); }])),
      },
      // client space sheet
      spaceOn: s.sh === 'space', spaceOnH: tx('Open the client space'),
      cs: { ...s.cs, send: () => this.sendSpace(), ...Object.fromEntries(['name', 'email', 'company', 'project', 'locale'].map((k) => ['on' + k[0].toUpperCase() + k.slice(1), (e) => { const val = e.target.value; this.setState((s2) => ({ cs: { ...s2.cs, [k]: val } })); }])) },
      busySh: busy('sh'), errSh: errOn('sh'),
      closeSheet: () => this.closeAll(), sheetBg: (e) => { if (e.target === e.currentTarget) this.closeAll(); },
      // showcases
      workHref: '/' + L + '/work', noSc: !scs.length, hasSc: scs.length > 0, busyNs: busy('ns'),
      newSc: async () => { const r = await this.run('ns', () => this.act.newShowcase()); if (r && r.id) this.setState({ scSel: r.id, sk: s.sk + 1, scLang: 'en' }); },
      scList: scs.map((x) => { const sw2 = VX.SWATCH[x.swatch] || VX.SWATCH[0]; const tp = Math.round((trP(x, 'en') + trP(x, 'fr') + trP(x, 'ar')) / 3); return { client: x.client, c: sw2[2], a: sw2[3], status: x.published ? tf('Published · {p}% translated', { p: tp }) : tf('Draft · {p}% translated', { p: tp }), sf: x.published ? '#5B635E' : '#8A5E00', cls: sc0 && sc0.id === x.id ? 'on' : '', pick: () => this.setState((s2) => ({ scSel: x.id, sk: s2.sk + 1, delArm: '', err: '', errK: '' })) }; }),
      langTabs: VX.LANGS.map(([k, label]) => ({ label, cls: lk === k ? 'on' : '', dot: sc0 ? trC(trP(sc0, k)) : '#E5484D', pick: () => this.setState((s2) => ({ scLang: k, sk: s2.sk + 1 })) })),
      sc, scAnim: s.sk % 2 ? 'xa' : 'xb',
      onClient: (e) => scId && this.editSc(scId, { client: e.target.value }),
      onTitle: (e) => scId && this.editSc(scId, { title: { [lk]: e.target.value } }),
      onOut: (e) => scId && this.editSc(scId, { outcome: { [lk]: e.target.value } }),
      togglePub: () => scId && this.editSc(scId, { published: !pub }, true), busyPb: busy('sc') && s.scSave === 'saving',
      cats: VX.CATS.map((t, i) => ({ t: tx(t), on: !!sc0 && sc0.category === i, cls: sc0 && sc0.category === i ? 'on' : '', pick: () => scId && this.editSc(scId, { category: i }, true) })),
      arts: VX.ARTS.map(([k, t]) => ({ t: tx(t), on: !!sc0 && sc0.art === k, cls: sc0 && sc0.art === k ? 'on' : '', pick: () => scId && this.editSc(scId, { art: k }, true) })),
      swatches: VX.SWATCH.map(([name, bg, chip, acc], i) => ({ name: tx(name), c: bg, a: chip, on: !!sc0 && sc0.swatch === i, ring: sc0 && sc0.swatch === i ? acc : '#FFFFFF', pick: () => scId && this.editSc(scId, { swatch: i }, true) })),
      trans: VX.LANGS.map(([k, n]) => { const p = sc0 ? trP(sc0, k) : 0; return { n, w: Math.max(4, p) + '%', c: trC(p) }; }),
      translate: async () => { if (!scId) return; clearTimeout(this.timers.sc); if (s.scEd[scId]) await this.saveSc(scId); await this.run('sc', () => this.act.translateShowcase({ id: scId })); }, busyTr: busy('sc') && s.scSave !== 'saving',
      delSc: async () => { if (!scId) return; if (s.delArm !== scId) { this.setState({ delArm: scId }); return; } const r = await this.run('sc', () => this.act.deleteShowcase({ id: scId })); if (r) this.setState({ scSel: '', delArm: '' }); },
      errSc: errOn('sc'),
      // reviews
      pendingT: String(pendingT), featN: String(rvs.filter((r) => r.status === 'featured').length),
      rvAvg: rvs.length ? avg.toFixed(1) : '—', rvAvgS: rvs.length ? stars(avg) : '☆☆☆☆☆', rvAvgL: rvs.length ? tf('{n} out of 5 stars', { n: avg.toFixed(1) }) : tx('No reviews yet'),
      rvAvgT: rvs.length ? this.pl(rvs.length, 'Average from {n} review', 'Average from {n} reviews') : tx('No reviews yet'),
      namedP: rvs.length ? Math.round((rvs.filter((r) => r.publicOk).length / rvs.length) * 100) + '%' : '—',
      tFilters: [['all', 'All'], ['pending', 'Waiting'], ['published', 'Approved'], ['featured', 'Featured']].map(([k, label]) => ({ label: k === 'pending' && pendingT ? tx(label) + ' (' + pendingT + ')' : tx(label), on: s.tFilt === k, cls: s.tFilt === k ? 'on' : '', pick: set({ tFilt: k }) })),
      rvHome: rvs.filter((r) => r.status === 'featured').slice(0, 3).map((r) => ({ q: r.text || tx('No written comment, stars only.'), n: [r.name, r.client].filter(Boolean).join(' · '), s: stars(r.stars), sl: tf('{n} out of 5 stars', { n: r.stars }) })),
      rvHome0: !rvs.some((r) => r.status === 'featured'),
      rvReq: (d.sent || []).filter((m) => m.kind === 'review.ask').slice(0, 6).map((m) => { const st = SNX.ST[m.status] || SNX.ST.sent; return { to: m.to, at: this.date(m.at, { day: 'numeric', month: 'short' }), st: tx(st[0]), bg: st[1], fg: st[2] }; }),
      rvReq0: !(d.sent || []).some((m) => m.kind === 'review.ask'),
      tList, noT: !tList.length, noTT: tx(rvs.length ? 'Nothing here' : 'No reviews yet'), noTS: tx(rvs.length ? 'Pick another filter.' : 'Clients post reviews from their client space. Invite one when a milestone is approved.'),
      openInvite: () => { const p = projs.find((x) => x.active) || projs[0]; this.setState({ sh: 'invite', err: '', errK: '', iv: { project: p ? p.id : '', body: p ? this.inviteText(p) : '' } }); },
      inviteOn: s.sh === 'invite', inviteOnH: tx('Invite a review'),
      iv: {
        ...s.iv, projects: projs.map((p) => ({ id: p.id, t: p.client + ' · ' + p.title })),
        onProject: (e) => { const p = projs.find((x) => x.id === e.target.value); this.setState((s2) => ({ iv: { project: e.target.value, body: p ? this.inviteText(p) : s2.iv.body } })); },
        onBody: (e) => { const val = e.target.value; this.setState((s2) => ({ iv: { ...s2.iv, body: val } })); },
        send: async () => { if (!ivProject) { this.setState({ err: 'invProject', errK: 'sh' }); return; } if (String(s.iv.body || '').trim().length < 5) { this.setState({ err: 'invite', errK: 'sh' }); return; } const r = await this.run('sh', () => this.act.inviteReview({ projectId: ivProject.id, body: s.iv.body.trim() })); if (r) this.closeAll(); },
      },
      // site content
      logos: logos.map((g, pos) => ({
        name: g.name, path: g.path, fill: g.fill, img: imgOf(g), drawn: !g.file, on: g.shown, op: 1,
        note: g.shown ? tf('Shown, position {n}', { n: shown.indexOf(g) + 1 }) : tx('Hidden from the site'), swbg: g.shown ? '#29275F' : '#D3D5DE', swx: g.shown ? '16px' : '0px',
        first: pos === 0, last: pos === logos.length - 1, up: lgAct(g, { move: -1 }), down: lgAct(g, { move: 1 }), toggle: lgAct(g, { shown: !g.shown }),
        delL: s.lgDel === g.id ? tx('Click again to remove') : tf('Remove {n}', { n: g.name }),
        del: async () => { if (s.lgDel !== g.id) { this.setState({ lgDel: g.id }); return; } const r = await this.run('lg', () => this.act.deleteLogo({ id: g.id })); if (r) this.setState({ lgDel: '' }); },
      })),
      noLogos: !logos.length, errLg: errOn('lg'),
      logoCount: shown.length, logoCountT: tf('{a} of {b} shown · order them with the arrows', { a: shown.length, b: logos.length }),
      logosOn: shown.map((g) => ({ name: g.name, path: g.path, fillD: g.fill === 'none' ? 'none' : g.fill, img: imgOf(g), drawn: !g.file })),
      stLangs: VX.LANGS.map(([k, t]) => ({ t, on: stL === k, cls: stL === k ? 'on' : '', pick: set({ stLang: k }) })), stDir: stL === 'ar' ? 'rtl' : 'ltr',
      statsEdit: st4.map((x, i) => ({ n: i + 1, v: x.v, l: x.l[stL] || '', ph: x.l.en || x.l.fr || x.l.ar || '', vL: tf('Figure {n}', { n: i + 1 }), lL: tf('Label {n}', { n: i + 1 }), onV: (e) => this.editStat(i, { v: e.target.value }), onL: (e) => this.editStat(i, { l: { [stL]: e.target.value } }) })),
      statsPrev: st4.map((x) => ({ v: x.v, l: x.l[stL] || x.l.en || x.l.fr || x.l.ar })),
      stNote: tx(d.ai ? 'Missing translations of the labels are filled by BJB AI when you publish.' : 'Write each label in French, Arabic and English. An empty one shows the English text.'),
      errSt: errOn('st'),
      publishSite: async () => { clearTimeout(this.timers.st); await this.run('ps', () => this.act.publishSite()); },
      siteOff: busy('ps') || !dirty, busyPs: busy('ps'),
      siteBtn: tx(busy('ps') ? 'Publishing…' : dirty ? 'Publish changes' : 'Published'),
      siteNote: errOn('ps') ? this.errText() : dirty ? tx('Changes are saved as a draft until you publish.') : tf(site.by ? 'Live since {d}, by {n}.' : 'Live since {d}.', { d: this.date(site.publishedAt, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), n: site.by }),
      openLogo: () => { this.logoFile = null; this.setState({ sh: 'logo', err: '', errK: '', lgs: { name: '', path: VX.SHAPES[0][1], fileName: '' } }); },
      logoOn: s.sh === 'logo', logoOnH: tx('Add logo'),
      lgs: {
        ...s.lgs, noFile: !s.lgs.fileName, hasFile: !!s.lgs.fileName, fileT: tf('{f} is ready to upload.', { f: s.lgs.fileName }),
        shapes: VX.SHAPES.map(([t, path]) => ({ t: tx(t), path, on: s.lgs.path === path, cls: s.lgs.path === path ? 'on' : '', pick: () => this.setState((s2) => ({ lgs: { ...s2.lgs, path } })) })),
        onName: (e) => { const val = e.target.value; this.setState((s2) => ({ lgs: { ...s2.lgs, name: val } })); },
        onFile: (e) => { const f = e.target.files && e.target.files[0]; this.logoFile = f || null; this.setState((s2) => ({ lgs: { ...s2.lgs, fileName: f ? f.name : '' } })); },
        send: () => this.sendLogo(),
      },
    };
  }
  inviteText(p) {
    const me = this.d.me.first || this.d.me.name;
    return this.tf('Hello, thank you for working with us on {p}. Would you write a short review? It takes two minutes, and you choose whether your name is shown on our site. {me}, BJB', { p: p.title, me });
  }
}
