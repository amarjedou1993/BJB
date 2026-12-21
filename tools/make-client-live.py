#!/usr/bin/env python3
"""Builds design/v13/ClientLive.dc.html: the v13 client space board (desktop) wired to the
signed-in client's own project. Same markup, cards and animations as Client.dc.html; the
sample Fleetline content is replaced by data from loadClientSpace() (src/lib/client-space.ts)
and the buttons call the server actions in src/app/[locale]/client/actions.ts."""
import sys

src = open("design/v13/Client.dc.html", encoding="utf-8").read()


def rep(old, new, count=1):
    global src
    n = src.count(old)
    if n != count:
        sys.exit("expected %d, found %d: %s" % (count, n, old[:120]))
    src = src.replace(old, new)


def cut(start, end, new):
    """Replaces everything from `start` up to and including `end` (first match after start)."""
    global src
    i = src.find(start)
    if i < 0:
        sys.exit("not found: " + start[:120])
    j = src.find(end, i)
    if j < 0:
        sys.exit("end not found: " + end[:120])
    src = src[:i] + new + src[j + len(end):]


PHONE_BAR = '<div class="xsbar"><b>9:41</b><span><i></i><i></i><i></i><svg width="14" height="8" viewBox="0 0 14 8" aria-hidden="true"><rect x=".5" y=".5" width="11" height="7" rx="2" fill="none" stroke="currentColor"></rect><rect x="2" y="2" width="7" height="4" rx="1" fill="currentColor"></rect></svg></span></div>'


# ---------------------------------------------------------------- styles
rep('</style>\n</helmet>', r'''
.xshot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
.xpsv{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:18px;text-align:center;background:linear-gradient(160deg,#0D5C3F,#07140E);color:#FFFFFF}
.xpsv b{font-family:'Archivo',sans-serif;font-size:22px;letter-spacing:-0.02em}.xpsv small{font-size:11px;opacity:.75}
.xpmimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.xthimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:14px}
.xqlimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:20px}
a.xat,a.xdoc{color:inherit;text-decoration:none}
label.xdrop,label.xbtn,label.btn{cursor:pointer}
.xdrop.over{background:#E6F0EA!important;border-color:#0D5C3F!important}
.xrej{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;line-height:1.5;color:#B4462F;padding:12px 14px;border-radius:12px;background:#FDECEC;font-weight:600}
.xerr{font-size:13px;font-weight:600;color:#B4462F}
.xib.rec{color:#FFFFFF;background:#B4462F;animation:xrec 1.2s ease-in-out infinite}
@keyframes xrec{50%{opacity:.6}}
.xib.on{color:#E0A526}
.xbusy{opacity:.6;pointer-events:none}
.xnone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;height:100%;padding:40px}
.xnone b{font-size:26px}.xnone span{max-width:420px;color:#5B635E;font-size:15px;line-height:1.55}
</style>
</helmet>''')

