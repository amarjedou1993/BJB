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
print("public boards ready")
