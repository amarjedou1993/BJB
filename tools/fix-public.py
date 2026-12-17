#!/usr/bin/env python3
"""Prepares the public boards for studio content from the database (src/components/v13/site-patch.ts).

- Main: a logo can be an uploaded file (an <image> next to the drawn mark), and the review wall
  shows each review's real number of stars.
- Work page: the heading counts the projects shown instead of a fixed "6 projects", and the
  "sample projects" note goes.
Safe to run again.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "design" / "v13"


def patch(name, reps):
    p = ROOT / name
    s = p.read_text(encoding="utf-8")
    for old, new in reps:
        if new in s:
            continue
        if s.count(old) != 1:
            sys.exit(f"{name}: expected one '{old[:60]}', found {s.count(old)}")
        s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")


LOGO = '<path d="{{%s.path}}" fill="{{%s.fill}}" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path></svg>'
LOGO_IMG = LOGO[:-6] + '<sc-if value="{{%s.img}}" hint-placeholder-val="{{ false }}"><image href="{{%s.img}}" x="0" y="0" width="40" height="40" preserveAspectRatio="xMidYMid meet"></image></sc-if></svg>'

patch("Main.dc.html", [
    (LOGO % ("lg", "lg"), LOGO_IMG % ("lg", "lg", "lg", "lg")),
    (LOGO % ("lh", "lh"), LOGO_IMG % ("lh", "lh", "lh", "lh")),
    ("].map(([q, n, r, a]) => ({ q, n, r, av: AV(a) }));",
     "].map(([q, n, r, a]) => ({ q, n, r, av: AV(a), s1: '#E0A526', s2: '#E0A526', s3: '#E0A526', s4: '#E0A526', s5: '#E0A526' }));"),
])

# stars on the review wall: the five star fills inside each wall row follow the review
p = ROOT / "Main.dc.html"
s = p.read_text(encoding="utf-8")
for alias in ("ra", "rb"):
    i = s.find('as="%s" hint-placeholder-count' % alias)
    if i < 0:
        sys.exit("review wall row not found: " + alias)
    if "{{%s.s1}}" % alias in s:
        continue
    j = i
    for n in range(1, 6):
        j = s.find('fill="#E0A526"', j)
        if j < 0:
            sys.exit("star %d not found in %s" % (n, alias))
        new = 'fill="{{%s.s%d}}"' % (alias, n)
        s = s[:j] + new + s[j + len('fill="#E0A526"'):]
        j += len(new)
p.write_text(s, encoding="utf-8")

patch("WorkIndex.dc.html", [
    ('line-height: 1">6 projects</h2><span style="font-size: 14px; color: #5B635E">Sample projects with fictional clients, shown for this mockup.</span>',
     'line-height: 1">{{worksN}}</h2>'),
    ("      works: filtered.map((w, i) =>", "      worksN: filtered.length === 1 ? '1 project' : filtered.length + ' projects',\n      works: filtered.map((w, i) =>"),
    # search: filters the projects as you type (site-patch.ts), with a clear button and an empty state
    ('<input placeholder="Search projects, for example booking app" style="border: none; background: transparent; outline: none; flex: 1; font-size: 15px"></label>',
     '<input type="search" autocomplete="off" placeholder="Search projects, for example booking app" aria-label="Search work" value="{{wq}}" onChange="{{onWq}}" style="border: none; background: transparent; outline: none; flex: 1; min-width: 0; font-size: 15px; color: #14132E">'
     '<sc-if value="{{wqOn}}" hint-placeholder-val="{{ false }}"><button type="button" aria-label="Clear search" onClick="{{wqClear}}" style="flex: none; width: 30px; height: 30px; border-radius: 50%; border: none; background: #EEEEF6; color: #29275F; display: grid; place-items: center; cursor: pointer"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg></button></sc-if></label>'),
    ('<div class="g2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px">\n<sc-for list="{{works}}" as="w" hint-placeholder-count="6">',
     '<sc-if value="{{noWorks}}" hint-placeholder-val="{{ false }}"><div role="status" style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 64px 24px; border-radius: 28px; background: #FFFFFF; text-align: center; box-shadow: inset 0 0 0 1px #E3E5E1">'
     '<span style="width: 56px; height: 56px; border-radius: 18px; background: #EEEEF6; color: #29275F; display: grid; place-items: center"><svg class="i" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.search}}"></path></svg></span>'
     '<b class="d" style="font-size: 24px; color: #14132E">{{noWorksT}}</b><span style="font-size: 16px; color: #5B635E; max-width: 460px">Try another word, like an app type, a sector or a client.</span>'
     '<button type="button" class="btn bg" onClick="{{wqClear}}" style="margin-top: 8px">Show all projects</button></div></sc-if>\n'
     '<div class="g2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px">\n<sc-for list="{{works}}" as="w" hint-placeholder-count="6">'),
])

# client stories from the studio: real score, stories with or without a video, a video player
STAR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#E0A526" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z"></path></svg>'
STAR_N = lambda n: STAR.replace('fill="#E0A526"', 'fill="{{rsS%d}}"' % n)
p = ROOT / "Main.dc.html"
s = p.read_text(encoding="utf-8")
if "{{rsAvg}}" not in s:
    i = s.index('<div class="rs-score">')
    j = s.index('</div>', i) + len('</div>')
    s = s[:i] + ('<sc-if value="{{rsScore}}" hint-placeholder-val="{{ true }}"><div class="rs-score"><b class="d">{{rsAvg}}</b><span><span class="mrow" style="gap: 2px" role="img" aria-label="{{rsAvgL}}">'
                 + "".join(STAR_N(n) for n in range(1, 6)) + '</span><small>{{rsAvgT}}</small></span></div></sc-if>') + s[j:]
    p.write_text(s, encoding="utf-8")

patch("Main.dc.html", [
    ('<section class="rs" aria-label="Client stories" style="padding: 100px 0 90px">', '<section class="rs" id="stories" aria-label="Client stories" style="padding: 100px 0 90px">'),
    ('color: #6B4800">Client stories, sample</span>', 'color: #6B4800">Client stories</span>'),
    ('>Four teams, four products, in their own words. Pick a story to hear it.</p>', '>Real teams, the products we built with them, and what changed, in their own words.</p>'),
    ('<div class="rs-box" style="position: relative">', '<sc-if value="{{hasStories}}" hint-placeholder-val="{{ true }}"><div class="rs-box" style="position: relative">'),
    ('<span style="display: block; margin-top: 14px; font-size: 12.5px; color: #8A928C">Sample stories, not real clients. Real reviews are posted by clients from their client space and approved in admin.</span>',
     '<sc-if value="{{vidOn}}" hint-placeholder-val="{{ false }}"><div class="rs-vbg" onClick="{{vidBg}}" onKeyDown="{{vidKey}}" role="dialog" aria-modal="true" aria-label="{{story.watch}}"><div class="rs-vbox">'
     '<button class="rs-vx" type="button" onClick="{{vidClose}}" aria-label="Close" autofocus><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path></svg></button>'
     '<video src="{{vidSrc}}" controls autoplay playsinline></video></div></div></sc-if></sc-if>'),
    ('<button class="rs-play" type="button" aria-label="{{story.watch}}">', '<sc-if value="{{story.hasVid}}" hint-placeholder-val="{{ true }}"><button class="rs-play" type="button" aria-label="{{story.watch}}" onClick="{{story.play}}">'),
    ('<path d="M8 5v14l11-7z" fill="#0E1512"></path></svg></button>', '<path d="M8 5v14l11-7z" fill="#0E1512"></path></svg></button></sc-if>'),
    ('<div class="rs-stk">', '<sc-if value="{{story.hasStat}}" hint-placeholder-val="{{ true }}"><div class="rs-stk">'),
    ('</svg></div>\n<div class="rs-cap">', '</svg></div></sc-if>\n<sc-if value="{{story.hasVid}}" hint-placeholder-val="{{ true }}"><div class="rs-cap" role="button" tabindex="0" onClick="{{story.play}}">'),
    ('<b>{{story.len}}</b></div>', '<b>{{story.len}}</b></div></sc-if>'),
    ('<div class="rs-mets"><sc-for', '<sc-if value="{{story.hasMets}}" hint-placeholder-val="{{ true }}"><div class="rs-mets" style="grid-template-columns: {{story.metCols}}"><sc-for'),
    ('<span>{{m.l}}</span></div></sc-for></div>', '<span>{{m.l}}</span></div></sc-for></div></sc-if>'),
    ('<div class="rs-tabs" role="tablist" aria-label="Client stories">', '<div class="rs-tabs" role="tablist" aria-label="Client stories" style="grid-template-columns: {{rsCols}}">'),
    ('<div class="wrap"><div class="rvw">', '<sc-if value="{{hasWall}}" hint-placeholder-val="{{ true }}"><div class="wrap"><div class="rvw">'),
    ('{{rb.r}}</span></span></span></div></sc-for></div></div></div></div>\n</section>', '{{rb.r}}</span></span></span></div></sc-for></div></div></div></div></sc-if>\n</section>'),
    ('<span><b>{{st.n}}</b><small>{{st.co}}</small></span>', '<span><b><bdi>{{st.n}}</bdi></b><small><bdi>{{st.co}}</bdi></small></span>'),
    ('<b style="font-size: 17px">{{story.n}}</b>', '<b style="font-size: 17px"><bdi>{{story.n}}</bdi></b>'),
    ('<b style="font-size: 14px">{{ra.n}}</b>', '<b style="font-size: 14px"><bdi>{{ra.n}}</bdi></b>'),
    ('<b style="font-size: 14px">{{rb.n}}</b>', '<b style="font-size: 14px"><bdi>{{rb.n}}</bdi></b>'),
    ('<b class="d">{{story.sv}}</b>', '<b class="d"><bdi>{{story.sv}}</bdi></b>'),
    ('<b class="d">{{m.v}}</b>', '<b class="d"><bdi>{{m.v}}</bdi></b>'),
    ("stAnim: s.sk % 2 ? 'sA' : 'sB',", "stAnim: s.sk % 2 ? 'sA' : 'sB', hasStories: true, hasWall: true, rsCols: 'repeat(4,1fr)', rsScore: true, rsAvg: '4.9', rsAvgT: 'Average from 31 reviews', rsAvgL: '4.9 out of 5 stars', rsS1: '#E0A526', rsS2: '#E0A526', rsS3: '#E0A526', rsS4: '#E0A526', rsS5: '#E0A526', vidOn: false, vidSrc: '', vidBg: () => {}, vidKey: () => {}, vidClose: () => {},"),
    ("mets: S.mets.map(([v, l]) => ({ v, l })) }; })(),", "mets: S.mets.map(([v, l]) => ({ v, l })), hasStat: true, hasMets: true, metCols: 'repeat(3,1fr)', hasVid: false, play: () => {} }; })(),"),
    ('/* round 12 client stories */', '/* round 12 client stories */\n.rs-cap{cursor:pointer}\n.rs-vbg{position:fixed;inset:0;z-index:90;background:rgba(14,13,36,.86);display:grid;place-items:center;padding:72px 24px 24px;animation:rsvin .3s ease both}\n.rs-vbox{position:relative;width:min(1040px,100%)}\n.rs-vbox video{display:block;width:100%;max-height:calc(100vh - 120px);border-radius:24px;background:#000000;box-shadow:0 40px 90px -30px rgba(0,0,0,.7)}\n.rs-vx{position:absolute;top:-54px;inset-inline-end:0;width:44px;height:44px;border-radius:50%;border:none;background:rgba(255,255,255,.14);cursor:pointer;display:grid;place-items:center;transition:background .2s}\n.rs-vx:hover{background:rgba(255,255,255,.26)}\n@keyframes rsvin{from{opacity:0}}'),
])

# real product screens on the work cards (home and Work page), in browser and phone frames
for _b in ("Main.dc.html", "WorkIndex.dc.html"):
    patch(_b, [
        ('<div class="cv" style="height: {{w.h}}; background: {{w.bg}}">\n<div style="position: absolute; inset: 0">',
         '<div class="cv" style="height: {{w.h}}; background: {{w.bg}}">\n<div style="position: absolute; inset: 0">' + '<sc-if value="{{w.hasShots}}" hint-placeholder-val="{{ false }}"><div class="wkdev {{w.devCls}}"><sc-if value="{{w.hasWeb}}" hint-placeholder-val="{{ false }}"><div class="wkbr"><div class="wkbar" aria-hidden="true"><i></i><i></i><i></i><span>{{w.client}}</span></div><div class="wkvp"><sc-for list="{{w.webShots}}" as="ws" hint-placeholder-count="2"><div class="wks" style="animation-name: {{ws.anim}}; animation-delay: {{ws.dl}}; --wkt: {{ws.t}}"><img src="{{ws.src}}" alt="{{ws.alt}}" loading="lazy" decoding="async"></div></sc-for></div></div></sc-if><sc-if value="{{w.hasPhone}}" hint-placeholder-val="{{ false }}"><div class="wkph"><div class="wkvp"><sc-for list="{{w.phoneShots}}" as="ps" hint-placeholder-count="2"><div class="wks" style="animation-name: {{ps.anim}}; animation-delay: {{ps.dl}}; --wkt: {{ps.t}}"><img src="{{ps.src}}" alt="{{ps.alt}}" loading="lazy" decoding="async"></div></sc-for></div></div></sc-if></div></sc-if>'),
        ('.wk:hover .cv>div{transform:scale(1.035) translateY(-6px)}', '\n/* real product screens in device frames (Studio: Showcases, product screens) */\n.wkdev{position:absolute;inset:0;pointer-events:none}\n.wkbr{position:absolute;left:7%;right:7%;top:10%;bottom:-4%;border-radius:18px;background:#FFFFFF;box-shadow:0 40px 80px -30px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.12);overflow:hidden;display:flex;flex-direction:column;transform:perspective(1400px) rotateX(5deg);transform-origin:50% 100%;transition:transform 1s cubic-bezier(.2,.8,.2,1)}\n.wk:hover .wkbr{transform:perspective(1400px) rotateX(0deg) translateY(-6px)}\n.wkdev.both .wkbr{right:24%}\n.wkbar{flex:none;display:flex;align-items:center;gap:6px;height:34px;padding:0 14px;background:#F3F3F7;border-bottom:1px solid #E6E6EE}\n.wkbar i{width:9px;height:9px;border-radius:50%;background:#D5D4E1}\n.wkbar span{flex:1;margin:0 10%;height:20px;border-radius:7px;background:#FFFFFF;font-size:11px;color:#6B6A85;display:grid;place-items:center;overflow:hidden;white-space:nowrap}\n.wkvp{position:relative;flex:1;min-height:0;overflow:hidden;container-type:size;background:#FFFFFF}\n.wks{position:absolute;inset:0;animation-duration:var(--wkt);animation-iteration-count:infinite;animation-fill-mode:backwards;animation-timing-function:linear}\n.wks img{display:block;width:100%;height:auto;animation:wkscroll 8s cubic-bezier(.45,0,.25,1) infinite alternate;animation-delay:inherit}\n@keyframes wkscroll{0%,12%{transform:translateY(0)}88%,100%{transform:translateY(min(0px,calc(100cqh - 100%)))}}\n.wkph{position:absolute;bottom:-14%;width:min(250px,30%);aspect-ratio:9/19;border-radius:38px;background:#0E0D22;padding:9px;box-shadow:0 40px 80px -24px rgba(0,0,0,.6),inset 0 0 0 1.5px rgba(255,255,255,.14);left:50%;transform:translateX(-50%) rotate(-4deg);transition:transform 1s cubic-bezier(.2,.8,.2,1);box-sizing:border-box}\n.wk:hover .wkph{transform:translateX(-50%) rotate(0deg) translateY(-10px)}\n.wkdev.both .wkph{left:auto;right:7%;bottom:-10%;width:min(200px,24%);transform:rotate(4deg)}\n.wk:hover .wkdev.both .wkph{transform:rotate(0deg) translateY(-10px)}\n.wkph .wkvp{height:100%;border-radius:30px}\n.wkph::before{content:"";position:absolute;top:16px;left:50%;width:30%;height:18px;border-radius:99px;background:#0E0D22;transform:translateX(-50%);z-index:2}\n@keyframes wkf2{0%{opacity:0}5.62%{opacity:1}50.0%{opacity:1}55.62%{opacity:0}100%{opacity:0}}\n@keyframes wkf3{0%{opacity:0}3.75%{opacity:1}33.33%{opacity:1}37.08%{opacity:0}100%{opacity:0}}\n@keyframes wkf4{0%{opacity:0}2.81%{opacity:1}25.0%{opacity:1}27.81%{opacity:0}100%{opacity:0}}\n@keyframes wkf5{0%{opacity:0}2.25%{opacity:1}20.0%{opacity:1}22.25%{opacity:0}100%{opacity:0}}\n@keyframes wkf6{0%{opacity:0}1.88%{opacity:1}16.67%{opacity:1}18.55%{opacity:0}100%{opacity:0}}\n@keyframes wkf7{0%{opacity:0}1.61%{opacity:1}14.29%{opacity:1}15.9%{opacity:0}100%{opacity:0}}\n@keyframes wkf8{0%{opacity:0}1.41%{opacity:1}12.5%{opacity:1}13.91%{opacity:0}100%{opacity:0}}\n@media (prefers-reduced-motion:reduce){.wks,.wks img{animation:none!important}.wks~.wks{display:none}}\n.wk:hover .cv>div{transform:scale(1.035) translateY(-6px)}'),
    ])

print("public boards ready")


# every work card opens its own case study page (/work/{slug})
for name in ("Main.dc.html", "WorkIndex.dc.html"):
    patch(name, [('<a href="#case" class="wk pop"', '<a href="{{w.href}}" class="wk pop"')])
patch("MobileHome.dc.html", [('<sc-for list="{{works}}" as="w" hint-placeholder-count="3"><a href="CaseStudy.dc.html"', '<sc-for list="{{works}}" as="w" hint-placeholder-count="3"><a href="{{w.href}}"')])

# the "New: AI tools" pill on the dark hero keeps its light text on hover (the boards' a:hover turns links navy)
patch("Main.dc.html", [('.annc:hover{transform:translateY(-2px);box-shadow:0 16px 36px -12px rgba(14,21,18,.6);text-decoration:none}',
                        '.annc:hover{transform:translateY(-2px);box-shadow:0 16px 36px -12px rgba(14,21,18,.6);text-decoration:none;color:#FFFFFF}')])
