// ---- shared by ClientLive and MobileClientLive: written by tools/make-client-live.py
const area = (vals, w, h, pad) => {
  vals = vals && vals.length > 1 ? vals : [0, 0];
  const max = Math.max(1, ...vals) * 1.1, step = w / (vals.length - 1);
  const pts = vals.map((v, i) => [i * step, h - pad - (v / max) * (h - pad * 2)]);
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2; d += ` C${cx} ${y0.toFixed(1)} ${cx} ${y1.toFixed(1)} ${x1} ${y1.toFixed(1)}`; }
  const last = pts[pts.length - 1];
  return { line: d, fill: `${d} L${w} ${h} L0 ${h} Z`, lx: last[0], ly: last[1].toFixed(1) };
};
const MAX_UPLOAD = 50 * 1024 * 1024;
const noExt = (n) => String(n || '').replace(/\.[^.]+$/, '');
const EXT_LOOK = (ext, folder) => {
  const e = String(ext || '').toUpperCase();
  if (['FIG', 'SKETCH', 'XD', 'AI', 'PSD'].includes(e)) return ['pentool', '#F1ECFB', '#6B3FA0'];
  if (['MP4', 'MOV', 'WEBM', 'M4V'].includes(e)) return ['play', '#0E1512', '#FFFFFF'];
  if (['MP3', 'M4A', 'OGG', 'WAV'].includes(e)) return ['mic', '#0E1512', '#FFFFFF'];
  if (['APK', 'IPA', 'APP'].includes(e)) return ['code', '#E6F0EA', '#0D5C3F'];
  if (e === 'LINK') return ['link', '#E6F0EA', '#0D5C3F'];
  if (['YAML', 'YML', 'JSON', 'SQL', 'XML'].includes(e)) return ['db', '#E6F1F7', '#0E5A8A'];
  if (['PNG', 'JPG', 'JPEG', 'GIF', 'WEBP', 'AVIF', 'SVG', 'HEIC'].includes(e)) return ['image', '#E6F1F7', '#0E5A8A'];
  if (['ZIP', 'RAR', '7Z'].includes(e)) return ['folder', '#FBF1DA', '#C27A00'];
  if (['XLSX', 'XLS', 'CSV', 'NUMBERS'].includes(e)) return ['grid', '#E4F4EC', '#0D7A50'];
  if (folder === 'Contracts') return ['shield', '#F2F3EF', '#39423D'];
  if (['PDF', 'DOC', 'DOCX', 'TXT', 'RTF', 'PAGES'].includes(e)) return ['file', '#FDECEC', '#B4462F'];
  return ['file', '#F2F3EF', '#39423D'];
};
const PAY_METHODS = [['bankily', 'Bankily', 'Instant', 'B', '#1F6FD1'], ['masrvi', 'Masrvi', 'Instant', 'M', '#D0632F'], ['sedad', 'Sedad', 'Instant', 'S', '#0D7A50'], ['transfer', 'Bank transfer', '1 to 2 days', 'T', '#39423D']];
const PAY_HELP = {
  bankily: 'Send {a} MRU to BJB SUARL on Bankily, merchant code {code}, with {n} as the note. Then upload the confirmation screenshot.',
  masrvi: 'Send {a} MRU to BJB SUARL on Masrvi, number {num}, with {n} as the reference. Then upload the confirmation screenshot.',
  sedad: 'Pay with Sedad using the reference {n}, then upload the receipt.',
  transfer: 'Transfer {a} MRU to BJB SUARL, IBAN {iban}, with {n} as the reference. Upload the transfer slip once it is sent.',
};
const ERRS = {
  big: 'Files must be 50 MB or less.',
  empty: 'This file is empty. Pick another one.',
  stars: 'Pick a star rating from 1 to 5.',
  net: 'Something went wrong. Check your connection and try again.',
  desc: 'Describe what you need in a sentence or two (10 characters or more).',
  mic: 'The microphone is not available on this device.',
};