# ---------------------------------------------------------------- dashboard look (Amar, 15 Dec)
# The board shows the app as a Mac window on a desert wallpaper. The real client space is a
# full-screen dashboard: no wallpaper, no window chrome, calm white surfaces, navy accents.
DASH_CSS = r"""
.xfile{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;clip-path:inset(50%)}
label:has(>.xfile:focus-visible){outline:2px solid #29275F;outline-offset:2px}
.xpage.fade{animation-fill-mode:backwards}
.xdesk{height:100vh;height:100dvh;min-height:420px;padding:0;background:#F6F6F9}
.xwall,.xtl{display:none}
.xwin{height:100%;border-radius:0;box-shadow:none;grid-template-columns:256px minmax(0,1fr);grid-template-rows:minmax(0,1fr);animation:none}
.xinbox,.xfiles,.xwal,.xpage{height:100%}
.xsb{background:#FFFFFF;backdrop-filter:none;-webkit-backdrop-filter:none;border-right:1px solid #E8E8EF;border-left:none;padding:18px 14px 14px}
.xsb:dir(rtl){border-right:none;border-left:1px solid #E8E8EF}
.xproj{background:#FFFFFF;box-shadow:none;border:1px solid #E6E6EE;border-radius:12px}
.xsearch{background:#F4F4F8;box-shadow:inset 0 0 0 1px #ECECF2}
.xgl{text-transform:uppercase;letter-spacing:.07em;font-size:10.5px;font-weight:700;color:#8B8AA3}
.xit{color:#3B3A55;border-radius:8px}
.xit>svg{color:#7A7994}
.xit:hover{background:#F4F4F8}
.xit.on{background:#EEEEF6;color:#29275F;font-weight:600;box-shadow:inset 3px 0 0 #29275F}
.xit.on:dir(rtl){box-shadow:inset -3px 0 0 #29275F}
.xit.on>svg,.xit.on .xbi{color:#29275F}
.xbi{background:transparent!important;color:#7A7994}
.xonl{background:#F6F6F9;box-shadow:inset 0 0 0 1px #ECECF2}
.xmain{background:#F6F6F9}
.xpage,.xwl,.xsheetbg{background:#F6F6F9}
.xwl{border-right-color:#E8E8EF}
.pane,.xc{border-radius:16px;box-shadow:0 0 0 1px #E8E8EF,0 1px 2px rgba(20,19,46,.04)}
.xsheet .pane,.xprj .pane{box-shadow:none;border-radius:0;background:transparent}
.pane.lift:hover{transform:none;box-shadow:0 0 0 1px #DCDCE6,0 6px 16px -10px rgba(20,19,46,.18)}
.xhero{border-radius:20px}
.xpaper{border:none;border-radius:14px;box-shadow:0 0 0 1px #E8E8EF}
.xpaper:before{background:#29275F;height:4px}
.xmeth{grid-template-columns:repeat(4,minmax(0,1fr))}
#xchg stop{stop-color:#29275F}
.xchart>span>span>small{display:block}
.seg button{white-space:nowrap}
.xtr em{white-space:nowrap}
.xtr small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#xrg stop{stop-color:#FFFFFF}
/* breathing room (Amar, 16 Dec: "crammed, no spacing in the sidebar") */
.xwin{grid-template-columns:280px minmax(0,1fr)}
.xsb{gap:10px;padding:22px 18px 18px;overflow:hidden}
.xproj{padding:12px 14px;gap:12px}
.xproj b{font-size:14.5px}
.xsearch{height:40px;padding:0 14px;border-radius:12px;margin:2px 0 4px}
.xnav{gap:3px;overflow-y:auto;margin:0 -6px;padding:0 6px;scrollbar-width:thin;scrollbar-color:rgba(41,39,95,.2) transparent}
.xnav::-webkit-scrollbar{width:6px}.xnav::-webkit-scrollbar-thumb{background:rgba(41,39,95,.2);border-radius:99px}
.xgl{padding:22px 12px 8px}
.xnav>.xgl:first-child{padding-top:10px}
.xit{height:40px;padding:0 12px;gap:12px;font-size:14.5px;border-radius:10px;flex:none}
.xit em{font-size:12px;min-width:22px;height:22px;line-height:22px;border-radius:99px;text-align:center;background:#EEEEF5;color:#29275F}
.xbi{width:22px;height:22px}
.xonl{padding:12px 14px;margin:6px 0 4px;gap:12px}
.xmeb{padding:16px 6px 2px;gap:12px}
.xpage{padding:40px 48px 64px}
.xhd{padding:0 0 32px}
.xhd h1{margin-top:4px}
.xbento{gap:22px}
.xprj{gap:22px}
.xc{padding:26px;gap:14px}
.xhero{padding:44px!important}
.xinbox{grid-template-columns:400px minmax(0,1fr)}
.xlist{padding:8px 12px 28px}
.xmr{padding:16px 14px 16px 24px;margin-bottom:4px}
.xwal{grid-template-columns:440px minmax(0,1fr)}
.xwl{padding:40px 32px 56px 40px;gap:20px}
.xwr{padding:40px 48px 56px;gap:22px}
.xql{padding:32px 28px;gap:20px}
.xgrid{gap:18px}
.xsheet{padding:44px}
@media (max-width:1440px){.xwin{grid-template-columns:264px minmax(0,1fr)}.xpage{padding:32px 36px 56px}.xinbox{grid-template-columns:372px minmax(0,1fr)}.xwal{grid-template-columns:400px minmax(0,1fr)}.xwr{padding:32px 36px 56px}.xwl{padding:32px 28px 56px 32px}}
@media (max-height:820px){.xonl{display:none}}
/* home bento: equal columns that never grow past their share, so no box overlaps another (Amar, 16 Dec: "Travail fait" weeks bar overlapped) */
.xbento{grid-template-columns:repeat(4,minmax(0,1fr))}
.xbento>*{min-width:0}
.xgsep{display:block;height:1px;background:rgba(41,39,95,.09);margin:14px 12px 10px;flex:none}
.xchart>.mrow:first-child{flex-wrap:wrap;align-items:flex-start;gap:12px 16px}
.xchart>.mrow:first-child>span:first-child{flex:1 1 160px;min-width:0}
.xchart>.mrow:first-child>span:first-child b{display:block;font-size:20px;line-height:1.2}
.xchart .seg{transform:none!important;flex:none;margin-inline-start:auto}
.xchart>.mrow:last-child{flex-wrap:nowrap;gap:6px;white-space:nowrap}
.xmini>.mrow:first-child{flex-wrap:wrap;gap:4px 12px}.xmini>.mrow:first-child>b{white-space:nowrap}
@media (max-width:1440px){.xbento{grid-template-columns:minmax(0,.8fr) minmax(0,.8fr) minmax(0,1fr) minmax(0,1fr)}}
@media (max-width:1180px){.xwin{grid-template-columns:252px minmax(0,1fr)}.xit{font-size:14px}.xpage{padding:28px 26px 48px}.xbento{grid-template-columns:repeat(2,minmax(0,1fr))}.xhero,.xwait,.xchart{grid-column:1/-1}.xhero{grid-template-columns:minmax(0,1fr) auto 150px;gap:20px;padding:30px!important}.xring svg{width:120px;height:120px}.xring b{font-size:30px}.xhl h2{font-size:34px}.xtrack{gap:4px}.xtk b{font-size:11.5px}.xinbox{grid-template-columns:290px minmax(0,1fr)}.xapx{grid-template-columns:auto minmax(0,1fr)}.xapb{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}.xwal{grid-template-columns:340px minmax(0,1fr)}.xwr{padding:28px 26px 48px}.xwl{padding:28px 22px 48px 26px}.xpay .mrow,.xpay>div{flex-wrap:wrap}}
.xmn time{flex:none;white-space:nowrap}
.xinst{flex-wrap:wrap;align-items:center}.xinst>span:last-child{flex:1 1 220px;min-width:0}.xinst .mrow{flex-wrap:wrap}.xinst .btn{white-space:nowrap}
.xbuild{grid-template-columns:auto minmax(0,1fr)}.xbst span{min-width:0}
@media (max-width:1440px){.xbuild{grid-template-columns:minmax(0,1fr);justify-items:stretch}.xbph{justify-self:center;margin-bottom:12px}}
.xit>span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xbud .xbig>span{flex-wrap:wrap}
.xtr em{white-space:nowrap;flex:none;max-width:42%;overflow:hidden;text-overflow:ellipsis}
.xtr b,.xtr small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* every view scrolls inside the screen (Amar, 16 Dec: "there is no scrolling") */
.xmain{height:100%;min-height:0}
.xinbox,.xfiles,.xwal{grid-template-rows:minmax(0,1fr);min-height:0}
.xml,.xrp{min-height:0;overflow:hidden}
.xit em:empty{display:none}
.xproj b,.xproj small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xlist>*,.xrs>*,.xwl>*,.xwr>*,.xql>*,.xfmain>*{flex-shrink:0}
.xlist,.xrs,.xwl,.xwr,.xql,.xfmain,.xpage{min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(41,39,95,.22) transparent}
.xlist::-webkit-scrollbar,.xrs::-webkit-scrollbar,.xwl::-webkit-scrollbar,.xwr::-webkit-scrollbar,.xql::-webkit-scrollbar,.xfmain::-webkit-scrollbar,.xpage::-webkit-scrollbar{width:8px}
.xlist::-webkit-scrollbar-thumb,.xrs::-webkit-scrollbar-thumb,.xwl::-webkit-scrollbar-thumb,.xwr::-webkit-scrollbar-thumb,.xql::-webkit-scrollbar-thumb,.xfmain::-webkit-scrollbar-thumb,.xpage::-webkit-scrollbar-thumb{background:rgba(41,39,95,.2);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
.xstamp{transform:none}
.xwin:dir(rtl) :is(b,small,time,em){unicode-bidi:plaintext}
.xgrid{grid-template-columns:repeat(auto-fill,minmax(148px,1fr))}
.xfmain .seg{flex:none;max-width:100%;overflow-x:auto;scrollbar-width:none;flex-wrap:nowrap}
.xfmain .mrow:has(>.seg){flex-wrap:wrap;row-gap:8px}
.xfmain .seg::-webkit-scrollbar{display:none}
.xfmain .seg>button{flex:none;white-space:nowrap}
.xfmain .seg+.mut{white-space:nowrap}
@media (max-width:1180px){.xfmain .seg{flex-wrap:wrap;background:none;padding:0;gap:6px;overflow:visible}.xfmain .seg>button{min-height:34px;padding:0 13px;font-size:13.5px;background:#EDEDF3}.xfmain .seg>button.on{background:#29275F;color:#FFFFFF;box-shadow:none}}
.xcardx b{white-space:nowrap;font-size:clamp(26px,2.5vw,36px)}
.xpp2 b{overflow-wrap:anywhere}
.xasp{grid-template-columns:repeat(auto-fit,minmax(168px,1fr))!important}
.xasp>button{white-space:nowrap}
/* names and titles are never cut short (Amar, 16 Dec): they wrap instead. Only message previews keep two lines. */
.xmr2,.xmn small,.xfq b,.xft b,.xtr small,.xit>span,.xtr em,.xtr b,.xproj b,.xproj small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word}
.xtr em{max-width:none!important}
@media (max-width:1366px){.xpp2{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1180px){.xfbk{grid-template-columns:minmax(0,1fr)!important}}
"""
rep('</style>\n</helmet>', DASH_CSS + open('tools/search-panel.css', encoding='utf-8').read().split('\n', 1)[1] + '</style>\n</helmet>')

rep('<div class="fade" style="max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr 1fr;', '<div class="fade xfbk" style="max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr 1fr;')
rep('<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px"><sc-for list="{{aspects}}"', '<div class="xasp" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px"><sc-for list="{{aspects}}"')
rep('@keyframes xring{to{stroke-dasharray:90 132}}', '@keyframes xring{to{stroke-dasharray:var(--rg,90) 132}}')
rep('.xrgd{stroke-dasharray:90 132;animation:none}', '.xrgd{stroke-dasharray:var(--rg,90) 132;animation:none}')

