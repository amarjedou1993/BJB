#!/usr/bin/env python3
"""Builds design/v13/CareersLive.dc.html: the Careers page, drawn in the v13 style of the Contact
board (same navigation, header band and footer). It lists the open roles from the studio
(props.jobs), shows the chosen role in full, explains how hiring works, and has the apply form
(CV as a PDF) that posts to /api/careers/apply. With no open role, the page asks for a CV instead."""
import sys

src = open("design/v13/Contact.dc.html", encoding="utf-8").read()


def rep(old, new, count=1):
    global src
    if src.count(old) != count:
        sys.exit("not found %d times: %s" % (count, old[:90]))
    src = src.replace(old, new)


a = src.index("<!-- page header -->")
b = src.index("<!-- FOOTER -->")

INP = 'class="crin" style="height: 52px; border-radius: 14px; border: 1px solid #D3D7D1; padding: 0 16px; font-size: 16px; font-weight: 400; background: #FFFFFF; width: 100%"'
LBL = '<label class="crlb">'
FLAG = '<svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"></path></svg> '
CHECK = '<svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg>'


def err(key):
    return '<sc-if value="{{cr.%sBad}}"><span class="crerr" id="cr%s">%s{{cr.%sT}}</span></sc-if>' % (key, key, FLAG, key)


def field(key, label, inner, opt=False):
    lab = label + (' <small>(optional)</small>' if opt else '')
    return LBL + '<span>' + lab + '</span>' + inner + err(key) + '</label>'


