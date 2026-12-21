#!/usr/bin/env python3
"""Builds design/v13/AdminLive.dc.html: the v13 studio (admin) board wired to the database.
Same markup, cards and animations as Admin.dc.html. Today, the studio inbox and the invoices
show real data from loadAdminSpace() (src/lib/admin-space.ts), and their buttons call the
server actions in src/app/[locale]/admin/actions.ts. The pipeline, showcases, reviews and
site content views are in tools/admin-live-views.py and tools/admin-live-views.logic.js."""
import sys

src = open("design/v13/Admin.dc.html", encoding="utf-8").read()


def rep(old, new, count=1):
    global src
    n = src.count(old)
    if n != count:
        sys.exit("expected %d, found %d: %s" % (count, n, old[:140]))
    src = src.replace(old, new)


def cut(start, end, new):
    """Replaces everything from `start` up to and including `end` (first match after start)."""
    global src
    i = src.find(start)
    if i < 0:
        sys.exit("not found: " + start[:140])
    j = src.find(end, i)
    if j < 0:
        sys.exit("end not found: " + end[:140])
    src = src[:i] + new + src[j + len(end):]


PHONE_BAR = '<div class="xsbar"><b>9:41</b><span><i></i><i></i><i></i><svg width="14" height="8" viewBox="0 0 14 8" aria-hidden="true"><rect x=".5" y=".5" width="11" height="7" rx="2" fill="none" stroke="currentColor"></rect><rect x="2" y="2" width="7" height="4" rx="1" fill="currentColor"></rect></svg></span></div>'
AV = lambda v, s: ('<svg class="av" width="%d" height="%d" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="{{%s.bg}}"></rect><path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{%s.shirt}}"></path><rect x="17" y="22" width="6" height="7" fill="{{%s.skin}}"></rect><circle cx="20" cy="17.5" r="7" fill="{{%s.skin}}"></circle><path d="{{%s.hair}}" fill="{{%s.hc}}"></path></svg>' % (s, s, v, v, v, v, v, v))

