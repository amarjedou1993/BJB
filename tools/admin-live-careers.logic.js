// ---- Careers: the roles on the Careers page and the people who applied (tools/admin-live-careers.py)
const KRX = {
  LANGS: [['en', 'English'], ['fr', 'Français'], ['ar', 'العربية']],
  TEAMS: [['engineering', 'Engineering'], ['design', 'Design'], ['ai', 'AI'], ['product', 'Product'], ['sales', 'Sales']],
  KINDS: [['full', 'Full time'], ['intern', 'Internship'], ['freelance', 'Freelance']],
  PLACES: [['onsite', 'In Nouakchott'], ['hybrid', 'Hybrid, Nouakchott'], ['remote', 'Remote']],
  // stage: [label, pill background, pill text]
  STAGES: [
    ['new', 'New', '#EEEEF6', '#29275F'], ['shortlisted', 'Shortlisted', '#E6F1F7', '#0E5A8A'], ['interview', 'Interview', '#FBF1DA', '#8A5A00'],
    ['offer', 'Offer', '#F3E8FB', '#6B2FA0'], ['hired', 'Hired', '#E4F4EC', '#0A5E3E'], ['declined', 'Not retained', '#F1F1F4', '#5D5C75'],
  ],
  // role status: [label, colour]
  STATUS: { draft: ['Draft', '#8A8AA3'], open: ['Open', '#1FA971'], closed: ['Closed', '#B4462F'] },
  PH: {
    en: { title: 'Flutter developer', summary: 'One or two lines that make the right person want to read on.', tasks: 'Build new screens from our designs\nShip a build to clients every week', needs: '2 years or more with Flutter\nAn app in a store you can show us' },
    fr: { title: 'Développeur Flutter', summary: 'Une ou deux lignes qui donnent envie à la bonne personne de lire la suite.', tasks: 'Construire de nouveaux écrans à partir de nos maquettes\nLivrer une version aux clients chaque semaine', needs: '2 ans ou plus avec Flutter\nUne application en ligne à nous montrer' },
    ar: { title: 'مطوّر Flutter', summary: 'سطر أو سطران يجعلان الشخص المناسب يرغب في متابعة القراءة.', tasks: 'بناء شاشات جديدة من تصاميمنا\nتسليم نسخة للعملاء كل أسبوع', needs: 'سنتان أو أكثر مع Flutter\nتطبيق منشور يمكنك أن تُريَنا إياه' },
  },
  REPLY: {
    interview: ['Invite to an interview', 'Suggest two or three times, and say where or how you will meet.', 'Send the invitation'],
    declined: ['Not retained', 'They get a kind, clear answer in their language. Add a personal word if you like.', 'Send the answer'],
    message: ['Write to them', 'A plain message about their application. They can answer by email.', 'Send the message'],
  },
};

