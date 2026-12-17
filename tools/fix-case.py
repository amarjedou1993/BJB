#!/usr/bin/env python3
"""Puts the case study board (CaseStudy, and its phone board MobileCase) on real data: every
showcase gets its page at /work/{slug} (src/app/[locale]/work/[slug]/page.tsx), filled by
src/components/v13/site-patch.ts (patchCase) from the studio's case study editor.

- Title, lede, client line, facts, results, story, week grid, stack, team, review and related work
  come from the showcase; a part left empty hides its block.
- Real product screens play in a browser or phone frame (long captures scroll slowly), with
  thumbnails, arrows and a full-screen viewer (arrows, swipe, Escape). The mockup's drawn screens
  stay only on the sample (Fleetline) until real ones are uploaded.
Run by tools/build-boards.sh. To run it again, first: git checkout design/v13/CaseStudy.dc.html design/v13/MobileCase.dc.html
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "design" / "v13"


def patch(name, reps):
    p = ROOT / name
    s = p.read_text(encoding="utf-8")
    if "<!-- case study on real data -->" in s:
        return
    for old, new in reps:
        if isinstance(old, re.Pattern):
            if len(old.findall(s)) != 1:
                sys.exit(f"{name}: expected one match of {old.pattern[:70]}")
            s = old.sub(lambda m: new, s)
            continue
        if s.count(old) != 1:
            sys.exit(f"{name}: expected one '{old[:70]}', found {s.count(old)}")
        s = s.replace(old, new)
    s = s.replace("</body>", "<!-- case study on real data -->\n</body>", 1)
    p.write_text(s, encoding="utf-8")


IF = '<sc-if value="{{%s}}" hint-placeholder-val="{{ %s }}">'
STAR = '<svg width="16" height="16" viewBox="0 0 24 24" fill="#E0A526" aria-hidden="true"><path d="{{ic.star}}"></path></svg>'
XI = '<svg class="i" width="%d" height="%d" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.%s}}"></path></svg>'

CSS = """
/* case study on real data: product screens (tools/fix-case.py) */
.csv{display:flex;flex-direction:column;gap:12px;min-width:0}
.csstage{position:relative;height:600px;border-radius:28px;box-shadow:0 40px 80px -40px rgba(14,21,18,.35);overflow:hidden;transition:background .6s}
.csscr{position:absolute;inset:0;opacity:0;visibility:hidden;transform:translateY(14px) scale(.985);transition:opacity .55s ease,transform .7s cubic-bezier(.2,.8,.2,1),visibility 0s .55s}
.csscr.on{opacity:1;visibility:visible;transform:none;transition:opacity .55s ease,transform .7s cubic-bezier(.2,.8,.2,1),visibility 0s}
.csbr{position:absolute;left:40px;right:40px;top:40px;bottom:0;border-radius:16px 16px 0 0;background:#FFFFFF;box-shadow:0 30px 70px -30px rgba(14,21,18,.45);overflow:hidden;display:flex;flex-direction:column}
.csbar{flex:none;display:flex;align-items:center;gap:6px;height:38px;padding:0 16px;background:#F3F3F7;border-bottom:1px solid #E6E6EE}
.csbar i{width:10px;height:10px;border-radius:50%;background:#D5D4E1}
.csbar span{flex:1;max-width:360px;margin:0 auto;height:22px;border-radius:7px;background:#FFFFFF;font-size:12px;color:#6B6A85;display:grid;place-items:center;white-space:nowrap;overflow:hidden;padding:0 10px}
.csvp{position:relative;display:block;flex:1;min-height:0;width:100%;padding:0;border:0;background:#FFFFFF;overflow:hidden;container-type:size;cursor:zoom-in}
.csvp img{display:block;width:100%;height:auto}
.csscr.on .csvp img{animation:csscroll 16s cubic-bezier(.45,0,.25,1) infinite alternate}
@keyframes csscroll{0%,10%{transform:translateY(0)}90%,100%{transform:translateY(min(0px,calc(100cqh - 100%)))}}
.csph{position:absolute;top:36px;bottom:-60px;left:50%;width:300px;transform:translateX(-50%);border-radius:44px;background:#0E0D22;padding:11px;box-shadow:0 40px 80px -24px rgba(14,21,18,.6),inset 0 0 0 1.5px rgba(255,255,255,.14);box-sizing:border-box}
.csph .csvp{height:100%;border-radius:34px}
.csph::before{content:"";position:absolute;top:20px;left:50%;width:30%;height:20px;border-radius:99px;background:#0E0D22;transform:translateX(-50%);z-index:2}
.cslab{position:absolute;inset-inline-start:20px;bottom:18px;max-width:calc(100% - 200px);background:rgba(14,21,18,.75);color:#FFFFFF;min-height:28px;height:auto;padding:4px 12px;line-height:1.35}
.csnav{position:absolute;inset-inline-end:18px;bottom:14px;gap:8px}
.csnav .btn{width:40px;min-height:40px;padding:0;box-shadow:0 4px 14px rgba(14,21,18,.18)}
.csth{display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:6px;background:#F3F4F1;color:#39423D;min-width:0;height:auto}
.csth img{display:block;width:100%;height:72px;object-fit:cover;object-position:top;border-radius:8px;background:#FFFFFF}
.csth span{font-size:11.5px;font-weight:600;text-align:center;line-height:1.3;overflow-wrap:anywhere}
.csth.on{color:#0D5C3F}
[dir="rtl"] .csflip{transform:scaleX(-1)}
.cslb{position:fixed;inset:0;z-index:90;background:rgba(10,10,26,.97);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;flex-direction:column;outline:none;animation:cslbin .25s ease both}
@keyframes cslbin{from{opacity:0}to{opacity:1}}
.cslbtop{flex:none;display:flex;align-items:center;gap:16px;padding:16px 24px;color:#FFFFFF}
.cslbtop b{flex:1;font-size:15px;font-weight:600;min-width:0;overflow-wrap:anywhere}
.cslbtop span{font-size:13px;color:#B9B8CE;font-variant-numeric:tabular-nums;white-space:nowrap}
.cslbx{width:44px;height:44px;border-radius:99px;border:0;background:rgba(255,255,255,.12);color:#FFFFFF;display:grid;place-items:center;cursor:pointer;flex:none}
.cslbx:hover,.cslbn:hover{background:rgba(255,255,255,.22)}
.cslbsc{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;justify-content:center;align-items:flex-start;padding:8px 96px 40px;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent}
.cslbsc img{display:block;max-width:min(1280px,100%);height:auto;border-radius:12px;box-shadow:0 30px 80px -20px rgba(0,0,0,.6);user-select:none;-webkit-user-drag:none;animation:cslbimg .35s cubic-bezier(.2,.8,.2,1) both}
.cslbsc img.phone{max-width:min(420px,100%)}
@keyframes cslbimg{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}
.cslbn{position:absolute;top:50%;width:52px;height:52px;margin-top:-26px;border-radius:99px;border:0;background:rgba(255,255,255,.12);color:#FFFFFF;display:grid;place-items:center;cursor:pointer}
.cslbn.prev{inset-inline-start:24px}.cslbn.next{inset-inline-end:24px}
.csrelimg{position:absolute;left:24px;right:24px;top:28px;bottom:-10px;border-radius:12px;overflow:hidden;background:#FFFFFF;box-shadow:0 16px 30px -16px rgba(14,21,18,.4)}
.csrelimg img{display:block;width:100%;height:auto;transition:transform 1.2s cubic-bezier(.2,.8,.2,1)}
.lift:hover .csrelimg img{transform:translateY(-12px)}
.csasp{display:grid;gap:12px;padding-top:18px;border-top:1px solid #1E2A24;font-size:13px;color:#C7CCC5}
@media (max-width:900px){.csstage{height:440px}.csbr{left:18px;right:18px;top:22px}.csph{width:230px;top:22px}.cslbsc{padding:8px 16px 40px}.cslbn{display:none}.cslab{max-width:calc(100% - 150px)}}
@media (prefers-reduced-motion:reduce){.csscr.on .csvp img,.cslb,.cslbsc img{animation:none!important}.csscr{transition:none}}
"""

REAL = (
    IF % ("csReal", "false")
    + '<div class="rise csv" style="animation-delay: .16s">'
    '<div class="csstage" style="background: {{csBg}}">'
    '<div class="latd" style="position: absolute; inset: 0; pointer-events: none"></div>'
    '<sc-for list="{{csShots}}" as="cs" hint-placeholder-count="3">'
    '<div class="csscr {{cs.cls}}" aria-hidden="{{cs.hide}}">'
    + IF % ("cs.web", "true")
    + '<div class="csbr"><div class="csbar" aria-hidden="true"><i></i><i></i><i></i><span dir="ltr">{{csHost}}</span></div>'
    '<button class="csvp" onClick="{{cs.open}}" tabIndex="{{cs.tab}}" aria-label="{{cs.openL}}"><img src="{{cs.src}}" alt="{{cs.alt}}" width="{{cs.w}}" height="{{cs.h}}" loading="{{cs.load}}" draggable="false"></button></div></sc-if>'
    + IF % ("cs.phone", "false")
    + '<div class="csph"><button class="csvp" onClick="{{cs.open}}" tabIndex="{{cs.tab}}" aria-label="{{cs.openL}}"><img src="{{cs.src}}" alt="{{cs.alt}}" width="{{cs.w}}" height="{{cs.h}}" loading="{{cs.load}}" draggable="false"></button></div></sc-if>'
    '</div></sc-for>'
    + IF % ("csHasCur", "true") + '<span class="tag cslab">{{csCur}}</span></sc-if>'
    '<span class="mrow csnav">'
    + IF % ("csMany", "true")
    + '<button class="btn bw" onClick="{{csPrev}}" aria-label="Previous screen">' + (XI % (18, 18, "left")).replace('class="i"', 'class="i csflip"') + '</button>'
    '<button class="btn bw" onClick="{{csNext}}" aria-label="Next screen">' + (XI % (18, 18, "right")).replace('class="i"', 'class="i csflip"') + '</button></sc-if>'
    '<button class="btn bw" onClick="{{csOpen}}" aria-label="View full screen">' + XI % (18, 18, "eye") + '</button>'
    '</span></div>'
    + IF % ("csMany", "true")
    + '<div style="display: grid; grid-template-columns: {{csThCols}}; gap: 10px">'
    '<sc-for list="{{csShots}}" as="ct" hint-placeholder-count="3">'
    '<button class="thumb csth {{ct.cls}}" onClick="{{ct.pick}}" aria-label="{{ct.label}}" aria-pressed="{{ct.on}}"><img src="{{ct.src}}" alt="" loading="lazy" draggable="false">' + IF % ("ct.hasCap", "true") + '<span>{{ct.cap}}</span></sc-if></button>'
    '</sc-for></div></sc-if>'
    '</div></sc-if>'
)

LIGHTBOX = (
    IF % ("lbOn", "false")
    + '<div class="cslb" role="dialog" aria-modal="true" aria-label="{{lbAria}}" tabIndex="-1" onKeyDown="{{lbKey}}">'
    '<div class="cslbtop"><span>{{lbCount}}</span><b>{{lbCap}}</b>'
    '<button class="cslbx" onClick="{{lbClose}}" aria-label="Close">' + XI % (20, 20, "x") + '</button></div>'
    '<div class="cslbsc" onPointerDown="{{lbDown}}" onPointerUp="{{lbUp}}" onClick="{{lbBg}}"><img src="{{lbSrc}}" alt="{{lbAlt}}" class="{{lbKind}}" draggable="false"></div>'
    + IF % ("csMany", "true")
    + '<button class="cslbn prev" onClick="{{lbPrev}}" aria-label="Previous screen">' + (XI % (22, 22, "left")).replace('class="i"', 'class="i csflip"') + '</button>'
    '<button class="cslbn next" onClick="{{lbNext}}" aria-label="Next screen">' + (XI % (22, 22, "right")).replace('class="i"', 'class="i csflip"') + '</button></sc-if>'
    '</div></sc-if>\n'
)

patch("CaseStudy.dc.html", [
    (".big{font-size:22px;line-height:1.6;color:#39423D}", ".big{font-size:22px;line-height:1.6;color:#39423D}" + CSS),
    # breadcrumb
    ('<a href="#top" style="color: #5B635E">Work</a>', '<a href="WorkIndex.dc.html" style="color: #5B635E">Work</a>'),
    ('<a href="#top" style="color: #5B635E">Web apps</a>', '<a href="WorkIndex.dc.html" style="color: #5B635E">{{csCat}}</a>'),
    ('<span style="color: #0E1512">Fleetline dispatch</span>', '<span style="color: #0E1512">{{csWho}}</span>'),
    # title, lede and the client line
    ('text-wrap: balance">Dispatch app that sends each order to the closest driver</h1>', 'text-wrap: balance">{{csTitle}}</h1>'),
    ('<p class="rise" style="margin: 0; max-width: 620px; font-size: 19px; line-height: 1.55; color: #47504B; animation-delay: .05s">A courier company in Nouakchott was assigning orders by phone. We built a dispatch board and a driver app that do it in under a minute.</p>',
     IF % ("csHasLede", "true") + '<p class="rise" style="margin: 0; max-width: 620px; font-size: 19px; line-height: 1.55; color: #47504B; animation-delay: .05s">{{csLede}}</p></sc-if>'),
    ('background: #0D5C3F; color: #FFFFFF; font-weight: 700; display: grid; place-items: center">F</span><b>Fleetline</b><span class="mut">sample client</span></span>',
     'background: {{csAcc}}; color: #FFFFFF; font-weight: 700; display: grid; place-items: center">{{csInit}}</span><b>{{csWho}}</b>' + IF % ("csSample", "true") + '<span class="mut">sample client</span></sc-if></span>'),
    ('<span class="mrow" style="gap: 4px"><svg width="15" height="15" viewBox="0 0 24 24" fill="#E0A526" aria-hidden="true"><path d="{{ic.star}}"></path></svg><b>5.0</b><span class="mut">client rating</span></span>',
     IF % ("csHasRating", "true") + '<span class="mrow" style="gap: 4px"><svg width="15" height="15" viewBox="0 0 24 24" fill="#E0A526" aria-hidden="true"><path d="{{ic.star}}"></path></svg><b>{{csRating}}</b><span class="mut">client rating</span></span></sc-if>'),
    ('<path d="{{ic.clock}}"></path></svg>10 weeks</span>', '<path d="{{ic.clock}}"></path></svg>{{csWeeksT}}</span>'),
    ('<span class="mrow mut" style="gap: 6px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clock}}">',
     IF % ("csHasWeeks", "true") + '<span class="mrow mut" style="gap: 6px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clock}}">'),
    ('{{csWeeksT}}</span>', '{{csWeeksT}}</span></sc-if>'),
    ('<path d="{{ic.cal}}"></path></svg>Launched November 2026</span>', '<path d="{{ic.cal}}"></path></svg>{{csLaunchT}}</span>'),
    ('<span class="mrow mut" style="gap: 6px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.cal}}">',
     IF % ("csHasLaunch", "true") + '<span class="mrow mut" style="gap: 6px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.cal}}">'),
    ('{{csLaunchT}}</span>', '{{csLaunchT}}</span></sc-if>'),
    # drawn screens only on the sample; real screens everywhere else
    ("<!-- gallery stage -->", IF % ("csDemo", "true") + "\n<!-- gallery stage -->"),
    ("</sc-for>\n</div>\n</div>\n\n<!-- sticky offer card -->", "</sc-for>\n</div>\n</sc-if>" + REAL + "\n</div>\n\n<!-- sticky offer card -->"),
    # what we built, facts, the lead
    ('<b style="font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: #0A4A33">What we built</b>\n<div style="display: flex; flex-direction: column; gap: 10px">',
     IF % ("csHasBuilt", "true") + '<b style="font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: #0A4A33">What we built</b>\n<div style="display: flex; flex-direction: column; gap: 10px">'),
    ('</div>\n<dl style="margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 10px 16px; font-size: 14px; padding-top: 14px; border-top: 1px solid #EBEDE8">',
     '</div></sc-if>\n' + IF % ("csHasFacts", "true") + '<dl style="margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 10px 16px; font-size: 14px; padding-top: {{csFactsPad}}; border-top: {{csFactsLine}}">'),
    ('<dd style="margin: 0; font-weight: 600">{{f.v}}</dd></sc-for>\n</dl>', '<dd style="margin: 0; font-weight: 600">{{f.v}}</dd></sc-for>\n</dl></sc-if>'),
    ('<div class="card" style="padding: 18px; display: flex; align-items: center; gap: 14px">', IF % ("csHasLead", "true") + '<div class="card" style="padding: 18px; display: flex; align-items: center; gap: 14px">'),
    ('<b style="font-size: 15px">Moussa K.</b>', '<b style="font-size: 15px">{{csLeadN}}</b>'),
    ('<span class="mrow" style="gap: 4px; font-size: 13.5px"><svg width="14" height="14" viewBox="0 0 24 24" fill="#E0A526" aria-hidden="true"><path d="{{ic.star}}"></path></svg><b>5.0</b></span>\n</div>\n</aside>',
     IF % ("csHasRating", "true") + '<span class="mrow" style="gap: 4px; font-size: 13.5px"><svg width="14" height="14" viewBox="0 0 24 24" fill="#E0A526" aria-hidden="true"><path d="{{ic.star}}"></path></svg><b>{{csRating}}</b></span></sc-if>\n</div></sc-if>\n</aside>'),
    # results
    ('<!-- results numbers -->\n<section style="padding: 60px 0 40px">\n<div class="wrap g4" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px">',
     '<!-- results numbers -->\n' + IF % ("csHasResults", "true") + '<section style="padding: 60px 0 40px">\n<div class="wrap g4" style="display: grid; grid-template-columns: {{csResCols}}; gap: 16px">'),
    ('<p class="wrap mut" style="font-size: 13px; margin-top: 14px">Sample results. Replace them with the project’s real numbers in the showcase editor.</p>\n</section>',
     IF % ("csSample", "true") + '<p class="wrap mut" style="font-size: 13px; margin-top: 14px">Sample results. Replace them with the project’s real numbers in the showcase editor.</p></sc-if>\n</section></sc-if>'),
    # story
    ('<!-- story -->\n<section style="padding: 80px 0">', '<!-- story -->\n' + IF % ("csHasStory", "true") + '<section style="padding: 80px 0">'),
    ('<p class="big" style="margin: 0">{{st.p}}</p>\n</article>\n</sc-for>\n</div>\n</section>', '<p class="big" style="margin: 0">{{st.p}}</p>\n</article>\n</sc-for>\n</div>\n</section></sc-if>'),
    # the language buttons switch the page's language
    ('<div class="seg hide-m" role="group" aria-label="Language" style="padding: 3px"><button class="on" aria-pressed="true" style="min-height: 34px; min-width: 42px; padding: 0 12px; font-size: 13px; line-height: 1">EN</button><button class="" aria-pressed="false" style="min-height: 34px; min-width: 42px; padding: 0 12px; font-size: 13px; line-height: 1">FR</button><button class="" aria-pressed="false" style="min-height: 34px; min-width: 42px; padding: 0 12px; font-size: 13px; line-height: 1">ع</button></div>',
     '<div class="seg hide-m" role="group" aria-label="Language" style="padding: 3px"><sc-for list="{{langs}}" as="lg" hint-placeholder-count="3"><button class="{{lg.cls}}" aria-pressed="{{lg.on}}" onClick="{{lg.pick}}" style="min-height: 34px; min-width: 42px; padding: 0 12px; font-size: 13px; line-height: 1">{{lg.t}}</button></sc-for></div>'),
    # weeks
    ('<!-- timeline -->\n<section style="padding: 80px 0; background: #F3F4F1">', '<!-- timeline -->\n' + IF % ("csHasPlan", "true") + '<section style="padding: 80px 0; background: #F3F4F1">'),
    ('<h2 class="d" style="margin: 0; font-size: 44px">Ten weeks, week by week.</h2>', '<h2 class="d" style="margin: 0; font-size: 44px">{{csPlanH}}</h2>'),
    ('<div style="display: grid; grid-template-columns: 200px repeat(10, 1fr); font-size: 12px; color: #5B635E">', '<div style="display: grid; grid-template-columns: {{csWkGrid}}; font-size: 12px; color: #5B635E">'),
    ('left: {{ph2.x}}; width: {{ph2.w}};', 'inset-inline-start: {{ph2.x}}; width: {{ph2.w}};'),
    ('font-size: 12px; font-weight: 600; padding: 0 12px; display: flex; align-items: center">{{ph2.d}}</span></span>',
     'font-size: 12px; font-weight: 600; padding: 0 12px; display: flex; align-items: center; white-space: nowrap; overflow: hidden">{{ph2.inT}}</span>'
     + '<sc-if value="{{ph2.out}}" hint-placeholder-val="{{ false }}"><span style="position: absolute; top: 0; bottom: 0; inset-inline-start: {{ph2.oS}}; inset-inline-end: {{ph2.oE}}; display: flex; align-items: center; font-size: 12px; font-weight: 600; color: #5B635E; white-space: nowrap">{{ph2.outT}}</span></sc-if></span>'),
    ('<div class="mrow" style="gap: 10px; flex-wrap: wrap"><span class="mut" style="font-size: 14px; margin-inline-end: 6px">Built with</span>',
     IF % ("csHasStack", "true") + '<div class="mrow" style="gap: 10px; flex-wrap: wrap"><span class="mut" style="font-size: 14px; margin-inline-end: 6px">Built with</span>'),
    ('<span class="chip" style="cursor: default">{{sk.t}}</span></sc-for>\n</div>\n</div>\n</section>', '<span class="chip" style="cursor: default">{{sk.t}}</span></sc-for>\n</div></sc-if>\n</div>\n</section></sc-if>'),
    # team and the client's review
    ('<section style="padding: 100px 0">\n<div class="wrap split" style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 56px; align-items: start">\n<div style="display: flex; flex-direction: column; gap: 18px">',
     IF % ("csHasPeople", "true") + '<section style="padding: 100px 0">\n<div class="wrap split" style="display: grid; grid-template-columns: {{csPeopleCols}}; gap: 56px; align-items: start">\n' + IF % ("csHasTeam", "true") + '<div style="display: flex; flex-direction: column; gap: 18px">'),
    ('<span class="mut" style="font-size: 12.5px">Sample profiles</span>\n</div>', IF % ("csSample", "true") + '<span class="mut" style="font-size: 12.5px">Sample profiles</span></sc-if>\n</div></sc-if>'),
    ('<article class="card rv" style="padding: 36px;', IF % ("csHasQuote", "true") + '<article class="card rv" style="padding: 36px;'),
    ('letter-spacing: -0.02em">We see every milestone, every file and every invoice in one place. It is the first agency where I never had to chase an update.</p>', 'letter-spacing: -0.02em">{{csQ.q}}</p>'),
    ('<b>Aminata S.</b><span style="font-size: 14px; color: #A3A9A3">Operations lead, Fleetline (sample)</span>', '<b>{{csQ.n}}</b><span style="font-size: 14px; color: #A3A9A3">{{csQ.r}}</span>'),
    ('<span style="display: inline-flex; gap: 2px">' + STAR * 5 + '</span>',
     '<span style="display: inline-flex; gap: 2px" role="img" aria-label="{{csQ.starsL}}">' + "".join(STAR.replace('fill="#E0A526"', 'fill="{{csQ.s%d}}"' % i) for i in range(1, 6)) + '</span>'),
    (re.compile(r'<div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; padding-top: 18px; border-top: 1px solid #1E2A24;[^\n]*\n[^\n]*\n</div>\n</article>\n</div>\n</section>'),
     IF % ("csQ.hasAsp", "true") + '<div class="csasp" style="grid-template-columns: {{csQ.aspCols}}"><sc-for list="{{csQ.asp}}" as="qa" hint-placeholder-count="3"><span>{{qa.k}}<br><b style="font-size: 18px; color: #FFFFFF">{{qa.v}}</b></span></sc-for></div></sc-if>\n</article></sc-if>\n</div>\n</section></sc-if>'),
    ('<span class="tag" style="background: #F2F3EF; color: #39423D; font-weight: 500">{{tm.w}}</span>', IF % ("tm.hasW", "true") + '<span class="tag" style="background: #F2F3EF; color: #39423D; font-weight: 500">{{tm.w}}</span></sc-if>'),
    # related work
    ('<section style="padding: 40px 0 120px">', IF % ("csHasRel", "true") + '<section style="padding: 40px 0 120px">'),
    ('<a class="lk" href="#top">See all work', '<a class="lk" href="WorkIndex.dc.html">See all work'),
    ('<a href="#top" class="card lift"', '<a href="{{rl.href}}" class="card lift"'),
    ('<div style="height: 200px; background: {{rl.bg}}; position: relative; overflow: hidden"><div style="position: absolute; left: 24px;',
     '<div style="height: 200px; background: {{rl.bg}}; position: relative; overflow: hidden">' + IF % ("rl.img", "false") + '<div class="csrelimg"><img src="{{rl.img}}" alt="" loading="lazy"></div></sc-if>' + IF % ("rl.drawn", "true") + '<div style="position: absolute; left: 24px;'),
    ('<span style="height: 8px; width: 60%; border-radius: 6px; background: #EBEDE8"></span></div></div>', '<span style="height: 8px; width: 60%; border-radius: 6px; background: #EBEDE8"></span></div></sc-if></div>'),
    ('<span class="mut" style="font-size: 13px">{{rl.client}}, sample client</span>', '<span class="mut" style="font-size: 13px">{{rl.sub}}</span>'),
    ('</a>\n</sc-for>\n</div>\n</div>\n</section>', '</a>\n</sc-for>\n</div>\n</div>\n</section></sc-if>'),
    # the full-screen viewer sits outside every animated block (a transform would hold a fixed layer)
    ('<footer class="ft"', LIGHTBOX + '<footer class="ft"'),
])


# ---------------------------------------------------------------- phone board
MCSS = CSS + """
.csmg{gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}
.csmf{margin:0;flex:0 0 100%;scroll-snap-align:center;border-radius:28px;height:420px;position:relative;overflow:hidden}
.csmbr{position:absolute;left:14px;right:14px;top:56px;bottom:0;border-radius:14px 14px 0 0;background:#FFFFFF;box-shadow:0 24px 50px -24px rgba(14,21,18,.45);overflow:hidden;display:flex;flex-direction:column}
.csmbr .csbar{height:28px;padding:0 12px}.csmbr .csbar i{width:8px;height:8px}
.csmph{position:absolute;top:56px;bottom:-40px;left:50%;width:220px;transform:translateX(-50%);border-radius:36px;background:#0E0D22;padding:8px;box-shadow:0 30px 60px -20px rgba(14,21,18,.55)}
.csmph .csvp{height:100%;border-radius:28px}
.csmf .csvp img{animation:csscroll 16s cubic-bezier(.45,0,.25,1) infinite alternate}
.csmcap{position:absolute;inset-inline-start:16px;top:16px;max-width:calc(100% - 32px);min-height:30px;padding:5px 12px;border-radius:16px;background:rgba(14,21,18,.75);color:#FFFFFF;display:flex;align-items:center;font-size:13px;line-height:1.3}
.csmrel{flex:0 0 82%;scroll-snap-align:start;border-radius:24px;background:#FFFFFF;color:#0E1512;overflow:hidden;display:flex;flex-direction:column;border:1px solid #E3E5E1}
"""
MREAL = (
    IF % ("csReal", "false")
    + '<section aria-label="Gallery" style="margin: 8px 8px 0"><div class="row noscroll csmg" onScroll="{{mScroll}}">'
    '<sc-for list="{{csShots}}" as="cs" hint-placeholder-count="3"><figure class="csmf" style="background: {{csBg}}">'
    + IF % ("cs.web", "true")
    + '<div class="csmbr"><div class="csbar" aria-hidden="true"><i></i><i></i><i></i></div><button class="csvp" onClick="{{cs.open}}" aria-label="{{cs.openL}}"><img src="{{cs.src}}" alt="{{cs.alt}}" width="{{cs.w}}" height="{{cs.h}}" loading="{{cs.load}}" draggable="false"></button></div></sc-if>'
    + IF % ("cs.phone", "false")
    + '<div class="csmph"><button class="csvp" onClick="{{cs.open}}" aria-label="{{cs.openL}}"><img src="{{cs.src}}" alt="{{cs.alt}}" width="{{cs.w}}" height="{{cs.h}}" loading="{{cs.load}}" draggable="false"></button></div></sc-if>'
    + IF % ("cs.hasCap", "true") + '<figcaption class="csmcap">{{cs.cap}}</figcaption></sc-if></figure></sc-for></div>'
    + IF % ("csMany", "true")
    + '<div class="row" style="justify-content: center; gap: 0; padding-top: 4px" aria-hidden="true"><sc-for list="{{csShots}}" as="cd" hint-placeholder-count="3"><span style="width: 24px; height: 24px; display: grid; place-items: center"><span style="width: {{cd.dw}}; height: 6px; border-radius: 6px; background: {{cd.dot}}; transition: width .3s"></span></span></sc-for></div></sc-if>'
    '</section></sc-if>\n'
)
MMORE = (
    # the weeks, the stack
    IF % ("csHasPlan", "true")
    + '<section class="box" aria-label="{{csPlanH}}"><h2 class="d" style="margin: 0 0 16px; font-size: 24px; line-height: 1.15">{{csPlanH}}</h2>'
    '<div style="display: flex; flex-direction: column; gap: 14px"><sc-for list="{{phases}}" as="pm" hint-placeholder-count="5"><div style="display: flex; flex-direction: column; gap: 6px">'
    '<div class="row" style="justify-content: space-between; gap: 10px; font-size: 14px"><b>{{pm.n}}</b><span style="color: #5B635E; font-size: 12.5px; white-space: nowrap">{{pm.span}}</span></div>'
    '<div style="position: relative; height: 10px; border-radius: 99px; background: #F3F4F1"><span style="position: absolute; top: 0; bottom: 0; inset-inline-start: {{pm.x}}; width: {{pm.w}}; border-radius: 99px; background: {{pm.bar}}"></span></div>'
    + IF % ("pm.hasD", "true") + '<span style="font-size: 13px; color: #47504B">{{pm.d}}</span></sc-if></div></sc-for></div>'
    + IF % ("csHasStack", "true") + '<div class="row" style="gap: 6px; flex-wrap: wrap; margin-top: 18px"><span style="font-size: 13px; color: #5B635E; margin-inline-end: 4px">Built with</span><sc-for list="{{stack}}" as="sk" hint-placeholder-count="6"><span class="tag" style="height: 30px; background: #F3F4F1; color: #0E1512; font-weight: 500">{{sk.t}}</span></sc-for></div></sc-if>'
    '</section></sc-if>\n'
    # the client's review
    + IF % ("csHasQuote", "true")
    + '<section class="box" aria-label="Client review" style="background: #14132E; color: #FFFFFF"><svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true" style="fill: none; stroke: #E0A526; stroke-width: 1.6"><path d="{{ic.quote}}"></path></svg>'
    '<p class="d" style="margin: 12px 0 18px; font-size: 22px; line-height: 1.35; font-weight: 500; letter-spacing: -0.01em">{{csQ.q}}</p>'
    '<div class="row" style="gap: 12px"><svg width="44" height="44" viewBox="0 0 40 40" aria-hidden="true" style="border-radius: 999px; flex: none"><rect width="40" height="40" fill="{{client.bg}}"></rect><path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{client.shirt}}"></path><rect x="17" y="22" width="6" height="7" fill="{{client.skin}}"></rect><circle cx="20" cy="17.5" r="7" fill="{{client.skin}}"></circle><path d="{{client.hair}}" fill="{{client.hc}}"></path></svg>'
    '<span style="flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0"><b>{{csQ.n}}</b><span style="font-size: 13px; color: #B9B8CE">{{csQ.r}}</span></span>'
    '<span style="display: inline-flex; gap: 2px" role="img" aria-label="{{csQ.starsL}}">' + "".join(STAR.replace('width="16" height="16"', 'width="14" height="14"').replace('fill="#E0A526"', 'fill="{{csQ.s%d}}"' % i) for i in range(1, 6)) + '</span></div>'
    '</section></sc-if>\n'
)
MREL = (
    IF % ("csHasRel", "true")
    + '<section class="box" aria-label="More work like this" style="padding-inline: 0"><div class="row" style="justify-content: space-between; padding: 0 20px 14px"><h2 class="d" style="margin: 0; font-size: 24px">More work like this</h2><a href="WorkIndex.dc.html" style="font-weight: 600; font-size: 14px; min-height: 40px; display: inline-flex; align-items: center">See all work</a></div>'
    '<div class="row noscroll" style="gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 20px; scroll-padding-inline: 20px; align-items: stretch"><sc-for list="{{related}}" as="rl" hint-placeholder-count="3"><a href="{{rl.href}}" class="csmrel">'
    '<div style="height: 150px; background: {{rl.bg}}; position: relative; overflow: hidden">' + IF % ("rl.img", "false") + '<div class="csrelimg" style="left: 18px; right: 18px; top: 22px"><img src="{{rl.img}}" alt="" loading="lazy"></div></sc-if>'
    + IF % ("rl.drawn", "true") + '<div style="position: absolute; left: 18px; right: 18px; top: 22px; bottom: -10px; border-radius: 12px; background: #FFFFFF; padding: 14px; display: flex; flex-direction: column; gap: 8px"><b style="font-size: 12px">{{rl.screen}}</b><span style="height: 40px; border-radius: 10px; background: {{rl.fg}}; opacity: .85"></span><span style="height: 7px; width: 80%; border-radius: 6px; background: #EBEDE8"></span></div></sc-if></div>'
    '<div style="padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 6px"><span style="font-size: 12.5px; color: #5B635E">{{rl.sub}}</span><b class="d" style="font-size: 17px; line-height: 1.25">{{rl.t}}</b></div></a></sc-for></div>'
    '</section></sc-if>\n'
)

patch("MobileCase.dc.html", [
    ("@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}", "@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}}" + MCSS),
    ('<section class="box" aria-label="Fleetline dispatch" style="padding-top: 24px">', '<section class="box" aria-label="{{csWho}}" style="padding-top: 24px">'),
    ('<span style="color: #0E1512">Fleetline dispatch</span></nav>', '<span style="color: #0E1512">{{csWho}}</span></nav>'),
    ('line-height: 1.04">Dispatch app that sends each order to the closest driver</h1>', 'line-height: 1.04">{{csTitle}}</h1>'),
    ('<p style="margin: 0 0 14px; color: #47504B; font-size: 16px; line-height: 1.55">A courier company in Nouakchott was assigning orders by phone. We built a dispatch board and a driver app that do it in under a minute.</p>',
     IF % ("csHasLede", "true") + '<p style="margin: 0 0 14px; color: #47504B; font-size: 16px; line-height: 1.55">{{csLede}}</p></sc-if>'),
    ('<span class="tag" style="background: #E6F0EA; color: #0D5C3F">Fleetline, sample client</span><span class="tag" style="background: #F3F4F1; color: #0E1512">10 weeks</span><span class="tag" style="background: #F3F4F1; color: #0E1512">Launched Nov 2026</span>',
     '<span class="tag" style="background: #E6F0EA; color: #0D5C3F; white-space: normal; height: auto; min-height: 26px">{{mWhoTag}}</span>' + IF % ("csHasWeeks", "true") + '<span class="tag" style="background: #F3F4F1; color: #0E1512">{{csWeeksT}}</span></sc-if>' + IF % ("csHasLaunch", "true") + '<span class="tag" style="background: #F3F4F1; color: #0E1512; white-space: normal; height: auto; min-height: 26px">{{csLaunchT}}</span></sc-if>'),
    ('<section aria-label="Gallery" style="margin: 8px 8px 0">', MREAL + IF % ("csDemo", "true") + '<section aria-label="Gallery" style="margin: 8px 8px 0">'),
    ('</section>\n\n<section class="box" aria-label="Results">\n<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">',
     '</section></sc-if>\n\n' + IF % ("csHasResults", "true") + '<section class="box" aria-label="Results">\n<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">'),
    ('<p style="margin: 10px 0 0; font-size: 12px; color: #5B635E">Sample results, edited in the showcase editor.</p>\n</section>',
     IF % ("csSample", "true") + '<p style="margin: 10px 0 0; font-size: 12px; color: #5B635E">Sample results, edited in the showcase editor.</p></sc-if>\n</section></sc-if>'),
    ('<section class="box" aria-label="What we built">', IF % ("mHasBuiltSec", "true") + '<section class="box" aria-label="What we built">'),
    ('<span class="tag" style="height: 32px; background: #E6F0EA; color: #0D5C3F">✓ {{b}}</span></sc-for></div>\n</section>',
     '<span class="tag" style="height: auto; min-height: 32px; white-space: normal; background: #E6F0EA; color: #0D5C3F">✓ {{b}}</span></sc-for></div>\n</section></sc-if>'),
    ('<p style="margin: 10px 0 0; font-size: 16px; line-height: 1.65; color: #2B332F">{{st.p}}</p>',
     IF % ("st.t", "true") + '<h2 class="d" style="margin: 12px 0 0; font-size: 24px; line-height: 1.15">{{st.t}}</h2></sc-if><p style="margin: 10px 0 0; font-size: 16px; line-height: 1.65; color: #2B332F">{{st.p}}</p>'),
    ('</section></sc-for>\n', '</section></sc-for>\n' + MMORE),
    ('<div class="row" style="gap: 12px"><span style="width: 52px; height: 52px; border-radius: 999px; background: #0D5C3F;',
     IF % ("csHasLead", "true") + '<div class="row" style="gap: 12px"><span style="width: 52px; height: 52px; border-radius: 999px; background: {{csAcc}};'),
    ('font-weight: 700">MK</span>', 'font-weight: 700">{{mLeadInit}}</span>'),
    ('<b style="font-size: 16px">Moussa K.</b><span style="font-size: 13.5px; color: #5B635E">Led this project · replies in about 2 hours</span></span></div>',
     '<b style="font-size: 16px">{{csLeadN}}</b><span style="font-size: 13.5px; color: #5B635E">Led this project · replies in about 2 hours</span></span></div></sc-if>'
     '<sc-for list="{{mTeamRest}}" as="tm" hint-placeholder-count="3"><div class="row" style="gap: 12px; padding-top: 14px; margin-top: 14px; border-top: 1px solid #E3E5E1"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" style="border-radius: 999px; flex: none"><rect width="40" height="40" fill="{{tm.av.bg}}"></rect><path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{tm.av.shirt}}"></path><rect x="17" y="22" width="6" height="7" fill="{{tm.av.skin}}"></rect><circle cx="20" cy="17.5" r="7" fill="{{tm.av.skin}}"></circle><path d="{{tm.av.hair}}" fill="{{tm.av.hc}}"></path></svg><span style="display: flex; flex-direction: column; flex: 1; min-width: 0"><b style="font-size: 15px">{{tm.n}}</b><span style="font-size: 13px; color: #5B635E">{{tm.r}}</span></span>' + IF % ("tm.hasW", "true") + '<span class="tag" style="background: #FFFFFF; color: #39423D; font-weight: 500">{{tm.w}}</span></sc-if></div></sc-for>'),
    ('<footer style="padding: 28px 22px 40px;', MREL + LIGHTBOX + '<footer style="padding: 28px 22px 40px;'),
])

# names written in Latin letters keep their dot at the end in Arabic (Moussa K., Aminata S.)
for _b in ("CaseStudy.dc.html", "MobileCase.dc.html"):
    _p = ROOT / _b
    _s = _p.read_text(encoding="utf-8")
    for _k in ("csQ.n", "tm.n", "csLeadN"):
        _s = _s.replace('">{{%s}}</b>' % _k, '"><bdi>{{%s}}</bdi></b>' % _k).replace('<b>{{%s}}</b>' % _k, '<b><bdi>{{%s}}</bdi></b>' % _k)
    _p.write_text(_s, encoding="utf-8")
