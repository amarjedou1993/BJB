// ---- client stories for the home page (tools/admin-live-stories.py)
const SYX = {
  LANGS: [['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']],
  PH: {
    en: { role: 'Operations lead, Fleetline', quote: 'What changed for them, in their own words.', stat: 'Late deliveries', mets: [['31%', 'fewer late deliveries'], ['2 weeks', 'ahead of plan'], ['4.8', 'driver app rating']] },
    fr: { role: 'Responsable des opérations, Fleetline', quote: 'Ce qui a changé pour eux, avec leurs mots.', stat: 'Livraisons en retard', mets: [['31 %', 'de retards en moins'], ['2 semaines', 'd’avance sur le plan'], ['4,8', 'note de l’appli chauffeur']] },
    ar: { role: 'مسؤولة العمليات، Fleetline', quote: 'ما الذي تغيّر لهم، بكلماتهم.', stat: 'توصيلات متأخرة', mets: [['31%', 'تأخيرات أقل'], ['أسبوعان', 'قبل الموعد'], ['4.8', 'تقييم تطبيق السائق']] },
  },
  ERR: { syNeed: 'Write the name, the company and what they say before you publish.', syFull: 'The home page shows up to six stories. Unpublish one first.', syVideo: 'Use an MP4 or WebM video up to 50 MB.' },
};
Object.assign(LX.ERR, SYX.ERR);

