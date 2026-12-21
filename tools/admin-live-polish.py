# Studio polish (Dec 21): Today's "see all", Invoices rows and client filter, Reviews two columns,
# Site content scrolling. Run by tools/admin-live-views.py after the other view scripts.

POLISH_CSS = r"""
.xwmore{display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;margin-top:2px;border:none;border-radius:14px;background:rgba(255,255,255,.7);font:inherit;font-size:13px;font-weight:700;color:#29275F;cursor:pointer}
.xwmore:hover{background:#FFFFFF}
.zbars{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:22px!important}
.zbw i{max-width:34px}
.zinvc{margin-inline-start:auto;width:210px;max-width:40%}
.zil>.mrow:first-child{gap:10px;flex-wrap:wrap}
.zmeth.none{background:transparent;color:#696880;font-weight:500}
.zirn small{display:block}
.zodue{display:block;height:4px;margin-top:6px;border-radius:4px;background:#F6DCDD;max-width:180px;overflow:hidden}
.zodue>i{display:block;height:100%;border-radius:4px;background:#C0392F}
"""
rep('</style>\n</helmet>', POLISH_CSS + '</style>\n</helmet>')

# Today: the card shows four items; the rest are one click away
rep('<em>{{w.cta}}</em></button></sc-for>',
    '<em>{{w.cta}}</em></button></sc-for><sc-if value="{{needMore}}" hint-placeholder-val="{{ false }}"><button class="xwmore" onClick="{{needAll}}">{{needMoreT}}<svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button></sc-if>')

# Invoices: a client filter next to the status filter
rep('<b style="font-size: 16px">{{invH}}</b><div class="seg xseg"',
    '<b style="font-size: 16px">{{invH}}</b><span class="zinvc"><select value="{{invCl}}" onChange="{{onInvCl}}" aria-label="Client"><sc-for list="{{invClients}}" as="ic2" hint-placeholder-count="3"><option value="{{ic2.v}}">{{ic2.t}}</option></sc-for></select></span><div class="seg xseg"')
# every row keeps the same columns; late rows show how far past due they are
rep('<span class="zirn"><b>{{ir.id}} · {{ir.client}}</b><small>{{ir.what}}</small></span><span class="zmeth">{{ir.method}}</span>',
    '<span class="zirn"><b>{{ir.id}} · {{ir.client}}</b><small>{{ir.what}}</small><sc-if value="{{ir.late}}" hint-placeholder-val="{{ false }}"><span class="zodue" title="{{ir.lateT}}"><i style="width: {{ir.lw}}"></i></span></sc-if></span><span class="zmeth {{ir.mc}}">{{ir.method}}</span>')

# Reviews: the list on the left; on the right what the home page shows and the requests sent
REV_CSS = r"""
.zrv2{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px;align-items:start}
.zrv2>.zrg{grid-template-columns:repeat(auto-fill,minmax(340px,1fr))}
.zrside{position:sticky;top:0;display:flex;flex-direction:column;gap:14px;min-width:0}
.zrside>*{flex-shrink:0}
.zrhome{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:24px;background:radial-gradient(120% 90% at 100% 0%,#3B3880 0%,#14132E 60%);color:#FFFFFF}
.zrhome>small{font-size:12px;font-weight:600;color:#C9C8E4;display:flex;align-items:center;gap:6px}
.zrhome>small i{width:7px;height:7px;border-radius:50%;background:#3FD08B}
.zrhq{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:16px;background:rgba(255,255,255,.07)}
.zrhq p{margin:0;font-size:14px;line-height:1.45;font-weight:600;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.zrhq span{font-size:12px;color:#C9C8E4}
.zrhq em{font-style:normal;color:#F47A7F;letter-spacing:1px;font-size:12px}
.zrhome .zrh0{font-size:13px;line-height:1.5;color:#C9C8E4;margin:0}
.zrreq{display:flex;flex-direction:column;padding:18px 18px 8px;border-radius:24px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(20,19,46,.05)}
.zrreq>b{font-size:15px;margin-bottom:6px}
.zrrq{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #EEEEF2;min-width:0}
.zrrq>span{flex:1;min-width:0;display:flex;flex-direction:column}
.zrrq b{font-size:13.5px;overflow-wrap:anywhere}
.zrrq small{font-size:12px;color:#5D5C75}
.zrrq .xpill{flex:none}
.zrreq .zrr0{font-size:13px;color:#5D5C75;padding:6px 0 12px;margin:0}
@media (max-width:1180px){.zrv2{grid-template-columns:minmax(0,1fr)}.zrside{position:static}}
"""
rep('</style>\n</helmet>', REV_CSS + '</style>\n</helmet>')
rep('<div class="zrg">\n<sc-for list="{{tList}}"', '<div class="zrv2"><div class="zrg">\n<sc-for list="{{tList}}"')
rep('<div class="zrempty"><b>{{noTT}}</b>{{noTS}}</div></sc-if>\n</div>',
    '<div class="zrempty"><b>{{noTT}}</b>{{noTS}}</div></sc-if>\n</div>'
    '<aside class="zrside" aria-label="On the home page">'
    '<div class="zrhome"><small><i></i>On the home page</small>'
    '<sc-for list="{{rvHome}}" as="rh" hint-placeholder-count="2"><div class="zrhq"><em aria-label="{{rh.sl}}">{{rh.s}}</em><p dir="auto">{{rh.q}}</p><span dir="auto">{{rh.n}}</span></div></sc-for>'
    '<sc-if value="{{rvHome0}}" hint-placeholder-val="{{ false }}"><p class="zrh0">No review on the home page yet. Feature an approved review to show it there.</p></sc-if></div>'
    '<div class="zrreq"><b>Review requests</b>'
    '<sc-for list="{{rvReq}}" as="rq" hint-placeholder-count="3"><div class="zrrq"><span><b>{{rq.to}}</b><small>{{rq.at}}</small></span><em class="xpill" style="background: {{rq.bg}}; color: {{rq.fg}}">{{rq.st}}</em></div></sc-for>'
    '<sc-if value="{{rvReq0}}" hint-placeholder-val="{{ false }}"><p class="zrr0">No request sent in the last 30 days.</p></sc-if></div>'
    '</aside></div>')

# Site content: a long logo list scrolls inside its card; the figures and live preview stay in view
SITE_CSS = r"""
.zsite{align-items:start}
@media (min-width:1181px){.zsr{position:sticky;top:0}.zlg{max-height:calc(100dvh - 150px);overflow-y:auto;scrollbar-width:thin}.zlg>.mrow:first-child{position:sticky;top:0;z-index:1;background:#FFFFFF}}
"""
rep('</style>\n</helmet>', SITE_CSS + '</style>\n</helmet>')
