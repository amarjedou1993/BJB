// ---- showcases: the case study page of each project (tools/admin-live-case.py). Every text has
// its three languages and follows the language tabs of the editor; it saves like the rest of the showcase.
const CZX = {
  ERR: { slug: 'Use lowercase letters, numbers and dashes for the address.', slugTaken: 'Another showcase already uses this address.' },
  MAX: { built: 8, results: 4, phases: 8, stack: 12, team: 8, weeks: 52 },
  E: () => ({ en: '', fr: '', ar: '' }),
  PH: {
    en: { lede: 'One or two sentences under the title', launched: 'November 2026', alias: 'A Mauritanian ministry', built: 'Driver app for Android', timeline: '10 weeks, 4 milestones', team: '4 people, led by Moussa K.', langs: 'Arabic, French, English', pkg: 'Standard', rv: '−88%', rl: 'Fewer calls to the office', st: ['Every order started with a phone call.', 'We rode along before we drew a screen.', 'Orders now reach the closest driver on their own.'], sp: 'Two or three sentences', pn: 'Discovery', pd: 'Ride-alongs, scope', role: 'Product lead', cap: 'Dispatch board' },
    fr: { lede: 'Une ou deux phrases sous le titre', launched: 'novembre 2026', alias: 'Un ministère mauritanien', built: 'Application chauffeur Android', timeline: '10 semaines, 4 jalons', team: '4 personnes, menées par Moussa K.', langs: 'Arabe, français, anglais', pkg: 'Standard', rv: '−88 %', rl: 'Moins d’appels au bureau', st: ['Chaque commande commençait par un appel.', 'Nous avons roulé avec eux avant de dessiner.', 'Les commandes trouvent seules le chauffeur le plus proche.'], sp: 'Deux ou trois phrases', pn: 'Découverte', pd: 'Tournées, périmètre', role: 'Chef de produit', cap: 'Tableau de dispatch' },
    ar: { lede: 'جملة أو جملتان تحت العنوان', launched: 'نوفمبر 2026', alias: 'وزارة موريتانية', built: 'تطبيق السائق على أندرويد', timeline: '10 أسابيع، 4 مراحل', team: '4 أشخاص بقيادة موسى ك.', langs: 'العربية، الفرنسية، الإنجليزية', pkg: 'قياسية', rv: '−88%', rl: 'مكالمات أقل للمكتب', st: ['كان كل طلب يبدأ بمكالمة.', 'رافقناهم قبل أن نرسم أي شاشة.', 'تصل الطلبات الآن إلى أقرب سائق تلقائيًا.'], sp: 'جملتان أو ثلاث', pn: 'الاستكشاف', pd: 'جولات ميدانية، النطاق', role: 'قائد المنتج', cap: 'لوحة التوزيع' },
  },
};
Object.assign(LX.ERR, CZX.ERR);

