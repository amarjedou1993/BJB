// ---- client space search (tools/make-client-live.py): the sidebar field finds pages, messages,
// files, invoices and milestones of the client's project; the keyboard drives it, "/" or ⌘K / Ctrl+K
// jump to it.
const CSX = { fold: (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), MAX: 5 };

class Component extends ClientMain {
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
  gAll() {
    const d = this.d || {}, tx = (k) => this.tx(k), out = [];
    if (d.empty) return out;
    const go = (o) => () => this.setState(o);
    [['home', 'Home', IC.home], ['inbox', 'Inbox', IC.inbox], ['project', 'Project', IC.kanban || IC.layers], ['files', 'Files', IC.folder], ['invoices', 'Invoices', IC.receipt]]
      .forEach(([k, t, ic]) => out.push({ g: 'Go to', t: tx(t), sub: tx('Page'), ic, tone: 0, find: t, run: go(k === 'inbox' ? { view: k, box: 'all' } : { view: k }) }));
    (d.threads || []).forEach((t) => out.push({ g: 'Messages', t: tx(t.subj), sub: [t.from, tx(t.prev || '')].filter(Boolean).join(' · '), ic: IC.msg || IC.inbox, tone: 4, find: [t.subj, t.from, t.prev, t.p1].join(' '),
      run: () => { this.setState((s) => ({ view: 'inbox', box: 'all', mf: 'all', tid: t.id, mk: s.mk + 1, draft: '', chg: false, err: '' })); this.markRead(t.id); } }));
    (d.files || []).forEach((f) => out.push({ g: 'Files', t: f.n, sub: [tx(f.folder), f.s, f.d].filter(Boolean).join(' · '), ic: IC.file || IC.folder, tone: 2, find: [f.n, f.folder, f.note, f.by].join(' '),
      run: () => { const rows = (d.files || []); this.setState((s) => ({ view: 'files', folder: 'all', fsel: Math.max(0, rows.indexOf(f)), fk: (s.fk || 0) + 1 })); } }));
    (d.invoices || []).forEach((i) => out.push({ g: 'Invoices', t: i.no + ' · ' + tx(i.what), sub: i.amt + ' MRU · ' + tx(i.stL || ''), ic: IC.receipt, tone: 3, find: [i.no, i.what, i.amount, i.stL].join(' '),
      run: () => this.setState((s) => ({ view: 'invoices', inv: i.id, ik: (s.ik || 0) + 1 })) }));
    (d.ms || []).forEach((m) => out.push({ g: 'Milestones', t: tx(m.name), sub: [tx(m.state || ''), m.date].filter(Boolean).join(' · '), ic: IC.target || IC.flag, tone: 5, find: [m.name, m.state].join(' '), run: go({ view: 'project' }) }));
    return out;
  }
  gFound() {
    const q = CSX.fold(this.state.gq.trim()), all = this.gAll();
    if (!q) return all.filter((x) => x.g === 'Go to');
    const words = q.split(/\s+/).filter(Boolean), groups = {};
    all.forEach((x) => {
      if (!words.every((w) => CSX.fold(x.t + ' ' + x.find + ' ' + x.sub).includes(w))) return;
      const ft = CSX.fold(x.t), score = ft.startsWith(words[0]) ? 0 : ft.includes(words[0]) ? 1 : 2;
      (groups[x.g] = groups[x.g] || []).push({ ...x, score });
    });
    return Object.values(groups).flatMap((g) => g.sort((a, b) => a.score - b.score).slice(0, CSX.MAX));
  }
  gRun(x) {
    if (!x) return;
    this.setState({ gOn: false, gq: '', gAct: 0, q: '' });
    x.run();
    const el = document.activeElement; if (el && el.blur) el.blur();
  }
  renderVals() {
    const base = super.renderVals();
    const s = this.state, tx = (k) => this.tx(k), found = this.gFound();
    const act = Math.min(s.gAct, Math.max(0, found.length - 1)), q = s.gq.trim();
    const TONES = [['#EEEEF6', '#29275F'], ['#FDF1F1', '#CA2228'], ['#E9F3EE', '#0A5E3E'], ['#E6F1F7', '#0E5A8A'], ['#F3EEFB', '#6B3FB5'], ['#FBF1DA', '#8A5E00']];
    const mark = (t) => { const w = CSX.fold(q.split(/\s+/)[0] || ''), i = w ? CSX.fold(t).indexOf(w) : -1; return i < 0 ? [t, '', ''] : [t.slice(0, i), t.slice(i, i + w.length), t.slice(i + w.length)]; };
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
      gq: s.gq, gOn: s.gOn, gTop: s.gTop, gLeft: s.gLeft, gNone: !!q && !found.length,
      gNoneT: this.tf('Nothing found for “{q}”', { q }), gGroups: groups, gAct: s.gOn && found.length ? 'xgs-o' + act : '',
      onGq: (e) => this.setState({ gq: e.target.value, gOn: true, gAct: 0 }),
      onGFocus: (e) => { this.placeG(e.target); this.setState({ gOn: true }); },
      onGBlur: (e) => { const el = e.target; setTimeout(() => { if (document.activeElement !== el) this.setState({ gOn: false }); }, 120); },
      onGKey: keys, gKeep: (e) => e.preventDefault(),
    };
  }
}