# ---------------------------------------------------------------- frame and sidebar
rep('<div class="pg" dir="ltr" lang="en">', '<div class="pg" dir="{{dir}}" lang="{{lang}}">')
rep('<button class="xproj" aria-label="Switch project">', '<button class="xproj" aria-label="Switch project" onClick="{{nextProject}}">')
rep('<span><b>Fleetline</b><small>Driver dispatch app</small></span>', '<span><b>{{P.client}}</b><small>{{P.title}}</small></span>')
# search: the field opens a results panel (tools/client-live-search.logic.js)
rep('<kbd>⌘K</kbd>', '<kbd aria-hidden="true">/</kbd>')
rep('<input placeholder="Search" aria-label="Search your project">', '<input placeholder="Search" aria-label="Search your project" type="search" role="combobox" aria-expanded="{{gOn}}" aria-controls="xgs-list" aria-autocomplete="list" aria-activedescendant="{{gAct}}" autocomplete="off" value="{{gq}}" onChange="{{onGq}}" onFocus="{{onGFocus}}" onBlur="{{onGBlur}}" onKeyDown="{{onGKey}}">')
rep('<aside class="xsb" aria-label="Client space">',
    '<sc-if value="{{gOn}}" hint-placeholder-val="{{ false }}"><div class="xgs" style="top: {{gTop}}px; inset-inline-start: {{gLeft}}px" onMouseDown="{{gKeep}}">'
    '<div class="xgsl" id="xgs-list" role="listbox" aria-label="Search results">'
    '<sc-for list="{{gGroups}}" as="gg" hint-placeholder-count="2"><div class="xgsg" role="group" aria-label="{{gg.t}}"><small>{{gg.t}}</small>'
    '<sc-for list="{{gg.items}}" as="gi" hint-placeholder-count="3"><button type="button" tabindex="-1" class="xgsi {{gi.cls}}" id="{{gi.id}}" role="option" aria-selected="{{gi.on}}" onClick="{{gi.run}}" onMouseMove="{{gi.hover}}">'
    '<i style="background: {{gi.bg}}; color: {{gi.fg}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{gi.ic}}"></path></svg></i>'
    '<span><b><bdi>{{gi.t1}}<mark>{{gi.t2}}</mark>{{gi.t3}}</bdi></b><small><bdi>{{gi.sub}}</bdi></small></span><kbd aria-hidden="true">↵</kbd></button></sc-for></div></sc-for>'
    '<sc-if value="{{gNone}}" hint-placeholder-val="{{ false }}"><div class="xgsnone"><b>{{gNoneT}}</b>Try a file name, an invoice number or a word from a message.</div></sc-if>'
    '</div>'
    '<div class="xgsft" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd>to move</span><span><kbd>↵</kbd>to open</span><span><kbd>esc</kbd>to close</span><span><kbd>/</kbd>to search from anywhere</span></div>'
    '</div></sc-if>\n<aside class="xsb" aria-label="Client space">')
rep('<span class="xgl">Fleetline</span>', '<span class="xgl">{{P.client}}</span>')
# no inbox folders in the sidebar (Pour vous, Design, Versions, Facturation, IA): they only filter
# the inbox, which is already in the sidebar (Amar, 16 Dec)
cut('<span class="xgl">Mailboxes</span>', '</sc-for>', '')
rep('<small><b>Moussa and Aïcha</b> are online now</small>', '<small><b>{{onl.names}}</b> {{onl.tail}}</small>')
rep('<span><b>Aminata S.</b><small>Fleetline, sample client</small></span><button class="xib" aria-label="Settings"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.settings}}"></path></svg></button>',
    '<span><b>{{meN.name}}</b><small>{{meN.sub}}</small></span><button class="xib" aria-label="Sign out" title="Sign out" onClick="{{signOut}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.logout}}"></path></svg></button>')
# no project yet
rep('<main class="xmain">\n', '''<main class="xmain">
<sc-if value="{{isEmpty}}" hint-placeholder-val="{{ false }}"><div class="xpage fade"><div class="xnone"><svg width="84" height="84" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1 31 16 16 31 1 16Z" fill="none" stroke="#0D5C3F" stroke-dasharray="2 2"></path><path d="M16 9.5 22.5 16 16 22.5 9.5 16Z" fill="#E0A526"></path></svg><b class="d">No project yet</b><span>When BJB sends your plan, it will appear here with its milestones, files and invoices.</span><span class="mrow" style="gap: 10px"><a class="btn bp" href="StartProject.dc.html">Start a project</a><a class="btn bo" href="Contact.dc.html">Talk to the team</a></span></div></div></sc-if>
''')

# ---------------------------------------------------------------- inbox: reader toolbar
rep('<button class="xib" aria-label="Archive">', '<button class="xib" aria-label="Archive" onClick="{{archive}}">')
rep('<button class="xib" aria-label="Delete">', '<button class="xib" aria-label="Delete" onClick="{{archive}}">')
rep('<button class="xib" aria-label="Reply">', '<button class="xib" aria-label="Reply" onClick="{{focusReply}}">')
rep('<button class="xib" aria-label="Reply all">', '<button class="xib" aria-label="Reply all" onClick="{{focusReply}}">')
rep('<button class="xib" aria-label="Forward">', '<button class="xib" aria-label="Forward" onClick="{{forward}}">')
rep('<button class="xib" aria-label="Flag">', '<button class="xib {{flagCls}}" aria-label="Flag" aria-pressed="{{flagOn}}" onClick="{{toggleFlag}}">')
rep('<button class="xib" aria-label="More">', '<button class="xib" aria-label="Print" onClick="{{print}}">')
rep('<article class="xmc {{rpAnim}}">', '<sc-if value="{{noMsg}}" hint-placeholder-val="{{ false }}"><div class="xempty"><span><svg class="i" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.inbox}}"></path></svg></span><b>All caught up</b><small>Messages, approvals and invoices from the team will land here.</small></div></sc-if>\n<sc-if value="{{hasMsg}}" hint-placeholder-val="{{ true }}">\n<article class="xmc {{rpAnim}}">')

# approval: real screenshots in the same phone fan
cut('<div class="xqvbar">', '<div class="xqvlbl"><span>Driver map</span><span>Stop card</span><span>Arabic orders</span></div>',
    '<div class="xqvbar"><span class="mrow" style="gap: 8px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.pentool}}"></path></svg>{{gal.title}}</span><span class="xlivep"><i></i>{{gal.badge}}</span></div>\n'
    '<div class="xfan"><div class="xf1" style="display: {{gal.d1}}"><div class="xph " style="width: 172px; height: 350px"><div class="xps" style="background: #E7ECE2"><a href="{{gal.h0}}" target="_blank" rel="noopener" aria-label="{{gal.l0}}"><img class="xshot" src="{{gal.p0}}" alt="{{gal.l0}}" loading="lazy"></a>' + PHONE_BAR + '</div></div></div>'
    '<div class="xf2"><div class="xph " style="width: 184px; height: 374px"><div class="xps" style="background: #FFFFFF"><a href="{{gal.h1}}" target="_blank" rel="noopener" aria-label="{{gal.l1}}"><img class="xshot" src="{{gal.p1}}" alt="{{gal.l1}}" loading="lazy"></a>' + PHONE_BAR + '</div></div></div>'
    '<div class="xf3" style="display: {{gal.d1}}"><div class="xph " style="width: 172px; height: 350px"><div class="xps" style="background: #F6F7F4"><a href="{{gal.h2}}" target="_blank" rel="noopener" aria-label="{{gal.l2}}"><img class="xshot" src="{{gal.p2}}" alt="{{gal.l2}}" loading="lazy"></a>' + PHONE_BAR + '</div></div></div></div>\n'
    '<div class="xqvlbl"><span style="visibility: {{gal.v1}}">{{gal.l0}}</span><span>{{gal.l1}}</span><span style="visibility: {{gal.v1}}">{{gal.l2}}</span></div>')
