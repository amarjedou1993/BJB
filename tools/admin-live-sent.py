# Run by tools/admin-live-views.py (exec, same globals: src, rep).
# The Sent view: every email and WhatsApp message the app sent, whether it arrived, a retry for
# the ones that failed, and a preview of the message as the person sees it.

rep('/* showcases */', '''.zsn{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:20px;align-items:start}
.zsnl{display:flex;flex-direction:column;gap:16px;min-width:0}
.zsnw{display:flex;align-items:flex-start;gap:12px;padding:14px 16px;border-radius:16px;background:#EEEEF6;color:#3F3E5C;font-size:13.5px;line-height:1.5}
.zsnw>svg{flex:none;margin-top:2px}
.zsnw b{display:block;font-size:14px;color:#29275F}
.zsnw code{font-size:12.5px;background:rgba(0,0,0,.06);padding:1px 6px;border-radius:6px}
.zsnr{display:flex;align-items:center;gap:12px;width:100%;padding:12px 18px;border:none;border-top:1px solid #EFEFF4;background:transparent;text-align:start;cursor:pointer;font:inherit;color:#0E1512;transition:background .2s}
.zsnr:hover{background:#F8F8FB}
.zsnr.on{background:#F1F1F8;box-shadow:inset 3px 0 0 #29275F}
[dir="rtl"] .zsnr.on{box-shadow:inset -3px 0 0 #29275F}
.zsnr>i{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex:none}
.zsnr>span{flex:1;min-width:0}
.zsnr b{display:block;font-size:14px;overflow-wrap:anywhere}
.zsnr small{display:block;font-size:12.5px;color:#6B736E;overflow-wrap:anywhere}
.zsnr time{flex:none;font-size:12px;color:#6B736E;white-space:nowrap}
.zsnr .xpill{flex:none}
.zsnp{position:sticky;top:0;display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(14,21,18,.05)}
.zsnp h2{margin:0;font-size:17px;overflow-wrap:anywhere}
.zsnmeta{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;font-size:13px}
.zsnmeta dt{color:#6B736E}.zsnmeta dd{margin:0;overflow-wrap:anywhere}
.zsnerr{padding:10px 12px;border-radius:12px;background:#FDECEC;color:#8A2A1D;font-size:12.5px;line-height:1.45;overflow-wrap:anywhere}
.zsnf{width:100%;height:520px;border:0;border-radius:14px;background:#F3F3F7}
.zsnwa{padding:16px;border-radius:14px;background:#E9E3D8;min-height:160px}
.zsnwa p{margin:0;max-width:92%;padding:10px 12px;border-radius:12px 12px 12px 4px;background:#FFFFFF;font-size:14px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px 1px rgba(0,0,0,.08)}
@media (max-width:1180px){.zsn{grid-template-columns:minmax(0,1fr)}.zsnp{position:static}}
/* showcases */''')

SENT_VIEW = (
    '</sc-if><sc-if value="{{v.sent}}" hint-placeholder-val="{{ false }}">\n'
    '<div class="xpage fade">\n'
    '<header class="xhd"><span><small>Emails and WhatsApp messages the app sent</small><h1 class="d">Sent</h1></span>'
    '<span class="mrow" style="gap: 8px"><button class="btn bo xbtn" onClick="{{snRetryAll}}" disabled="{{snNoRetry}}" aria-busy="{{busySnAll}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.refresh}}"></path></svg>{{snRetryAllT}}</button></span></header>\n'
    '<div class="zsn">\n'
    '<div class="zsnl">\n'
    '<sc-if value="{{snLocal}}" hint-placeholder-val="{{ false }}"><div class="zsnw" role="note"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.help}}"></path></svg><span><b>{{snLocalH}}</b>{{snLocalT}}</span></div></sc-if>\n'
    '<div class="zkg"><sc-for list="{{snKpis}}" as="sk" hint-placeholder-count="4"><div class="zkt"><small>{{sk.k}}</small><b class="d">{{sk.v}}</b><span style="color: {{sk.c}}">{{sk.d}}</span></div></sc-for></div>\n'
    '<div class="xbox zil">\n'
    '<span class="mrow" style="justify-content: space-between; padding: 16px 18px 10px; flex-wrap: wrap; row-gap: 10px"><b style="font-size: 16px">{{snH}}</b><div class="seg xseg" style="width: 360px; max-width: 100%"><sc-for list="{{snFilters}}" as="sf" hint-placeholder-count="4"><button class="{{sf.cls}}" onClick="{{sf.pick}}" aria-pressed="{{sf.on}}">{{sf.label}}</button></sc-for></div></span>\n'
    '<sc-for list="{{snRows}}" as="sr" hint-placeholder-count="6"><button class="zsnr {{sr.cls}}" onClick="{{sr.pick}}" aria-pressed="{{sr.on}}"><i style="background: {{sr.bg}}; color: {{sr.fg}}"><svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="{{sr.icon}}"></path></svg></i>'
    '<span><b dir="auto">{{sr.subject}}</b><small><bdi>{{sr.to}}</bdi> · {{sr.kind}}</small></span><time>{{sr.at}}</time><em class="xpill" style="background: {{sr.pb}}; color: {{sr.pf}}">{{sr.state}}</em></button></sc-for>\n'
    '<sc-if value="{{snNone}}" hint-placeholder-val="{{ false }}"><div class="zempty2" style="height: auto"><b>{{snNoneH}}</b><span>{{snNoneT}}</span></div></sc-if>\n'
    '</div>\n'
    '</div>\n'
    '<sc-if value="{{snHas}}" hint-placeholder-val="{{ true }}"><aside class="zsnp" aria-label="{{sn.aria}}">\n'
    '<span class="mrow" style="justify-content: space-between; gap: 10px; align-items: flex-start"><h2 class="d" dir="auto">{{sn.subject}}</h2><em class="xpill" style="background: {{sn.pb}}; color: {{sn.pf}}; flex: none">{{sn.state}}</em></span>\n'
    '<dl class="zsnmeta"><dt>{{sn.toL}}</dt><dd><bdi>{{sn.to}}</bdi></dd><dt>{{sn.whenL}}</dt><dd>{{sn.when}}</dd><dt>{{sn.stepL}}</dt><dd>{{sn.step}}</dd></dl>\n'
    '<sc-if value="{{sn.hasErr}}" hint-placeholder-val="{{ false }}"><div class="zsnerr">{{sn.err}}</div></sc-if>\n'
    '<sc-if value="{{sn.canRetry}}" hint-placeholder-val="{{ false }}"><button class="btn bp" style="min-height: 40px; font-size: 13.5px; align-self: flex-start" onClick="{{snRetry}}" disabled="{{busySn}}" aria-busy="{{busySn}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.refresh}}"></path></svg>{{sn.retryT}}</button></sc-if>\n'
    '<sc-if value="{{errSn}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '<sc-if value="{{sn.isMail}}" hint-placeholder-val="{{ true }}"><iframe class="zsnf" title="{{sn.aria}}" src="{{sn.src}}" sandbox="" loading="lazy"></iframe></sc-if>\n'
    '<sc-if value="{{sn.isWa}}" hint-placeholder-val="{{ false }}"><div class="zsnwa"><p dir="auto">{{sn.body}}</p></div></sc-if>\n'
    '</aside></sc-if>\n'
    '</div>\n'
    '</div>\n'
    '</sc-if><sc-if value="{{v.reviews}}" hint-placeholder-val="{{ false }}">')
rep('</sc-if><sc-if value="{{v.reviews}}" hint-placeholder-val="{{ false }}">', SENT_VIEW)