class StoriesAdmin extends ViewsAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, sySel: '', syLang: this.props.lang === 'ar' ? 'ar' : this.props.lang === 'en' ? 'en' : 'fr', syEd: {}, sySave: '', syDelArm: '', syUpl: '', syK: 0 };
  }
  syAll() { return (this.d.stories || []).slice().sort((a, b) => a.position - b.position); }
  syOf(x) {
    const e = this.state.syEd[x.id] || {};
    const tr = (k) => ({ ...x[k], ...(e[k] || {}) });
    const mets = [0, 1, 2].map((i) => { const m = x.metrics[i] || { v: { en: '', fr: '', ar: '' }, l: { en: '', fr: '', ar: '' } }; const em = (e.metrics && e.metrics[i]) || {}; return { v: { ...m.v, ...(em.v || {}) }, l: { ...m.l, ...(em.l || {}) } }; });
    return { ...x, ...e, role: tr('role'), quote: tr('quote'), statLabel: tr('statLabel'), statValue: tr('statValue'), metrics: mets };
  }
  editSy(id, patch, now) {
    this.setState((s) => {
      const cur = s.syEd[id] || {};
      const next = { ...cur };
      for (const [k, v] of Object.entries(patch)) {
        if (k === 'metrics') {
          const ms = (cur.metrics || [{}, {}, {}]).map((m) => ({ ...m }));
          v.forEach((m, i) => { if (!m) return; ms[i] = { v: { ...(ms[i].v || {}), ...(m.v || {}) }, l: { ...(ms[i].l || {}), ...(m.l || {}) } }; });
          next.metrics = ms;
        } else if (v && typeof v === 'object') next[k] = { ...(cur[k] || {}), ...v };
        else next[k] = v;
      }
      return { syEd: { ...s.syEd, [id]: next }, sySave: 'dirty' };
    });
    clearTimeout(this.timers.sy);
    this.timers.sy = setTimeout(() => this.saveSy(id), now ? 0 : 700);
  }
  async saveSy(id) {
    const x = (this.d.stories || []).find((y) => y.id === id);
    const e = this.state.syEd[id];
    if (!x || !e) return;
    const m = this.syOf(x);
    const body = { id, name: (m.name || '').trim(), company: (m.company || '').trim(), avatar: m.avatar, swatch: m.swatch, icon: m.icon, role: m.role, quote: m.quote, statLabel: m.statLabel, statValue: m.statValue, metrics: m.metrics, published: m.published };
    const quoteOk = ['en', 'fr', 'ar'].some((k) => (body.quote[k] || '').trim());
    const unpub = (err) => this.setState((s) => ({ err, errK: 'sy', sySave: '', syEd: { ...s.syEd, [id]: { ...s.syEd[id], published: false } } }));
    if (body.published && (!body.name || !body.company || !quoteOk)) { unpub('syNeed'); return; }
    if (body.published && !x.published && this.syAll().filter((y) => y.published).length >= ((this.d.storyLook && this.d.storyLook.max) || 6)) { unpub('syFull'); return; }
    this.setState({ sySave: 'saving' });
    const sent = JSON.stringify(e);
    const r = await this.run('sy', () => this.act.saveStory(body));
    this.setState((s) => {
      const now = s.syEd[id];
      if (!r) return { sySave: '', syEd: { ...s.syEd, [id]: { ...now, published: x.published } } };
      const ed = { ...s.syEd };
      if (JSON.stringify(now) === sent) delete ed[id];
      return { syEd: ed, sySave: 'saved' };
    });
  }
  async flushSy() { clearTimeout(this.timers.sy); const id = this.state.sySel || (this.syAll()[0] || {}).id; if (id && this.state.syEd[id]) await this.saveSy(id); }
  /** Reads the length of a video file in the browser, in seconds (0 when it cannot). */
  videoSecs(file) {
    return new Promise((res) => {
      try {
        const v = document.createElement('video'), url = URL.createObjectURL(file);
        const done = (n) => { URL.revokeObjectURL(url); res(n); };
        v.preload = 'metadata'; v.onloadedmetadata = () => done(isFinite(v.duration) ? Math.round(v.duration) : 0); v.onerror = () => done(0);
        setTimeout(() => done(0), 8000); v.src = url;
      } catch (e) { res(0); }
    });
  }
  async uploadVideo(id, file) {
    const look = this.d.storyLook || { videoTypes: ['video/mp4', 'video/webm'], videoMax: 50 * 1024 * 1024 };
    if (!file) return;
    if (!look.videoTypes.includes(file.type) || file.size > look.videoMax) { this.setState({ err: 'syVideo', errK: 'sy' }); return; }
    this.setState({ syUpl: id, err: '', errK: '' });
    const secs = await this.videoSecs(file);
    const fd = new FormData(); fd.append('file', file); fd.append('secs', String(secs));
    try {
      const r = await fetch('/api/site/story/' + id + '/video', { method: 'POST', body: fd });
      if (!r.ok) throw new Error(r.status === 415 || r.status === 413 ? 'syVideo' : 'net');
      this.setState({ syUpl: '' });
      if (this.act.storyVideoAdded) await this.act.storyVideoAdded();
      if (this.act.refresh) this.act.refresh();
    } catch (e) {
      this.setState({ syUpl: '', err: LX.ERR[e && e.message] ? e.message : 'net', errK: 'sy' });
    }
  }
  secsL(n) { if (!n) return ''; const m = Math.floor(n / 60), s = n % 60; return m + ':' + String(s).padStart(2, '0'); }

  renderVals() {
    const base = super.renderVals();
    const s = this.state, d = this.d, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const busy = (k) => s.busy === k, errOn = (k) => s.errK === k && !!s.err;
    const look = d.storyLook || { swatches: [['Navy', '#29275F', '#29275F']], icons: [['target', 'Target', '']], max: 6 };
    const all = this.syAll().map((x) => this.syOf(x));
    const y0 = all.find((x) => x.id === s.sySel) || all[0] || null;
    const lk = s.syLang;
    const fields = (x) => [x.role, x.quote, x.statValue, x.statLabel, ...x.metrics.flatMap((m) => [m.v, m.l])];
    const used = (x) => { const f = fields(x); return f.map((t, i) => i).filter((i) => ['en', 'fr', 'ar'].some((k) => (f[i][k] || '').trim())); };
    const trP = (x, k) => { const u = used(x); if (!u.length) return 0; const f = fields(x); return Math.round(u.filter((i) => (f[i][k] || '').trim()).length / u.length * 100); };
    const trC = (p) => (p === 100 ? '#1FA971' : p ? '#E0A526' : '#E5484D');
    const pick = (t) => (t[lk] || '').trim();
    const fb = (t) => (t[lk] || t.en || t.fr || t.ar || '').trim();
    const ph = SYX.PH[lk];
    const nPub = all.filter((x) => x.published).length;
    const idx = y0 ? all.indexOf(y0) : -1;
    const id = y0 ? y0.id : '';
    const saveT = { dirty: 'Unsaved changes', saving: 'Saving…', saved: 'Saved' }[s.sySave] || '';
    const sw = y0 ? look.swatches[y0.swatch] || look.swatches[0] : look.swatches[0];
    const pub = !!(y0 && y0.published);
    const mets = y0 ? y0.metrics.map((m) => ({ v: fb(m.v), l: fb(m.l) })).filter((m) => m.v || m.l) : [];
    const icon = y0 ? (look.icons.find((i) => i[0] === y0.icon) || look.icons[0])[2] : '';
    const vid = y0 && y0.video;
    const up = !!y0 && s.syUpl === y0.id;
    const sy = y0 ? {
      title: y0.name || tx('New story'), slot: pub ? tf('On the home page, place {n} of {m}', { n: all.filter((x) => x.published).indexOf(y0) + 1, m: nPub }) : tf('{n} of {m} stories on the home page', { n: nPub, m: look.max }),
      first: idx <= 0, last: idx === all.length - 1,
      pub, pubLabel: tx(pub ? 'Published' : 'Draft'), swbg: pub ? '#29275F' : '#D3D5DE', swx: pub ? '16px' : '0px',
      name: y0.name, company: y0.company, role: pick(y0.role), quote: pick(y0.quote), statV: pick(y0.statValue), statL: pick(y0.statLabel),
      ph, langName: (SYX.LANGS.find((x) => x[0] === lk) || SYX.LANGS[0])[1], dir: lk === 'ar' ? 'rtl' : 'ltr',
      bg: sw[1], dot: sw[2], av: AV(y0.avatar), icon,
      coShow: y0.company || tx('Company'), nameShow: y0.name || tx('Name'), roleShow: fb(y0.role) || ph.role,
      quoteShow: fb(y0.quote) || ph.quote, qCls: fb(y0.quote) ? '' : 'ph',
      hasStat: !!(fb(y0.statValue) || fb(y0.statLabel)), statVShow: fb(y0.statValue), statLShow: fb(y0.statLabel),
      hasMets: mets.length > 0, metsShow: mets, metCols: 'repeat(' + Math.max(1, mets.length) + ', minmax(0, 1fr))',
      hasVid: !!vid, vidT: vid ? (vid.name || tx('Video')) : tx('No video'),
      vidS: up ? tx('Uploading…') : vid ? (vid.secs ? tf('{t} · plays when a visitor presses play', { t: this.secsL(vid.secs) }) : tx('Plays when a visitor presses play')) : tx('MP4 or WebM, up to 50 MB. Without one, the play button is hidden.'),
      upL: tx(up ? 'Uploading…' : vid ? 'Replace' : 'Upload a video'), upBusy: up, rmL: tx(s.syDelArm === 'vid:' + id ? 'Click again to remove' : 'Remove'),
      note: tx(pub ? 'This story is live on the home page. Changes show there as soon as they are saved.' : 'Drafts are only visible to the team.'),
      canDel: !pub, delL: tx(s.syDelArm === id ? 'Click again to delete' : 'Delete draft'), saveT: tx(saveT),
    } : { title: '', slot: '', first: true, last: true, pub: false, pubLabel: '', swbg: '#D3D5DE', swx: '0px', name: '', company: '', role: '', quote: '', statV: '', statL: '', ph: SYX.PH.en, langName: '', dir: 'ltr', bg: '#29275F', dot: '#29275F', av: AV(0), icon: '', coShow: '', nameShow: '', roleShow: '', quoteShow: '', qCls: '', hasStat: false, statVShow: '', statLShow: '', hasMets: false, metsShow: [], metCols: '1fr', hasVid: false, vidT: '', vidS: '', upL: '', upBusy: false, rmL: '', note: '', canDel: false, delL: '', saveT: '' };
    const on = (k, wrap) => (e) => { if (!id) return; const val = e.target.value; this.editSy(id, wrap ? { [k]: { [lk]: val } } : { [k]: val }); };
    const move = (dir) => async () => { if (!id) return; await this.flushSy(); await this.run('sy', () => this.act.moveStory({ id, move: dir })); };
    const AVN = ['Portrait 1', 'Portrait 2', 'Portrait 3', 'Portrait 4', 'Portrait 5', 'Portrait 6', 'Portrait 7', 'Portrait 8'];
    return {
      ...base,
      homeHref: '/' + this.L + '#stories',
      noSy: !all.length, hasSy: all.length > 0, busyNy: busy('ny'),
      newSy: async () => { await this.flushSy(); const r = await this.run('ny', () => this.act.newStory()); if (r && r.id) this.setState((s2) => ({ sySel: r.id, syK: s2.syK + 1, syLang: 'en', syDelArm: '' })); },
      syList: all.map((x) => { const sw2 = look.swatches[x.swatch] || look.swatches[0]; const tp = Math.round((trP(x, 'en') + trP(x, 'fr') + trP(x, 'ar')) / 3); return { name: x.name || tx('New story'), bg: sw2[1], av: AV(x.avatar), status: tf(x.published ? 'Published · {p}% translated' : 'Draft · {p}% translated', { p: tp }), sf: x.published ? '#5B635E' : '#8A5E00', on: !!y0 && y0.id === x.id, cls: y0 && y0.id === x.id ? 'on' : '', pick: async () => { await this.flushSy(); this.setState((s2) => ({ sySel: x.id, syK: s2.syK + 1, syDelArm: '', err: '', errK: '' })); } }; }),
      sy, syAnim: s.syK % 2 ? 'xa' : 'xb',
      syLangs: SYX.LANGS.map(([k, label]) => ({ label, on: lk === k, cls: lk === k ? 'on' : '', dot: y0 ? trC(trP(y0, k)) : '#E5484D', pick: () => this.setState((s2) => ({ syLang: k, syK: s2.syK + 1 })) })),
      syOn: { name: on('name'), company: on('company'), role: on('role', true), quote: on('quote', true), statV: on('statValue', true), statL: on('statLabel', true) },
      syMets: [0, 1, 2].map((i) => ({
        vL: tf('Result {n}', { n: i + 1 }), lL: tx('What it means'), v: y0 ? pick(y0.metrics[i].v) : '', l: y0 ? pick(y0.metrics[i].l) : '', phV: ph.mets[i][0], phL: ph.mets[i][1],
        onV: (e) => { if (!id) return; const val = e.target.value; const m = [null, null, null]; m[i] = { v: { [lk]: val } }; this.editSy(id, { metrics: m }); },
        onL: (e) => { if (!id) return; const val = e.target.value; const m = [null, null, null]; m[i] = { l: { [lk]: val } }; this.editSy(id, { metrics: m }); },
      })),
      syIcons: look.icons.map(([k, t, path]) => ({ t: tx(t), path, on: !!y0 && y0.icon === k, cls: y0 && y0.icon === k ? 'on' : '', pick: () => id && this.editSy(id, { icon: k }, true) })),
      syAvs: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: tx(AVN[i]), av: AV(i), on: !!y0 && y0.avatar === i, cls: y0 && y0.avatar === i ? 'on' : '', pick: () => id && this.editSy(id, { avatar: i }, true) })),
      sySw: look.swatches.map(([name, bg, acc], i) => ({ name: tx(name), c: bg, on: !!y0 && y0.swatch === i, ring: y0 && y0.swatch === i ? acc : '#FFFFFF', pick: () => id && this.editSy(id, { swatch: i }, true) })),
      syTrans: SYX.LANGS.map(([k, n]) => { const p = y0 ? trP(y0, k) : 0; return { n, w: Math.max(4, p) + '%', c: trC(p) }; }),
      syPub: () => id && this.editSy(id, { published: !pub }, true), busySyPb: busy('sy') && s.sySave === 'saving',
      syUp: move(-1), syDown: move(1),
      syFile: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (id && f) this.uploadVideo(id, f); },
      syRmVid: async () => { if (!id) return; if (s.syDelArm !== 'vid:' + id) { this.setState({ syDelArm: 'vid:' + id }); return; } const r = await this.run('sy', () => this.act.removeStoryVideo({ id })); if (r) this.setState({ syDelArm: '' }); },
      syTranslate: async () => { if (!id) return; await this.flushSy(); await this.run('sy', () => this.act.translateStory({ id })); }, busySyTr: busy('sy') && s.sySave !== 'saving',
      syDel: async () => { if (!id) return; if (s.syDelArm !== id) { this.setState({ syDelArm: id }); return; } clearTimeout(this.timers.sy); const r = await this.run('sy', () => this.act.deleteStory({ id })); if (r) this.setState({ sySel: '', syDelArm: '' }); },
      errSy: errOn('sy'),
    };
  }
}