BODY = '''<!-- page header -->
<section aria-label="Careers" class="crhero">
<div class="wrap" style="display: flex; flex-direction: column; gap: 22px">
<nav aria-label="Breadcrumb" class="mrow" style="gap: 8px; font-size: 14px; color: #5B635E"><a href="Main.dc.html" style="color: #5B635E">Home</a><span aria-hidden="true">/</span><span style="color: #0E1512">Careers</span></nav>
<span class="tag" style="align-self: flex-start; background: #E6F0EA; color: #0D5C3F">Careers at BJB</span>
<h1 class="d crh1">Build the software Mauritania uses next.</h1>
<p style="margin: 0; font-size: 19px; line-height: 1.55; color: #47504B; max-width: 700px">A small team in Nouakchott making apps, platforms and AI tools in Arabic, French and English. You work on real products, with real users, from your first week.</p>
<div class="crchips"><span class="crchip"><i class="crdot {{cr.dotCls}}"></i>{{cr.openT}}</span><span class="crchip"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.building}}"></path></svg>Nouakchott, hybrid or remote</span><span class="crchip"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.globe}}"></path></svg>Arabic, French, English</span></div>
<div class="mrow" style="gap: 12px; flex-wrap: wrap"><a class="btn bp" href="{{cr.heroHref}}" style="min-height: 52px">{{cr.heroCta}}<svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"></path></svg></a><a class="btn bo" href="#process" style="min-height: 52px">How hiring works</a></div>
</div>
</section>

<!-- roles -->
<section id="roles" aria-label="Open roles" class="crsec">
<div class="wrap" style="display: flex; flex-direction: column; gap: 28px">
<div class="crhead"><div style="display: flex; flex-direction: column; gap: 10px"><h2 class="d crh2">Open roles</h2><p class="crsub">{{cr.rolesSub}}</p></div>
<sc-if value="{{cr.showTeams}}" hint-placeholder-val="{{ false }}"><div class="seg crseg" role="group" aria-label="Team"><sc-for list="{{cr.teams}}" as="tm" hint-placeholder-count="3"><button type="button" class="{{tm.cls}}" aria-pressed="{{tm.on}}" onClick="{{tm.pick}}">{{tm.t}}</button></sc-for></div></sc-if></div>
<sc-if value="{{cr.hasJobs}}" hint-placeholder-val="{{ true }}"><div class="crgrid">
<div class="crlist" role="list"><sc-for list="{{cr.jobs}}" as="jb" hint-placeholder-count="2"><button type="button" role="listitem" class="crcard {{jb.cls}}" aria-pressed="{{jb.on}}" aria-controls="crrole" onClick="{{jb.pick}}"><span class="crcard-top"><span class="tag" style="background: #E6F0EA; color: #0D5C3F">{{jb.team}}</span><span class="crmeta">{{jb.meta}}</span></span><b class="d" dir="auto">{{jb.title}}</b><span class="crsum" dir="auto">{{jb.summary}}</span><span class="crmore">{{jb.moreT}}<svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></button></sc-for></div>
<article id="crrole" class="crrole" aria-live="polite"><div class="crrole-in" key="{{cr.cur.id}}">
<div class="mrow" style="gap: 8px; flex-wrap: wrap"><span class="tag" style="background: #E6F0EA; color: #0D5C3F">{{cr.cur.team}}</span><span class="tag" style="background: #F3F4F1; color: #47504B">{{cr.cur.kind}}</span><span class="tag" style="background: #F3F4F1; color: #47504B">{{cr.cur.place}}</span></div>
<h3 class="d crh3" dir="auto">{{cr.cur.title}}</h3>
<p class="crlead" dir="auto">{{cr.cur.summary}}</p>
<div class="crcols"><div class="crblock"><b>What you will do</b><ul><sc-for list="{{cr.cur.tasks}}" as="tk" hint-placeholder-count="3"><li dir="auto"><i>''' + CHECK + '''</i><span>{{tk.t}}</span></li></sc-for></ul></div>
<div class="crblock"><b>What we look for</b><ul><sc-for list="{{cr.cur.needs}}" as="nd" hint-placeholder-count="3"><li dir="auto"><i>''' + CHECK + '''</i><span>{{nd.t}}</span></li></sc-for></ul></div></div>
<div class="crrole-foot"><button type="button" class="btn bp" onClick="{{cr.applyCur}}" style="min-height: 52px">Apply for this role<svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button><span class="crmeta">{{cr.cur.since}}</span></div>
</div></article>
</div></sc-if>
<sc-if value="{{cr.noJobs}}" hint-placeholder-val="{{ false }}"><div class="crempty"><span class="crempty-ic"><svg class="i" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.brief}}"></path></svg></span><div style="display: flex; flex-direction: column; gap: 8px"><b class="d" style="font-size: 26px">No open roles right now</b><p class="crsub" style="margin: 0">We still read every CV. Send yours and we will write to you when a role fits.</p></div><a class="btn bp" href="#apply" style="min-height: 52px; flex: none">Send your CV</a></div></sc-if>
</div>
</section>

<!-- process -->
<section id="process" aria-label="How hiring works" class="crsec crsoft">
<div class="wrap" style="display: flex; flex-direction: column; gap: 34px">
<div class="crhead"><div style="display: flex; flex-direction: column; gap: 10px"><h2 class="d crh2">How hiring works</h2><p class="crsub">Four steps, about three weeks. We answer every application within 10 working days.</p></div></div>
<ol class="crsteps"><sc-for list="{{cr.steps}}" as="sp" hint-placeholder-count="4"><li><span class="crnum">{{sp.n}}</span><b>{{sp.t}}</b><span>{{sp.d}}</span><small>{{sp.time}}</small></li></sc-for></ol>
</div>
</section>

<!-- life -->
<section aria-label="Working at BJB" class="crsec">
<div class="wrap" style="display: flex; flex-direction: column; gap: 34px">
<div class="crhead"><div style="display: flex; flex-direction: column; gap: 10px"><h2 class="d crh2">Working at BJB</h2><p class="crsub">What you can count on from day one.</p></div></div>
<div class="crlife"><sc-for list="{{cr.life}}" as="lf" hint-placeholder-count="4"><div class="crval"><span class="crval-ic"><svg class="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="{{lf.ic}}"></path></svg></span><b>{{lf.t}}</b><span>{{lf.d}}</span></div></sc-for></div>
</div>
</section>

<!-- apply -->
<section id="apply" aria-label="Apply" class="crsec">
<div class="wrap crapply">
<div class="crapply-side"><h2 class="d crh2">{{cr.formH}}</h2><p class="crsub" style="margin: 0">{{cr.formSub}}</p>
<ul class="crfacts"><li>''' + CHECK + '''<span>A person reads every application in full</span></li><li>''' + CHECK + '''<span>An answer within 10 working days, whatever it is</span></li><li>''' + CHECK + '''<span>Write in Arabic, French or English</span></li><li><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.lock}}"></path></svg><span>Only the hiring team sees your CV. We delete it after 12 months. See our <a href="Privacy.dc.html#p5">privacy notice</a>.</span></li></ul></div>
<sc-if value="{{cr.sent}}"><div class="crok" role="status"><span class="crok-ic">''' + CHECK + '''</span><h3 class="d" style="margin: 0; font-size: 30px; line-height: 1.15">{{cr.thanks}}</h3><p style="margin: 0; color: #47504B; font-size: 15.5px; line-height: 1.6">{{cr.sentLine}}</p><span style="font-size: 13.5px; color: #5B635E">Your reference</span><b class="d" dir="ltr" style="font-size: 22px; letter-spacing: .04em; align-self: flex-start">{{cr.ref}}</b><button class="btn bo" type="button" onClick="{{cr.again}}" style="min-height: 50px; align-self: flex-start">Send another application</button></div></sc-if>
<sc-if value="{{cr.form}}"><form class="crform" noValidate onSubmit="{{cr.submit}}">
''' + field('jobId', 'Role', '<select value="{{cr.jobId}}" onChange="{{cr.onJob}}" aria-describedby="crjobId" ' + INP + '><sc-for list="{{cr.roleOpts}}" as="ro" hint-placeholder-count="2"><option value="{{ro.v}}">{{ro.t}}</option></sc-for></select>') + '''
<div class="crrow">''' + field('name', 'Full name', '<input value="{{cr.name}}" onChange="{{cr.onName}}" autocomplete="name" maxlength="120" dir="auto" aria-invalid="{{cr.nameBad}}" aria-describedby="crname" ' + INP + '>') + field('email', 'Email', '<input type="email" value="{{cr.email}}" onChange="{{cr.onEmail}}" autocomplete="email" maxlength="200" dir="ltr" placeholder="you@example.mr" aria-invalid="{{cr.emailBad}}" aria-describedby="cremail" ' + INP + '>') + '''</div>
<div class="crrow">''' + field('phone', 'Phone', '<input type="tel" value="{{cr.phone}}" onChange="{{cr.onPhone}}" autocomplete="tel" maxlength="30" dir="ltr" placeholder="22 00 00 00" aria-invalid="{{cr.phoneBad}}" aria-describedby="crphone" ' + INP + '>', True) + field('link', 'Portfolio, GitHub or LinkedIn', '<input type="url" value="{{cr.link}}" onChange="{{cr.onLink}}" maxlength="300" dir="ltr" placeholder="github.com/you" aria-invalid="{{cr.linkBad}}" aria-describedby="crlink" ' + INP + '>', True) + '''</div>
''' + field('message', 'Why BJB, and what you would bring', '<textarea rows="6" value="{{cr.message}}" onChange="{{cr.onMessage}}" maxlength="3000" dir="auto" aria-invalid="{{cr.messageBad}}" aria-describedby="crmessage" class="crin" style="border-radius: 14px; border: 1px solid #D3D7D1; padding: 14px 16px; font-size: 16px; font-weight: 400; background: #FFFFFF; resize: vertical; width: 100%; line-height: 1.55"></textarea><span class="crcount">{{cr.count}}</span>') + '''
<div class="crlb"><span>Your CV</span><label class="crdrop {{cr.dropCls}}" onDragOver="{{cr.onDragOver}}" onDragLeave="{{cr.onDragLeave}}" onDrop="{{cr.onDrop}}" aria-invalid="{{cr.cvBad}}"><input class="crfile" type="file" accept="application/pdf,.pdf" onChange="{{cr.onCv}}" aria-label="Your CV, PDF up to 5 MB" aria-describedby="crcv"><span class="crdrop-ic"><svg class="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="{{cr.cvIc}}"></path></svg></span><span class="crdrop-t"><b dir="auto">{{cr.cvT}}</b><small>{{cr.cvD}}</small></span><sc-if value="{{cr.hasCv}}" hint-placeholder-val="{{ false }}"><button type="button" class="crx" onClick="{{cr.clearCv}}" aria-label="Remove the CV"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg></button></sc-if></label>''' + err('cv') + '''</div>
<input class="crhp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" value="{{cr.hp}}" onChange="{{cr.onHp}}">
<sc-if value="{{cr.failed}}"><span class="crerr" role="alert">''' + FLAG + '''{{cr.failT}}</span></sc-if>
<button class="btn bp" type="submit" disabled="{{cr.busy}}" aria-busy="{{cr.busy}}" style="min-height: 56px; font-size: 16px">{{cr.sendT}}</button>
</form></sc-if>
</div>
</section>

'''

