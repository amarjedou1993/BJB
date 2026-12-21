#!/usr/bin/env python3
"""Compile a v13 Claude Design board (.dc.html) into a React client component.

Usage: dc2jsx.py SRC.dc.html OUT.tsx [--idp PREFIX] [--root CLASS]
Keeps the board's markup, CSS, keyframes and logic as they are; only
recolours green/gold to the BJB navy/red, maps fonts to Fontsource names,
maps .dc.html links to site routes, and routes visible text through T().
"""
import colorsys, json, re, sys
from html.parser import HTMLParser

# ---------------------------------------------------------------- colours
EXPLICIT = {
    "0D5C3F": "29275F", "0A4A33": "201E4D", "0A5E3E": "29275F", "0E1512": "14132E",
    "07140E": "15143A", "08120E": "100F2C", "0B1712": "121130", "0F1D17": "1A1940",
    "1F2823": "23223F", "2C3430": "2E2D4A", "E6F0EA": "E9E9F3", "F5FAF7": "F4F4FA",
    "5B635E": "5D5C75", "47504B": "4A4964", "39423D": "3B3A55", "8A928C": "8B8AA0",
    "E3E5E1": "E1E1EA", "F3F4F1": "F4F4F7", "EEF0EC": "EFEFF4", "EEF2EE": "EEEEF4",
    "F4F4F1": "F5F5F8", "DDE0DB": "DCDCE6", "ECEEEA": "ECECF2", "D3D7D1": "D3D3DF",
    "E0A526": "EF3B42", "EBB43C": "F25A60", "F2C45A": "F47A7F", "F3D28B": "F6B3B6",
    "FBF1DA": "FBE9EA", "FCF1DA": "FCEBEC", "8A5E00": "A3191F", "6B4800": "8A151A",
    "C98A12": "CA2228", "C27A00": "B01D22", "F6D37A": "F59A9E", "F2B33D": "EE5A60",
    "FCF8F0": "F8F8FB", "F5EBD6": "F1F0F6", "EADCBD": "E3E2EE", "F3EAD8": "EDECF4",
    "7A5A2A": "4A4880", "5B4520": "3B3A6E", "CDBE9E": "C4C3D8", "FFF1D6": "FDE8E9",
    "9CC7AE": "A9A8D2", "CFE3D6": "D4D3EA", "DDE5DF": "DDDDEA", "A9BDB2": "AEADC8",
    "0F1B33": "0F1B33",
}
KEEP = {"0D7A50", "1FA971", "3FD08B", "7FD1A8", "6FD3A0", "3DDC97", "3EDC97", "E4F4EC",
        "13795B", "FFFFFF", "000000"}


def remap_hex(h):
    h = h.upper()
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if h in EXPLICIT:
        return EXPLICIT[h]
    if h in KEEP:
        return h
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    hh, l, s = colorsys.rgb_to_hls(r, g, b)
    deg = hh * 360
    if s < 0.04:
        return h
    if 75 <= deg <= 175:  # greens
        if s < 0.35 or l > 0.85:  # green-tinted neutrals and tints
            r2, g2, b2 = colorsys.hls_to_rgb(243 / 360, l, min(s, 0.3))
        else:
            r2, g2, b2 = colorsys.hls_to_rgb(243 / 360, l, s * 0.55)
    elif 25 <= deg < 75:  # gold, amber, sand
        if s < 0.45 and l > 0.6:
            r2, g2, b2 = colorsys.hls_to_rgb(243 / 360, l, min(s, 0.25))
        else:
            r2, g2, b2 = colorsys.hls_to_rgb(357 / 360, l, min(s, 0.8))
    else:
        return h
    return "%02X%02X%02X" % tuple(round(x * 255) for x in (r2, g2, b2))


def recolour(text):
    # gold used as a fill behind dark text becomes the brand red
    text = re.sub(r"(background(?:-color)?\s*:\s*)#E0A526", r"\1#CA2228", text, flags=re.I)
    text = re.sub(r"#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})\b(?![0-9A-Fa-f])",
                  lambda m: "#" + remap_hex(m.group(1)), text)

    def rgba(m):
        r, g, b = (int(x) for x in m.group(2).split(","))
        nh = remap_hex("%02X%02X%02X" % (r, g, b))
        return "%s(%d,%d,%d" % (m.group(1), int(nh[0:2], 16), int(nh[2:4], 16), int(nh[4:6], 16))
    text = re.sub(r"(rgba?)\((\s*\d+\s*,\s*\d+\s*,\s*\d+)", rgba, text)
    # %23 encoded colours inside data URIs
    text = re.sub(r"%23([0-9A-Fa-f]{6})\b", lambda m: "%23" + remap_hex(m.group(1)), text)
    return contrast(text)