class CareersAdmin extends SentAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, krTab: 'apps', krStage: 'all', krRole: 'all', krSel: '', krJob: '', krLang: this.props.lang === 'ar' ? 'ar' : this.props.lang === 'en' ? 'en' : 'fr', krEd: {}, krSave: '', krArm: '', krNote: '', krRep: '', krRepT: '' };
  }
  krJobs() { return (this.d.jobs || []).slice().sort((a, b) => a.position - b.position); }
  krOf(x) {
    const e = this.state.krEd[x.id] || {};
    const tr = (k) => ({ ...x[k], ...(e[k] || {}) });
    return { ...x, ...e, title: tr('title'), summary: tr('summary'), tasks: tr('tasks'), needs: tr('needs') };
  }
  editKr(id, patch) {
    this.setState((s) => {
      const cur = s.krEd[id] || {}, next = { ...cur };
      for (const [k, v] of Object.entries(patch)) next[k] = v && typeof v === 'object' ? { ...(cur[k] || {}), ...v } : v;
      return { krEd: { ...s.krEd, [id]: next }, krSave: 'dirty' };
    });
    clearTimeout(this.timers.kr);
    this.timers.kr = setTimeout(() => this.saveKr(id), 700);
  }
  async saveKr(id) {
    const x = (this.d.jobs || []).find((y) => y.id === id);
    const e = this.state.krEd[id];
    if (!x || !e) return;
    const m = this.krOf(x);
    this.setState({ krSave: 'saving' });
    const sent = JSON.stringify(e);
    const r = await this.run('kr', () => this.act.saveJob({ id, kind: m.kind, place: m.place, team: m.team, title: m.title, summary: m.summary, tasks: m.tasks, needs: m.needs }));
    this.setState((s) => {
      if (!r) return { krSave: '' };
      const ed = { ...s.krEd };
      if (JSON.stringify(s.krEd[id]) === sent) delete ed[id];
      return { krEd: ed, krSave: 'saved' };
    });
  }
  async flushKr() { clearTimeout(this.timers.kr); const id = this.state.krJob || (this.krJobs()[0] || {}).id; if (id && this.state.krEd[id]) await this.saveKr(id); }

  renderVals() {
    const base = super.renderVals();
    const s = this.state, d = this.d, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const busy = (k) => s.busy === k, errOn = (k) => s.errK === k && !!s.err;
    const L = this.props.lang === 'ar' ? 'ar' : this.props.lang === 'en' ? 'en' : 'fr';
    const fb = (t, l) => { t = t || {}; l = l || L; return String(t[l] || t.fr || t.en || t.ar || '').trim(); };
    const lab = (list, k) => tx((list.find((x) => x[0] === k) || [k, k])[1]);
    const stg = (k) => KRX.STAGES.find((x) => x[0] === k) || KRX.STAGES[0];
    const when = (iso) => this.date(iso, { day: 'numeric', month: 'short' });
    const jobs = this.krJobs().map((x) => this.krOf(x));
    const jobById = Object.fromEntries(jobs.map((j) => [j.id, j]));
    const apps = d.apps || [];
    const roleOf = (a) => (a.jobId && jobById[a.jobId] ? fb(jobById[a.jobId].title) || tx('Untitled role') : tx('Open application'));

    // ---------------- applications
    const byRole = apps.filter((a) => s.krRole === 'all' || (s.krRole === 'open' ? !a.jobId : a.jobId === s.krRole));
    const rows = byRole.filter((a) => s.krStage === 'all' || a.stage === s.krStage);
    const cur = rows.find((a) => a.id === s.krSel) || rows[0] || null;
    const count = (k) => apps.filter((a) => a.stage === k).length;
    const kpis = [
      { k: tx('New'), v: String(count('new')), d: count('new') ? tx('Waiting for a first read') : tx('All read'), c: count('new') ? '#29275F' : '#0A7A4F' },
      { k: tx('In progress'), v: String(count('shortlisted') + count('interview')), d: tf('{s} shortlisted · {i} interviews', { s: count('shortlisted'), i: count('interview') }), c: '#6B736E' },
      { k: tx('Offers out'), v: String(count('offer')), d: tx('Waiting for their answer'), c: '#6B2FA0' },
      { k: tx('Hired'), v: String(count('hired')), d: (apps.length === 1 ? tx('1 application in all') : tf('{n} applications in all', { n: apps.length })), c: '#0A7A4F' },
    ];
    const age = (iso) => { const n = Math.max(0, Math.floor((new Date(d.now) - new Date(iso)) / 86400000)); return n === 0 ? tx('Today') : n === 1 ? tx('Yesterday') : tf('{n} days ago', { n }); };
    const kb = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');
    const LANGN = { fr: 'Writes in French', ar: 'Writes in Arabic', en: 'Writes in English' };
    const ap = cur ? (() => {
      const st = stg(cur.stage), idx = KRX.STAGES.findIndex((x) => x[0] === cur.stage);
      const rep = s.krRep && KRX.REPLY[s.krRep];
      return {
        id: cur.id, name: cur.name, ref: cur.ref, ini: cur.name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase(), decCls: cur.stage === 'declined' ? 'on' : '', role: roleOf(cur), at: tf('Applied {d}', { d: this.date(cur.at, { day: 'numeric', month: 'long', year: 'numeric' }) }),
        state: tx(st[1]), pb: st[2], pf: st[3], email: cur.email, mail: 'mailto:' + cur.email,
        hasPhone: !!cur.phone, phone: cur.phone ? '+222 ' + cur.phone.replace(/^\+?222/, '').replace(/(\d{2})(?=\d)/g, '$1 ').trim() : '', tel: 'tel:+222' + cur.phone.replace(/^\+?222/, ''),
        hasLink: !!cur.link, link: cur.link.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: /^https?:\/\//.test(cur.link) ? cur.link : 'https://' + cur.link,
        lang: tx(LANGN[cur.locale] || LANGN.fr), message: cur.message,
        hasCv: !!cur.cv, cvName: cur.cv ? cur.cv.name : '', cvSize: cur.cv ? '\u2066' + kb(cur.cv.size) + ' · PDF\u2069' : '', cvSrc: '/api/careers/cv/' + cur.id, cvDl: '/api/careers/cv/' + cur.id + '?dl=1',
        steps: KRX.STAGES.filter((x) => x[0] !== 'declined').map((x, i) => ({
          t: tx(x[1]), cls: (x[0] === cur.stage ? 'on ' : '') + (cur.stage !== 'declined' && i < idx ? 'done' : ''), on: x[0] === cur.stage,
          pick: () => x[0] !== cur.stage && this.run('krSt', () => this.act.setStage({ id: cur.id, stage: x[0] })),
        })),
        declined: cur.stage === 'declined', declineL: tx(cur.stage === 'declined' ? 'Not retained' : 'Mark as not retained'),
        decline: () => this.run('krSt', () => this.act.setStage({ id: cur.id, stage: cur.stage === 'declined' ? 'new' : 'declined' })),
        notes: (cur.notes || []).slice().reverse().map((n) => ({ by: n.by, at: this.date(n.at, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), t: n.t })),
        hasNotes: (cur.notes || []).length > 0,
        replies: (cur.replies || []).slice().reverse().map((r) => ({ t: tx({ received: 'Confirmation sent', interview: 'Interview invitation sent', declined: 'Answer sent: not retained', message: 'Message sent' }[r.kind] || 'Message sent'), by: r.by, at: this.date(r.at, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) })),
        repOpen: !!rep, repH: rep ? tx(rep[0]) : '', repD: rep ? tx(rep[1]) : '', repSend: rep ? tx(rep[2]) : '', repPh: tx(s.krRep === 'declined' ? 'A personal word (optional)' : 'Your message'),
        keep: tf('Kept until {d}, then deleted with the CV', { d: this.date(cur.keepUntil, { day: 'numeric', month: 'long', year: 'numeric' }) }),
        delL: tx(s.krArm === 'app:' + cur.id ? 'Click again to delete now' : 'Delete now'),
      };
    })() : null;

    // ---------------- roles
    const j0 = jobs.find((x) => x.id === s.krJob) || jobs[0] || null;
    const lk = s.krLang, ph = KRX.PH[lk];
    const pick = (t) => (t[lk] || '');
    const trP = (x, k) => { const f = [x.title, x.summary, x.tasks, x.needs]; const u = f.filter((t) => ['en', 'fr', 'ar'].some((l) => (t[l] || '').trim())); return u.length ? Math.round(u.filter((t) => (t[k] || '').trim()).length / u.length * 100) : 0; };
    const trC = (p) => (p === 100 ? '#1FA971' : p ? '#E0A526' : '#E5484D');
    const jidx = j0 ? jobs.indexOf(j0) : -1;
    const lines = (t) => String(t || '').split(/\r?\n/).map((y) => y.replace(/^\s*[-•*·]\s*/, '').trim()).filter(Boolean);
    const jid = j0 ? j0.id : '';
    const on = (k, wrap) => (e) => { if (!jid) return; const val = e.target.value; this.editKr(jid, wrap ? { [k]: { [lk]: val } } : { [k]: val }); };
    const setStatus = (status) => async () => { if (!jid) return; await this.flushKr(); this.run('krSs', () => this.act.setJobStatus({ id: jid, status })); };
    const jb = j0 ? {
      title: fb(j0.title) || tx('New role'), status: j0.status, statusL: tx(KRX.STATUS[j0.status][0]), statusC: KRX.STATUS[j0.status][1],
      sub: j0.status === 'open' ? tf(j0.apps === 1 ? 'On the Careers page since {d} · 1 application' : 'On the Careers page since {d} · {n} applications', { d: when(j0.openedAt), n: j0.apps }) : j0.status === 'closed' ? tf(j0.apps === 1 ? 'Closed {d} · 1 application' : 'Closed {d} · {n} applications', { d: when(j0.closedAt), n: j0.apps }) : tx('Only the team sees drafts'),
      first: jidx <= 0, last: jidx === jobs.length - 1,
      tt: pick(j0.title), sm: pick(j0.summary), tk: pick(j0.tasks), nd: pick(j0.needs), ph, dir: lk === 'ar' ? 'rtl' : 'ltr', langName: (KRX.LANGS.find((x) => x[0] === lk) || KRX.LANGS[0])[1],
      team: j0.team, kind: j0.kind, place: j0.place,
      pTitle: fb(j0.title, lk) || ph.title, pSum: fb(j0.summary, lk) || ph.summary, pTeam: lab(KRX.TEAMS, j0.team), pMeta: lab(KRX.KINDS, j0.kind) + ' · ' + lab(KRX.PLACES, j0.place),
      pTasks: (lines(fb(j0.tasks, lk)).length ? lines(fb(j0.tasks, lk)) : lines(ph.tasks)).map((t) => ({ t })), pNeeds: (lines(fb(j0.needs, lk)).length ? lines(fb(j0.needs, lk)) : lines(ph.needs)).map((t) => ({ t })),
      saveT: tx({ dirty: 'Unsaved changes', saving: 'Saving…', saved: 'Saved' }[s.krSave] || ''),
      note: tx(j0.status === 'open' ? 'This role is live on the Careers page. Changes show there as soon as they are saved.' : j0.status === 'closed' ? 'Closed roles leave the Careers page. Their applications stay here.' : 'Open the role to show it on the Careers page and add Careers to the footer.'),
      canDel: j0.status !== 'open', delL: tx(s.krArm === 'job:' + jid ? 'Click again to delete' : 'Delete role'),
      siteHref: '/' + L + '/careers#roles',
    } : null;

    const roleFilter = [['all', tx('All roles')], ...jobs.filter((j) => apps.some((a) => a.jobId === j.id) || j.status === 'open').map((j) => [j.id, fb(j.title) || tx('Untitled role')]), ['open', tx('Open applications')]];
    return {
      ...base,
      krTabs: [['apps', tf('Applications · {n}', { n: apps.length })], ['roles', tf('Roles · {n}', { n: jobs.length })]].map(([k, l]) => ({ t: l, on: s.krTab === k, cls: s.krTab === k ? 'on' : '', pick: async () => { await this.flushKr(); this.setState({ krTab: k, err: '', errK: '' }); } })),
      krApps: s.krTab === 'apps', krOne: ap ? '' : 'one', krRoles: s.krTab === 'roles',
      krNewRole: async () => { await this.flushKr(); const r = await this.run('krNew', () => this.act.newJob()); if (r && r.id) this.setState({ krTab: 'roles', krJob: r.id }); },
      busyKrNew: busy('krNew'),
      krSite: '/' + L + '/careers',
      krKpis: kpis,
      krStages: [['all', 'All'], ...KRX.STAGES.map((x) => [x[0], x[1]])].map(([k, l]) => ({ t: tx(l) + (k === 'all' ? '' : ' · ' + byRole.filter((a) => a.stage === k).length), on: s.krStage === k, cls: s.krStage === k ? 'on' : '', pick: () => this.setState({ krStage: k, krSel: '', krRep: '' }) })),
      krRoleOpts: roleFilter.map(([v, t]) => ({ v, t })), krRoleV: s.krRole, krOnRole: (e) => this.setState({ krRole: e.target.value, krSel: '', krRep: '' }),
      krH: (rows.length === 1 ? tx('1 application') : tf('{n} applications', { n: rows.length })),
      krRows: rows.map((a) => {
        const st = stg(a.stage);
        return { name: a.name, role: roleOf(a), at: age(a.at), state: tx(st[1]), pb: st[2], pf: st[3], ini: a.name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase(), on: !!cur && cur.id === a.id, cls: (cur && cur.id === a.id ? 'on ' : '') + (a.stage === 'new' ? 'new' : ''), pick: () => this.setState({ krSel: a.id, krRep: '', krNote: '' }) };
      }),
      krNone: !rows.length, krNoneH: tx(apps.length ? 'No application here' : 'No applications yet'),
      krNoneT: tx(apps.length ? 'Try another stage or role.' : 'When someone applies on the Careers page, they show up here and you get an email.'),
      krHas: !!ap, ap: ap || {},
      krNoteV: s.krNote, krOnNote: (e) => this.setState({ krNote: e.target.value }),
      krAddNote: async () => { if (!cur) return; const t = s.krNote.trim(); if (!t) { this.setState({ err: 'invalid', errK: 'krN', errF: 'note.text', errI: 'missing' }); return; } const r = await this.run('krN', () => this.act.noteApplication({ id: cur.id, text: t })); if (r) this.setState({ krNote: '' }); },
      busyKrN: busy('krN'), errKrN: errOn('krN'),
      krReps: Object.keys(KRX.REPLY).map((k) => ({ t: tx(KRX.REPLY[k][0]), on: s.krRep === k, cls: s.krRep === k ? 'on' : '', pick: () => this.setState({ krRep: s.krRep === k ? '' : k, krRepT: '', err: '', errK: '' }) })),
      krRepT: s.krRepT, krOnRep: (e) => this.setState({ krRepT: e.target.value }),
      krSendRep: async () => { if (!cur || !s.krRep) return; const r = await this.run('krR', () => this.act.replyApplicant({ id: cur.id, kind: s.krRep, text: s.krRepT.trim() })); if (r) this.setState({ krRep: '', krRepT: '' }); },
      krCancelRep: () => this.setState({ krRep: '', krRepT: '' }),
      busyKrR: busy('krR'), errKrR: errOn('krR'), errKrSt: errOn('krSt'), busyKrSt: busy('krSt'),
      krDelApp: () => { if (!cur) return; if (s.krArm !== 'app:' + cur.id) { this.setState({ krArm: 'app:' + cur.id }); return; } this.setState({ krArm: '' }); this.run('krSt', () => this.act.deleteApplication({ id: cur.id })); },

      krNoRoles: !jobs.length, krHasRoles: jobs.length > 0,
      krJobList: jobs.map((j) => ({ t: fb(j.title) || tx('New role'), st: tx(KRX.STATUS[j.status][0]), c: KRX.STATUS[j.status][1], n: (j.apps === 1 ? tx('1 application') : tf('{n} applications', { n: j.apps })), on: !!j0 && j0.id === j.id, cls: j0 && j0.id === j.id ? 'on' : '', pick: async () => { await this.flushKr(); this.setState({ krJob: j.id, err: '', errK: '' }); } })),
      jb: jb || {},
      krLangs: KRX.LANGS.map(([k, l]) => { const p = j0 ? trP(j0, k) : 0; return { label: l, dot: trC(p), on: lk === k, cls: lk === k ? 'on' : '', pick: () => this.setState({ krLang: k }) }; }),
      krTrans: KRX.LANGS.map(([k, l]) => { const p = j0 ? trP(j0, k) : 0; return { n: l + ' · ' + p + '%', w: p + '%', c: trC(p) }; }),
      krOn: { title: on('title', true), summary: on('summary', true), tasks: on('tasks', true), needs: on('needs', true), team: on('team'), kind: on('kind'), place: on('place') },
      krTeamOpts: KRX.TEAMS.map(([v, t]) => ({ v, t: tx(t) })), krKindOpts: KRX.KINDS.map(([v, t]) => ({ v, t: tx(t) })), krPlaceOpts: [['onsite', 'In Nouakchott'], ['hybrid', 'Hybrid'], ['remote', 'Remote']].map(([v, t]) => ({ v, t: tx(t) })),
      krSt: ['draft', 'open', 'closed'].map((k) => ({ t: tx(KRX.STATUS[k][0]), on: !!j0 && j0.status === k, cls: j0 && j0.status === k ? 'on' : '', pick: j0 && j0.status !== k ? setStatus(k) : () => {} })),
      busyKrSs: busy('krSs'),
      krUp: async () => { if (!jid) return; await this.flushKr(); this.run('kr', () => this.act.moveJob({ id: jid, move: -1 })); },
      krDown: async () => { if (!jid) return; await this.flushKr(); this.run('kr', () => this.act.moveJob({ id: jid, move: 1 })); },
      krTranslate: async () => { if (!jid) return; await this.flushKr(); this.run('krTr', () => this.act.translateJob({ id: jid })); },
      busyKrTr: busy('krTr'),
      krDel: () => { if (!jid) return; if (s.krArm !== 'job:' + jid) { this.setState({ krArm: 'job:' + jid }); return; } this.setState({ krArm: '', krJob: '' }); this.run('kr', () => this.act.deleteJob({ id: jid })); },
      errKr: errOn('kr') || errOn('krSs') || errOn('krTr'),
    };
  }
}