src = src[:a] + BODY + src[b:]

CSS = r'''.crhero{padding:72px 0 56px;background:linear-gradient(180deg,#FFFFFF 0%,#FCF8F0 100%)}
.crh1{margin:0;font-size:76px;line-height:1;max-width:980px;text-wrap:balance}
.crchips{display:flex;flex-wrap:wrap;gap:10px}
.crchip{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 14px;border-radius:999px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E8E4;font-size:14px;font-weight:600;color:#2B332F}
.crchip svg{color:#0D5C3F}
.crdot{width:9px;height:9px;border-radius:50%;background:#B9C0BB;flex:none}
.crdot.on{background:#1FA971;box-shadow:0 0 0 0 rgba(31,169,113,.5);animation:crping 2s ease-out infinite}
@keyframes crping{0%{box-shadow:0 0 0 0 rgba(31,169,113,.45)}100%{box-shadow:0 0 0 10px rgba(31,169,113,0)}}
.crsec{padding:84px 0}
.crsoft{background:#F7F7F4}
.crhead{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap}
.crh2{margin:0;font-size:48px;line-height:1.05}
.crsub{margin:0;font-size:17px;line-height:1.6;color:#5B635E;max-width:620px}
.crseg button{min-height:38px;padding:0 16px;font-size:14px}
.crgrid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px;align-items:start}
.crlist{display:flex;flex-direction:column;gap:12px}
.crlist>*{flex-shrink:0}
.crcard{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:22px 22px 20px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E8E4;cursor:pointer;transition:box-shadow .25s,transform .25s cubic-bezier(.2,.8,.2,1),background .25s;text-align:start}
.crcard:hover{box-shadow:0 0 0 1px #C9CEC8,0 14px 30px -18px rgba(14,21,18,.35);transform:translateY(-2px)}
.crcard:focus-visible{outline:3px solid #0D5C3F;outline-offset:3px}
.crcard.on{box-shadow:0 0 0 2px #0D5C3F,0 18px 36px -20px rgba(13,92,63,.5)}
.crcard-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.crcard b{font-size:22px;line-height:1.2;color:#0E1512;overflow-wrap:anywhere}
.crsum{font-size:15px;line-height:1.55;color:#5B635E}
.crmore{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:600;color:#0D5C3F}
.crcard.on .crmore svg,.crcard:hover .crmore svg{transform:translateX(3px)}
.crmore svg{transition:transform .25s}
[dir="rtl"] .crmore svg,[dir="rtl"] .crrole-foot .btn svg{transform:scaleX(-1)}
[dir="rtl"] .crcard.on .crmore svg,[dir="rtl"] .crcard:hover .crmore svg{transform:scaleX(-1) translateX(3px)}
.crmeta{font-size:13px;color:#5B635E}
.crrole{position:sticky;top:96px;border-radius:28px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E8E4,0 30px 60px -40px rgba(14,21,18,.35);overflow:hidden}
.crrole::before{content:"";display:block;height:6px;background:linear-gradient(90deg,#0D5C3F,#1FA971 60%,#E0A526)}
.crrole-in{display:flex;flex-direction:column;gap:18px;padding:32px 34px 30px;animation:crin .45s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes crin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.crh3{margin:0;font-size:38px;line-height:1.08;overflow-wrap:anywhere}
.crlead{margin:0;font-size:17px;line-height:1.6;color:#2B332F}
.crcols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px}
.crblock{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:18px;background:#F7F7F4}
.crblock b{font-size:15px}
.crblock ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}
.crblock li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.5;color:#2B332F}
.crblock li i{flex:none;width:22px;height:22px;border-radius:50%;background:#E6F0EA;color:#0D5C3F;display:grid;place-items:center;margin-top:1px}
.crblock li i svg{width:13px;height:13px}
.crrole-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:6px}
.crempty{display:flex;align-items:center;gap:22px;padding:30px 32px;border-radius:26px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E8E4;flex-wrap:wrap}
.crempty>div{flex:1 1 320px}
.crempty-ic{width:64px;height:64px;border-radius:20px;background:#E6F0EA;color:#0D5C3F;display:grid;place-items:center;flex:none}
.crsteps{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;counter-reset:s}
.crsteps li{position:relative;display:flex;flex-direction:column;gap:8px;padding:26px 22px 22px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E8E4}
.crsteps li b{font-size:18px;color:#0E1512}
.crsteps li span{font-size:14.5px;line-height:1.55;color:#5B635E}
.crsteps li small{margin-top:auto;padding-top:6px;font-size:13px;font-weight:600;color:#0D5C3F}
.crnum{width:40px;height:40px;border-radius:50%;background:#0D5C3F;color:#FFFFFF !important;display:grid;place-items:center;font-weight:700;font-size:16px !important;margin-bottom:6px}
.crsteps li:not(:last-child)::after{content:"";position:absolute;top:46px;inset-inline-start:calc(100% - 4px);width:26px;height:2px;background:repeating-linear-gradient(90deg,#B9C0BB 0 6px,transparent 6px 10px);z-index:1}
.crlife{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.crval{display:flex;flex-direction:column;gap:10px;padding:24px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 1px #E6E8E4;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.crval:hover{transform:translateY(-3px);box-shadow:0 0 0 1px #C9CEC8,0 18px 34px -22px rgba(14,21,18,.4)}
.crval b{font-size:18px;color:#0E1512}
.crval span{font-size:14.5px;line-height:1.55;color:#5B635E}
.crval-ic{width:48px;height:48px;border-radius:14px;background:#E6F0EA;color:#0D5C3F !important;display:grid;place-items:center}
.crapply{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px;align-items:start}
.crapply-side{display:flex;flex-direction:column;gap:18px;position:sticky;top:96px}
.crfacts{margin:8px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px}
.crfacts li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.5;color:#2B332F}
.crfacts li svg{flex:none;color:#0D5C3F;margin-top:2px}
.crform{border-radius:28px;background:#F3F4F1;padding:34px;display:flex;flex-direction:column;gap:18px}
.crform>*{flex-shrink:0}
.crrow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.crlb{display:flex;flex-direction:column;gap:8px;font-size:14px;font-weight:600;color:#0E1512;position:relative;min-width:0}
.crlb small{font-weight:400;color:#5B635E}
.crin:focus{outline:none;border-color:#0D5C3F !important;box-shadow:0 0 0 3px rgba(13,92,63,.15)}
.crin[aria-invalid="true"]{border-color:#B3261E !important;box-shadow:0 0 0 1px #B3261E}
.crerr{color:#B3261E;font-size:13.5px;font-weight:600;display:flex;gap:6px;align-items:flex-start;line-height:1.4}
.crerr svg{flex:none;margin-top:1px}
.crcount{align-self:flex-end;font-size:12.5px;font-weight:500;color:#5B635E}
.crdrop{position:relative;display:flex;align-items:center;gap:14px;min-height:76px;padding:14px 16px;border-radius:16px;border:1.5px dashed #B9C0BB;background:#FFFFFF;cursor:pointer;transition:border-color .2s,background .2s}
.crdrop:hover,.crdrop.drag{border-color:#0D5C3F;background:#F5FAF7}
.crdrop.has{border-style:solid;border-color:#0D5C3F}
.crdrop[aria-invalid="true"]{border-color:#B3261E}
.crdrop:focus-within{box-shadow:0 0 0 3px rgba(13,92,63,.15)}
.crfile{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%}
.crdrop-ic{width:44px;height:44px;border-radius:12px;background:#E6F0EA;color:#0D5C3F;display:grid;place-items:center;flex:none}
.crdrop-t{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}
.crdrop-t b{font-size:15px;overflow-wrap:anywhere}
.crdrop-t small{font-size:13px;font-weight:400;color:#5B635E}
.crx{position:relative;z-index:1;width:36px;height:36px;border-radius:50%;border:none;background:#F3F4F1;color:#2B332F;display:grid;place-items:center;cursor:pointer;flex:none}
.crx:hover{background:#E6E8E4}
.crhp{position:absolute !important;left:-9999px;width:1px;height:1px;opacity:0}
.crok{border-radius:28px;background:#F3F4F1;padding:36px;display:flex;flex-direction:column;gap:14px;animation:crin .45s cubic-bezier(.2,.8,.2,1) backwards}
.crok-ic{width:56px;height:56px;border-radius:50%;background:#0D5C3F;color:#FFFFFF;display:grid;place-items:center}
.crok-ic svg{width:24px;height:24px}
@media (prefers-reduced-motion:reduce){.crrole-in,.crok,.crdot.on{animation:none}.crcard,.crval{transition:none}}
@media (max-width:1100px){.crsteps,.crlife{grid-template-columns:repeat(2,minmax(0,1fr))}.crsteps li::after{display:none}.crh1{font-size:60px}}
@media (max-width:900px){.crgrid,.crapply{grid-template-columns:minmax(0,1fr)}.crrole,.crapply-side{position:static}.crcols{grid-template-columns:minmax(0,1fr)}}
@media (max-width:640px){.crh1{font-size:42px}.crh2{font-size:34px}.crh3{font-size:30px}.crsec{padding:56px 0}.crhero{padding:48px 0 40px}.crsteps,.crlife,.crrow{grid-template-columns:minmax(0,1fr)}.crrole-in{padding:24px 20px}.crform{padding:22px}.crempty{padding:24px}}
'''
rep('</style>\n</helmet>', CSS + '</style>\n</helmet>')

