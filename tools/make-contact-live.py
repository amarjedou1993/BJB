#!/usr/bin/env python3
"""Builds design/v13/ContactLive.dc.html: the v13 Contact board with its "Send a short message"
form wired up: real inputs, a message under each field that names what is wrong, a real
submit (props.submit, the server action) and a thank-you panel. The look stays as drawn."""
import sys
src = open("design/v13/Contact.dc.html", encoding="utf-8").read()

def rep(old, new, count=1):
    global src
    if src.count(old) != count:
        sys.exit("not found %d times: %s" % (count, old[:90]))
    src = src.replace(old, new)

# two sections were both named "Contact": the form section gets its own name
rep('<section id="contact" aria-label="Contact"', '<section id="contact" aria-label="Write to us"')

INP = 'style="height: 52px; border-radius: 14px; border: 1px solid #D3D7D1; padding: 0 16px; font-size: 16px; font-weight: 400; background: #FFFFFF"'
LBL = '<label style="display: flex; flex-direction: column; gap: 8px; font-size: 14px; font-weight: 600">'
FLAG = '<svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"></path></svg> '

def err(key, text):
    return '<sc-if value="{{ct.%sBad}}"><span class="cterr" id="ct%s">%s%s</span></sc-if>' % (key, key, FLAG, text)

rep('</style>\n</helmet>',
    '.cterr{color:#B3261E;font-size:13.5px;font-weight:600;display:flex;gap:6px;align-items:flex-start;line-height:1.4}\n'
    '.cterr svg{flex:none;margin-top:1px}\n'
    '.ctin[aria-invalid="true"]{border-color:#B3261E !important;box-shadow:0 0 0 1px #B3261E}\n'
    '.ctok{border-radius:28px;background:#F3F4F1;padding:36px;display:flex;flex-direction:column;gap:16px}\n'
    '</style>\n</helmet>')

rep('<form style="border-radius: 28px; background: #F3F4F1; padding: 36px; display: flex; flex-direction: column; gap: 18px">',
    '<sc-if value="{{ct.sent}}"><div class="ctok" role="status"><h2 class="d" style="margin: 0; font-size: 32px">{{ct.thanks}}</h2>'
    '<p style="margin: 0; color: #47504B; font-size: 15px; line-height: 1.55">{{ct.sentLine}}</p>'
    '<span style="font-size: 13.5px; color: #5B635E">Your reference</span><b class="d" dir="ltr" style="font-size: 22px; letter-spacing: .04em">{{ct.ref}}</b>'
    '<button class="btn bo" type="button" onClick="{{ct.again}}" style="min-height: 50px; align-self: flex-start">Send another message</button></div></sc-if>'
    '<sc-if value="{{ct.form}}"><form noValidate onSubmit="{{ct.submit}}" style="border-radius: 28px; background: #F3F4F1; padding: 36px; display: flex; flex-direction: column; gap: 18px">')
rep(LBL + 'Your name<input ' + INP + '></label>',
    LBL + 'Your name<input class="ctin" value="{{ct.name}}" onChange="{{ct.onName}}" autocomplete="name" maxlength="120" aria-invalid="{{ct.nameBad}}" aria-describedby="ctname" ' + INP + '>' + err('name', '{{ct.nameT}}') + '</label>')
rep(LBL + 'Phone or email<input ' + INP + '></label>',
    LBL + 'Phone or email<input class="ctin" value="{{ct.reach}}" onChange="{{ct.onReach}}" autocomplete="email" dir="ltr" maxlength="200" placeholder="+222 22 00 00 00 / you@example.mr" aria-invalid="{{ct.reachBad}}" aria-describedby="ctreach" ' + INP + '>' + err('reach', '{{ct.reachT}}') + '</label>')
rep('<select ' + INP + '><option>English</option><option>Français</option><option>العربية</option></select>',
    '<select value="{{ct.replyIn}}" onChange="{{ct.onReply}}" ' + INP + '><option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option></select>')
rep(LBL + 'Message<textarea rows="5" style="border-radius: 14px; border: 1px solid #D3D7D1; padding: 14px 16px; font-size: 16px; font-weight: 400; background: #FFFFFF; resize: vertical"></textarea></label>',
    LBL + 'Message<textarea class="ctin" rows="5" value="{{ct.message}}" onChange="{{ct.onMessage}}" maxlength="2000" aria-invalid="{{ct.messageBad}}" aria-describedby="ctmessage" style="border-radius: 14px; border: 1px solid #D3D7D1; padding: 14px 16px; font-size: 16px; font-weight: 400; background: #FFFFFF; resize: vertical"></textarea>' + err('message', '{{ct.messageT}}') + '</label>')
rep('<button class="btn bp" type="button" style="min-height: 54px">Send message</button>',
    '<sc-if value="{{ct.failed}}"><span class="cterr" role="alert">' + FLAG + '{{ct.failT}}</span></sc-if>'
    '<button class="btn bp" type="submit" disabled="{{ct.busy}}" aria-busy="{{ct.busy}}" style="min-height: 54px">{{ct.sendT}}</button>')