class CaseAdmin extends ShotsAdmin {
  /** The study of a showcase as edited now. */
  czOf(x) { const e = this.state.scEd[x.id] || {}; return e.study || x.study; }
  editSt(id, fn) {
    const x = (this.d.showcases || []).find((y) => y.id === id);
    if (!x) return;
    const next = JSON.parse(JSON.stringify(this.czOf(x)));
    fn(next);
    this.editSc(id, { study: next });
  }
  renderVals() {
    const base = super.renderVals();
    const s = this.state, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const all = this.scAll(), cur0 = all.find((x) => x.id === s.scSel) || all[0] || null;
    if (!cur0) return { ...base, czOn: false };
    const id = cur0.id, lk = s.scLang, dir = lk === 'ar' ? 'rtl' : 'ltr', P = CZX.PH[lk] || CZX.PH.en;
    const st = this.czOf(cur0), ed = s.scEd[id] || {};
    const slug = ed.slug !== undefined ? ed.slug : cur0.slug;
    const ed1 = (fn) => this.editSt(id, fn);
    const tr = (get) => (e) => { const v = e.target.value; ed1((n) => { get(n)[lk] = v; }); };
    const num = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo; };
    const rm = (k, i) => () => ed1((n) => { n[k].splice(i, 1); });
    const mv = (k, i, d) => () => ed1((n) => { const j = i + d; if (j < 0 || j >= n[k].length) return; const [it] = n[k].splice(i, 1); n[k].splice(j, 0, it); });
    const W = st.weeks || 0;
    const AVL = (i) => AV(i);
    const reviews = (this.d.reviews || []).filter((r) => (r.status === 'published' || r.status === 'featured') && r.publicOk && (r.text || '').trim());
    const shots = cur0.shots || [];
    const slugErr = s.err === 'slug' || s.err === 'slugTaken';
    return {
      ...base,
      errSc: base.errSc && !slugErr, czErr: base.errSc && slugErr,
      czOn: true, czDir: dir, czLang: (VX.LANGS.find((x) => x[0] === lk) || VX.LANGS[0])[1],
      czSlug: slug, czHost: (typeof location !== 'undefined' ? location.host : 'bjb.mr') + '/' + lk + '/work/',
      onCzSlug: (e) => this.editSc(id, { slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-{2,}/g, '-').slice(0, 60) }),
      czHref: '/' + lk + '/work/' + (cur0.slug || ''), czPrevT: tx(cur0.published ? 'Open the page' : 'Preview the draft'),
      czPrevNote: tx(cur0.published ? 'The page is live. Changes show on the site within a few seconds.' : 'Only the team can open this page until the showcase is published.'),
      // introduction
      czLede: st.lede[lk] || '', onCzLede: tr((n) => n.lede), phLede: P.lede,
      czLaunch: st.launched[lk] || '', onCzLaunch: tr((n) => n.launched), phLaunch: P.launched,
      czAnon: !!st.anon, czAnonBg: st.anon ? '#29275F' : '#D3D5DE', czAnonX: st.anon ? '16px' : '0px',
      czAnonT: tx(st.anon ? 'The page and the card show the description below instead of the client’s name.' : 'The page and the card show the client’s name.'),
      togCzAnon: () => ed1((n) => { n.anon = !n.anon; }),
      czAlias: st.alias[lk] || '', onCzAlias: tr((n) => n.alias), phAlias: P.alias,
      // what we built
      czBuilt: st.built.map((b, i) => ({ v: b[lk] || '', on: tr((n) => n.built[i]), rm: rm('built', i), up: mv('built', i, -1), first: i === 0, label: tf('Line {n}', { n: i + 1 }) })),
      czCanBuilt: st.built.length < CZX.MAX.built, addCzBuilt: () => ed1((n) => { n.built.push(CZX.E()); }), phBuilt: P.built,
      // facts
      czFacts: [['timeline', 'Timeline'], ['team', 'Team'], ['langs', 'Languages'], ['pkg', 'Package']].map(([k, label]) => ({ k: tx(label), v: st.facts[k][lk] || '', on: tr((n) => n.facts[k]), ph: P[k] })),
      // results
      czRes: st.results.map((r, i) => ({ v: r.v[lk] || '', l: r.l[lk] || '', onV: tr((n) => n.results[i].v), onL: tr((n) => n.results[i].l), rm: rm('results', i), label: tf('Figure {n}', { n: i + 1 }) })),
      czCanRes: st.results.length < CZX.MAX.results, addCzRes: () => ed1((n) => { n.results.push({ v: CZX.E(), l: CZX.E() }); }), phRv: P.rv, phRl: P.rl,
      // story
      czStory: ['The challenge', 'Our approach', 'The result'].map((k, i) => ({
        k: tx(k), t: (st.story[i] && st.story[i].t[lk]) || '', p: (st.story[i] && st.story[i].p[lk]) || '', ph: P.st[i], php: P.sp,
        onT: (e) => { const v = e.target.value; ed1((n) => { while (n.story.length <= i) n.story.push({ t: CZX.E(), p: CZX.E() }); n.story[i].t[lk] = v; }); },
        onP: (e) => { const v = e.target.value; ed1((n) => { while (n.story.length <= i) n.story.push({ t: CZX.E(), p: CZX.E() }); n.story[i].p[lk] = v; }); },
      })),
      // weeks
      czWeeks: W ? String(W) : '', onCzWeeks: (e) => { const v = e.target.value; ed1((n) => { n.weeks = v === '' ? 0 : num(v, 1, CZX.MAX.weeks); n.phases.forEach((p) => { p.a = Math.min(p.a, Math.max(1, n.weeks)); p.b = Math.max(p.a, Math.min(p.b, Math.max(1, n.weeks))); }); }); },
      czPh: st.phases.map((p, i) => ({
        n: p.n[lk] || '', d: p.d[lk] || '', a: String(p.a), b: String(p.b), onN: tr((n) => n.phases[i].n), onD: tr((n) => n.phases[i].d),
        onA: (e) => { const v = e.target.value; ed1((n) => { n.phases[i].a = num(v, 1, Math.max(1, n.weeks)); n.phases[i].b = Math.max(n.phases[i].a, n.phases[i].b); }); },
        onB: (e) => { const v = e.target.value; ed1((n) => { n.phases[i].b = num(v, n.phases[i].a, Math.max(1, n.weeks)); }); },
        rm: rm('phases', i), label: tf('Phase {n}', { n: i + 1 }), bx: ((p.a - 1) / Math.max(1, W)) * 100 + '%', bw: ((p.b - p.a + 1) / Math.max(1, W)) * 100 + '%',
      })),
      czNoWeeks: !W, czHasPh: st.phases.length > 0, czCanPh: W > 0 && st.phases.length < CZX.MAX.phases,
      addCzPh: () => ed1((n) => { const last = n.phases[n.phases.length - 1]; const a = last ? Math.min(n.weeks, last.b + 1) : 1; n.phases.push({ n: CZX.E(), a, b: Math.min(n.weeks, a + 1), d: CZX.E() }); }),
      phPn: P.pn, phPd: P.pd, czWkMax: String(Math.max(1, W)),
      // built with
      czStack: st.stack.map((t, i) => ({ t, rm: rm('stack', i), label: tf('Remove {t}', { t }) })),
      czStackQ: s.czStackQ || '', onCzStackQ: (e) => this.setState({ czStackQ: e.target.value }),
      czStackKey: (e) => {
        if ((e.key === 'Enter' || e.key === ',') && (s.czStackQ || '').trim()) {
          e.preventDefault();
          const t = s.czStackQ.trim().replace(/,$/, '').slice(0, 40);
          this.setState({ czStackQ: '' });
          ed1((n) => { if (n.stack.length < CZX.MAX.stack && !n.stack.includes(t)) n.stack.push(t); });
        } else if (e.key === 'Backspace' && !s.czStackQ && st.stack.length) ed1((n) => { n.stack.pop(); });
      },
      czCanStack: st.stack.length < CZX.MAX.stack,
      // team
      czTeam: st.team.map((m, i) => ({
        n: m.n, r: m.r[lk] || '', w: m.w ? String(m.w) : '', av: AVL(m.av), lead: i === 0, leadT: tx('Led the project'),
        onN: (e) => { const v = e.target.value.slice(0, 60); ed1((n) => { n.team[i].n = v; }); },
        onR: tr((n) => n.team[i].r),
        onW: (e) => { const v = e.target.value; ed1((n) => { n.team[i].w = v === '' ? 0 : num(v, 0, CZX.MAX.weeks); }); },
        avNext: () => ed1((n) => { n.team[i].av = (n.team[i].av + 1) % 8; }), avL: tx('Change the portrait'),
        rm: rm('team', i), up: mv('team', i, -1), first: i === 0, label: tf('Person {n}', { n: i + 1 }),
      })),
      czCanTeam: st.team.length < CZX.MAX.team, addCzTeam: () => ed1((n) => { n.team.push({ n: '', r: CZX.E(), w: 0, av: n.team.length % 8 }); }), phRole: P.role,
      // review
      czRvOpts: [{ v: '', t: tx('No review') }].concat(reviews.map((r) => ({ v: r.id, t: [r.name, r.client].filter(Boolean).join(' · ') + ' · ' + '★'.repeat(r.stars) }))),
      czRv: st.reviewId || '', onCzRv: (e) => { const v = e.target.value; ed1((n) => { n.reviewId = v; }); },
      czRvNote: tx(reviews.length ? 'Approved client reviews that the client allowed on the site.' : 'No approved review yet. Approve one in Reviews to show it here.'),
      // captions
      czCaps: shots.map((sh, i) => ({ src: sh.src, ph: sh.kind === 'phone' ? 'ph' : 'wb', v: (st.caps[i] && st.caps[i][lk]) || '', n: String(i + 1), label: tf('Caption of screen {n}', { n: i + 1 }), on: (e) => { const v = e.target.value; ed1((n) => { while (n.caps.length <= i) n.caps.push(CZX.E()); n.caps[i][lk] = v; }); } })),
      czHasCaps: shots.length > 0, phCap: P.cap,
    };
  }
}