# Text colours raised to WCAG AA (4.5:1) on the grounds they sit on. Only
# `color:` is touched: fills, borders and backgrounds keep the mockup's look.
TEXT_AA = {
    "8B8AA0": "696880",  # muted grey on white, paper and blush
    "807F8C": "9897AB", "7F7E8A": "9897AB",  # muted grey in the dark code windows
    "6F6E7B": "8E8DA3", "4F4E5B": "8A899E",  # explorer heads, line numbers
    "6E6D88": "64637E",  # sign-in address bar
    "C2410C": "B33A0A",  # orange on blush
    "ED5D64": "F06A70",  # red tags on the dark phone boards
    "6B736E": "5D5C75", "7A837D": "5D5C75",  # studio and client small print on tinted panels
    "8B8AA3": "696880", "8A8AA3": "696880", "8A89A6": "696880", "8A8997": "696880",  # muted grey on white
    "AEADC8": "696880", "B3B3BA": "6E6D85", "B5B9B7": "6E6D85",  # hints and "hidden" labels
}


def contrast(text):
    text = re.sub(r"(?<![-\w])(color\s*:\s*['\"]?)#(%s)\b" % "|".join(TEXT_AA),
                  lambda m: m.group(1) + "#" + TEXT_AA[m.group(2).upper()], text, flags=re.I)
    # greyed-out time slots: readable, and struck through to say they are taken
    text = re.sub(r"(?<![-\w])color\s*:\s*#(?:B4B4BA|B3B3B9)\b",
                  "color:#6E6D85;text-decoration:line-through", text, flags=re.I)
    text = text.replace("? '#B3B3B9' : '#14132E'", "? '#6E6D85' : '#14132E'")  # taken slot in the booking widget
    text = re.sub(r"(background\s*:\s*#E4E3F0\s*;\s*color\s*:\s*)#0D7A50", r"\1#0B6B46", text, flags=re.I)
    text = re.sub(r"(\.hz-aib\{[^}]*background:)#1FA971", r"\1#13795B", text)
    return text


def ink_on_red(css_block):
    """Dark text on what used to be gold now sits on red: make it white."""
    if re.search(r"background(?:-color)?\s*:\s*#CA2228", css_block, re.I):
        css_block = re.sub(r"(?<![-\w])(color\s*:\s*)#(14132E|0E1512|121130|1A1940)", r"\1#FFFFFF", css_block, flags=re.I)
    return css_block


FONTS = [("Archivo", "Archivo Variable"), ("Instrument Sans", "Instrument Sans Variable"),
         ("Reem Kufi", "Tajawal"), ("IBM Plex Sans Arabic", "Tajawal")]


def fonts(s):
    for a, b in FONTS:
        s = re.sub(r"(?<![\w ])" + re.escape(a) + r"(?! Variable)\b", b, s)
    return s