# ---------------------------------------------------------------- styles
# The board shows the studio as a Mac window on a wallpaper. The real admin is a full-screen
# dashboard: no wallpaper, no window chrome; every view scrolls inside the screen.
# (dc2jsx: keep each @media on one line, with no comment right before it; grids use minmax(0,1fr).)
DASH_CSS = r"""
.xdesk{height:100vh;height:100dvh;min-height:420px;padding:0;background:#F6F6F9}
.xwall,.xtl{display:none}
.xwin{height:100%;border-radius:0;box-shadow:none;grid-template-columns:272px minmax(0,1fr);grid-template-rows:minmax(0,1fr);animation:none}
.xsb.dark{background:#14132E;backdrop-filter:none;-webkit-backdrop-filter:none;padding:20px 14px 14px;gap:8px;overflow-y:auto;overscroll-behavior:contain;min-height:0;scrollbar-width:none}
.xsb.dark .xgl{color:#9897AB}
.zlr:has(.zsw[aria-checked="false"]) .zlgo{opacity:.45;filter:grayscale(1)}
.xsb.dark>*{flex-shrink:0}.xsb.dark>.xnav{flex:1 0 auto}
.xsb.dark::-webkit-scrollbar{display:none}
.xsb.dark::-webkit-scrollbar-thumb{background:rgba(255,255,255,.28);border-radius:6px}
.xsb.dark::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,.42)}
.xsb.dark::-webkit-scrollbar-track{background:transparent}
.xsb.dark .xproj{margin-bottom:4px}
.xsb.dark .xit{min-height:40px}
.xsb.dark .xit.on{background:rgba(255,255,255,.12);box-shadow:inset 3px 0 0 #EF3B42}
.xsb.dark .xit.on:dir(rtl){box-shadow:inset -3px 0 0 #EF3B42}
.xsb.dark .xit>svg{color:#A9A8C2;transition:color .2s}
.xsb.dark .xit:hover>svg,.xsb.dark .xit.on>svg{color:#FFFFFF}
.xsb .xgl{margin-top:12px}
.xmain{height:100%;background:#F6F6F9}
.xpage{height:100%;padding:34px 40px 60px;background:#F6F6F9;scrollbar-width:thin}
.xinbox{height:100%;grid-template-columns:380px minmax(0,1fr)}
.xml,.xrp{min-height:0}
.xlist,.xrs{scrollbar-width:thin}
.xrp{background:#F6F6F9}
.xbento{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.zhero{height:auto;min-height:330px;grid-template-columns:minmax(0,1fr) 300px}
.zk{min-height:84px}
.zinv{grid-template-columns:minmax(0,1fr) 340px;gap:18px}
.zir{grid-template-columns:auto minmax(0,1fr) auto auto auto auto}
.zirn{min-width:0}.zirn b,.zirn small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zlead{grid-template-columns:190px minmax(0,1fr)}
.zlate{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}
.zrcpt{grid-template-columns:auto minmax(0,1fr)}
.zmatch,.zscope,.zdraft,.zlinv{min-width:0}
.zfit{justify-content:flex-start}
.zlive small{white-space:nowrap}
.xp,.xsubj,.xmr2,.xmr3,.zcm>span,.zrvp p,.zirn small,.zsx b,.xrb{unicode-bidi:plaintext}
.zbars{min-height:170px;grid-template-columns:repeat(12,minmax(0,1fr))}
.xseg button{white-space:nowrap;padding:0 8px}
.zlinv .xstamp{white-space:nowrap;flex:none}.zlinv>.mrow{gap:10px;align-items:flex-start}.zlinv>.mrow>.mrow{min-width:0}
.zlate .xnote{min-height:180px}.zlive svg{flex:none;width:72px}
.zsg{grid-template-columns:repeat(2,minmax(0,1fr))}
.zdraft p{unicode-bidi:plaintext}
.zmeth:empty{visibility:hidden}
.zil .xseg{width:auto!important;min-width:280px}.zil .xseg button{white-space:nowrap}
.zfgd{animation:zfit 1.6s cubic-bezier(.2,.8,.2,1) .3s forwards}
.xshot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
.zrcimg{position:absolute;inset:30px 0 0;width:100%;height:calc(100% - 30px);object-fit:contain;background:#FFFFFF}
.zrc>*,.zrcl>span{flex-shrink:0}.zrc{overflow:hidden auto;scrollbar-width:thin}.zrcl>span{gap:8px}.zrcl>span>*{min-width:0}.zrcl>span>b{text-align:end;overflow-wrap:anywhere}
a.xbchip{text-decoration:none}
.xerr{font-size:13px;font-weight:600;color:#B4462F}
.xnote{width:100%;box-sizing:border-box;min-height:84px;resize:vertical;border:1px solid #E3E5E1;border-radius:14px;padding:12px 14px;font:inherit;font-size:14px;line-height:1.55;background:#FFFFFF;color:inherit}
.xnote:focus{outline:2px solid #29275F;outline-offset:1px}
.zdraft textarea.xnote{background:rgba(255,255,255,.7)}
.xrejx{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:16px;background:#FDECEC}
.xrejx b{font-size:13.5px;color:#B4462F}
.xbad{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:#FDECEC;color:#B4462F;font-size:13.5px;font-weight:600;line-height:1.5}
.zconv{display:flex;flex-direction:column;gap:10px}
.zcm{display:flex;gap:10px;align-items:flex-start;max-width:86%}
.zcm.team{align-self:flex-end;flex-direction:row-reverse}
.zcm>span{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:16px;background:#FFFFFF;box-shadow:0 0 0 1px #E8E8EF;font-size:14px;line-height:1.55;white-space:pre-line;min-width:0}
.zcm.team>span{background:#29275F;color:#FFFFFF;box-shadow:none}
.zcm small{font-size:11.5px;opacity:.7}
.zfiles{display:flex;flex-wrap:wrap;gap:8px}
.zfile{display:inline-flex;align-items:center;gap:8px;max-width:100%;padding:8px 12px;border-radius:12px;background:#FFFFFF;box-shadow:0 0 0 1px #E8E8EF;color:inherit;text-decoration:none;font-size:13px;font-weight:600}
.zfile span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zreq{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.zreq>span{display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:16px;background:#FFFFFF;box-shadow:0 0 0 1px #E8E8EF;min-width:0}
.zreq small{font-size:12px;color:#5B635E}.zreq b{font-size:15px}
.xsheetbg{position:fixed;inset:0;z-index:60;background:rgba(20,19,46,.45);display:grid;place-items:center;padding:24px;animation:xin .3s ease both}
.xsheet{width:min(560px,100%);max-height:calc(100dvh - 48px);overflow:auto;display:flex;flex-direction:column;gap:14px;padding:26px 28px;border-radius:24px;background:#FFFFFF;box-shadow:0 40px 90px -30px rgba(20,19,46,.6)}
.xsheet h2{margin:0;font-size:24px}
.xfld{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#3B3A55}
.xfld input,.xfld select{min-height:44px;border:1px solid #E3E5E1;border-radius:12px;padding:0 12px;font:inherit;font-size:14.5px;background:#FFFFFF;color:#0E1512;box-sizing:border-box;width:100%}
.xfld input:focus,.xfld select:focus{outline:2px solid #29275F;outline-offset:1px}
.xrow2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.zempty2{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:100%;padding:40px;text-align:center;color:#5B635E}
.zempty2 b{font-size:20px;color:#0E1512}
.xbusy{opacity:.6;pointer-events:none}
.zir .btn{white-space:nowrap;min-width:92px}
.zmeth{min-width:124px;text-align:center;box-sizing:border-box}.zira{min-width:84px;text-align:end}.zir>em.xpill{min-width:132px;justify-content:center;text-align:center;box-sizing:border-box}
@media (max-width:1440px){.xwin{grid-template-columns:256px minmax(0,1fr)}.xpage{padding:30px 32px 56px}.xinbox{grid-template-columns:340px minmax(0,1fr)}.xrs{padding:22px 24px 20px}.xcomp{padding:12px 24px 18px}}
@media (max-width:1366px){.zhero{grid-template-columns:minmax(0,1fr) 260px;gap:22px}.zinv{grid-template-columns:minmax(0,1fr)}.zcash{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}.zrcpt{grid-template-columns:minmax(0,1fr);justify-items:center}.zlead{grid-template-columns:minmax(0,1fr)}.zlate{grid-template-columns:minmax(0,1fr)}.zrev2{grid-template-columns:minmax(0,1fr)}.zrvp p{font-size:22px}}
@media (max-width:1180px){.xwin{grid-template-columns:240px minmax(0,1fr)}.xbento{grid-template-columns:repeat(2,minmax(0,1fr))}.zhero{grid-column:1/-1;grid-template-columns:minmax(0,1fr)}.zks{flex-direction:row}.xinbox{grid-template-columns:300px minmax(0,1fr)}.zreq{grid-template-columns:minmax(0,1fr)}.zcash{grid-template-columns:minmax(0,1fr)}}
@media (max-height:820px){.xonl{display:none}}
.zkpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:20px}
.zkpi{display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:20px;background:#FFFFFF;box-shadow:0 0 0 1px #ECECF2,0 12px 24px -22px rgba(20,19,46,.5);min-width:0}
.zkpi small{font-size:12.5px;color:#6B6A85}
.zkpi b{font-size:26px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zkpi em{font-style:normal;font-size:12.5px;color:#6B6A85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zkpi.dark{background:linear-gradient(140deg,#29275F,#1B1A45);color:#FFFFFF;box-shadow:0 18px 30px -22px rgba(20,19,46,.8)}
.zkpi.dark small,.zkpi.dark em{color:#C9C8E2}
.zpipe{display:block}
.zboard{display:grid;grid-template-columns:repeat(4,minmax(240px,1fr));gap:16px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;padding-bottom:8px;align-items:stretch}
.zcol{gap:10px;padding:14px 12px 10px;border-radius:24px;background:#EEEEF4;min-height:420px;max-height:none;min-width:0;scroll-snap-align:start}
.zcol .zcards{flex:1 0 auto;overflow:visible}
.zdn b,.zdt{unicode-bidi:plaintext}
.zdc:dir(rtl) .zdn b,.zdc:dir(rtl) .zdt{text-align:right}
.zkpi small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zch{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:2px 8px;padding:2px 6px 12px;margin:0 2px;border-bottom:1px solid rgba(41,39,95,.08)}
.zch>i{width:10px;height:10px;border-radius:50%;box-shadow:0 0 0 4px rgba(255,255,255,.7)}
.zch b{font-size:15px}
.zch em{justify-self:end;font-size:12px;min-width:22px;text-align:center;padding:2px 8px}
.zch small{grid-column:2/-1;width:auto;padding:0;font-size:12.5px}
.zcards{gap:10px}
.zdc{flex:none;gap:10px;padding:14px 16px 14px;border-radius:18px}
.zdh{display:flex;align-items:center;gap:10px;min-width:0}
.zdc .ztile{width:34px;height:34px;border-radius:11px;font-size:14px}
.zdn{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.zdc .zdn b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14.5px;line-height:1.3;white-space:normal;overflow-wrap:anywhere}
.zdh{align-items:flex-start}.zdh .zfitp{margin-top:6px}
.zdn small{font-size:12px;color:#6B6A85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zdc .zdt{font-size:13.5px;line-height:1.45;color:#3B3A55;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.zdm{gap:8px}.zdc .zdm b{font-size:14px;flex:none}
.zage{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;white-space:nowrap}
.zdbar{display:block;height:4px;border-radius:3px;background:#EEEEF4;overflow:hidden}
.zdbar u{display:block;height:100%;border-radius:3px;transition:width .6s cubic-bezier(.2,.8,.2,1)}
.zdbg{position:fixed;inset:0;z-index:50;background:rgba(20,19,46,.32);animation:xin .25s ease both}
.zdeal{position:fixed;top:16px;bottom:16px;inset-inline-end:16px;z-index:51;width:min(420px,calc(100vw - 32px));padding:0;gap:0;overflow:hidden;min-width:0;animation:zdin .4s cubic-bezier(.2,.8,.2,1) both}
.zdin{display:flex;flex-direction:column;gap:16px;flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;margin:12px 6px 12px 0;padding:12px 18px 12px 24px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}
.zdin:dir(rtl){margin:12px 0 12px 6px;padding:12px 24px 12px 18px}
.zdin>*{flex-shrink:0}
.xpage.fade{animation-fill-mode:backwards}
@keyframes zdin{from{opacity:0;transform:translateY(14px) scale(.985)}}
.zdeal b{overflow-wrap:anywhere}
.zdin>b.d{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.zdx{width:34px;height:34px;border-radius:11px;border:none;background:rgba(255,255,255,.1);color:#FFFFFF;display:grid;place-items:center;cursor:pointer;flex:none;transition:background .2s}
.zdx:hover{background:rgba(255,255,255,.2)}
.xhd{flex-wrap:wrap;row-gap:12px}.xhd>span{min-width:0}
/* names and titles are never cut short (Amar, 16 Dec): they wrap instead. Only message previews keep two lines. */
.xmr2,.xmn small,.xfq b,.xft b,.zprn b,.zdc b,.zirn b,.zirn small,.zfile span,.zkpi b,.zkpi em,.zkpi small,.zdn small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word}
.zdc .zdn b,.zdc .zdt,.zdin>b.d{display:block!important;-webkit-line-clamp:unset!important;overflow:visible!important}
.zsc{grid-template-columns:220px minmax(0,1fr) 320px}.zsce,.zscp{min-width:0}.zrst>span{min-width:0}.zrg{grid-template-columns:repeat(2,minmax(0,1fr))}.zrc2{min-width:0}.zrc2 p{overflow-wrap:anywhere}.zsite{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}.zlg,.zsr{min-width:0}.zlr b{overflow-wrap:anywhere}.zlr>span{min-width:0}.zstg{grid-template-columns:repeat(2,minmax(0,1fr))}.zste input{min-width:0;width:100%;box-sizing:border-box}.zpst{grid-template-columns:repeat(4,minmax(0,1fr))}.zpst small{overflow-wrap:anywhere}.zplg{flex-wrap:wrap}
@media (max-width:1366px){.zsc{grid-template-columns:200px minmax(0,1fr)}.zscp{grid-column:2}.zpst{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1180px){.zkpis{gap:10px}.zkpi{padding:14px 14px}.zkpi b{font-size:21px}.zcol{min-height:320px}.zsc{grid-template-columns:minmax(0,1fr)}.zscp{grid-column:auto}.zscl{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}.zsci{min-width:0}.zrst{grid-template-columns:repeat(2,minmax(0,1fr))}.zrg{grid-template-columns:minmax(0,1fr)}.zsite{grid-template-columns:minmax(0,1fr)}}
"""
rep('</style>\n</helmet>', DASH_CSS + '</style>\n</helmet>')
# the board styles the lead scope cells and the showcases grid with the same class (.zsc): give the cells their own
rep('.zsc{display:flex;gap:10px;align-items:center;padding:10px;border-radius:14px;background:#FFFFFF;animation:xin .6s cubic-bezier(.2,.8,.2,1) both}', '.zsx{display:flex;gap:10px;align-items:center;padding:10px;border-radius:14px;background:#FFFFFF;min-width:0;animation:xin .6s cubic-bezier(.2,.8,.2,1) both}')
rep('.zsc>i{', '.zsx>i{')
rep('.zsc small{display:block;font-size:11.5px;color:#6B736E}.zsc b{display:block;font-size:13.5px}', '.zsx>span{min-width:0}.zsx small{display:block;font-size:11.5px;color:#6B736E}.zsx b{display:block;font-size:13.5px;overflow-wrap:anywhere}')
rep('<span class="zsc" style="animation-delay: {{sp.d}}">', '<span class="zsx" style="animation-delay: {{sp.d}}">')
rep('@keyframes zfit{to{stroke-dasharray:121 132}}', '@keyframes zfit{to{stroke-dasharray:var(--fg,121) 132}}')