rep('<sc-if value="{{k.approve}}" hint-placeholder-val="{{ true }}">\n<div class="xqv">', '<sc-if value="{{k.approve}}" hint-placeholder-val="{{ true }}">\n<sc-if value="{{gal.on}}" hint-placeholder-val="{{ true }}">\n<div class="xqv">')
ATTS = ('<sc-if value="{{attsOn}}" hint-placeholder-val="{{ true }}"><div class="xatts"><sc-for list="{{atts}}" as="at" hint-placeholder-count="2"><a class="xat" href="{{at.href}}" target="_blank" rel="noopener"><i style="background: {{at.bg}}; color: {{at.fg}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{at.icon}}"></path></svg></i><span><b>{{at.n}}</b><small>{{at.s}}</small></span><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{at.arrow}}"></path></svg></a></sc-for></div></sc-if>')
cut('</div>\n<div class="xatts"><button class="xat"><i style="background: #F1ECFB; color: #6B3FA0">', '</button></div>\n<sc-if value="{{needApprove}}"', '</div>\n</sc-if>\n' + ATTS + '\n<sc-if value="{{needApprove}}"')
rep('<div><b>Your approval moves the project to Beta</b><span>Once you approve, the team starts the Beta build on Monday. If something is off, ask for changes and Moussa will reply today.</span></div><div class="xapb"><button class="btn bp" onClick="{{approve}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg>Approve key screens</button><button class="btn bo" onClick="{{askChanges}}">Ask for changes</button></div>',
    '<div><b>{{ap.h}}</b><span>{{ap.s}}</span></div><div class="xapb"><button class="btn bp" onClick="{{approve}}" disabled="{{busyAp}}" aria-busy="{{busyAp}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg>{{ap.btn}}</button><button class="btn bo" onClick="{{askChanges}}">Ask for changes</button></div>')
rep('<div><b>You approved Key screens v3.</b> Moussa has been told, and the Beta build starts on Monday.</div>', '<div><b>{{ap.doneH}}</b> {{ap.doneS}}</div>')

# invoice in a message, and the invoices page: same paper and payment box
rep('<div><small>Billed to</small><b>Fleetline</b></div>', '<div><small>Billed to</small><b>{{P.client}}</b></div>', 2)
rep('<b>Pay INV-0043</b>', '<b>{{payTitle}}</b>\n<sc-if value="{{rej.on}}" hint-placeholder-val="{{ false }}"><div class="xrej" role="alert">{{rej.t}}</div></sc-if>', 2)
rep('<div class="mrow" style="gap: 10px"><button class="btn bp" onClick="{{markSent}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>I have paid, upload the receipt</button><span class="mut" style="font-size: 12.5px">Mariem confirms within one working day.</span></div>',
    '<div class="mrow" style="gap: 10px; flex-wrap: wrap"><label class="btn bp {{rcptCls}}" aria-busy="{{busyRc}}"><input type="file" class="xfile" accept="image/*,application/pdf" onChange="{{onReceipt}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>I have paid, upload the receipt</label><span class="mut" style="font-size: 12.5px">{{pay.who}}</span><sc-if value="{{errRc}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if></div>', 2)
rep('<div><b>Receipt received.</b> Mariem will confirm the payment within one working day, and the invoice will show as paid.</div>', '<div><b>{{pd.h}}</b> {{pd.s}}</div>')

# build
cut('<div class="xbph"><div class="xph " style="width: 170px; height: 346px"><div class="xps" style="background: #E7ECE2">', '<span class="xbchip"><i></i>Live on staging</span></div>',
    '<div class="xbph"><div class="xph " style="width: 170px; height: 346px"><div class="xps" style="background: #E7ECE2">'
    '<sc-if value="{{bd.img}}"><img class="xshot" src="{{bd.img}}" alt="" loading="lazy"></sc-if><sc-if value="{{bd.noImg}}"><div class="xpsv"><b>v{{bd.ver}}</b><small>{{P.title}}</small></div></sc-if>'
    + PHONE_BAR + '</div></div><span class="xbchip"><i></i>Live on staging</span></div>')
rep('<em class="xver">v0.9.4</em><span class="xpill" style="background: #E4F4EC; color: #0A5E3E">Thursday 18:40</span>', '<em class="xver">v{{bd.ver}}</em><span class="xpill" style="background: #E4F4EC; color: #0A5E3E">{{bd.when}}</span>')
cut('<span class="xqr"><svg width="84" height="84" viewBox="0 0 84 84" aria-label="QR code to install the staging app">', '</svg></span>',
    '<span class="xqr"><svg width="84" height="84" viewBox="{{bd.qrView}}" shape-rendering="crispEdges" role="img" aria-label="QR code to install the staging app"><path d="{{bd.qr}}" fill="#0E1512"></path></svg></span>')
rep('<button class="btn bp" style="min-height: 38px; padding: 0 14px; font-size: 13.5px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upr}}"></path></svg>Open staging</button>',
    '<a class="btn bp" href="{{bd.url}}" target="_blank" rel="noopener" style="min-height: 38px; padding: 0 14px; font-size: 13.5px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upr}}"></path></svg>Open staging</a>')

# weekly summary written by BJB AI
rep('<span><small>Project progress</small><b class="d">68%</b><em>+6% this week</em></span>', '<span><small>Project progress</small><b class="d">{{P.pct}}%</b><em style="display: {{ai.dd}}">{{ai.delta}}</em></span>')
rep('<small class="xai4">Written by BJB AI from your project data. A person on the team checks every summary. Sample.</small>', '<small class="xai4">Written by BJB AI from your project data. A person on the team checks every summary.</small>')

# design: the real image under the pins
cut('<svg class="xpmap" viewBox="0 0 700 300"', '</svg>\n<sc-for list="{{pins}}"',
    '<sc-if value="{{pm.img}}"><img class="xpmimg" src="{{pm.img}}" alt="{{pm.lbl}}" loading="lazy"></sc-if><sc-if value="{{pm.noImg}}"><svg class="xpmap" viewBox="0 0 700 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="700" height="300" fill="#E9EDE4"></rect><path d="M-10 70 L710 40 M-10 190 L710 220 M120 -10 L170 310 M420 -10 L380 310 M600 -10 L640 310" stroke="#FFFFFF" stroke-width="16" fill="none"></path><path d="M-10 128 L710 136" stroke="#F6E6C2" stroke-width="22" fill="none"></path><rect x="200" y="62" width="150" height="50" rx="10" fill="#D9E5D3"></rect><rect x="450" y="150" width="110" height="44" rx="10" fill="#DDE8F0"></rect><rect x="196" y="160" width="150" height="40" rx="10" fill="#EFE6D2"></rect></svg></sc-if>\n<sc-for list="{{pins}}"')
rep('<path d="{{ic.globe}}"></path></svg>Arabic first, French below · Tevragh Zeina</span>', '<path d="{{ic.globe}}"></path></svg>{{pm.lbl}}</span>')
cut('<div class="xatts"><button class="xat"><i style="background: #E6F1F7; color: #0E5A8A">', '</button></div>\n</sc-if>', ATTS + '\n</sc-if>')

# kickoff note
rep('<div class="xdoc"><b>Kickoff notes</b><small>Fleetline × BJB · 3 November</small><i></i><i></i><i style="width: 70%"></i><i></i><i style="width: 55%"></i><em>PDF · 4 pages</em></div>',
    '<a class="xdoc" href="{{doc.href}}" target="_blank" rel="noopener"><b>{{doc.t}}</b><small>{{doc.sub}}</small><i></i><i></i><i style="width: 70%"></i><i></i><i style="width: 55%"></i><em>{{doc.em}}</em></a>')
