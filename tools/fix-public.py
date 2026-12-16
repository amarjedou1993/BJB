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
print("public boards ready")