# ---------------------------------------------------------------- frame and sidebar
rep('<div class="pg" dir="ltr" lang="en">', '<div class="pg" dir="{{dir}}" lang="{{lang}}">')
rep('<input placeholder="Search clients, leads, invoices" aria-label="Search the studio"><kbd>⌘K</kbd>',
    '<input placeholder="Search" title="Search clients, leads, invoices" aria-label="Search the studio" type="search" value="{{q}}" onChange="{{onQ}}">')
cut('<div class="zlive">', '</div>\n<div class="xonl">',
    '<div class="zlive">\n<span class="mrow" style="justify-content: space-between"><span class="mrow" style="gap: 7px"><i class="zlp"></i><b>Leads, last 30 days</b></span></span>\n'
    '<span class="mrow" style="align-items: flex-end; justify-content: space-between"><span><b class="d zln">{{sl.n}}</b><small>{{sl.sub}}</small></span><svg width="96" height="34" viewBox="0 0 96 34" aria-hidden="true"><path class="zlsp" d="{{sl.spark}}" fill="none" stroke="#3EDC97" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>\n'
    '<span class="zlrow"><span>{{sl.ar}}</span><span>{{sl.fr}}</span><span>{{sl.en}}</span></span>\n</div>\n<div class="xonl">')
cut('<div class="xonl"><span class="xstack">', '</div>\n<div class="xmeb">',
    '<div class="xonl"><span class="xstack"><sc-for list="{{crew}}" as="cw" hint-placeholder-count="3"><span>' + AV('cw.av', 28) + '</span></sc-for></span><small>{{crewT}}</small></div>\n<div class="xmeb">')
