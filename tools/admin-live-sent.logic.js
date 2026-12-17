// ---- Sent: emails and WhatsApp messages and whether they arrived (tools/admin-live-sent.py)
const SNX = {
  // status: [label, pill background, pill text]
  ST: {
    delivered: ['Delivered', '#E4F4EC', '#0A5E3E'], read: ['Read', '#E6F1F7', '#0E5A8A'], sent: ['Sent', '#EEEEF6', '#29275F'],
    queued: ['Waiting to retry', '#FBF1DA', '#8A5A00'], failed: ['Not sent', '#FDECEC', '#B4462F'], bounced: ['Bounced', '#FDECEC', '#B4462F'],
    complained: ['Marked as spam', '#FDECEC', '#B4462F'], local: ['Kept on this computer', '#F1F1F4', '#5D5C75'],
  },
  KIND: {
    'auth.link': 'Sign-in link', 'space.ready': 'Space ready', 'thread.reply': 'Reply', 'thread.new': 'New message', 'request.reply': 'Answer to a request',
    'invoice.new': 'New invoice', 'invoice.reminder': 'Invoice reminder', 'payment.confirmed': 'Payment confirmed', 'payment.part': 'Part payment',
    'receipt.rejected': 'Receipt not accepted', 'receipt.note': 'About a receipt', 'review.ask': 'Review request', 'lead.reply': 'Reply to a lead',
    'team.reply': 'Team alert', 'team.changes': 'Team alert', 'team.approved': 'Team alert', 'team.receipt': 'Team alert', 'team.request': 'Team alert',
    'team.review': 'Team alert', 'team.file': 'Team alert', 'team.brief': 'Team alert', 'team.contact': 'Team alert',
  },
  BAD: ['failed', 'bounced', 'complained'],
};

