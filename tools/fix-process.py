#!/usr/bin/env python3
"""Fits the "How we work" animated stage (home and How we work boards) to its real width.

The Build and Launch scenes were drawn for a stage about 900px wide, but on the page the stage
is about 740px, so the right-hand panels were squeezed and their text overlapped. The panels now
split the stage by percentage, and the Launch scene's small text is lighter so it reads on navy.
Safe to run again.
"""
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "design" / "v13"
REPS = [
    # Build: code window on the left, preview on the right
    ("left: 36px; top: 84px; width: 500px; bottom: 36px;", "left: 36px; top: 84px; width: calc(58% - 36px); bottom: 36px;"),
    ("left: 576px; right: 36px; top: 84px; bottom: 36px;", "left: calc(58% + 16px); right: 36px; top: 84px; bottom: 36px;"),
    # Launch: dashboard on the left, notifications on the right
    ("left: 36px; top: 84px; width: 470px; bottom: 36px; border-radius: 22px; background: rgba(255,255,255,.05);",
     "left: 36px; top: 84px; width: calc(54% - 36px); bottom: auto; border-radius: 22px; background: rgba(255,255,255,.08);"),
    ("left: 536px; right: 36px; top: 110px;", "left: calc(54% + 16px); right: 36px; top: 84px;"),
]
LAUNCH_COLOURS = [("#9AA59D", "#C9C8E4"), ("#7E8A82", "#A9A8CC"), ("background: rgba(255,255,255,.06); padding: 16px", "background: rgba(255,255,255,.1); padding: 16px")]

for name in ("Main.dc.html", "HowWeWork.dc.html"):
    p = ROOT / name
    s = p.read_text(encoding="utf-8")
    for old, new in REPS:
        if new in s:
            continue
        if s.count(old) != 1:
            sys.exit(f"{name}: expected one '{old[:50]}', found {s.count(old)}")
        s = s.replace(old, new)
    # the Launch notifications share the class "sl" with a 120px slider elsewhere on the page
    fix = ".pgrid .sl{width:auto;height:auto}"
    if fix not in s:
        i = s.index("</style>")
        s = s[:i] + fix + "\n" + s[i:]
    a = s.index("Launch day and every week after")
    b = s.index("</section>", a)
    part = s[a:b]
    for old, new in LAUNCH_COLOURS:
        part = part.replace(old, new)
    s = s[:a] + part + s[b:]
    p.write_text(s, encoding="utf-8", newline="")