rep('<span><b>Amar</b><small>Owner, BJB SUARL</small></span><button class="xib" aria-label="Settings"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.settings}}"></path></svg></button>',
    '<span><b>{{meN.name}}</b><small>{{meN.sub}}</small></span><button class="xib" aria-label="Sign out" title="Sign out" onClick="{{signOut}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.logout}}"></path></svg></button>')

# ---------------------------------------------------------------- today
rep('<small>Tuesday 15 December · Sample data</small><h1 class="d">Good morning, Amar.</h1>', '<small>{{today}}</small><h1 class="d">{{greet}}</h1>')
rep('<button class="btn bp xbtn" onClick="{{go.pipeline}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New project</button>',
    '<button class="btn bp xbtn" onClick="{{openSheet}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New invoice</button>')
rep('<span class="xpill" style="background: rgba(62,220,151,.14); color: #3EDC97"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.trend}}"></path></svg>+22% vs November</span>',
    '<span class="xpill" style="background: {{hero.db}}; color: {{hero.dc}}; display: {{hero.dd}}"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{hero.di}}"></path></svg>{{hero.delta}}</span>')
rep('<span class="zrev"><small>Invoiced in December</small><b class="d">1,040,000<em>MRU</em></b></span>', '<span class="zrev"><small>{{hero.lbl}}</small><b class="d">{{hero.total}}<em>MRU</em></b></span>')
rep('<div class="zbars" aria-label="Invoiced and paid per month in 2026">', '<div class="zbars" aria-label="{{hero.aria}}">')
rep('<span style="margin-inline-start: auto; color: #8FA697">Thousand MRU per month, 2026</span>', '<span style="margin-inline-start: auto; color: #8FA697">{{hero.unit}}</span>')
rep('<span class="mut" style="font-size: 12.5px">5 of 7 shown</span>', '<span class="mut" style="font-size: 12.5px">{{prjShown}}</span>')
rep('<sc-for list="{{projects}}" as="p" hint-placeholder-count="5"><div class="zpr">', '<sc-if value="{{noPrj}}" hint-placeholder-val="{{ false }}"><small class="mut">No active project.</small></sc-if><sc-for list="{{projects}}" as="p" hint-placeholder-count="5"><div class="zpr">')
rep('<small>{{p.client}} · due {{p.due}}</small>', '<small>{{p.sub}}</small>')
rep('<span class="mut" style="font-size: 12.5px">Last 90 days</span>', '<span class="mut" style="font-size: 12.5px">{{funSpan}}</span>')
rep('<span class="zfn"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>AI scoping on the site brought 6 of the 12 projects won.</span>',
    '<span class="zfn"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>{{funNote}}</span>')
rep('<b style="font-size: 16px">Team load next week</b>', '<b style="font-size: 16px">Team load now</b>')
rep('<span class="mut" style="font-size: 12.5px; line-height: 1.45">Yahya is over capacity. Moving the Ksar fixes to Aïcha would even it out.</span>',
    '<span class="mut" style="font-size: 12.5px; line-height: 1.45">{{utilNote}}</span>')