# ---------------------------------------------------------------- CSS
# Boards drawn only at 1440px get these rules on phones, so their content stacks and fits.
PHONE_PATCH = """
@media (max-width:640px){
.wrap{padding:0 18px!important}
h1.d,h1 .d{font-size:clamp(34px,10.5vw,46px)!important;line-height:1.04!important;letter-spacing:-0.02em!important}
h2.d,h2 .d,.h2{font-size:clamp(28px,8.4vw,36px)!important;line-height:1.08!important}
h3.d{font-size:22px!important}
[style*="grid-template-columns"]{grid-template-columns:minmax(0,1fr)!important}
[style*="grid-column"]{grid-column:auto!important}
[style*="grid-row"]{grid-row:auto!important}
section{padding-top:56px!important;padding-bottom:56px!important}
[style*="padding: 56px"],[style*="padding: 64px"],[style*="padding: 72px"],[style*="padding: 80px"],[style*="padding: 48px"]{padding:28px 20px!important}
[style*="position: sticky"]{position:static!important}
img,svg,video{max-width:100%}
[style*="width: 5"],[style*="width: 6"],[style*="width: 7"],[style*="width: 8"],[style*="width: 9"]{max-width:100%}
[style*="min-width"]{min-width:0!important}
:is([style*="height: 6"],[style*="height: 5"],[style*="height: 7"]):not(input){height:auto!important}
.svc{flex-direction:column;height:auto}
.pnl{flex:none!important;height:78px;width:100%}
.pnl.on{height:auto}
.pnl .lbl{bottom:auto;top:26px;inset-inline:22px 80px}
.pnl .tp{left:auto;inset-inline-end:16px;top:16px}
.pnl.on .in{position:relative;inset:auto;padding:28px 22px}
.pnl:not(.on) .in{display:none}
.pstage{width:1100px;height:660px!important;zoom:.3}
.ft-top{grid-template-columns:minmax(0,1fr)!important;gap:32px!important}
.ft-mid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;column-gap:20px!important}
.ft-col{min-width:0;overflow-wrap:anywhere}
.mrow:has(>.btn){flex-wrap:wrap}
.mrow:has(>.tag){flex-wrap:wrap;row-gap:6px}
.mrow:has(>.tag)[style*="height"]{height:auto!important;min-height:46px;padding-block:8px!important}
.pgrid{grid-template-columns:minmax(0,1fr)!important}
.pgrid>*{min-width:0}
.pst{min-width:0}
.pst .mrow,.pkph .mrow{flex-wrap:wrap;row-gap:4px}
.pkfacts{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}
.pkfacts>*{min-width:0}
}
@media (max-width:390px){
.pstage{zoom:.27}
.pkst{min-height:0;grid-template-columns:minmax(0,1fr)!important}
.pkx{grid-template-columns:minmax(0,1fr)!important}
.pkseg,.seg{max-width:100%;overflow-x:auto;scrollbar-width:none}
.pkseg>*,.seg>*{white-space:nowrap;flex:none}
.vbox{grid-template-columns:minmax(0,1fr)!important;height:auto}
.vbox>*{height:440px;min-width:0}
.ft-form{max-width:100%;min-width:0}
}
"""


def scope_css(css, root):
    out, i, n = [], 0, len(css)

    def scope_sel(sel):
        parts = []
        for p in split_top(sel, ","):
            p = p.strip()
            if not p:
                continue
            if re.match(r"^(html|body)\b", p):
                p = re.sub(r"^(html|body)\b", "", p).strip()
                parts.append("." + root + (" " + p if p else ""))
            elif re.match(r"^\.%s(?![\w-])" % re.escape(root), p):
                parts.append(p)
            elif p.startswith(":root"):
                parts.append("." + root)
            else:
                parts.append("." + root + " " + p)
        return ",".join(parts)

    while i < n:
        j = css.find("{", i)
        if j < 0:
            out.append(css[i:])
            break
        sel = css[i:j].strip()
        # find matching brace
        depth, k = 0, j
        while k < n:
            if css[k] == "{":
                depth += 1
            elif css[k] == "}":
                depth -= 1
                if depth == 0:
                    break
            k += 1
        body = css[j + 1:k]
        if sel.startswith("@media") or sel.startswith("@supports") or sel.startswith("@container"):
            out.append(sel + "{" + scope_css(body, root) + "}")
        elif sel.startswith("@"):
            out.append(sel + "{" + body + "}")
        else:
            out.append(scope_sel(sel) + "{" + ink_on_red(body) + "}")
        i = k + 1
    return "".join(out)


def split_top(s, ch):
    parts, depth, q, cur = [], 0, None, ""
    for c in s:
        if q:
            cur += c
            if c == q:
                q = None
            continue
        if c in "\"'":
            q = c
        elif c == "(":
            depth += 1
        elif c == ")":
            depth -= 1
        if c == ch and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += c
    parts.append(cur)
    return parts

# ---------------------------------------------------------------- markup
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
TAGCASE = {t.lower(): t for t in ["linearGradient", "radialGradient", "clipPath", "textPath", "feGaussianBlur",
                                  "animateTransform", "foreignObject", "feOffset", "feBlend", "feColorMatrix",
                                  "feMerge", "feMergeNode", "feFlood", "feComposite", "feTurbulence",
                                  "feDisplacementMap", "feDropShadow", "animateMotion"]}
