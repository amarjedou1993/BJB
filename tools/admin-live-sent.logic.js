// ---- Sent: emails and WhatsApp messages and whether they arrived (tools/admin-live-sent.py)
const SNX = {
  // status: [label, pill background, pill text, step reached on the track: 0 queued, 1 sent, 2 delivered, 3 read, -1 failed]
  ST: {
    delivered: ['Delivered', '#E4F4EC', '#0A5E3E', 2], read: ['Was read', '#E6F1F7', '#0E5A8A', 3], sent: ['Sent', '#EEEEF6', '#29275F', 1],
    queued: ['Waiting to retry', '#FBF1DA', '#8A5A00', 0], failed: ['Not sent', '#FDECEC', '#B4462F', -1], bounced: ['Bounced', '#FDECEC', '#B4462F', -1],
    complained: ['Marked as spam', '#FDECEC', '#B4462F', -1], local: ['Kept on this computer', '#F1F1F4', '#5D5C75', 0],
  },
  KIND: {
    'auth.link': 'Sign-in link', 'space.ready': 'Space ready', 'thread.reply': 'Reply', 'thread.new': 'New message', 'request.reply': 'Answer to a request',
    'invoice.new': 'New invoice', 'invoice.reminder': 'Invoice reminder', 'payment.confirmed': 'Payment confirmed', 'payment.part': 'Part payment',
    'receipt.rejected': 'Receipt not accepted', 'receipt.note': 'About a receipt', 'review.ask': 'Review request', 'lead.reply': 'Reply to a lead',
    'apply.received': 'Application received', 'apply.interview': 'Interview invitation', 'apply.declined': 'Application not retained', 'apply.message': 'Message to an applicant',
  },
  // type filters: [key, label, kinds that start with one of these]
  TYPES: [
    ['invoices', 'Invoices', ['invoice.', 'payment.', 'receipt.']], ['signin', 'Sign-in links', ['auth.', 'space.']],
    ['team', 'Team alerts', ['team.']], ['careers', 'Applications', ['apply.']], ['clients', 'Client replies', ['thread.', 'request.', 'review.', 'lead.']],
  ],
  // where "Open what it is about" goes, by type
  OPEN: { invoices: 'Open the invoice', team: 'Open in the studio', careers: 'Open the application', clients: 'Open the conversation' },
  BAD: ['failed', 'bounced', 'complained'],
  I: {
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6', wa: 'M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6zM9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-1.9-.9-.8.8a4 4 0 0 1-2.6-2.6l.8-.8-.9-1.9z',
    copy: 'M9 9h10v10H9zM5 15V5h10', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', desk: 'M3 5h18v11H3zM8 20h8M12 16v4',
    phone: 'M7 3h10v18H7zM11 18h2', ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', x: 'M6 6l12 12M18 6 6 18', chev: 'M9 6l6 6-6 6',
  },
};