rep('<span class="zlivet"><i class="zlp"></i>Live</span>', '<span class="zlivet"><i class="zlp"></i>Latest</span>')
rep('<sc-for list="{{feed}}" as="fd" hint-placeholder-count="5">', '<sc-if value="{{noFeed}}" hint-placeholder-val="{{ false }}"><small class="mut">Nothing yet.</small></sc-if><sc-for list="{{feed}}" as="fd" hint-placeholder-count="5">')

# ---------------------------------------------------------------- inbox list
rep('<button class="xib" aria-label="Filter"><svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.filter}}"></path></svg></button><button class="xib" aria-label="New message"><svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.compose}}"></path></svg></button>',
    '<button class="xib {{unreadCls}}" aria-label="Unread only" title="Unread only" aria-pressed="{{unreadOnly}}" onClick="{{toggleUnread}}"><svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.filter}}"></path></svg></button>')
rep('<b>All caught up</b><small>Nothing here needs you.</small>', '<b>{{emptyT}}</b><small>{{emptyS}}</small>')

rep('<button class="xmr {{r.cls}}" onClick="{{r.pick}}" style="animation-delay: {{r.d}}">', '<button class="xmr {{r.cls}}" onClick="{{r.pick}}" data-kind="{{r.kind}}" style="animation-delay: {{r.d}}">')

# ---------------------------------------------------------------- reader toolbar
rep('<button class="xib" aria-label="Archive"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.archive}}"></path></svg></button><button class="xib" aria-label="Delete"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.trash}}"></path></svg></button><i class="xsep"></i><button class="xib" aria-label="Reply"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.reply}}"></path></svg></button><button class="xib" aria-label="Reply all"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.replyall}}"></path></svg></button><button class="xib" aria-label="Forward"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.fwd}}"></path></svg></button><i class="xsep"></i><button class="xib" aria-label="Flag"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg></button>',
    '<button class="xib" aria-label="Archive" title="Archive" onClick="{{archive}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.archive}}"></path></svg></button><button class="xib" aria-label="Mark as unread" title="Mark as unread" onClick="{{markUnread}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.inbox}}"></path></svg></button><i class="xsep"></i><button class="xib" aria-label="Reply" title="Reply" onClick="{{focusReply}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.reply}}"></path></svg></button><button class="xib" aria-label="Forward" title="Forward" onClick="{{forward}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{xi.fwd}}"></path></svg></button><i class="xsep"></i><button class="xib {{flagCls}}" aria-label="Flag" title="Flag" aria-pressed="{{flagOn}}" onClick="{{toggleFlag}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.flag}}"></path></svg></button>')
rep('<button class="xib" aria-label="More"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.more}}"></path></svg></button></span>\n</header>',
    '<button class="xib" aria-label="Print" title="Print" onClick="{{print}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.more}}"></path></svg></button></span>\n</header>')
rep('<div class="xrs">\n<article class="xmc {{rpAnim}}">', '<div class="xrs">\n<sc-if value="{{noMsg}}" hint-placeholder-val="{{ false }}"><div class="zempty2"><b>{{emptyT}}</b><span>{{emptyS}}</span></div></sc-if>\n<sc-if value="{{hasMsg}}" hint-placeholder-val="{{ true }}">\n<article class="xmc {{rpAnim}}">')
rep('<span style="flex: 1; min-width: 0"><b>{{m.from}}</b><small>{{m.role}}</small><small>To {{m.to}}</small></span>', '<span style="flex: 1; min-width: 0"><b>{{m.from}}</b><small>{{m.role}}</small><small>{{m.to}}</small></span>')
rep('<p class="xp">{{m.p1}}</p>\n', '<p class="xp" style="white-space: pre-line">{{m.p1}}</p>\n')

# ---------------------------------------------------------------- lead
rep('<svg width="132" height="132" viewBox="0 0 52 52" aria-label="Fit score 92 out of 100">', '<svg width="132" height="132" viewBox="0 0 52 52" role="img" aria-label="{{ld.aria}}" style="--fg: {{ld.dash}}">')
rep('<span><b class="d">92</b><small>fit score</small></span><em>Scoped by BJB AI on the site</em>', '<span><b class="d">{{ld.fit}}</b><small>fit score</small></span><em>{{ld.src}}</em>')
rep('<b>What Salem described</b><span class="xpill" style="background: #E6F0EA; color: #0D5C3F">Took 6 minutes</span>', '<b>{{ld.h}}</b><span class="xpill" style="background: #E6F0EA; color: #0D5C3F">{{ld.ref}}</span>')
cut('<div class="zsim">', '</div>\n<div class="zdraft">',
    '<sc-if value="{{ld.sim}}" hint-placeholder-val="{{ true }}"><div class="zsim"><span class="ztile" style="background: #0D5C3F; width: 40px; height: 40px; border-radius: 12px">{{ld.simI}}</span><span style="flex: 1; min-width: 0"><b>{{ld.simT}}</b><small>{{ld.simS}}</small></span></div></sc-if>\n<div class="zdraft">')
rep('<b>Reply drafted by BJB AI</b></span><small>You review it before it goes</small></span>\n<p>{{leadDraft}}</p>',
    '<b>Suggested reply</b></span><small>{{ld.via}}</small></span>\n<p>{{leadDraft}}</p>')
rep('<path d="{{ic.cal}}"></path></svg>{{callLabel}}</button><button class="btn bo" style="min-height: 38px; padding: 0 16px; font-size: 13.5px" onClick="{{toScoping}}">',
    '<path d="{{ic.cal}}"></path></svg>{{callLabel}}</button><button class="btn bo" style="min-height: 38px; padding: 0 16px; font-size: 13.5px; display: {{ld.nextD}}" onClick="{{toScoping}}">')
rep('onClick="{{bookCall}}">', 'onClick="{{bookCall}}" disabled="{{ld.callOff}}">')