rep('See our <a href="Privacy.dc.html">privacy notice</a>.</span></form>',
    'See our <a href="Privacy.dc.html">privacy notice</a>.</span></form></sc-if>')

# state and values: added to the board's own Component
rep("constructor(p) { super(p); this.state = { lang: 'en',",
    "constructor(p) { super(p); this.state = { ctF: { name: '', reach: '', message: '', replyIn: ['fr', 'ar', 'en'].includes(p.lang) ? p.lang : 'fr' }, ctTried: false, ctBusy: false, ctFail: '', ctSrv: null, ctRef: '', lang: 'en',")
rep("  renderVals() {\n    const s = this.state, set = (o) => () => this.setState(o);",
    r"""  ctErrors() {
    const f = this.state.ctF, e = {}, r = f.reach.trim(), digits = r.replace(/[\s.-]/g, '');
    if (!f.name.trim()) e.name = 'Write your name, so we know who to answer.';
    else if (f.name.trim().length < 2) e.name = 'Write your full name (2 letters or more).';
    if (!r) e.reach = 'Write a phone number or an email address, so we can answer you.';
    else if (r.includes('@')) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r)) e.reach = 'Check the email address, for example you@example.mr.'; }
    else if (!/^(?:\+?222)?\d{8}$/.test(digits)) e.reach = 'Check the phone number: 8 digits, for example 22 00 00 00.';
    if (!f.message.trim()) e.message = 'Write your message.';
    else if (f.message.trim().length < 10) e.message = 'Tell us a little more (10 characters or more).';
    const sv = this.state.ctSrv;
    if (sv && !e[sv]) e[sv] = { name: 'Write your full name (2 letters or more).', reach: 'Check the phone number or email address.', message: 'Check your message: between 10 and 2,000 characters.', replyIn: 'Pick the language we should reply in.' }[sv] || '';
    return e;
  }
  async ctSend(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const s = this.state;
    if (s.ctBusy) return;
    this.setState({ ctSrv: null });
    const f = s.ctF;
    const e = this.ctErrors.call({ state: { ...s, ctSrv: null } });
    if (Object.keys(e).length) {
      this.setState({ ctTried: true, ctFail: '' });
      setTimeout(() => { const el = document.querySelector('.ctin[aria-invalid="true"]'); if (el && el.focus) el.focus(); }, 30);
      return;
    }
    this.setState({ ctBusy: true, ctFail: '' });
    try {
      const res = this.props.submit ? await this.props.submit({ name: f.name.trim(), reach: f.reach.trim(), replyIn: f.replyIn, message: f.message.trim() }) : null;
      if (res && res.ok) this.setState({ ctBusy: false, ctRef: res.ref, ctTried: false });
      else if (res && res.error === 'invalid') this.setState({ ctBusy: false, ctTried: true, ctSrv: res.field || 'message' });
      else this.setState({ ctBusy: false, ctFail: 'net' });
    } catch (x) { this.setState({ ctBusy: false, ctFail: 'net' }); }
  }
  ctVals() {
    const s = this.state, f = s.ctF, e = s.ctTried ? this.ctErrors() : {};
    const field = (k) => (ev) => this.setState({ ctF: { ...this.state.ctF, [k]: ev.target.value }, ctSrv: this.state.ctSrv === k ? null : this.state.ctSrv });
    const first = f.name.trim().split(/\s+/)[0] || '';
    const T = this.props.T || ((x) => x);
    const LANG = { fr: 'French', ar: 'Arabic', en: 'English' }[f.replyIn];
    return {
      form: !s.ctRef, sent: !!s.ctRef, ref: s.ctRef,
      name: f.name, reach: f.reach, message: f.message, replyIn: f.replyIn,
      onName: field('name'), onReach: field('reach'), onMessage: field('message'), onReply: field('replyIn'),
      nameBad: !!e.name, nameT: e.name || '', reachBad: !!e.reach, reachT: e.reach || '', messageBad: !!e.message, messageT: e.message || '',
      busy: s.ctBusy, sendT: s.ctBusy ? 'Sending…' : 'Send message',
      failed: !!s.ctFail, failT: 'Your message was not sent. Check your connection and try again.',
      submit: (ev) => this.ctSend(ev),
      thanks: T('Thank you') + (first ? ', ' + first : '') + '. ' + T('Your message is with us.'),
      sentLine: T('We reply within one working day, in ' + LANG + '.'),
      again: () => this.setState({ ctRef: '', ctTried: false, ctF: { ...this.state.ctF, message: '' } }),
    };
  }
  renderVals() {
    const s = this.state, set = (o) => () => this.setState(o);""")
rep("      ic: IC, lang: s.lang, dir: tx.dir,", "      ic: IC, lang: s.lang, dir: tx.dir, ct: this.ctVals(),")

open("design/v13/ContactLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