class SentAdmin extends CaseAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, snF: 'all', snSel: '' };
  }
  renderVals() {
    const base = super.renderVals();
    const s = this.state, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const all = this.d.sent || [], cfg = this.d.sending || { email: false, whatsapp: false };
    const bad = (m) => SNX.BAD.includes(m.status);
    const F = { all: () => true, problems: (m) => bad(m) || m.status === 'queued', email: (m) => m.channel === 'email', whatsapp: (m) => m.channel === 'whatsapp' };
    const rows = all.filter(F[s.snF] || F.all);
    const cur = rows.find((m) => m.id === s.snSel) || rows[0] || null;
    const pill = (m) => SNX.ST[m.status] || SNX.ST.sent;
    const when = (iso) => (iso ? this.date(iso, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
    const out = all.filter((m) => m.status !== 'local');
    const arrived = out.filter((m) => ['delivered', 'read'].includes(m.status)).length;
    const problems = all.filter(bad).length, waiting = all.filter((m) => m.status === 'queued').length;
    const retryable = all.filter((m) => bad(m) || m.status === 'queued').filter((m) => m.status !== 'complained');
    const kpis = [
      { k: tx('Sent in the last 30 days'), v: String(all.length), d: tf('{e} emails · {w} WhatsApp', { e: all.filter((m) => m.channel === 'email').length, w: all.filter((m) => m.channel === 'whatsapp').length }), c: '#6B736E' },
      { k: tx('Arrived'), v: out.length ? Math.round((arrived / out.length) * 100) + '%' : '—', d: tf('{n} confirmed by the provider', { n: arrived }), c: '#0A7A4F' },
      { k: tx('Waiting to retry'), v: String(waiting), d: tx('Tried again automatically'), c: '#8A5A00' },
      { k: tx('Problems'), v: String(problems), d: problems ? tx('Check the address, then retry') : tx('Nothing to fix'), c: problems ? '#B4462F' : '#0A7A4F' },
    ];
    const local = !cfg.email || !cfg.whatsapp;
    const step = (m) => {
      if (m.status === 'queued') return m.nextTryAt ? tf('Try {n} of {max}, next one {t}', { n: m.attempts + 1, max: 6, t: when(m.nextTryAt) }) : tx('Waiting to be sent');
      if (m.status === 'local') return tx('Not sent: this computer has no sending keys');
      if (m.attempts > 1) return tf('Sent after {n} tries', { n: m.attempts });
      return m.statusAt ? tf('Last update {t}', { t: when(m.statusAt) }) : '';
    };
    const sn = cur ? {
      subject: cur.subject || cur.body.split('\n')[0].replace(/\*/g, ''), to: cur.to, state: tx(pill(cur)[0]), pb: pill(cur)[1], pf: pill(cur)[2],
      toL: tx('To'), whenL: tx('Sent'), stepL: tx('Status'), when: when(cur.at), step: step(cur),
      hasErr: !!cur.error && cur.status !== 'sent' && cur.status !== 'delivered' && cur.status !== 'read', err: cur.error || '',
      canRetry: retryable.some((m) => m.id === cur.id), retryT: tx('Send again now'),
      isMail: cur.channel === 'email', isWa: cur.channel === 'whatsapp', src: '/api/outbox/' + cur.id + '/preview', body: cur.body,
      aria: cur.channel === 'email' ? tx('The email as the person sees it') : tx('The WhatsApp message as the person sees it'),
    } : null;
    return {
      ...base,
      snKpis: kpis,
      snLocal: local, snLocalH: tx(!cfg.email && !cfg.whatsapp ? 'Nothing leaves this computer yet' : !cfg.email ? 'Emails stay on this computer' : 'WhatsApp messages stay on this computer'),
      snLocalT: tx('Add the sending keys to .env.local (see .env.example) and restart the app. Until then every message is kept here and in /dev/outbox.'),
      snH: tf('{n} messages', { n: rows.length }),
      snFilters: [['all', 'All'], ['problems', 'Problems'], ['email', 'Email'], ['whatsapp', 'WhatsApp']].map(([k, l]) => ({ label: tx(l) + (k === 'problems' && problems + waiting ? ' · ' + (problems + waiting) : ''), on: s.snF === k, cls: s.snF === k ? 'on' : '', pick: () => this.setState({ snF: k, snSel: '' }) })),
      snRows: rows.map((m) => {
        const p = pill(m), wa = m.channel === 'whatsapp';
        return {
          subject: m.subject || m.body.split('\n')[0].replace(/\*/g, '').slice(0, 90), to: m.to, kind: tx(SNX.KIND[m.kind] || (wa ? 'WhatsApp' : 'Email')), at: when(m.at),
          state: tx(p[0]), pb: p[1], pf: p[2], icon: wa ? IC.msg : IC.send, bg: wa ? '#E4F4EC' : '#EEEEF6', fg: wa ? '#0A7A4F' : '#29275F',
          on: !!cur && cur.id === m.id, cls: cur && cur.id === m.id ? 'on' : '', pick: () => this.setState({ snSel: m.id }),
        };
      }),
      snNone: !rows.length, snHas: !!sn, sn: sn || {},
      snNoneH: tx(s.snF === 'problems' ? 'No problems' : 'Nothing sent yet'),
      snNoneT: tx(s.snF === 'problems' ? 'Every message went out or is on its way.' : 'Sign-in links, invoices, replies and alerts show up here once the app sends them.'),
      snRetry: () => cur && this.run('sn', () => this.act.retrySend([cur.id])),
      snRetryAll: () => retryable.length && this.run('snAll', () => this.act.retrySend(retryable.map((m) => m.id))),
      snNoRetry: !retryable.length || s.busy === 'snAll', busySnAll: s.busy === 'snAll', busySn: s.busy === 'sn',
      snRetryAllT: retryable.length ? tf('Retry {n} messages', { n: retryable.length }) : tx('Nothing to retry'),
      errSn: (s.errK === 'sn' || s.errK === 'snAll') && !!s.err,
    };
  }
}