# ---------------------------------------------------------------- receipt
cut('<div class="zrcph"><div class="xph" style="width: 176px; height: 356px"><div class="xps" style="background: #F3F6FA">', '<span class="xbchip" style="background: #FFFFFF; color: #0E1512">',
    '<div class="zrcph"><div class="xph" style="width: 176px; height: 356px"><div class="xps" style="background: #F3F6FA">' + PHONE_BAR +
    '<sc-if value="{{rc.img}}"><a href="{{rc.url}}" target="_blank" rel="noopener" aria-label="{{rc.name}}"><img class="zrcimg" src="{{rc.url}}" alt="{{rc.name}}" loading="lazy"></a></sc-if>'
    '<sc-if value="{{rc.noImg}}"><div class="zrc"><span class="zrcok"><svg class="i" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.file}}"></path></svg></span><small>{{rc.method}}</small><b>{{rc.amt}} MRU</b><span class="zrcl"><span><small>Invoice</small><b>{{rc.no}}</b></span><span><small>Sent</small><b>{{rc.at}}</b></span></span></div></sc-if>'
    '</div></div><a class="xbchip" href="{{rc.dl}}" target="_blank" rel="noopener" style="background: #FFFFFF; color: #0E1512">')
rep('<path d="{{ic.image}}"></path></svg>Receipt.png · sample</span></div>', '<path d="{{ic.image}}"></path></svg>{{rc.nameShort}}</a></div>')
rep('<b class="d" style="font-size: 19px">Matches INV-0043</b><span class="xpill" style="background: #E4F4EC; color: #0A5E3E">4 of 4 checks</span>',
    '<b class="d" style="font-size: 19px">{{rc.h}}</b><span class="xpill" style="background: {{rc.pb}}; color: {{rc.pf}}">{{rc.pill}}</span>')
rep('<sc-for list="{{checks}}" as="ck" hint-placeholder-count="4"><div class="zck" style="animation-delay: {{ck.d}}"><i>',
    '<sc-for list="{{checks}}" as="ck" hint-placeholder-count="4"><div class="zck" style="animation-delay: {{ck.d}}"><i style="background: {{ck.c}}">')
rep('<path d="{{ic.check}}"></path></svg></i><span><b>{{ck.t}}</b><small>{{ck.s}}</small></span></div></sc-for>',
    '<path d="{{ck.icon}}"></path></svg></i><span><b>{{ck.t}}</b><small>{{ck.s}}</small></span></div></sc-for>')
rep('<small class="mut" style="font-size: 12px">Checked by BJB AI from the screenshot. You confirm the payment.</small>', '<small class="mut" style="font-size: 12px">Check the receipt against these, then confirm the payment.</small>')
rep('<button class="btn bp" style="min-height: 42px; padding: 0 18px; font-size: 14px" onClick="{{confirm}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg>Confirm payment</button><button class="btn bo" style="min-height: 42px; padding: 0 18px; font-size: 14px">Ask a question</button></div></sc-if>',
    '<button class="btn bp" style="min-height: 42px; padding: 0 18px; font-size: 14px" onClick="{{confirm}}" disabled="{{busyCf}}" aria-busy="{{busyCf}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg>Confirm payment</button><button class="btn bo" style="min-height: 42px; padding: 0 18px; font-size: 14px" onClick="{{toggleRej}}" aria-expanded="{{rejOpen}}">Not accepted</button></div>\n'
    '<sc-if value="{{rejOpen}}" hint-placeholder-val="{{ false }}"><div class="xrejx"><b>Tell the client what is wrong</b><textarea class="xnote" value="{{rejNote}}" onChange="{{onRejNote}}" placeholder="The amount on the receipt is 13,500 MRU, not 135,000 MRU." aria-label="Why the receipt is not accepted"></textarea><div class="mrow" style="gap: 8px"><button class="btn bp" style="min-height: 40px; padding: 0 16px; font-size: 13.5px; background: #B4462F" onClick="{{reject}}" disabled="{{busyRj}}" aria-busy="{{busyRj}}">Send and ask for a new receipt</button></div></div></sc-if>\n'
    '<sc-if value="{{errCf}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if></sc-if>')
rep('<div><b>Payment confirmed.</b> INV-0043 shows as paid in Aminata’s client space, and she gets the receipt.</div></div></sc-if>',
    '<div><b>Payment confirmed.</b> {{rc.doneT}}</div></div></sc-if>\n<sc-if value="{{rejected}}" hint-placeholder-val="{{ false }}"><div class="xbad pop" role="status"><span>{{rc.rejT}}</span></div></sc-if>')

# ---------------------------------------------------------------- review
rep('<span class="zrvs">★★★★★</span>', '<span class="zrvs" aria-label="{{rv.starsL}}">{{rv.stars}}</span>')
cut('<div class="zck"><i><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg></i><span><b>Khadija agreed to show her name</b>', '<small>French and Arabic drafted by BJB AI</small></span></div>',
    '<sc-for list="{{rvChecks}}" as="rk" hint-placeholder-count="3"><div class="zck"><i style="background: {{rk.c}}"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{rk.icon}}"></path></svg></i><span><b>{{rk.t}}</b><small>{{rk.s}}</small></span></div></sc-for>')
rep('<path d="{{ic.check}}"></path></svg>Approve</button><button class="btn bo" style="min-height: 40px; padding: 0 16px; font-size: 14px" onClick="{{rv.feature}}">',
    '<path d="{{ic.check}}"></path></svg>Approve</button><button class="btn bo" style="min-height: 40px; padding: 0 16px; font-size: 14px; display: {{rv.ftd}}" onClick="{{rv.feature}}">')