rep('<b>The three goals we agreed on</b>', '<b>The goals we agreed on</b>')

# files on any other message
rep('<p class="xp">{{m.p2}}</p>', '<sc-if value="{{attsPlain}}" hint-placeholder-val="{{ false }}">' + ATTS.replace('{{attsOn}}', 'true') + '</sc-if>\n<p class="xp">{{m.p2}}</p>')

rep('<small>To {{m.to}}</small>', '<small>{{m.to}}</small>')

# earlier messages, for every kind of message
rep('</article>\n\n<sc-if value="{{k.approve}}" hint-placeholder-val="{{ true }}">\n<div class="xthr">', '</article>\n</sc-if>\n\n<sc-if value="{{hasThr}}" hint-placeholder-val="{{ true }}">\n<div class="xthr">')
rep('<small>You · {{rp.time}} · Delivered</small>', '<small>{{rp.meta}}</small>')

# reply box
rep('<div class="xcbox"><button class="xib" aria-label="Attach a file"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clip}}"></path></svg></button><textarea rows="1" value="{{draft}}" onChange="{{onDraft}}" placeholder="{{replyPh}}" aria-label="Reply"></textarea><button class="xib" aria-label="Record a voice note"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.mic}}"></path></svg></button><button class="xsend" onClick="{{send}}" aria-label="Send reply">',
    '<sc-if value="{{errOn}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if><div class="xcbox {{cboxCls}}"><label class="xib" title="Attach a file"><input type="file" class="xfile" aria-label="Attach a file" multiple onChange="{{onAttach}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clip}}"></path></svg></label><textarea id="xreply" rows="1" value="{{draft}}" onChange="{{onDraft}}" onKeyDown="{{draftKey}}" placeholder="{{replyPh}}" aria-label="Reply"></textarea><button class="xib {{micCls}}" aria-label="{{micL}}" aria-pressed="{{recOn}}" onClick="{{onMic}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.mic}}"></path></svg></button><button class="xsend" onClick="{{send}}" disabled="{{busyRp}}" aria-busy="{{busyRp}}" aria-label="Send reply">')

# ---------------------------------------------------------------- home
rep('<small>Tuesday 15 December</small><h1 class="d">Good morning, Aminata.</h1>', '<small>{{today}}</small><h1 class="d">{{greet}}</h1>')
rep('<span class="xpill" style="background: rgba(255,255,255,.1); color: #F2C45A; align-self: flex-start">Phase 3 of 5 · Key screens</span>\n<h2 class="d">Driver dispatch app</h2>\n<span class="xhm">Fleetline · Launch 3 February · 4 people on it</span>',
    '<span class="xpill" style="background: rgba(255,255,255,.1); color: #F2C45A; align-self: flex-start">{{P.phaseLine}}</span>\n<h2 class="d">{{P.title}}</h2>\n<span class="xhm">{{P.metaLine}}</span>')
rep('<svg width="168" height="168" viewBox="0 0 52 52" aria-label="68 percent complete">', '<svg width="168" height="168" viewBox="0 0 52 52" role="img" aria-label="{{ringL}}">')
rep('stroke-linecap="round" stroke-dasharray="90 132" transform="rotate(-90 26 26)"></circle></svg><span><b class="d">68%</b><small>done</small></span>',
    'stroke-linecap="round" style="--rg: {{P.dash}}" transform="rotate(-90 26 26)"></circle></svg><span><b class="d">{{P.pct}}%</b><small>done</small></span>')
cut('<div class="xhph"><div class="xph " style="width: 150px; height: 306px"><div class="xps" style="background: #E7ECE2">', '<span class="xbchip"><i></i>Staging 0.9.4</span></div>',
    '<div class="xhph"><div class="xph " style="width: 150px; height: 306px"><div class="xps" style="background: #E7ECE2">'
    '<sc-if value="{{hero.img}}"><img class="xshot" src="{{hero.img}}" alt="" loading="lazy"></sc-if><sc-if value="{{hero.noImg}}"><div class="xpsv"><b>{{P.pct}}%</b><small>{{P.title}}</small></div></sc-if>'
    + PHONE_BAR + '</div></div><span class="xbchip" style="display: {{hero.cd}}"><i></i>{{hero.chip}}</span></div>')
rep('<span class="xwf">Everything else is on track. Next demo Friday at 11:00.</span>', '<span class="xwf">{{P.waitFoot}}</span>')
rep('<div class="xc xms"><small>Next milestone</small><b>Beta release</b><span class="xbig"><b class="d">36</b><span>days to go<small>20 January</small></span></span><span class="xtime"><i style="width: 62%"></i></span><span class="mrow" style="justify-content: space-between; font-size: 12px; color: #6B736E"><span>Key screens</span><span>Beta</span></span></div>',
    '<div class="xc xms"><small>Next milestone</small><b>{{nm.t}}</b><span class="xbig"><b class="d">{{nm.days}}</b><span>days to go<small>{{nm.date}}</small></span></span><span class="xtime"><i style="width: {{nm.pct}}"></i></span><span class="mrow" style="justify-content: space-between; font-size: 12px; color: #6B736E"><span>{{nm.from}}</span><span>{{nm.to}}</span></span></div>')
rep('<span class="xbig"><b class="d">540,000</b><span>MRU billed<small>of 900,000 MRU</small></span></span><span class="xstk"><i style="width: 45%; background: #0D5C3F"></i><i style="width: 15%; background: #E0A526"></i><i style="width: 40%; background: #E6E8E3"></i></span><div class="xleg"><span><i style="background: #0D5C3F"></i>Paid<b>405,000</b></span><span><i style="background: #E0A526"></i>Due 20 Dec<b>135,000</b></span><span><i style="background: #D3D7D1"></i>Not billed yet<b>360,000</b></span></div>',
    '<span class="xbig"><b class="d">{{bud.billed}}</b><span>MRU billed<small>{{budOf}}</small></span></span><span class="xstk"><i style="width: {{bud.wPaid}}; background: #0D5C3F"></i><i style="width: {{bud.wDue}}; background: #E0A526"></i><i style="width: {{bud.wRest}}; background: #E6E8E3"></i></span><div class="xleg"><span><i style="background: #0D5C3F"></i>Paid<b>{{bud.paid}}</b></span><span><i style="background: #E0A526"></i>{{bud.dueL}}<b>{{bud.due}}</b></span><span><i style="background: #D3D7D1"></i>Not billed yet<b>{{bud.rest}}</b></span></div>')
rep('<span><small>Work done</small><b>{{chartTotal}} tasks closed</b></span>', '<span><small>Work done</small><b>{{chartTotalL}}</b></span>')

# ---------------------------------------------------------------- project
rep('<header class="xhd"><span><small>Fleetline · Project 1 of 2</small><h1 class="d">Driver dispatch app</h1></span><span class="mrow" style="gap: 8px"><span class="xpill" style="background: #E4F4EC; color: #0A5E3E; height: 30px; padding: 0 12px">On track</span><button class="btn bo xbtn"><svg',
    '<header class="xhd"><span><small>{{P.projLine}}</small><h1 class="d">{{P.title}}</h1></span><span class="mrow" style="gap: 8px"><span class="xpill" style="background: {{health.bg}}; color: {{health.fg}}; height: 30px; padding: 0 12px">{{P.health.t}}</span><button class="btn bo xbtn" onClick="{{exportPlan}}"><svg')
rep('<span></span><span>Oct 27</span><span>Nov 10</span><span>Nov 24</span><span style="color: #0D5C3F; font-weight: 700">Dec 8</span><span>Dec 22</span><span>Jan 5</span><span>Jan 19</span><span>Feb 2</span>',
    '<span></span><sc-for list="{{axis}}" as="ax" hint-placeholder-count="8"><span style="color: {{ax.c}}; font-weight: {{ax.w}}">{{ax.t}}</span></sc-for>')