ATTRCASE = {a.lower(): a for a in [
    "viewBox", "preserveAspectRatio", "patternUnits", "patternTransform", "patternContentUnits", "gradientUnits",
    "gradientTransform", "spreadMethod", "textLength", "lengthAdjust", "markerWidth", "markerHeight", "refX", "refY",
    "stdDeviation", "filterUnits", "maskUnits", "maskContentUnits", "clipPathUnits", "pathLength", "startOffset",
    "attributeName", "repeatCount", "keyTimes", "keySplines", "calcMode", "baseFrequency", "numOctaves",
    "primitiveUnits", "tabIndex", "readOnly", "maxLength", "minLength", "autoComplete", "autoFocus", "spellCheck",
    "inputMode", "enterKeyHint", "colSpan", "rowSpan", "contentEditable", "crossOrigin", "dateTime", "encType",
    "noValidate", "srcSet", "allowFullScreen", "playsInline", "autoPlay", "onClick", "onChange", "onSubmit",
    "onInput", "onMouseMove", "onMouseLeave", "onMouseEnter", "onAnimationEnd", "onKeyDown", "onFocus", "onBlur",
    "onScroll", "onMouseDown", "onPointerDown", "onPointerUp", "onTransitionEnd", "accessKey", "formNoValidate", "hrefLang",
    "itemProp", "useMap", "srcDoc", "fetchPriority", "popoverTarget", "onDragOver", "onDragLeave", "onDragEnter", "onDrop"]}
SPECIAL = {"class": "className", "for": "htmlFor", "xlink:href": "xlinkHref", "xml:space": "xmlSpace",
           "xmlns:xlink": "xmlnsXlink", "http-equiv": "httpEquiv", "accept-charset": "acceptCharset"}
TEXT_ATTRS = {"aria-label", "placeholder", "title", "alt", "aria-description", "aria-roledescription"}
ROUTES = {"Main": "/", "WorkIndex": "/work", "Services": "/services", "AI": "/ai", "HowWeWork": "/how-we-work",
          "About": "/about", "Packages": "/packages", "Privacy": "/privacy", "Careers": "/careers", "Terms": "/terms",
          "SignIn": "/sign-in", "SignInTeam": "/sign-in/team", "StartProject": "/start", "StartReview": "/start",
          "CaseStudy": "/work/fleetline", "Contact": "/contact", "ClientSpace": "/client", "Client": "/client",
          "Admin": "/admin", "NotFound": "/404"}


class Node:
    def __init__(self, tag, attrs):
        self.tag, self.attrs, self.kids = tag, attrs, []


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", [])
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].kids.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].kids.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        for k in range(len(self.stack) - 1, 0, -1):
            if self.stack[k].tag == tag:
                del self.stack[k:]
                return

    def handle_data(self, d):
        self.stack[-1].kids.append(d)