rep('<button class="btn bo" style="min-height: 40px; padding: 0 16px; font-size: 14px; display: {{rv.hd}}" onClick="{{rv.hide}}">Hide</button></div>',
    '<button class="btn bo" style="min-height: 40px; padding: 0 16px; font-size: 14px; display: {{rv.hd}}" onClick="{{rv.hide}}">Hide</button></div>\n<sc-if value="{{errRv}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>')

# ---------------------------------------------------------------- weekly summary (from the data, not a model)
rep('<div class="xai1"><span><small>Cash collected this week</small><b class="d">385k</b><em>MRU · 3 invoices paid</em></span>', '<div class="xai1"><span><small>Cash collected this week</small><b class="d">{{ai.cash}}</b><em>{{ai.cashS}}</em></span>')
rep('<svg class="xai-ch" viewBox="0 0 380 120" preserveAspectRatio="none" aria-label="Cash collected per week, rising">', '<svg class="xai-ch" viewBox="0 0 380 120" preserveAspectRatio="none" aria-label="Cash collected per week">')
rep('<path d="M0 98 L48 90 L96 94 L144 74 L192 80 L240 56 L288 60 L336 34 L380 22 L380 120 L0 120Z" fill="url(#zaig)"></path><path class="xaiL" d="M0 98 L48 90 L96 94 L144 74 L192 80 L240 56 L288 60 L336 34 L380 22"',
    '<path d="{{ai.fill}}" fill="url(#zaig)"></path><path class="xaiL" d="{{ai.line}}"')
rep('<small class="xai4">Written by BJB AI from the project boards, invoices and messages. Sample.</small>', '<small class="xai4">Made from the invoices, projects and leads in the studio.</small>')

# ---------------------------------------------------------------- late invoice
rep('<i class="ztile" style="background: #0E5A8A">S</i><span><b>INV-0036</b><small>Saltpan Energy · AI alerts</small></span></span><span class="xstamp" style="color: #B4462F; border-color: #B4462F">5 days late</span>',
    '<i class="ztile" style="background: {{lt.c}}">{{lt.ini}}</i><span><b>{{lt.no}}</b><small>{{lt.sub}}</small></span></span><span class="xstamp" style="color: #B4462F; border-color: #B4462F">{{lt.late}}</span>')
rep('<span class="zlam"><small>Amount</small><b class="d">320,000 MRU</b></span>', '<span class="zlam"><small>Amount</small><b class="d">{{lt.amt}} MRU</b></span>')
rep('<b>Friendly reminder to Sidi A.</b></span><small>Drafted by BJB AI</small></span>\n<p>Hi Sidi, a quick note that invoice INV-0036 for the AI alerts milestone was due on 10 December. If it is already on its way, please ignore this. If anything is holding it up, tell me and we will find a way. Thank you, Mariem</p>',
    '<b>{{lt.to}}</b></span><small>You can edit it</small></span>\n<textarea class="xnote" value="{{lt.draft}}" onChange="{{onLtDraft}}" aria-label="Reminder"></textarea>')
rep('<path d="{{ic.send}}"></path></svg>Send reminder</button><button class="btn bo" style="min-height: 38px; padding: 0 16px; font-size: 13.5px">Edit</button></div></sc-if>',
    '<path d="{{ic.send}}"></path></svg>Send reminder</button></div><sc-if value="{{errLt}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if></sc-if>')
rep('onClick="{{remind}}">', 'onClick="{{remind}}" disabled="{{busyLt}}" aria-busy="{{busyLt}}">')
rep('<div><b>Reminder sent.</b> It shows in Sidi’s client space with a pay button.</div>', '<div><b>Reminder sent.</b> {{lt.doneT}}</div>')

# ---------------------------------------------------------------- client conversation and requests (new in the live board)
NEW_KINDS = (
    '<sc-if value="{{k.msg}}" hint-placeholder-val="{{ false }}">\n'
    '<sc-if value="{{cv.hasFiles}}"><div class="zfiles"><sc-for list="{{cv.files}}" as="cf" hint-placeholder-count="1"><a class="zfile" href="{{cf.url}}" target="_blank" rel="noopener"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clip}}"></path></svg><span>{{cf.name}}</span></a></sc-for></div></sc-if>\n'
    '<div class="zconv"><sc-for list="{{cv.msgs}}" as="cm" hint-placeholder-count="2"><div class="zcm {{cm.cls}}">' + AV('cm.av', 30) + '<span><small>{{cm.meta}}</small>{{cm.t}}</span></div></sc-for></div>\n'
    '</sc-if>\n'
    '<sc-if value="{{k.request}}" hint-placeholder-val="{{ false }}">\n'
    '<div class="zreq"><span><small>Type</small><b>{{rq.kind}}</b></span><span><small>Budget</small><b>{{rq.budget}}</b></span><span><small>When</small><b>{{rq.when}}</b></span></div>\n'
    '<sc-if value="{{rq.answered}}"><div class="xok" style="padding: 12px 14px"><span><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg></span><div>{{rq.doneT}}</div></div></sc-if>\n'
    '</sc-if>\n\n'
)
rep('<p class="xp">{{m.p2}}</p>\n<p class="xp xsign">{{m.sign}}</p>\n</article>',
    NEW_KINDS + '<sc-if value="{{m.p2}}"><p class="xp" style="white-space: pre-line">{{m.p2}}</p></sc-if>\n<sc-if value="{{m.sign}}"><p class="xp xsign">{{m.sign}}</p></sc-if>\n</article>\n</sc-if>')
rep('<small>You · {{rp.time}} · Delivered</small>', '<small>{{rp.meta}}</small>')