rep('left: calc(230px + (100% - 250px) * .44); width: 2px; background: #E0A526"></span>', 'inset-inline-start: calc(230px + (100% - 250px) * {{todayPos}}); width: 2px; background: #E0A526; display: {{todayD}}"></span>')
rep('position: absolute; top: 4px; bottom: 4px; left: {{g.x}}; width: {{g.w}};', 'position: absolute; top: 4px; bottom: 4px; inset-inline-start: {{g.x}}; width: {{g.w}};')

# ---------------------------------------------------------------- files
rep('<button class="btn bp xbtn" onClick="{{fakeUpload}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>Upload</button>',
    '<label class="btn bp xbtn {{upCls}}"><input type="file" class="xfile" multiple onChange="{{onFiles}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>Upload</label>')
rep('<button class="xdrop" onClick="{{fakeUpload}}" style="border-color: {{drop.bd}}; background: {{drop.bg}}"><i><svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="{{drop.icon}}"></path></svg></i><span><b>{{drop.t}}</b><small>{{drop.s}}</small></span></button>',
    '<label class="xdrop {{dropCls}}" onDragOver="{{dragOver}}" onDragLeave="{{dragLeave}}" onDrop="{{onDrop}}" style="border-color: {{drop.bd}}; background: {{drop.bg}}"><input type="file" class="xfile" aria-label="Drop files here or click to upload" multiple onChange="{{onFiles}}"><i><svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="{{drop.icon}}"></path></svg></i><span role="status"><b>{{drop.t}}</b><small>{{drop.s}}</small></span></label>')
rep('<span class="xthumb" style="background: {{fl.bg}}; color: {{fl.fg}}"><svg class="i" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="{{fl.icon}}"></path></svg>',
    '<span class="xthumb" style="background: {{fl.bg}}; color: {{fl.fg}}"><svg class="i" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="{{fl.icon}}"></path></svg><sc-if value="{{fl.img}}"><img class="xthimg" src="{{fl.img}}" alt="" loading="lazy"></sc-if>')
rep('<aside class="xql" aria-label="File details">\n', '<aside class="xql" aria-label="File details">\n<sc-if value="{{hasFile}}" hint-placeholder-val="{{ true }}">\n')
rep('<em>{{ql.ext}}</em></div>', '<em>{{ql.ext}}</em><sc-if value="{{ql.img}}"><img class="xqlimg" src="{{ql.img}}" alt="" loading="lazy"></sc-if></div>')
rep('<div class="mrow" style="gap: 8px"><button class="btn bp" style="flex: 1; min-height: 40px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.download}}"></path></svg>Download</button><button class="btn bo" style="min-height: 40px; padding: 0 14px" aria-label="Share"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.link}}"></path></svg></button></div>',
    '<div class="mrow" style="gap: 8px"><a class="btn bp" href="{{ql.url}}" download="{{ql.n}}" style="flex: 1; min-height: 40px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.download}}"></path></svg>{{ql.dlL}}</a><button class="btn bo" style="min-height: 40px; padding: 0 14px" aria-label="{{shareL}}" title="{{shareL}}" onClick="{{share}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{shareIc}}"></path></svg></button></div>')
cut('<div class="xqlc"><b>Comments</b><div class="xtm"><svg class="av" width="28" height="28" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="{{team1.bg}}">', '</aside>',
    '<div class="xqlc"><b>Comments</b><sc-if value="{{ql.note}}"><div class="xtm"><svg class="av" width="28" height="28" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="{{ql.av.bg}}"></rect><path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{ql.av.shirt}}"></path><rect x="17" y="22" width="6" height="7" fill="{{ql.av.skin}}"></rect><circle cx="20" cy="17.5" r="7" fill="{{ql.av.skin}}"></circle><path d="{{ql.av.hair}}" fill="{{ql.av.hc}}"></path></svg><span><span class="mrow" style="justify-content: space-between"><b>{{ql.by}}</b><time>{{ql.d}}</time></span><p>{{ql.note}}</p></span></div></sc-if><sc-if value="{{ql.noNote}}"><small class="mut">No comments yet.</small></sc-if></div>\n</sc-if>\n</aside>')

# ---------------------------------------------------------------- invoices
rep('<header class="xhd" style="padding: 0 0 18px"><span><small>Fleetline · Driver dispatch app</small><h1 class="d">Invoices</h1></span></header>',
    '<header class="xhd" style="padding: 0 0 18px"><span><small>{{P.client}} · {{P.title}}</small><h1 class="d">Invoices</h1></span></header>')
rep('<div class="xwst"><span><small>Paid</small><b>405,000</b></span><span><small>Billed</small><b>540,000</b></span><span><small>Contract</small><b>900,000</b></span></div>',
    '<div class="xwst"><span><small>Paid</small><b>{{bud.paid}}</b></span><span><small>Billed</small><b>{{bud.billed}}</b></span><span><small>Contract</small><b>{{bud.contract}}</b></span></div>')
rep('<section class="xwr {{ivAnim}}">\n', '<section class="xwr {{ivAnim}}">\n<sc-if value="{{hasInv}}" hint-placeholder-val="{{ true }}">\n')
rep('<div>{{sel.doneText}}</div></div></sc-if>\n</section>', '<div>{{sel.doneText}}</div></div></sc-if>\n</sc-if>\n<sc-if value="{{noInv}}" hint-placeholder-val="{{ false }}"><div class="xempty"><span><svg class="i" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.receipt}}"></path></svg></span><b>No invoices yet</b><small>Invoices appear here when a milestone is billed.</small></div></sc-if>\n</section>')

# ---------------------------------------------------------------- new request
rep('<button onClick="{{fakeUpload}}" class="mrow" style="gap: 14px; padding: 16px; border-radius: 16px; border: 2px dashed #D3D7D1; background: #F9FAF7; cursor: pointer; width: 100%; text-align: start">',
    '<label class="mrow {{reqUpCls}}" style="gap: 14px; padding: 16px; border-radius: 16px; border: 2px dashed #D3D7D1; background: #F9FAF7; cursor: pointer; width: 100%; text-align: start; box-sizing: border-box"><input type="file" class="xfile" multiple onChange="{{onReqFiles}}">')
rep('<span class="tag" style="display: {{drop.tagd}}; background: #E4F4EC; color: #0A5E3E">1 file attached</span></button>', '<span class="tag" style="display: {{reqTagD}}; background: #E4F4EC; color: #0A5E3E">{{reqTag}}</span></label>')
rep('<b style="font-size: 18px; line-height: 1.35">About 3 weeks of work for 2 people, inside your budget.</b><span style="font-size: 13.5px; color: #C7CCC5; line-height: 1.55">Photo confirmation can reuse the camera module from the driver app. Moussa will check this estimate before you get a quote.</span>',
    '<b style="font-size: 18px; line-height: 1.35">{{aiFirst.h}}</b><span style="font-size: 13.5px; color: #C7CCC5; line-height: 1.55">{{aiFirst.s}}</span>')
rep('<span class="mut" style="font-size: 15px">Moussa will reply with a scope and quote by tomorrow, 17:00.</span>', '<span class="mut" style="font-size: 15px">{{reqSentT}}</span>')
rep('<div class="mrow" style="justify-content: space-between; display: {{navd}}"><button class="btn bo" onClick="{{prevStep}}" style="visibility: {{backVis}}">Back</button><button class="btn bp" onClick="{{nextStep}}">{{nextLabel}}</button></div>',
    '<sc-if value="{{errReq}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if><div class="mrow" style="justify-content: space-between; display: {{navd}}"><button class="btn bo" onClick="{{prevStep}}" style="visibility: {{backVis}}">Back</button><button class="btn bp" onClick="{{nextStep}}" disabled="{{busyRq}}" aria-busy="{{busyRq}}">{{nextLabel}}</button></div>')

