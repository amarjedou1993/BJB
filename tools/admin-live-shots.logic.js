// ---- product screens of a showcase (tools/admin-live-shots.py): upload real screens, choose the
// browser or phone frame, reorder, remove. The site shows them in animated device frames.
const SHX = { ERR: { shType: 'Use PNG, JPG or WebP images up to 10 MB.', shFull: 'A showcase holds up to eight screens. Remove one first.' } };
Object.assign(LX.ERR, SHX.ERR);

class ShotsAdmin extends StoriesAdmin {
  constructor(p) {
    super(p);
    this.state = { ...this.state, shUp: null, shArm: '' };
  }
  dims(file) {
    return new Promise((res) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => { res([im.naturalWidth, im.naturalHeight]); URL.revokeObjectURL(url); };
      im.onerror = () => { res([0, 0]); URL.revokeObjectURL(url); };
      im.src = url;
    });
  }
  async uploadShots(id, files, have) {
    const look = this.d.shotLook || { max: 8, types: ['image/png', 'image/jpeg', 'image/webp'], maxBytes: 10 * 1024 * 1024 };
    const list = Array.from(files || []);
    if (!list.length) return;
    if (list.some((f) => !look.types.includes(f.type) || f.size > look.maxBytes)) { this.setState({ err: 'shType', errK: 'sc' }); return; }
    if (have + list.length > look.max) { this.setState({ err: 'shFull', errK: 'sc' }); return; }
    this.setState({ err: '', errK: '' });
    try {
      for (let i = 0; i < list.length; i++) {
        this.setState({ shUp: { n: i + 1, of: list.length } });
        const [w, h] = await this.dims(list[i]);
        const fd = new FormData(); fd.append('file', list[i]); fd.append('w', String(w)); fd.append('h', String(h));
        const r = await fetch('/api/site/showcase/' + id + '/shot', { method: 'POST', body: fd });
        if (!r.ok) throw new Error(r.status === 415 || r.status === 413 ? 'shType' : r.status === 409 ? 'shFull' : 'net');
      }
      this.setState({ shUp: null });
      if (this.act.shotsAdded) await this.act.shotsAdded();
      if (this.act.refresh) this.act.refresh();
    } catch (e) {
      this.setState({ shUp: null, err: LX.ERR[e && e.message] ? e.message : 'net', errK: 'sc' });
      if (this.act.refresh) this.act.refresh();
    }
  }
  renderVals() {
    const base = super.renderVals();
    const s = this.state, tx = (x) => this.tx(x), tf = (x, o) => this.tf(x, o);
    const all = this.scAll(), cur = all.find((x) => x.id === s.scSel) || all[0] || null;
    const id = cur ? cur.id : '', shots = (cur && cur.shots) || [], max = (this.d.shotLook && this.d.shotLook.max) || 8;
    const edit = (o) => async () => { if (!id) return; await this.run('sc', () => this.act.editShot({ id, ...o })); };
    return {
      ...base,
      shots: shots.map((sh, n) => ({
        src: sh.src, alt: tf('Screen {n}', { n: n + 1 }), n: String(n + 1), isWeb: sh.kind === 'web', isPhone: sh.kind === 'phone',
        webCls: sh.kind === 'web' ? 'on' : '', phoneCls: sh.kind === 'phone' ? 'on' : '', shape: sh.kind === 'phone' ? 'ph' : 'wb',
        web: edit({ n, kind: 'web' }), phone: edit({ n, kind: 'phone' }),
        up: edit({ n, to: n - 1 }), down: edit({ n, to: n + 1 }), first: n === 0, last: n === shots.length - 1,
        rm: async () => { const k = id + ':' + n; if (s.shArm !== k) { this.setState({ shArm: k }); return; } this.setState({ shArm: '' }); await edit({ n, remove: true })(); },
        rmL: tx(s.shArm === id + ':' + n ? 'Click again to remove' : 'Remove'), rmOn: s.shArm === id + ':' + n, rmOff: s.shArm !== id + ':' + n,
        size: sh.w && sh.h ? sh.w + ' × ' + sh.h : '',
      })),
      hasShots: shots.length > 0, shCanAdd: !!id && shots.length < max && !s.shUp,
      shUping: !!s.shUp, shUpT: s.shUp ? tf('Uploading {n} of {m}…', { n: s.shUp.n, m: s.shUp.of }) : '',
      shCount: tf('{n} of {m}', { n: shots.length, m: max }),
      shNote: tx(shots.length ? 'The site shows these screens in a browser or phone frame: long screens scroll slowly, several screens follow one another. Until a showcase has screens, the card shows its drawing.' : 'No screens yet: the card shows its drawing. Add full-page captures of the product (about 1440 px wide for web, 390 px for phones).'),
      shFile: (e) => { const f = e.target.files; const list = f ? Array.from(f) : []; e.target.value = ''; if (id && list.length) this.uploadShots(id, list, shots.length); },
    };
  }
}