class LiveBase extends DCLogic {
  get d() { return this.props.data || { empty: true, me: { name: '', first: '', a: 0, sub: '' }, threads: [], invoices: [], files: [], team: [] }; }
  get act() { return this.props.act || {}; }
  tx(s) { const T = this.props.T; return T ? T(s) : s; }
  tf(s, o) { return String(this.tx(s)).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? o[k] : '')); }
  /** Runs one server call; `key` names the busy button and where an error shows. */
  async run(key, fn) {
    this.setState({ busy: key, err: '', errK: '', errF: '', errI: '' });
    try {
      const r = await fn();
      if (r && r.ok === false) { const e = new Error(r.error || 'net'); e.field = r.field; e.issue = r.issue; throw e; }
      this.setState({ busy: '' });
      return r || { ok: true };
    } catch (e) {
      const m = e && e.message;
      this.setState({ busy: '', err: ERRS[m] || CODE_ERR[m] ? m : 'net', errK: key, errF: (e && e.field) || '', errI: (e && e.issue) || '' });
      if ((m === 'state' || m === 'gone') && this.act.refresh) this.act.refresh();
      return null;
    }
  }
  async put(file, o) {
    if (file.size > MAX_UPLOAD) throw new Error('big');
    if (file.size === 0) throw new Error('empty');
    const r = await this.act.upload(file, o);
    if (!r || !r.id) throw new Error('net');
    return r;
  }
  errText() { const s = this.state, own = s.err !== 'invalid' && ERRS[s.err]; return this.tx(own || formErrText(s.err, s.errF, s.errI) || ERRS.net); }
  invStateL(i) { return !i ? null : this.state.paidL.includes(i.id) && (i.st === 'due' || i.st === 'rejected') ? 'checking' : i.st; }
  threadNeeds(t) {
    if (t.kind === 'approve') return t.needs && !this.state.okL.includes(t.id);
    if (t.kind === 'invoice') { const i = (this.d.invoices || []).find((x) => x.id === t.invoiceId); return ['due', 'rejected'].includes(this.invStateL(i)); }
    return false;
  }
  isRead(t) { return t.read || this.state.readL.includes(t.id); }
  markRead(id) {
    if (!id || this.state.readL.includes(id)) return;
    this.setState((s) => ({ readL: [...s.readL, id] }));
    const t = (this.d.threads || []).find((x) => x.id === id);
    if (t && !t.read && this.act.markRead) this.act.markRead(id);
  }
  async approveT(t) {
    if (!t) return;
    const r = await this.run('ap', () => this.act.approve(t.id));
    if (r) this.setState((s) => ({ okL: [...s.okL, t.id] }));
  }
  async replyT(t, text, changes) {
    const body = String(text || '').trim();
    if (!t || !body) return;
    const key = t.id;
    this.setState((s) => ({ rep: { ...s.rep, [key]: [...(s.rep[key] || []), body] }, draft: '', chg: false }));
    const r = await this.run('rp', () => this.act.reply({ threadId: t.id, body, changes: !!changes }));
    this.setState((s) => { const rep = { ...s.rep }; rep[key] = (rep[key] || []).filter((x) => x !== body); return r ? { rep } : { rep, draft: body }; });
  }
  async attachT(t, files) {
    if (!t || !files || !files.length) return;
    const list = Array.from(files);
    await this.run('rp', async () => {
      for (const f of list) {
        const up = await this.put(f, { projectId: this.d.P.id, folder: 'Requirements', threadId: t.id, silent: true });
        const r = await this.act.reply({ threadId: t.id, body: this.tf('Shared a file: {n}', { n: up.name }) });
        if (r && r.ok === false) throw new Error('net');
      }
      return { ok: true };
    });
  }
  async micT(t) {
    if (this.rec) { this.rec.stop(); return; }
    if (!t || typeof navigator === 'undefined' || !navigator.mediaDevices || typeof MediaRecorder === 'undefined') { this.setState({ err: 'mic', errK: 'rp' }); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { this.setState({ err: 'mic', errK: 'rp' }); return; }
    const chunks = [];
    const rec = new MediaRecorder(stream);
    this.rec = rec;
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      stream.getTracks().forEach((x) => x.stop());
      this.rec = null;
      this.setState({ recOn: false });
      const type = rec.mimeType || 'audio/webm';
      const ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
      const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
      const file = new File(chunks, `voice-note-${stamp}.${ext}`, { type });
      await this.attachT(t, [file]);
    };
    rec.start();
    this.setState({ recOn: true, err: '' });
  }
  async receipt(inv, method, files) {
    const f = files && files[0];
    if (!inv || !f) return;
    const r = await this.run('rc', async () => {
      const up = await this.put(f, { projectId: this.d.P.id, folder: 'Contracts', silent: true });
      return this.act.sendReceipt({ invoiceId: inv.id, method, fileId: up.id });
    });
    if (r) this.setState((s) => ({ paidL: [...s.paidL, inv.id] }));
  }
  async uploadFiles(files, folder) {
    const list = Array.from(files || []);
    if (!list.length) return;
    this.setState({ upl: { k: 'busy', n: list.length === 1 ? list[0].name : String(list.length) } });
    const r = await this.run('up', async () => {
      for (const f of list) await this.put(f, { projectId: this.d.P.id, folder: folder || 'Requirements' });
      return { ok: true };
    });
    this.setState({ upl: r ? { k: 'done', n: list.length === 1 ? list[0].name : String(list.length), many: list.length > 1 } : { k: 'fail', n: list[0].name }, fsel: 0, fk: this.state.fk + 1 });
    if (r && this.act.refresh) this.act.refresh();
  }
  async signOut() {
    try { if (this.props.authClient) await this.props.authClient.signOut(); } catch (e) {}
    window.location.assign('/' + (this.props.lang || 'fr') + '/sign-in');
  }
  baseState(p) {
    const d = (p && p.data) || {};
    const th = d.threads || [];
    const first = th.find((t) => t.needs) || th[0];
    const rv = d.fb && d.fb.review;
    const ASP = ['communication', 'design', 'on_time'];
    return {
      busy: '', err: '', errK: '', readL: [], okL: [], paidL: [], gone: [], flagL: {}, rep: {}, draft: '', chg: false, recOn: false,
      tid: first ? first.id : '', mk: 0, method: 'bankily', upl: null, fsel: 0, fk: 0,
      stars: rv ? rv.stars : 5, aspects: rv ? rv.aspects.map((a) => ASP.indexOf(a)).filter((i) => i >= 0) : [0, 1], review: rv ? rv.text : '', consent: rv ? rv.publicOk : true, fbDone: !!rv,
    };
  }
}