# ---------------------------------------------------------------- review
rep('<span class="tag" style="align-self: flex-start; background: #E4F4EC; color: #0A5E3E">Milestone done: UX and flows</span>', '<span class="tag" style="align-self: flex-start; background: #E4F4EC; color: #0A5E3E">{{fb.tag}}</span>')
rep('<div class="mrow" style="gap: 10px"><button class="btn bp" onClick="{{submitReview}}">Post review</button>',
    '<sc-if value="{{errFb}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if><div class="mrow" style="gap: 10px"><button class="btn bp" onClick="{{submitReview}}" disabled="{{busyFb}}" aria-busy="{{busyFb}}">Post review</button>')
rep('<span class="mut" style="font-size: 12.5px">Sample client and review</span>', '<span class="mut" style="font-size: 12.5px">{{fb.foot}}</span>')

# ---------------------------------------------------------------- logic
start = src.index("const area = (vals, w, h, pad) => {")
end = src.index("</script>", start)
logic = open("tools/form-errors.js", encoding="utf-8").read() + "\n" + open("tools/client-live.common.js", encoding="utf-8").read() + "\n" + open("tools/client-live.logic.js", encoding="utf-8").read() + "\n" + open("tools/client-live-search.logic.js", encoding="utf-8").read()
src = src[:start] + logic.strip() + "\n" + src[end:]
open("design/v13/ClientLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")

# ================================================================ phone board
src = open("design/v13/MobileClient.dc.html", encoding="utf-8").read()

rep('</style>\n</helmet>', r'''
.mshot{width:100%;height:100%;object-fit:cover;display:block}
.mxerr{font-size:13px;font-weight:600;color:#8A2A17}
.mbusy{opacity:.6;pointer-events:none}
label.btn{cursor:pointer}
.mrep{display:flex;flex-direction:column;gap:2px;padding:10px 0;border-top:1px solid #F0EEE8;font-size:14px;line-height:1.5}
.mrep small{font-size:12px;color:#59615C}
.mcomp{display:flex;gap:8px;align-items:flex-end}
.mcomp textarea{flex:1;min-height:48px;max-height:140px;border-radius:16px;border:1px solid #DDDBD3;padding:12px 14px;font-size:15px;resize:vertical;background:#FFFFFF}
</style>
</helmet>''')
rep('<div class="app">', '<div class="app" dir="{{dir}}" lang="{{lang}}">')
rep('<article style="padding: 0 12px; display: flex; flex-direction: column; gap: 10px">', '<article style="padding: 0 12px 84px; display: flex; flex-direction: column; gap: 10px">')
rep('<button class="ib" aria-label="Notifications" style="position: relative">', '<button class="ib" aria-label="Notifications" style="position: relative" onClick="{{toInbox}}">')
rep('aria-label="Aminata B.">AB</span>', 'aria-label="{{meN.name}}">{{meN.ini}}</span>')
rep('<span style="flex: 1">You are offline. You can read what is here; we will send your changes when you are back.</span>', '<span style="flex: 1">You are offline. You can read what is here. Send your changes again once you are back online.</span>')
rep('<b class="d" style="font-size: 20px">Welcome, Aminata</b>', '<b class="d" style="font-size: 20px">{{welcome}}</b>')
rep('<b style="font-size: 16px">Fleetline driver app</b><span style="font-size: 12.5px; color: #B7C4BC">Due 20 January · sample</span>', '<b style="font-size: 16px">{{P.title}}</b><span style="font-size: 12.5px; color: #B7C4BC">{{heroSub}}</span>')
cut('<div class="card row" style="padding: 14px; gap: 14px"><span style="width: 64px; height: 64px; border-radius: 12px; background: #0E1512;', '</a></div>\n</sc-if>',
    '<sc-if value="{{bd.on}}" hint-placeholder-val="{{ true }}"><div class="card row" style="padding: 14px; gap: 14px"><span style="width: 64px; height: 64px; border-radius: 12px; background: #FFFFFF; display: grid; place-items: center; flex: none; box-shadow: inset 0 0 0 1px #E6E4DC"><svg width="54" height="54" viewBox="{{bd.qrView}}" shape-rendering="crispEdges" role="img" aria-label="QR code to install the staging app"><path d="{{bd.qr}}" fill="#0E1512"></path></svg></span><span style="flex: 1; display: flex; flex-direction: column; gap: 3px"><b style="font-size: 15px">{{bd.t}}</b><span style="font-size: 13px; color: #5B635E">{{bd.when}}</span></span><a class="btn bo" href="{{bd.url}}" target="_blank" rel="noopener" style="min-height: 44px; padding: 0 14px; font-size: 14px">Open</a></div></sc-if>\n</sc-if>')
# message
rep('<span style="width: 42px; height: 42px; border-radius: 999px; background: #0D5C3F; color: #FFFFFF; display: grid; place-items: center; font-size: 13px; font-weight: 700">MK</span><span style="flex: 1; display: flex; flex-direction: column"><b style="font-size: 15px">Moussa K.</b><span style="font-size: 12.5px; color: #5B635E">Product lead · Today 09:12</span></span>',
    '<span style="width: 42px; height: 42px; border-radius: 999px; background: {{mm.c}}; color: #FFFFFF; display: grid; place-items: center; font-size: 13px; font-weight: 700">{{mm.in}}</span><span style="flex: 1; display: flex; flex-direction: column"><b style="font-size: 15px">{{mm.from}}</b><span style="font-size: 12.5px; color: #5B635E">{{mm.role}} · {{mm.day}}</span></span>')
rep('<h2 class="d" style="margin: 0; font-size: 24px; line-height: 1.12">Key screens v3 are ready for your review</h2>', '<h2 class="d" style="margin: 0; font-size: 24px; line-height: 1.12">{{mm.subj}}</h2>')
rep('<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #2B332F">Hi Aminata, the 14 key screens for the driver app are ready. The map now keeps the next stop on screen while drivers zoom, and every stop card has a call button.</p>',
    '<p style="margin: 0; font-size: 15px; line-height: 1.6; color: #2B332F; white-space: pre-line">{{mm.p1}}</p>')
rep('<div style="border-radius: 18px; background: linear-gradient(160deg,#0D5C3F,#07140E); height: 170px; display: grid; place-items: center; color: #FFFFFF; font-size: 13.5px">Key screens v3 · 14 screens · prototype</div>\n<a class="btn bo" href="#client" style="min-height: 48px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.play}}"></path></svg>Open the prototype</a>',
    '<sc-if value="{{mm.pic}}"><a href="{{mm.pic}}" target="_blank" rel="noopener" style="border-radius: 18px; background: linear-gradient(160deg,#0D5C3F,#07140E); height: 170px; display: block; overflow: hidden"><img class="mshot" src="{{mm.pic}}" alt="{{mm.picL}}" loading="lazy"></a></sc-if><sc-if value="{{mm.band}}"><div style="border-radius: 18px; background: linear-gradient(160deg,#0D5C3F,#07140E); height: 170px; display: grid; place-items: center; color: #FFFFFF; font-size: 13.5px; padding: 0 20px; text-align: center">{{mm.bandT}}</div></sc-if>\n'
    '<sc-if value="{{mm.p2}}"><p style="margin: 0; font-size: 15px; line-height: 1.6; color: #2B332F; white-space: pre-line">{{mm.p2}}</p></sc-if>\n'
    '<sc-for list="{{mm.atts}}" as="at" hint-placeholder-count="1"><a class="btn bo" href="{{at.href}}" target="_blank" rel="noopener" style="min-height: 48px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{at.icon}}"></path></svg>{{at.n}}</a></sc-for>\n'
    '<sc-for list="{{mm.reps}}" as="r" hint-placeholder-count="0"><div class="mrep"><small>{{r.who}} · {{r.time}}</small><span>{{r.t}}</span></div></sc-for>\n'
    '<div class="mcomp"><textarea id="mreply" rows="1" value="{{draft}}" onChange="{{onDraft}}" placeholder="{{replyPh}}" aria-label="Reply"></textarea><button class="btn bp" onClick="{{send}}" disabled="{{busyRp}}" aria-busy="{{busyRp}}" aria-label="Send reply" style="min-height: 48px; padding: 0 16px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.send}}"></path></svg></button></div>\n'
    '<sc-if value="{{errRp}}" hint-placeholder-val="{{ false }}"><span class="mxerr" role="alert">{{errT}}</span></sc-if>')