# ---------------------------------------------------------------- reply box
rep('<div class="xcomp">\n<div class="mrow" style="gap: 6px; flex-wrap: wrap">', '<sc-if value="{{canReply}}" hint-placeholder-val="{{ true }}"><div class="xcomp">\n<div class="mrow" style="gap: 6px; flex-wrap: wrap">')
rep('<div class="xcbox"><button class="xib" aria-label="Attach a file"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clip}}"></path></svg></button><textarea rows="1" value="{{draft}}" onChange="{{onDraft}}" placeholder="{{replyPh}}" aria-label="Reply"></textarea><button class="xib" aria-label="Write with BJB AI"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg></button><button class="xsend" onClick="{{send}}" aria-label="Send reply"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.send}}"></path></svg></button></div>\n</div>',
    '<sc-if value="{{errRp}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if><div class="xcbox"><textarea id="xreply" rows="1" value="{{draft}}" onChange="{{onDraft}}" onKeyDown="{{draftKey}}" placeholder="{{replyPh}}" aria-label="Reply"></textarea><button class="xib" aria-label="Use the suggested reply" title="Use the suggested reply" onClick="{{suggest}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg></button><button class="xsend" onClick="{{send}}" disabled="{{busyRp}}" aria-busy="{{busyRp}}" aria-label="Send reply"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.send}}"></path></svg></button></div>\n<small class="mut" style="font-size: 12px">{{viaT}}</small>\n</div></sc-if>')

# ---------------------------------------------------------------- invoices
rep('<button class="btn bo xbtn"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.download}}"></path></svg>Export for the accountant</button><button class="btn bp xbtn"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New invoice</button>',
    '<button class="btn bo xbtn" onClick="{{exportInv}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.download}}"></path></svg>Export for the accountant</button><button class="btn bp xbtn" onClick="{{openSheet}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New invoice</button>')
rep('<b style="font-size: 16px">December</b><div class="seg xseg" style="width: 300px">', '<b style="font-size: 16px">{{invH}}</b><div class="seg xseg" style="width: 300px; max-width: 100%">')
rep('<button class="btn bp" style="min-height: 32px; padding: 0 12px; font-size: 12.5px; display: {{ir.cd}}" onClick="{{ir.confirm}}">Confirm</button></div></sc-for>',
    '<button class="btn {{ir.bc}}" style="min-height: 32px; padding: 0 12px; font-size: 12.5px; visibility: {{ir.cv}}" onClick="{{ir.confirm}}" tabindex="{{ir.ti}}">{{ir.btn}}</button></div></sc-for>\n<sc-if value="{{noInv}}" hint-placeholder-val="{{ false }}"><div class="zempty2" style="height: auto"><b>No invoices here</b><span>Change the filter, or bill a milestone with New invoice.</span></div></sc-if>')
rep('<b style="font-size: 16px">Cash in December</b><small>Sample</small>', '<b style="font-size: 16px">{{cashH}}</b><small>{{cashS}}</small>')
rep('<span class="zcl">How clients paid</span>', '<span class="zcl">How clients paid</span>\n<sc-if value="{{noMix}}" hint-placeholder-val="{{ false }}"><small class="mut" style="color: #8FA097">No payments yet.</small></sc-if>')

# new invoice sheet, at the end of the window
rep('</main>\n</div>', '''</main>
</div>
<sc-if value="{{sheetOn}}" hint-placeholder-val="{{ false }}"><div class="xsheetbg" onClick="{{sheetBg}}"><div class="xsheet" role="dialog" aria-modal="true" aria-label="New invoice">
<span class="mrow" style="justify-content: space-between"><h2 class="d">New invoice</h2><button class="xib" aria-label="Close" onClick="{{closeSheet}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.x}}"></path></svg></button></span>
<span class="mut" style="font-size: 14px; line-height: 1.5">The client sees it in their space with the ways to pay, and gets an email.</span>
<label class="xfld">Project<select value="{{nv.project}}" onChange="{{nv.onProject}}"><sc-for list="{{nv.projects}}" as="np" hint-placeholder-count="2"><option value="{{np.id}}">{{np.t}}</option></sc-for></select></label>
<label class="xfld">Milestone<select value="{{nv.ms}}" onChange="{{nv.onMs}}"><option value="">None, another kind of invoice</option><sc-for list="{{nv.mss}}" as="nm" hint-placeholder-count="2"><option value="{{nm.id}}">{{nm.t}}</option></sc-for></select></label>
<label class="xfld">Title<input value="{{nv.title}}" onChange="{{nv.onTitle}}" placeholder="Milestone 4 · Beta"></label>
<div class="xrow2"><label class="xfld">Amount (MRU)<input inputmode="numeric" value="{{nv.amount}}" onChange="{{nv.onAmount}}" placeholder="135000"></label><label class="xfld">Due date<input type="date" min="today" value="{{nv.due}}" onChange="{{nv.onDue}}"></label></div>
<sc-if value="{{errNv}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{nv.err}}</span></sc-if>
<div class="mrow" style="gap: 8px; justify-content: flex-end"><button class="btn bo" onClick="{{closeSheet}}">Cancel</button><button class="btn bp" onClick="{{nv.send}}" disabled="{{busyNv}}" aria-busy="{{busyNv}}">Send the invoice</button></div>
</div></div></sc-if>
</div>''')

exec(open("tools/admin-live-views.py", encoding="utf-8").read())

# ---------------------------------------------------------------- logic
rep('class Component extends DCLogic {', 'class SampleAdmin extends DCLogic {')
end = src.index("</script>", src.index("class SampleAdmin"))
logic = open("tools/form-errors.js", encoding="utf-8").read() + "\n" + open("tools/admin-live.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-views.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-stories.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-shots.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-case.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-sent.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-careers.logic.js", encoding="utf-8").read()
logic += "\n" + open("tools/admin-live-search.logic.js", encoding="utf-8").read()
src = src[:end] + "\n" + logic.strip() + "\n" + src[end:]
open("design/v13/AdminLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
