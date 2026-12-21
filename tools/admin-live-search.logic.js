// ---- studio search (tools/admin-live-search.py): one field finds pages, leads, clients and
// projects, invoices, messages, showcases, stories and reviews; the keyboard drives it and ⌘K / Ctrl+K
// or "/" jump to it from anywhere.
const GSX = {
  fold: (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(),
  MAX: 5,
};

class Component extends CareersAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, gq: '', gOn: false, gAct: 0, gTop: 120, gLeft: 16 };
    this.onGKey = (e) => {
      const t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); this.focusG(); }
      else if (e.key === '/' && !typing) { e.preventDefault(); this.focusG(); }
    };
  }
  componentDidMount() { super.componentDidMount(); window.addEventListener('keydown', this.onGKey); }
  componentWillUnmount() { super.componentWillUnmount(); window.removeEventListener('keydown', this.onGKey); }
  focusG() {
    const el = [...document.querySelectorAll('.xsearch input')].find((x) => x.offsetParent);
    if (el) { el.focus(); el.select(); }
  }
  placeG(el) {
    if (!el) return;
    const r = (el.closest('.xsearch') || el).getBoundingClientRect(), rtl = getComputedStyle(el).direction === 'rtl';
    this.setState({ gTop: Math.round(r.bottom + 8), gLeft: Math.round(rtl ? Math.max(16, window.innerWidth - r.right) : Math.max(16, r.left)) });
  }
  // Every result: what it is, where it opens, and the words it is found by.
  gAll() {
    const d = this.d, tx = (k) => this.tx(k), tf = (k, o) => this.tf(k, o), lang = this.props.lang === 'ar' ? 'ar' : this.props.lang === 'fr' ? 'fr' : 'en';
    const out = [];
    const views = [['today', 'Today', IC.home], ['inbox', 'Inbox', IC.inbox], ['pipeline', 'Pipeline', IC.kanban], ['invoices', 'Invoices', IC.receipt], ['showcases', 'Showcases', IC.image], ['stories', 'Stories', IC.quote], ['reviews', 'Reviews', IC.star], ['site', 'Site content', IC.globe]];
    views.forEach(([k, t, ic]) => out.push({ g: 'Go to', t: tx(t), sub: tx('Page'), ic, tone: 0, find: t + ' ' + tx(t), run: () => this.setState({ view: k, dealOpen: false }) }));
    (d.leads || []).filter((l) => l.status !== 'lost').forEach((l) => out.push({ g: 'Leads', t: l.business || l.name, sub: [l.name, l.title || l.idea].filter(Boolean).join(' · '), ic: IC.lead || IC.users, tone: 1,
      find: [l.business, l.name, l.title, l.idea, l.email, l.phone].join(' '), run: () => this.setState((s) => ({ view: 'pipeline', dealId: l.id, dealOpen: true, dk: (s.dk || 0) + 1, loseArm: '' })) }));
    const items = this.items();
    const seen = {};
    (d.projects || []).forEach((p) => {
      out.push({ g: 'Clients and projects', t: p.client, sub: p.title, ic: IC.folder || IC.users, tone: 2, find: [p.client, p.title, p.field].join(' '),
        run: () => { const x = items.find((it) => it.from === p.client || (it.t && it.t.client === p.client)); if (x) this.open(x); else this.setState({ view: 'inbox' }); } });
      seen[p.client] = 1;
    });
    (d.invoices || []).forEach((i) => out.push({ g: 'Invoices', t: i.number + ' · ' + i.client, sub: i.title + ' · ' + this.money(i.amount) + ' MRU', ic: IC.receipt, tone: 3, find: [i.number, i.client, i.title, i.project, i.amount].join(' '),
      run: () => this.setState({ view: 'invoices', invFilt: 'all', q: i.number }) }));
    items.forEach((x) => out.push({ g: 'Messages', t: x.subj, sub: x.from + (x.prev ? ' · ' + x.prev : ''), ic: IC.inbox, tone: 4, find: [x.from, x.subj, x.prev].join(' '), run: () => { this.setState({ q: '' }); this.open(x); } }));
    this.scAll().forEach((x) => { const m = this.scOf(x); const t = (m.title && (m.title[lang] || m.title.en || m.title.fr)) || m.client; out.push({ g: 'Showcases', t, sub: m.client + ' · ' + tx(m.published ? 'Published' : 'Draft'), ic: IC.image, tone: 5, find: [m.client, ...Object.values(m.title || {})].join(' '), run: () => this.setState({ view: 'showcases', scSel: x.id }) }); });
    (d.stories || []).forEach((x) => out.push({ g: 'Stories', t: x.name, sub: x.company + ' · ' + tx(x.published ? 'Published' : 'Draft'), ic: IC.quote, tone: 6, find: [x.name, x.company].join(' '), run: () => this.setState({ view: 'stories', sySel: x.id }) }));
    (d.reviews || []).forEach((r) => out.push({ g: 'Reviews', t: r.name + (r.client ? ' · ' + r.client : ''), sub: r.text || tf('{n} out of 5 stars', { n: r.stars }), ic: IC.star, tone: 7, find: [r.name, r.client, r.project, r.text].join(' '), run: () => this.setState({ view: 'reviews' }) }));
    return out;
  }
  gFound() {
    const q = GSX.fold(this.state.gq.trim());
    const all = this.gAll();
    if (!q) return all.filter((x) => x.g === 'Go to');
    const words = q.split(/\s+/).filter(Boolean);
    const groups = {};
    all.forEach((x) => {
      const f = GSX.fold(x.t + ' ' + x.find + ' ' + x.sub);
      if (!words.every((w) => f.includes(w))) return;
      const score = GSX.fold(x.t).startsWith(words[0]) ? 0 : GSX.fold(x.t).includes(words[0]) ? 1 : 2;
      (groups[x.g] = groups[x.g] || []).push({ ...x, score });
    });
    return Object.values(groups).flatMap((g) => g.sort((a, b) => a.score - b.score).slice(0, GSX.MAX));
  }
  // the inbox is no longer filtered by the sidebar field: search finds messages itself
  shown(all) {
    const s = this.state;
    return all.filter((x) => (s.mf === 'all' || x.box === s.mf) && (!s.unreadOnly || !x.read));
  }
  gRun(x) {
    if (!x) return;
    this.setState({ gOn: false, gq: '', gAct: 0, q: '' });
    x.run();
    const el = document.activeElement; if (el && el.blur) el.blur();
  }
  renderVals() {
    const base = super.renderVals();
    const s = this.state, tx = (k) => this.tx(k);
    const found = this.gFound();
    const act = Math.min(s.gAct, Math.max(0, found.length - 1));
    const TONES = [['#EEEEF6', '#29275F'], ['#FDF1F1', '#CA2228'], ['#E9F3EE', '#0A5E3E'], ['#E6F1F7', '#0E5A8A'], ['#F3EEFB', '#6B3FB5'], ['#FBF1DA', '#8A5E00'], ['#EEF3F6', '#2C5468'], ['#FBF4E3', '#B07A00']];
    const q = s.gq.trim();
    const mark = (t) => {
      const w = GSX.fold(q.split(/\s+/)[0] || ''), i = w ? GSX.fold(t).indexOf(w) : -1;
      return i < 0 ? [t, '', ''] : [t.slice(0, i), t.slice(i, i + w.length), t.slice(i + w.length)];
    };
    const groups = [];
    found.forEach((x, i) => {
      let g = groups[groups.length - 1];
      if (!g || g.key !== x.g) { g = { key: x.g, t: tx(x.g), items: [] }; groups.push(g); }
      const [t1, t2, t3] = mark(String(x.t || ''));
      g.items.push({ id: 'xgs-o' + i, t1, t2, t3, sub: x.sub, ic: x.ic, bg: TONES[x.tone][0], fg: TONES[x.tone][1], on: i === act, cls: i === act ? 'on' : '',
        run: () => this.gRun(x), hover: () => { if (this.state.gAct !== i) this.setState({ gAct: i }); } });
    });
    const keys = (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); this.setState({ gOn: true, gAct: found.length ? (act + 1) % found.length : 0 }); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.setState({ gOn: true, gAct: found.length ? (act - 1 + found.length) % found.length : 0 }); }
      else if (e.key === 'Enter') { e.preventDefault(); this.gRun(found[act]); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (s.gq) this.setState({ gq: '', gAct: 0 }); else { this.setState({ gOn: false }); e.target.blur(); } }
    };
    if (typeof document !== 'undefined') setTimeout(() => { const el = document.getElementById('xgs-o' + act), box = el && el.closest('.xgsl'); if (!box || !s.gOn) return; const r = el.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.top < b.top) box.scrollTop -= b.top - r.top + 8; else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom + 8; }, 0);
    return {
      ...base,
      gq: s.gq, gOn: s.gOn, gTop: s.gTop, gLeft: s.gLeft, gHas: found.length > 0, gNone: !!q && !found.length, gEmpty: !q,
      gNoneT: this.tf('Nothing found for “{q}”', { q }), gGroups: groups, gAct: s.gOn && found.length ? 'xgs-o' + act : '',
      onGq: (e) => this.setState({ gq: e.target.value, gOn: true, gAct: 0 }),
      onGFocus: (e) => { this.placeG(e.target); this.setState({ gOn: true }); },
      onGBlur: (e) => { const el = e.target; setTimeout(() => { if (document.activeElement !== el) this.setState({ gOn: false }); }, 120); },
      onGKey: keys, gKeep: (e) => e.preventDefault(),
      qOn: !!s.q && s.view === 'invoices', qChip: this.tf('Showing “{q}”', { q: s.q }), qClear: () => this.setState({ q: '' }),
    };
  }
}