class Gen:
    def __init__(self, idp):
        self.idp = idp
        self.scope = []
        self.anc = []

    def expr(self, e):
        e = e.strip()
        if e in ("true", "false", "null") or re.match(r"^-?\d", e) or e.startswith(("'", '"')):
            return e
        parts = e.split(".")
        head = parts[0] if parts[0] in self.scope else "v." + parts[0]
        return head + "".join("?." + p for p in parts[1:])

    def interp(self, s):
        """Return a JS expression for an attribute or text value with {{ }}."""
        segs = re.split(r"\{\{(.*?)\}\}", s)
        if len(segs) == 3 and segs[0] == "" and segs[2] == "":
            return self.expr(segs[1]), True
        if len(segs) == 1:
            return json.dumps(s), False
        out = "`"
        for i, sg in enumerate(segs):
            if i % 2:
                out += "${" + self.expr(sg) + " ?? ''}"
            else:
                out += sg.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
        return out + "`", True

    def ids(self, val):
        if not self.idp or val is None:
            return val
        return val

    def style(self, s):
        props = []
        for decl in split_top(s, ";"):
            if ":" not in decl:
                continue
            k, val = decl.split(":", 1)
            k, val = k.strip(), val.strip()
            if not k:
                continue
            if not k.startswith("--"):
                k = re.sub(r"^-(webkit|moz|ms)-", lambda m: m.group(1).capitalize() + "-", k)
                k = re.sub(r"-([a-z])", lambda m: m.group(1).upper(), k)
                if k.startswith("Ms"):
                    k = "ms" + k[2:]
            js, _ = self.interp(val)
            props.append(json.dumps(k) + ": " + js)
        return "{{" + ", ".join(props) + "}}"

    def href(self, val):
        if "{{" in val:
            js, _ = self.interp(val)
            # a bound "#x" on a board whose ids are prefixed must point at the prefixed id too
            return "{H(" + js + (", " + json.dumps(self.idp) if self.idp else "") + ")}"
        if val.startswith("#") and self.idp and len(val) > 1:
            return json.dumps("#" + self.idp + val[1:])
        return "{H(" + json.dumps(val) + ")}"

    def attrs(self, node):
        out = []
        names = {a for a, _ in node.attrs}
        for a, val in node.attrs:
            if a.startswith("hint-") or a == "data-dc-script":
                continue
            if a == "style":
                out.append("style=" + self.style(val or ""))
                continue
            if a == "href" and node.tag == "a":
                out.append("href=" + self.href(val or ""))
                continue
            if a in ("id", "for", "aria-controls", "aria-labelledby", "aria-describedby", "list", "form") and self.idp and val and "{{" not in val:
                val = " ".join(self.idp + x for x in val.split())
            if self.idp and val and "url(#" in val:
                val = val.replace("url(#", "url(#" + self.idp)
            if self.idp and a == "href" and val and val.startswith("#"):
                val = "#" + self.idp + val[1:]
            name = SPECIAL.get(a) or ATTRCASE.get(a) or a
            if "-" in name and not name.startswith(("aria-", "data-")):
                name = re.sub(r"-([a-z])", lambda m: m.group(1).upper(), name)
            if node.tag in ("input", "textarea", "select") and name in ("value", "checked") and "onchange" not in names and "oninput" not in names:
                name = "defaultValue" if name == "value" else "defaultChecked"
            if node.tag == "option" and name == "selected":
                continue
            if val is None:
                out.append(name)
                continue
            js, dyn = self.interp(val)
            if a in TEXT_ATTRS:
                js = "T(" + js + ")"
                dyn = True
            if name == "dir" and not dyn:
                out.append('dir=' + json.dumps(val))
                continue
            out.append(name + "={" + js + "}" if dyn else name + "=" + js)
        return (" " + " ".join(out)) if out else ""

    def text(self, t, pre):
        if not pre:
            t = re.sub(r"\s+", " ", t)
        if t == "":
            return ""
        if t.strip() == "":
            return '{" "}'
        segs = re.split(r"(\{\{.*?\}\})", t)
        out = []
        for sg in segs:
            if not sg:
                continue
            m = re.match(r"^\{\{(.*)\}\}$", sg)
            if m:
                out.append("{T(" + self.expr(m.group(1)) + ")}")
            else:
                out.append("{T(" + json.dumps(sg) + ")}")
        return "".join(out)

    def is_old_logo(self, n):
        if n.tag != "svg":
            return None
        a = dict(n.attrs)
        if a.get("viewbox") != "0 0 32 32":
            return None
        paths = [k for k in n.kids if isinstance(k, Node) and k.tag == "path"]
        if len(paths) < 2 or not dict(paths[0].attrs).get("d", "").startswith("M16 1 31 16"):
            return None
        fill = dict(paths[0].attrs).get("fill", "").upper()
        dark = any(re.search(r"(^|[\s-])(ft|hz|dark|night|foot|side|sb|nv|xapp|xcardx)", c or "") for c in self.anc)
        tone = "onDark" if fill in ("#FFFFFF", "#FFF") or dark else "color"
        return '<LogoMark tone="%s" size={%s} />' % (tone, a.get("width", "30"))

    def node(self, n, pre=False):
        if isinstance(n, str):
            return self.text(n, pre)
        tag = n.tag
        if tag in ("helmet", "script", "x-dc"):
            return "".join(self.node(k, pre) for k in n.kids) if tag == "x-dc" else ""
        logo = self.is_old_logo(n)
        if logo:
            return logo
        if tag == "sc-for":
            a = dict(n.attrs)
            lst = self.interp(a["list"])[0]
            var = a.get("as", "item")
            self.scope.append(var)
            inner = "".join(self.node(k, pre) for k in n.kids)
            self.scope.pop()
            return "{(%s || []).map((%s, %s__i) => <React.Fragment key={%s__i}>%s</React.Fragment>)}" % (
                lst, var, var, var, inner)
        if tag == "sc-if":
            a = dict(n.attrs)
            cond = self.interp(a["value"])[0]
            inner = "".join(self.node(k, pre) for k in n.kids)
            return "{%s ? <>%s</> : null}" % (cond, inner)
        if tag == "dc-import":
            a = dict(n.attrs)
            name = a.pop("name")
            props = " ".join('%s=%s' % (re.sub(r"[^\w]", "_", k), json.dumps(v)) for k, v in a.items() if not k.startswith("hint-") and v is not None)
            if "lang" not in a:
                props += " lang={this.props.lang}"
            return "<%s %s T={this.props.T} patch={this.props.patch} />" % (name, props)
        jtag = TAGCASE.get(tag, tag)
        if jtag == "a":
            jtag = "L"
        # BJB's own dropdown and date field replace the browser's (src/components/ui/pick.tsx)
        if tag == "select":
            jtag = "Pick"
        if tag == "input" and (dict(n.attrs).get("type") or "") == "date":
            n.attrs = [(k, v) for k, v in n.attrs if k != "type"]
            jtag = "DatePick"
        if tag == "textarea":
            txt = "".join(k for k in n.kids if isinstance(k, str))
            at = self.attrs(n)
            if txt.strip() and "defaultValue" not in at and "value=" not in at:
                at += " defaultValue={T(%s)}" % json.dumps(txt)
            return "<textarea%s />" % at
        at = self.attrs(n)
        if tag in VOID:
            return "<%s%s />" % (jtag, at)
        ispre = pre or tag == "pre"
        _a = dict(n.attrs)
        # class names, plus a marker when the element paints a dark navy background inline
        _dark_bg = re.search(r"background[^;]*#(29275F|15143A|14132E|201E4D|1B193C|363371)", _a.get("style") or "", re.I)
        self.anc.append((_a.get("class") or "") + (" dark" if _dark_bg else ""))
        inner = "".join(self.node(k, ispre) for k in n.kids)
        self.anc.pop()
        return "<%s%s>%s</%s>" % (jtag, at, inner, jtag)