rep('<path d="{{ic.check}}"></path></svg>Approved. The team starts the build tomorrow.</div></sc-if>', '<path d="{{ic.check}}"></path></svg><span>{{ap.doneH}} {{ap.doneS}}</span></div></sc-if>')
rep('<button class="btn bo" style="flex: 1; min-height: 52px">Ask for changes</button><button class="btn bp" onClick="{{approve}}" style="flex: 1.3; min-height: 52px">Approve screens</button>',
    '<button class="btn bo" onClick="{{askChanges}}" style="flex: 1; min-height: 52px">Ask for changes</button><button class="btn bp" onClick="{{approve}}" disabled="{{busyAp}}" aria-busy="{{busyAp}}" style="flex: 1.3; min-height: 52px">{{ap.btn}}</button>')
# files
rep('<button onClick="{{upload}}" class="btn bp" style="min-height: 52px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>Upload a file</button>',
    '<label class="btn bp {{upCls}}" style="min-height: 52px" aria-busy="{{busyUp}}"><input type="file" class="xfile" multiple onChange="{{onFiles}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>{{upL}}</label>\n<sc-if value="{{upDone}}" hint-placeholder-val="{{ false }}"><div class="card row" role="status" style="padding: 14px; gap: 10px; background: #E6F0EA; color: #0D5C3F; font-weight: 600; font-size: 14px"><svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg><span>{{upDoneT}}</span></div></sc-if>')
rep('<b>logo-final.ai did not upload</b><span style="color: #5E3A31">The connection dropped at 60%. Your file is safe on your phone.</span>', '<b>{{failT}}</b><span style="color: #5E3A31">{{failS}}</span>')
rep('<button onClick="{{retry}}" style="border: none; background: transparent; color: #5E3A31;', '<button onClick="{{dismiss}}" style="border: none; background: transparent; color: #5E3A31;')
rep('<button class="ib" aria-label="Download {{f.n}}"><svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.download}}"></path></svg></button>',
    '<a class="ib" href="{{f.href}}" target="_blank" rel="noopener" aria-label="{{f.dl}}" style="color: #0E1512"><svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="{{f.icon}}"></path></svg></a>')
# invoices
cut('<b>Receipt not accepted</b><span style="color: #5E3A31">', '</span>', '<b>Receipt not accepted</b><span style="color: #5E3A31">{{rejT}}</span>')
rep('<div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 12px">\n<div class="row" style="justify-content: space-between"><span style="font-size: 13px; color: #5B635E">INV-0043 · Milestone 3</span>',
    '<sc-if value="{{noInv}}" hint-placeholder-val="{{ false }}"><div class="card" style="padding: 30px 20px; text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center"><span style="width: 56px; height: 56px; border-radius: 18px; background: #E6F0EA; color: #0D5C3F; display: grid; place-items: center"><svg class="i" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.receipt}}"></path></svg></span><b class="d" style="font-size: 20px">No invoices yet</b><span style="font-size: 14px; color: #5B635E; line-height: 1.5">Invoices appear here when a milestone is billed.</span></div></sc-if>\n'
    '<sc-if value="{{hasCur}}" hint-placeholder-val="{{ true }}"><div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 12px">\n<div class="row" style="justify-content: space-between"><span style="font-size: 13px; color: #5B635E">{{cur.line}}</span>')
rep('<b class="d" style="font-size: 34px">135,000 MRU</b>\n<span style="font-size: 13.5px; color: #5B635E">Due 20 December · sample invoice</span>\n<b style="font-size: 14.5px; margin-top: 4px">Pay with</b>',
    '<b class="d" style="font-size: 34px">{{cur.amt}} MRU</b>\n<span style="font-size: 13.5px; color: #5B635E">{{cur.due}}</span>\n<sc-if value="{{cur.open}}" hint-placeholder-val="{{ true }}"><b style="font-size: 14.5px; margin-top: 4px">Pay with</b>')
rep('<button class="btn bp" onClick="{{sendReceipt}}" style="min-height: 54px"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>{{receiptBtn}}</button>\n</div>',
    '<label class="btn bp {{rcCls}}" style="min-height: 54px" aria-busy="{{busyRc}}"><input type="file" class="xfile" accept="image/*,application/pdf" onChange="{{onReceipt}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.upload}}"></path></svg>{{receiptBtn}}</label>\n<sc-if value="{{errRc}}" hint-placeholder-val="{{ false }}"><span class="mxerr" role="alert">{{errT}}</span></sc-if></sc-if>\n<sc-if value="{{cur.doneT}}"><div style="border-radius: 16px; background: #E6F0EA; padding: 14px; font-size: 13.5px; line-height: 1.55; color: #0D5C3F; font-weight: 600" role="status">{{cur.doneT}}</div></sc-if>\n</div></sc-if>')
rep('<b style="font-size: 14.5px">{{iv.a}}</b><span class="tag" style="background: #E6F0EA; color: #0D5C3F">Paid</span>', '<b style="font-size: 14.5px">{{iv.a}}</b><span class="tag" style="background: {{iv.bg}}; color: {{iv.c}}">{{iv.st}}</span>')
# more
cut('<div class="card row" style="padding: 16px; gap: 12px"><span style="width: 52px; height: 52px; border-radius: 999px; background: #0D5C3F; color: #FFFFFF; display: grid; place-items: center; font-weight: 700">AB</span>', '</span></span></div>',
    '<div class="card row" style="padding: 16px; gap: 12px"><span style="width: 52px; height: 52px; border-radius: 999px; background: #0D5C3F; color: #FFFFFF; display: grid; place-items: center; font-weight: 700">{{meN.ini}}</span><span style="display: flex; flex-direction: column; min-width: 0"><b style="font-size: 16px">{{meN.name}}</b><span style="font-size: 13px; color: #5B635E; overflow: hidden; text-overflow: ellipsis">{{meN.line}}</span></span></div>')
rep('<a class="btn bo" href="SignIn.dc.html" style="min-height: 52px; color: #8A2A17">Sign out</a>', '<button class="btn bo" onClick="{{signOut}}" style="min-height: 52px; color: #8A2A17">Sign out</button>')

start = src.index("const MSGS = [")
end = src.index("</script>", start)
logic = open("tools/form-errors.js", encoding="utf-8").read() + "\n" + open("tools/client-live.common.js", encoding="utf-8").read() + "\n" + open("tools/mobile-client-live.logic.js", encoding="utf-8").read()
src = src[:start] + logic.strip() + "\n" + src[end:]
open("design/v13/MobileClientLive.dc.html", "w", encoding="utf-8").write(src)
print("ok mobile")