LOGIC = r'''  crTeams() { return { design: 'Design', engineering: 'Engineering', ai: 'AI', product: 'Product', sales: 'Sales' }; }
  crErrors() {
    const f = this.state.crF, e = {};
    const ph = f.phone.trim().replace(/[\s.-]/g, ''), lk = f.link.trim();
    if (!f.name.trim()) e.name = 'Write your full name.';
    else if (f.name.trim().length < 2) e.name = 'Write your full name (2 letters or more).';
    if (!f.email.trim()) e.email = 'Write your email address: we answer every application by email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Check the email address, for example you@example.mr.';
    if (ph && !/^(?:\+?222)?\d{8}$/.test(ph)) e.phone = 'Check the phone number: 8 digits, for example 22 00 00 00.';
    if (lk && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(lk)) e.link = 'Check the link, for example github.com/you or linkedin.com/in/you.';
    const m = f.message.trim();
    if (!m) e.message = 'Tell us why BJB, and what you would bring.';
    else if (m.length < 20) e.message = 'Tell us a little more (20 characters or more).';
    if (!f.cv) e.cv = 'Add your CV as a PDF.';
    else if (this.state.crCvBad) e.cv = this.state.crCvBad;
    const sv = this.state.crSrv;
    if (sv && !e[sv.f]) {
      const M = {
        'cv:long': 'The CV is larger than 5 MB. Export a lighter PDF and add it again.', 'cv:format': 'The CV must be a PDF file.', cv: 'Add your CV as a PDF.',
        link: 'Check the link, for example github.com/you or linkedin.com/in/you.', phone: 'Check the phone number: 8 digits, for example 22 00 00 00.',
        email: 'Check the email address, for example you@example.mr.', name: 'Write your full name (2 letters or more).', message: 'Write between 20 and 3,000 characters.',
      };
      e[sv.f] = M[sv.f + ':' + sv.i] || M[sv.f] || 'Check this field.';
    }
    return e;
  }
  crPickCv(file) {
    if (!file) return;
    let bad = '';
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') bad = 'The CV must be a PDF file.';
    else if (file.size > 5 * 1024 * 1024) bad = 'The CV is larger than 5 MB. Export a lighter PDF and add it again.';
    else if (file.size === 0) bad = 'This file is empty. Choose your CV again.';
    this.setState({ crF: { ...this.state.crF, cv: file }, crCvBad: bad, crDrag: false, crSrv: this.state.crSrv && this.state.crSrv.f === 'cv' ? null : this.state.crSrv });
  }
  async crSend(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const s = this.state;
    if (s.crBusy) return;
    const e = this.crErrors.call({ state: { ...s, crSrv: null } });
    if (Object.keys(e).length) {
      this.setState({ crTried: true, crFail: '', crSrv: null });
      setTimeout(() => { const el = document.querySelector('#apply [aria-invalid="true"]'); const t = el && (el.matches('label') ? el.querySelector('input') : el); if (t && t.focus) t.focus(); }, 30);
      return;
    }
    this.setState({ crBusy: true, crFail: '', crSrv: null });
    const f = s.crF, fd = new FormData();
    fd.append('jobId', f.jobId); fd.append('name', f.name.trim()); fd.append('email', f.email.trim()); fd.append('phone', f.phone.trim());
    fd.append('link', f.link.trim()); fd.append('message', f.message.trim()); fd.append('locale', this.crLang()); fd.append('website', s.crHp); fd.append('cv', f.cv);
    try {
      const r = await fetch('/api/careers/apply', { method: 'POST', body: fd });
      const res = await r.json().catch(() => null);
      if (res && res.ok) { this.setState({ crBusy: false, crRef: res.ref, crTried: false }); setTimeout(() => { const el = document.getElementById('apply'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 40); }
      else if (res && res.error === 'invalid') { const fl = String(res.field || 'apply.message').replace(/^apply\./, ''); this.setState({ crBusy: false, crTried: true, crSrv: { f: fl, i: res.issue || '' } }); }
      else this.setState({ crBusy: false, crFail: 'net' });
    } catch (x) { this.setState({ crBusy: false, crFail: 'net' }); }
  }
  crLang() { const l = this.props.lang || this.state.lang; return ['fr', 'ar', 'en'].includes(l) ? l : 'fr'; }
  crVals() {
    const s = this.state, f = s.crF, e = s.crTried ? this.crErrors() : {};
    const l = this.crLang(), T = this.props.T || ((x) => x);
    const tr = (t) => { t = t || {}; return String(t[l] || t.fr || t.en || t.ar || '').trim(); };
    const lines = (x) => tr(x).split(/\r?\n/).map((y) => y.replace(/^\s*[-•*·]\s*/, '').trim()).filter(Boolean).map((t) => ({ t }));
    const TEAMS = this.crTeams(), KIND = { full: 'Full time', intern: 'Internship', freelance: 'Freelance' }, PLACE = { onsite: 'In Nouakchott', hybrid: 'Hybrid, Nouakchott', remote: 'Remote' };
    const all = Array.isArray(this.props.jobs) ? this.props.jobs : [];
    const teamsHere = [...new Set(all.map((j) => j.team))];
    const shown = all.filter((j) => s.crTeam === 'all' || j.team === s.crTeam);
    const cur = shown.find((j) => j.id === s.crSel) || shown[0] || null;
    const field = (k) => (ev) => this.setState({ crF: { ...this.state.crF, [k]: ev.target.value }, crSrv: this.state.crSrv && this.state.crSrv.f === k ? null : this.state.crSrv });
    const first = f.name.trim().split(/\s+/)[0] || '';
    const jobOf = (id) => all.find((j) => j.id === id);
    const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString(l === 'ar' ? 'ar' : l === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long' }); } catch (x) { return ''; } };
    const apply = (id) => () => { this.setState({ crF: { ...this.state.crF, jobId: id } }); setTimeout(() => { const el = document.getElementById('apply'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => { const n = document.querySelector('#apply input[autocomplete="name"]'); if (n && n.focus) n.focus({ preventScroll: true }); }, 600); }, 20); };
    const cv = f.cv, cvKb = cv ? Math.max(1, Math.round(cv.size / 1024)) : 0;
    const n = all.length;
    const sel = jobOf(f.jobId);
    return {
      hasJobs: n > 0, noJobs: n === 0, dotCls: n ? 'on' : '',
      openT: n === 0 ? T('No open roles right now') : n === 1 ? T('1 open role') : T('{n} open roles').replace('{n}', String(n)),
      heroCta: n ? T('See open roles') : T('Send your CV'), heroHref: n ? '#roles' : '#apply',
      rolesSub: n ? T('Pick a role to read it in full. Every role is open to women and men, from Mauritania and beyond.') : T('Every role is open to women and men, from Mauritania and beyond.'),
      showTeams: teamsHere.length > 1,
      teams: ['all', ...teamsHere].map((k) => ({ t: k === 'all' ? T('All') : T(TEAMS[k] || k), on: s.crTeam === k, cls: s.crTeam === k ? 'on' : '', pick: () => this.setState({ crTeam: k, crSel: '' }) })),
      jobs: shown.map((j) => ({
        id: j.id, title: tr(j.title), summary: tr(j.summary), team: T(TEAMS[j.team] || j.team),
        meta: T(KIND[j.kind] || j.kind) + ' · ' + T(PLACE[j.place] || j.place),
        on: !!cur && cur.id === j.id, cls: cur && cur.id === j.id ? 'on' : '', moreT: cur && cur.id === j.id ? T('Reading now') : T('Read the role'),
        pick: () => { this.setState({ crSel: j.id }); if (window.matchMedia && window.matchMedia('(max-width: 900px)').matches) setTimeout(() => { const el = document.getElementById('crrole'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); },
      })),
      cur: cur ? {
        id: cur.id, title: tr(cur.title), summary: tr(cur.summary), tasks: lines(cur.tasks), needs: lines(cur.needs),
        team: T(TEAMS[cur.team] || cur.team), kind: T(KIND[cur.kind] || cur.kind), place: T(PLACE[cur.place] || cur.place),
        since: cur.openedAt ? T('Open since {d}').replace('{d}', fmtDate(cur.openedAt)) : '',
      } : { id: '', title: '', summary: '', tasks: [], needs: [], team: '', kind: '', place: '', since: '' },
      applyCur: cur ? apply(cur.id) : () => {},
      steps: [
        ['Apply', 'Your CV, a link to your work if you have one, and a few lines about you.', '5 minutes'],
        ['A first call', 'A relaxed talk with the person you would work with, in the language you prefer.', '20 to 30 minutes'],
        ['A small practical task', 'Close to the real work, never a trick question. Paid when it takes more than two hours.', 'A few days to send it'],
        ['Meet the team, then our answer', 'Meet the people around you, ask everything, then get a written offer or a clear no.', 'Within a week'],
      ].map(([t, d, time], i) => ({ n: String(i + 1), t: T(t), d: T(d), time: T(time) })),
      life: [
        [this.icOf('users'), 'Small team, real ownership', 'You own features from the first sketch to the release, with a lead who has your back.'],
        [this.icOf('globe'), 'Arabic first, not an afterthought', 'We build for Mauritania: right to left, three languages, weak networks and real phones.'],
        [this.icOf('spark'), 'Learn every week', 'Weekly demos and code reviews, a budget for courses and time to try new tools, AI included.'],
        [this.icOf('shield'), 'Fair and clear', 'A written contract, salary paid on time, and hours that leave room for your life.'],
      ].map(([ic, t, d]) => ({ ic, t: T(t), d: T(d) })),
      formH: n ? T('Apply') : T('Send your CV'),
      formSub: sel ? T('You are applying for {r}. You can change the role in the form.').replace('{r}', tr(sel.title)) : n ? T('Pick a role, or send an open application if none fits yet.') : T('Tell us what you do best. When a role fits, you will hear from us first.'),
      roleOpts: [...all.map((j) => ({ v: j.id, t: tr(j.title) })), { v: '', t: T('Open application (no specific role)') }],
      form: !s.crRef, sent: !!s.crRef, ref: s.crRef,
      jobId: f.jobId, name: f.name, email: f.email, phone: f.phone, link: f.link, message: f.message, hp: s.crHp,
      onJob: field('jobId'), onName: field('name'), onEmail: field('email'), onPhone: field('phone'), onLink: field('link'), onMessage: field('message'),
      onHp: (ev) => this.setState({ crHp: ev.target.value }),
      count: T('{n} / 3,000').replace('{n}', String(f.message.length)),
      nameBad: !!e.name, nameT: e.name || '', emailBad: !!e.email, emailT: e.email || '', phoneBad: !!e.phone, phoneT: e.phone || '',
      linkBad: !!e.link, linkT: e.link || '', messageBad: !!e.message, messageT: e.message || '', cvBad: !!e.cv, cvT0: e.cv || '', jobIdBad: false, jobIdT: '',
      hasCv: !!cv, dropCls: (s.crDrag ? 'drag ' : '') + (cv && !s.crCvBad ? 'has' : ''),
      cvIc: cv && !s.crCvBad ? this.icOf('file') : this.icOf('upload'),
      cvT: cv ? cv.name : T('Add your CV'), cvD: cv ? (cvKb >= 1024 ? (cvKb / 1024).toFixed(1) + ' MB' : cvKb + ' KB') + ' · PDF' : T('Drop the PDF here or choose it. 5 MB at most.'),
      onCv: (ev) => { const fl = ev.target.files && ev.target.files[0]; this.crPickCv(fl); ev.target.value = ''; },
      clearCv: (ev) => { if (ev) { ev.preventDefault(); ev.stopPropagation(); } this.setState({ crF: { ...this.state.crF, cv: null }, crCvBad: '' }); },
      onDragOver: (ev) => { ev.preventDefault(); if (!this.state.crDrag) this.setState({ crDrag: true }); },
      onDragLeave: () => this.setState({ crDrag: false }),
      onDrop: (ev) => { ev.preventDefault(); const fl = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]; this.crPickCv(fl); },
      busy: s.crBusy, sendT: s.crBusy ? T('Sending…') : T('Send my application'),
      failed: !!s.crFail, failT: T('Your application was not sent. Check your connection and try again.'),
      submit: (ev) => this.crSend(ev),
      thanks: T('Thank you') + (first ? ', ' + first : '') + '. ' + T('Your application is with us.'),
      sentLine: T('We sent a confirmation to {e}. Someone on the team will read it in full and answer within 10 working days.').replace('{e}', f.email.trim()),
      again: () => this.setState({ crRef: '', crTried: false, crF: { ...this.state.crF, message: '', cv: null, jobId: (all[0] && all[0].id) || '' } }),
    };
  }
  icOf(k) { return IC[k]; }
'''

rep("constructor(p) { super(p); this.state = { lang: 'en',",
    "constructor(p) { super(p); this.state = { crF: { jobId: (Array.isArray(p.jobs) && p.jobs[0] && p.jobs[0].id) || '', name: '', email: '', phone: '', link: '', message: '', cv: null }, crTeam: 'all', crSel: '', crTried: false, crBusy: false, crFail: '', crSrv: null, crRef: '', crHp: '', crCvBad: '', crDrag: false, lang: 'en',")
rep("  renderVals() {\n    const s = this.state, set = (o) => () => this.setState(o);", LOGIC + "  renderVals() {\n    const s = this.state, set = (o) => () => this.setState(o);")
rep("      ic: IC, lang: s.lang, dir: tx.dir,", "      ic: IC, lang: s.lang, dir: tx.dir, cr: this.crVals(),")
# the cv error is named cvT0 in the values (cvT is the drop zone's title)
src = src.replace('<span class="crerr" id="crcv">' + FLAG + '{{cr.cvT}}</span>', '<span class="crerr" id="crcv">' + FLAG + '{{cr.cvT0}}</span>')
open("design/v13/CareersLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