def fix_links(raw):
    """The boards point their calls to action at placeholder anchors that no page has.
    "#scope" (every "Start a project" link, the footer form and its picks) goes to the start
    form; the "Write to us" button of the closing "Let's build yours" band goes to the contact
    form. Anchors kept are the ones whose target is on the page."""
    raw = raw.replace('href="#scope"', 'href="StartProject.dc.html"')
    # the project cards open the case study (the boards have one), "See work" the work page
    raw = raw.replace('<a href="#case" class="wk pop"', '<a href="CaseStudy.dc.html" class="wk pop"')
    if 'id="work"' not in raw:
        raw = re.sub(r'href="#work"([^>]*>\s*\{\{tx\.pkWork\}\})', r'href="WorkIndex.dc.html"\1', raw)
    # every footer's "Cookies" link opens the cookies section of the privacy page
    raw = raw.replace('<a href="#top">Cookies</a>', '<a href="#cookie-settings">Cookie settings</a>')
    raw = add_cookies(raw)
    # how long job applications are kept (the Careers page links here)
    raw = re.sub(r'(<div id="p5" [^>]*><h2 [^>]*>How long we keep it</h2><p [^>]*>[^<]*</p>)', lambda m: m.group(1) + '<p style="margin: 0">Job applications and CVs: 12 months after your last exchange with us, then deleted. Only the people hiring see them.</p>' if 'Job applications and CVs' not in raw else m.group(1), raw, count=1)
    # a fifth footer link, shown only when the site sets it (Careers, while a role is open)
    raw = raw.replace('<a href="{{fc.dh}}">{{fc.d}}</a></div>', '<a href="{{fc.dh}}">{{fc.d}}</a><sc-if value="{{fc.e}}" hint-placeholder-val="{{ false }}"><a href="{{fc.eh}}">{{fc.e}}</a></sc-if></div>')
    # the giant footer word rises into place as the page scrolls; until it settles it lies over the
    # footer's bottom links (Privacy, Cookies...), so it must let clicks through
    raw = raw.replace(".ft-word{position:relative;", ".ft-word{position:relative;pointer-events:none;")
    # the legal pages' "On this page" list is sticky beside the text; on a phone it sits above
    # the text, where sticking would cover what scrolls under it
    if '<nav aria-label="On this page" style="position: sticky' in raw and "lgnav" not in raw:
        raw = raw.replace('<nav aria-label="On this page" style="', '<nav aria-label="On this page" class="lgnav" style="', 1)
        raw = raw.replace("</helmet>", "<style>@media (max-width:900px){.lgnav{position:static!important}}</style></helmet>", 1)
    return re.sub(r'href="#top"([^>]*>\s*\{\{tx\.write\}\})', r'href="Contact.dc.html#contact"\1', raw)


COOKIE_ROWS = [
    ("better-auth.session_token", "Keeps you signed in to your client space or the studio.", "30 days, or until you sign out"),
    ("NEXT_LOCALE", "Remembers the language you chose: English, French or Arabic.", "Until you close the browser"),
    ("better-auth.two_factor", "BJB team only: holds the sign-in while the authenticator code is typed.", "10 minutes"),
    ("better-auth.trust_device", "BJB team only: skips the authenticator code on a computer marked as trusted.", "30 days"),
    ("bjb_consent", "Remembers what you chose in the cookie settings, so we do not ask again.", "12 months"),
]