class SentAdmin extends CaseAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, snF: 'all', snT: '', snQ: '', snSel: '', snOpen: '', snDev: 'desk', snLocalOff: false, snCopied: '' };
  }
  snCopy(key, text) {
    try { navigator.clipboard.writeText(text); } catch (e) {}
    this.setState({ snCopied: key });
    clearTimeout(this.snCopyT);
    this.snCopyT = setTimeout(() => this.setState({ snCopied: '' }), 1600);
  }
  renderVals() {
    const base = super.renderVals();
    const s = this.state, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const all = this.d.sent || [], cfg = this.d.sending || { email: false, whatsapp: false }, st = this.d.sentStats || { days: [], status: [] };
    const bad = (m) => SNX.BAD.includes(m.status);
    const typeOf = (m) => (m.kind.startsWith('team.') ? 'team' : (SNX.TYPES.find((t) => t[2].some((p) => m.kind.startsWith(p))) || [''])[0]);
    const kindL = (m) => tx(m.kind.startsWith('team.') ? 'Team alert' : SNX.KIND[m.kind] || (m.channel === 'whatsapp' ? 'WhatsApp' : 'Email'));
    const subj = (m) => m.subject || m.body.split('\n')[0].replace(/\*/g, '').slice(0, 90);
    const pill = (m) => SNX.ST[m.status] || SNX.ST.sent;
    const when = (iso) => (iso ? this.date(iso, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
    const hm = (iso) => (iso ? this.date(iso, { hour: '2-digit', minute: '2-digit' }) : '');
    const q = s.snQ.trim().toLowerCase();

    // ---- overview: 14 days of sends, the delivery funnel, problems
    const sum = (f) => st.status.filter(f).reduce((n, x) => n + x.n, 0);
    const total = sum(() => true), outN = sum((x) => x.status !== 'local' && x.status !== 'queued');
    const delivered = sum((x) => x.status === 'delivered' || x.status === 'read'), read = sum((x) => x.status === 'read');
    const problems = sum((x) => SNX.BAD.includes(x.status)), waiting = sum((x) => x.status === 'queued'), localN = sum((x) => x.status === 'local');
    const today = new Date(this.d.now || Date.now());
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(today); d.setUTCDate(d.getUTCDate() - 13 + i); return d.toISOString().slice(0, 10); });
    const per = days.map((d) => ({ d, e: st.days.filter((x) => x.d === d && x.channel === 'email').reduce((n, x) => n + x.n, 0), w: st.days.filter((x) => x.d === d && x.channel === 'whatsapp').reduce((n, x) => n + x.n, 0) }));
    const peak = Math.max(1, ...per.map((x) => x.e + x.w));
    const n14 = per.reduce((n, x) => n + x.e + x.w, 0);
    const bars = per.map((x, i) => ({
      e: (x.e / peak) * 100 + '%', w: (x.w / peak) * 100 + '%', n: x.e + x.w,
      tip: this.date(x.d + 'T12:00:00Z', { day: 'numeric', month: 'short' }) + ' · ' + tf('{e} emails · {w} WhatsApp', { e: x.e, w: x.w }),
      lab: i % 2 === 1 || i === 13 ? this.date(x.d + 'T12:00:00Z', { day: 'numeric' }) : '', cls: i === 13 ? 'today' : '',
    }));
    const pc = (n, of) => (of ? Math.round((n / of) * 100) + '%' : '—');
    const funnel = [
      { k: tx('Sent'), v: String(outN), p: outN ? '100%' : '0%', pl: outN ? '100%' : tx('No reports yet'), c: '#29275F' },
      { k: tx('Delivered'), v: String(delivered), p: outN ? (delivered / outN) * 100 + '%' : '0%', pl: pc(delivered, outN), c: '#1FA971' },
      { k: tx('Was read'), v: String(read), p: outN ? (read / outN) * 100 + '%' : '0%', pl: pc(read, outN), c: '#0E5A8A' },
    ];

    // ---- list: filters, search, grouped sends, days
    const typeCount = (k) => all.filter((m) => typeOf(m) === k).length;
    const F = { all: () => true, problems: (m) => bad(m) || m.status === 'queued', email: (m) => m.channel === 'email', whatsapp: (m) => m.channel === 'whatsapp' };
    const rows = all
      .filter(F[s.snF] || F.all)
      .filter((m) => !s.snT || typeOf(m) === s.snT)
      .filter((m) => !q || (subj(m) + ' ' + m.to + ' ' + kindL(m)).toLowerCase().includes(q));
    // the same message to several people within two minutes is one send
    const groups = [];
    for (const m of rows) {
      const g = groups.find((x) => x.kind === m.kind && x.subj === subj(m) && x.channel === m.channel && Math.abs(new Date(x.at) - new Date(m.at)) < 120000);
      if (g) g.items.push(m); else groups.push({ id: m.id, kind: m.kind, subj: subj(m), channel: m.channel, at: m.at, items: [m] });
    }
    const curId = s.snSel || (groups[0] && groups[0].id) || '';
    const cur = rows.find((m) => m.id === curId) || (groups[0] && groups[0].items[0]) || null;
    const dayKey = (iso) => iso.slice(0, 10);
    const todayK = today.toISOString().slice(0, 10), yest = new Date(today); yest.setUTCDate(yest.getUTCDate() - 1);
    const dayName = (k) => (k === todayK ? tx('Today') : k === yest.toISOString().slice(0, 10) ? tx('Yesterday') : this.date(k + 'T12:00:00Z', { weekday: 'long', day: 'numeric', month: 'long' }));
    const track = (m) => {
      const r = pill(m)[3];
      if (r < 0) return [0, 1, 2, 3].map((i) => ({ cls: i === 0 ? 'on' : i === 1 ? 'bad' : '' }));
      return [0, 1, 2, 3].map((i) => ({ cls: i <= r && m.status !== 'local' ? 'on' : m.status === 'local' && i === 0 ? 'hold' : '' }));
    };
    const rowOf = (m, g) => {
      const p = pill(m), wa = m.channel === 'whatsapp', many = g && g.items.length > 1;
      const open = many && s.snOpen === g.id;
      const anyBad = many ? g.items.some(bad) : bad(m);
      return {
        subject: subj(m), kind: kindL(m), at: hm(m.at), sub: many ? tf('{k} · {n} people', { k: kindL(m), n: g.items.length }) : m.to,
        to: many ? '' : m.to, many, open, openCls: open ? 'open' : '', openL: open ? tx('Hide the people') : tx('Show the people'),
        state: tx(many && anyBad ? 'Some failed' : p[0]), pb: many && anyBad ? '#FDECEC' : p[1], pf: many && anyBad ? '#B4462F' : p[2],
        track: track(m), trackL: tx('Queued, sent, delivered, read'),
        icon: wa ? SNX.I.wa : SNX.I.mail, chan: wa ? 'wa' : 'mail', chanL: wa ? 'WhatsApp' : tx('Email'),
        on: !!cur && (cur.id === m.id || (many && g.items.some((x) => x.id === cur.id))), cls: cur && (cur.id === m.id || (many && g.items.some((x) => x.id === cur.id))) ? 'on' : '',
        pick: () => this.setState({ snSel: m.id }),
        toggle: (e) => { e.stopPropagation(); this.setState({ snOpen: open ? '' : g.id, snSel: m.id }); },
        people: many ? g.items.map((x) => ({ to: x.to, state: tx(pill(x)[0]), pb: pill(x)[1], pf: pill(x)[2], cls: cur && cur.id === x.id ? 'on' : '', on: !!cur && cur.id === x.id, pick: () => this.setState({ snSel: x.id }) })) : [],
      };
    };
    const byDay = [];
    for (const g of groups) {
      const k = dayKey(g.at);
      let d = byDay.find((x) => x.k === k);
      if (!d) { d = { k, t: dayName(k), rows: [], n: 0 }; byDay.push(d); }
      d.rows.push(rowOf(g.items[0], g));
      d.n += g.items.length;
    }
    for (const d of byDay) d.nT = d.n === 1 ? tx('1 message') : tf('{n} messages', { n: d.n });

    // ---- detail
    const retryable = all.filter((m) => bad(m) || m.status === 'queued').filter((m) => m.status !== 'complained');
    const steps = (m) => {
      const r = pill(m)[3], out = [{ t: tx('Created'), at: when(m.at), cls: 'done' }];
      if (m.status === 'local') { out.push({ t: tx('Kept on this computer'), at: tx('No sending keys'), cls: 'hold' }); return out; }
      if (m.status === 'queued') { out.push({ t: tx('Waiting to retry'), at: m.nextTryAt ? tf('Try {n} of {max}, next one {t}', { n: m.attempts + 1, max: 6, t: when(m.nextTryAt) }) : tx('Waiting to be sent'), cls: 'hold' }); return out; }
      if (r < 0) {
        if (m.sentAt) out.push({ t: tx('Sent'), at: when(m.sentAt), cls: 'done' });
        out.push({ t: tx(pill(m)[0]), at: when(m.statusAt) || (m.attempts > 1 ? tf('After {n} tries', { n: m.attempts }) : ''), cls: 'bad' });
        return out;
      }
      out.push({ t: tx('Sent'), at: when(m.sentAt) || when(m.statusAt), cls: 'done' });
      out.push({ t: tx('Delivered'), at: r >= 2 ? (r === 2 ? when(m.statusAt) : tx('Confirmed')) : tx('Waiting for the report'), cls: r >= 2 ? 'done' : '' });
      out.push({ t: tx('Was read'), at: r >= 3 ? when(m.statusAt) : m.channel === 'email' ? tx('Email apps do not tell us') : tx('Not yet'), cls: r >= 3 ? 'done' : '' });
      return out;
    };
    const ty = cur ? typeOf(cur) : '';
    const link = cur && cur.link && SNX.OPEN[ty] ? cur.link : '';
    const internal = link && /\/admin(\?|$)/.test(link);
    const sn = cur ? {
      subject: subj(cur), to: cur.to, kind: kindL(cur), state: tx(pill(cur)[0]), pb: pill(cur)[1], pf: pill(cur)[2],
      chan: cur.channel === 'whatsapp' ? 'wa' : 'mail', chanL: cur.channel === 'whatsapp' ? 'WhatsApp' : tx('Email'), icon: cur.channel === 'whatsapp' ? SNX.I.wa : SNX.I.mail,
      lang: tx({ fr: 'In French', ar: 'In Arabic', en: 'In English' }[cur.locale] || 'In French'),
      steps: steps(cur), stepsL: tx('What happened'),
      hasErr: !!cur.error && bad(cur), err: cur.error || '', errL: tx('What the provider said'),
      canRetry: retryable.some((m) => m.id === cur.id), retryT: tx('Send again now'),
      hasLink: !!link, linkT: tx(SNX.OPEN[ty] || ''), linkHref: link ? (internal ? link.replace(/^https?:\/\/[^/]+/, '') : link) : '', linkTarget: internal ? '_self' : '_blank',
      copyTo: () => this.snCopy('to', cur.to), copyToL: s.snCopied === 'to' ? tx('Copied') : tx('Copy the address'), toCls: s.snCopied === 'to' ? 'ok' : '',
      hasId: !!cur.providerId, pid: cur.providerId, copyId: () => this.snCopy('id', cur.providerId), copyIdL: s.snCopied === 'id' ? tx('Copied') : tx('Copy the message id'), idCls: s.snCopied === 'id' ? 'ok' : '',
      idL: cur.channel === 'whatsapp' ? tx('WhatsApp id') : tx('Resend id'),
      isMail: cur.channel === 'email', isWa: cur.channel === 'whatsapp', src: '/api/outbox/' + cur.id + '/preview', body: cur.body,
      devs: [['desk', 'Desktop', SNX.I.desk], ['phone', 'Phone', SNX.I.phone]].map(([k, l, ic]) => ({ t: tx(l), ic, on: s.snDev === k, cls: s.snDev === k ? 'on' : '', pick: () => this.setState({ snDev: k }) })),
      frameCls: s.snDev === 'phone' ? 'phone' : 'desk', isDesk: s.snDev !== 'phone', isPhone: s.snDev === 'phone', waTime: hm(cur.at), waTick: pill(cur)[3] >= 3 ? 'read' : pill(cur)[3] >= 2 ? 'got' : '',
      aria: cur.channel === 'email' ? tx('The email as the person sees it') : tx('The WhatsApp message as the person sees it'),
    } : null;
    const local = (!cfg.email || !cfg.whatsapp) && !s.snLocalOff;
    return {
      ...base,
      snLocal: local, snLocalH: tx(!cfg.email && !cfg.whatsapp ? 'Nothing leaves this computer yet' : !cfg.email ? 'Emails stay on this computer' : 'WhatsApp messages stay on this computer'),
      snLocalT: tx('Add the sending keys to .env.local and restart. Until then messages are kept here and in /dev/outbox.'),
      snLocalOff: () => this.setState({ snLocalOff: true }),
      snBars: bars, sn14: n14 === 1 ? tx('1 message in 14 days') : tf('{n} messages in 14 days', { n: n14 }), snPeak: String(peak),
      snFunnel: funnel, snFunH: tx('Delivery, last 30 days'),
      snFunT: localN ? tf('{n} kept on this computer: reports start once the sending keys are set.', { n: localN }) : tf('{n} messages in all', { n: total }),
      snProb: problems + waiting, snProbCls: problems ? 'bad' : waiting ? 'wait' : 'ok',
      snProbH: problems ? (problems === 1 ? tx('1 problem') : tf('{n} problems', { n: problems })) : waiting ? tf('{n} waiting to retry', { n: waiting }) : tx('No problems'),
      snProbT: problems ? tx('A bounced address or a refused message. Check it, then send again.') : waiting ? tx('They are tried again automatically.') : tx('Every message went out or is on its way.'),
      snProbGo: () => this.setState({ snF: 'problems', snT: '', snQ: '', snSel: '' }), snProbGoT: tx('Show them'), snProbAny: problems + waiting > 0,
      snH: rows.length === 1 ? tx('1 message') : tf('{n} messages', { n: rows.length }),
      snFilters: [['all', 'All'], ['problems', 'Problems'], ['email', 'Email'], ['whatsapp', 'WhatsApp']].map(([k, l]) => ({ label: tx(l) + (k === 'problems' && problems + waiting ? ' · ' + (problems + waiting) : ''), on: s.snF === k, cls: s.snF === k ? 'on' : '', pick: () => this.setState({ snF: k, snSel: '' }) })),
      snTypes: SNX.TYPES.filter(([k]) => typeCount(k)).map(([k, l]) => ({ t: tx(l), n: String(typeCount(k)), on: s.snT === k, cls: s.snT === k ? 'on' : '', pick: () => this.setState({ snT: s.snT === k ? '' : k, snSel: '' }) })),
      snQ: s.snQ, snOnQ: (e) => this.setState({ snQ: e.target.value, snSel: '' }), snQPh: tx('Search a subject, an address or a type'), snHasQ: !!s.snQ, snClearQ: () => this.setState({ snQ: '', snSel: '' }), snClearQL: tx('Clear the search'),
      snDays: byDay, snNone: !rows.length, snHas: !!sn, sn: sn || {}, snI: SNX.I,
      snNoneH: tx(q ? 'Nothing matches' : s.snF === 'problems' ? 'No problems' : 'Nothing sent yet'),
      snNoneT: tx(q ? 'Try another word, or clear the search.' : s.snF === 'problems' ? 'Every message went out or is on its way.' : 'Sign-in links, invoices, replies and alerts show up here once the app sends them.'),
      snRetry: () => cur && this.run('sn', () => this.act.retrySend([cur.id])),
      snRetryAll: () => retryable.length && this.run('snAll', () => this.act.retrySend(retryable.map((m) => m.id))),
      snNoRetry: !retryable.length || s.busy === 'snAll', busySnAll: s.busy === 'snAll', busySn: s.busy === 'sn',
      snRetryAllT: retryable.length ? tf('Retry {n} messages', { n: retryable.length }) : tx('Nothing to retry'),
      errSn: (s.errK === 'sn' || s.errK === 'snAll') && !!s.err,
    };
  }
}