def add_cookies(raw):
    """The privacy page gets a Cookies section (before "Your rights") and a link to it in its
    "On this page" list, with a button that opens the cookie settings (src/components/cookie-consent.tsx)."""
    # recolour() has already run, so match the section and its nav link whatever their colours
    m = re.search(r'<div id="p6" (style="[^"]*")><h2 ([^>]*)>Your rights</h2>', raw)
    if not m or 'id="cookies"' in raw:
        return raw
    anchor, h2 = m.group(0), m.group(2)
    # one card per cookie: name and duration on top, what it does below (reads well at any width)
    rows = "".join(
        '<div style="display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 14px; background: #F3F4F1">'
        '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 16px">'
        '<code dir="ltr" style="font-size: 14px; font-weight: 600; color: #0E1512; white-space: nowrap">%s</code>'
        '<span style="font-size: 13.5px; color: #5B635E">%s</span></div>'
        '<p style="margin: 0; font-size: 15px; line-height: 1.55">%s</p></div>' % (n, h, w)
        for n, w, h in COOKIE_ROWS)
    section = (
        '<div id="cookies" style="display: flex; flex-direction: column; gap: 10px; scroll-margin-top: 100px"><h2 ' + h2 + '>Cookies</h2>'
        '<p style="margin: 0">The cookies below are the ones the site needs to work, so they are always on. No advertising, no tracking across sites, and nothing is sold or shared. Visit statistics and preferences are only used if you accept them.</p>'
        '<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 4px">' + rows + '</div>'
        '<p style="margin: 0">The start form also keeps your answers on your own device (in your browser, not in a cookie) so you can finish later. It is deleted when you send the form.</p>'
        '<p style="margin: 0">Visit statistics are counted without identifying you, and only if you accept them. You can change your choice at any time.</p>'
        '<a href="#cookie-settings" class="btn bo" style="align-self: flex-start; min-height: 46px">Cookie settings</a></div>')
    raw = raw.replace(anchor, recolour(section) + anchor)
    return re.sub(r'<a href="#p6"([^>]*)>Your rights</a>', lambda n: '<a href="#cookies"' + n.group(1) + '>Cookies</a>' + n.group(0), raw, count=1)


def compile_board(src, out, idp="", root_cls="pg", rtl_root=False, phone_patch=False):
    raw = open(src, encoding="utf-8").read()
    raw = recolour(raw)
    raw = fix_links(raw)
    # phone studio and client space: the screen title is the page's h1
    raw = raw.replace('<b class="d" style="font-size: 21px">{{title}}</b>', '<h1 class="d" style="margin: 0; font-size: 21px">{{title}}</h1>')
    raw = raw.replace('<b class="d" style="flex: 1; font-size: 22px">{{title}}</b>', '<h1 class="d" style="flex: 1; margin: 0; font-size: 22px">{{title}}</h1>')
    # the site layout already holds the page's one <main>: a board's own becomes a div
    raw = re.sub(r"<main\b", '<div data-main=""', raw).replace("</main>", "</div>").replace(".pg>main", ".pg>[data-main]")
    # BJB's Arabic type is Tajawal (Amar, 16 Dec): font stacks and the type labels shown in the boards
    raw = raw.replace("Reem Kufi", "Tajawal").replace("IBM Plex Sans Arabic", "Tajawal")
    m = re.search(r"<helmet>(.*?)</helmet>", raw, re.S)
    helmet = m.group(1) if m else ""
    css = "\n".join(re.findall(r"<style>(.*?)</style>", helmet, re.S))
    css = fonts(css)
    sm = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', raw, re.S)
    script = sm.group(1) if sm else "class Component extends DCLogic { renderVals(){ return {}; } }"
    body = raw[m.end():sm.start()] if m else raw
    body = body.replace("</x-dc>", "")
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    # fonts named in inline styles and svg attributes
    body = re.sub(r"(font-family(?::|=\")[^;\"]*)", lambda mm: fonts(mm.group(1)), body)
    body = re.sub(r'style="([^"]*)"', lambda mm: 'style="' + ink_on_red(mm.group(1)) + '"', body)
    p = P()
    p.feed(body)
    g = Gen(idp)
    tops = [k for k in p.root.kids if isinstance(k, Node)]
    # find the root element to add our root class
    if rtl_root:
        first = next((k for k in p.root.kids if isinstance(k, Node)), None)
        if first is not None:
            first.attrs = [(a, v) for a, v in first.attrs if a != "dir"] + [("dir", "{{__dir}}")]
    jsx = "".join(g.node(k) for k in p.root.kids if not (isinstance(k, str) and not k.strip()))
    # Logo: the name "BJB" is the logo, drawn as SVG (LogoMark). Where the board writes "BJB"
    # in text beside the old mark, that text becomes the SVG wordmark at the same letter height;
    # "BJB SUARL" becomes the wordmark followed by "SUARL". Elsewhere (badges, app sidebars) the
    # wordmark takes the old mark's place.
    jsx = re.sub(r'<LogoMark (tone="\w+") size=\{\d+\} />(?:\{" "\})?<b className="d" style=\{\{"fontSize": "(\d+)px"[^}]*\}\}>\{T\("BJB"\)\}</b>',
                 r'<LogoMark \1 cap={\2} />', jsx)
    jsx = re.sub(r'<LogoMark (tone="\w+") size=\{\d+\} />(<b className="d" style=\{\{"fontSize": "(\d+)px"[^}]*\}\}>)\{T\("BJB SUARL"\)\}</b>',
                 r'<LogoMark \1 cap={\3} />\2{"SUARL"}</b>', jsx)
    # Inside the dark app badges the wordmark is white.
    jsx = re.sub(r'(<span className="xapp"[^>]*>|<span style=\{\{[^}]*"background": "#14132E"[^}]*\}\}>)<LogoMark tone="color"',
                 r'\1<LogoMark tone="onDark"', jsx)
    # The giant footer word already spells B J B: the small mark after it goes.
    jsx = re.sub(r'(<span>\{T\("B"\)\}</span>)<LogoMark tone="\w+" size=\{\d+\} />', r'\1', jsx)
    root_el = next((k for k in tops if k.tag not in ("helmet",)), None)
    rc = None
    if root_el is not None:
        rc = (dict(root_el.attrs).get("class") or "").split()
        rc = rc[0] if rc and "{{" not in rc[0] else None
    scope_root = rc or root_cls
    if phone_patch:
        css += PHONE_PATCH
    css = scope_css(css, scope_root)
    if idp:
        css = css.replace("url(#", "url(#" + idp)
    imports = re.findall(r'<dc-import name="(\w+)"', body)
    code = ['// Generated from %s by v13tools/dc2jsx.py. Do not edit by hand.' % src.split("/")[-1],
            '// @ts-nocheck',
            '/* eslint-disable */',
            '"use client";',
            'import * as React from "react";',
            'import { DCLogic, H, L, LogoMark, idT } from "../runtime";',
            'import { DatePick, Pick } from "@/components/ui/pick";',
            ]
    for name in sorted(set(imports)):
        code.append('import %s from "./%s";' % (name, kebab(name)))
    code.append(script.strip())
    code.append("const CSS = %s;" % json.dumps(css, ensure_ascii=False))
    code.append("""
export default class Board extends Component {
  constructor(p) {
    super(p);
    if (this.state && "lang" in this.state && p.lang) this.state = { ...this.state, lang: p.lang };
  }
  componentDidUpdate(pp) {
    if (pp.lang !== this.props.lang && this.state && "lang" in this.state) this.setState({ lang: this.props.lang });
  }
  render() {
    let v = this.renderVals() || {};
    if (this.props.patch) v = this.props.patch(v, this) || v;
    v.__dir = this.props.lang === "ar" ? "rtl" : "ltr";
    const T = this.props.T || idT;
    return (<>
<style dangerouslySetInnerHTML={{ __html: CSS }} />
%s
</>);
  }
}
""" % jsx)
    open(out, "w", encoding="utf-8").write("\n".join(code))


def kebab(n):
    return re.sub(r"(?<!^)([A-Z])", r"-\1", n).lower()


def jsx_with_imports(jsx):
    # <dc-import name="X" a="b"> -> <X a="b" lang T patch />
    def rep(m):
        name = m.group(1)
        rest = m.group(2)
        return "<%s%s lang={this.props.lang} T={this.props.T} H={this.props.H} />" % (name, rest)
    jsx = re.sub(r"<dc-import name=\{?\"?(\w+)\"?\}?([^>]*)></dc-import>", rep, jsx)
    return jsx


if __name__ == "__main__":
    args = sys.argv[1:]
    idp = ""
    if "--idp" in args:
        k = args.index("--idp")
        idp = args[k + 1]
        del args[k:k + 2]
    rtl = "--rtl-root" in args
    ph = "--phone" in args
    args = [a for a in args if a not in ("--rtl-root", "--phone")]
    compile_board(args[0], args[1], idp, rtl_root=rtl, phone_patch=ph)
