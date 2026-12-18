# Run by tools/admin-live-views.py (exec, same globals: src, rep).
# The Sent view: a delivery overview (two weeks of sends, the Sent > Delivered > Read funnel,
# problems), every email and WhatsApp message by day with its progress, and the message with its
# timeline and a desktop / phone preview.

rep('/* showcases */', '''.zsn{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,460px);gap:20px;align-items:start}
.zsnl{display:flex;flex-direction:column;gap:16px;min-width:0}
.zsnw{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 16px;border-radius:14px;background:#EEEEF6;color:#3F3E5C;font-size:13px;line-height:1.45}
.zsnw>svg{flex:none}
.zsnw>span{flex:1;min-width:0}
.zsnw b{color:#29275F;margin-inline-end:6px}
.zsnw button{flex:none;width:32px;height:32px;border-radius:9px;border:none;background:transparent;color:#5D5C75;display:grid;place-items:center;cursor:pointer}
.zsnw button:hover{background:rgba(41,39,95,.08);color:#29275F}
.zsno{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) minmax(0,.8fr);gap:14px}
.zsnc{display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:20px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(14,21,18,.05);min-width:0}
.zsnc>small{font-size:12.5px;font-weight:650;color:#6B736E;text-transform:uppercase;letter-spacing:.06em}
.zsnc>b{font-size:26px;line-height:1.1}
.zsnc>span{font-size:12.5px;color:#6B736E;line-height:1.45}
.zsnch{position:relative;display:flex;align-items:flex-end;gap:5px;height:96px;padding-top:6px}
.zsnch>div{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:stretch;gap:2px;position:relative}
.zsnch i{display:block;border-radius:4px;min-height:0;transition:height .6s cubic-bezier(.2,.8,.2,1)}
.zsnch i.e{background:#29275F}.zsnch i.w{background:#1FA971}
.zsnch>div.today i.e{background:#CA2228}
.zsnch>div:hover i{filter:brightness(1.25)}
.zsnch>div::after{content:"";position:absolute;inset:0;border-radius:4px;background:repeating-linear-gradient(0deg,transparent 0 23px,rgba(14,21,18,.05) 23px 24px);z-index:-1}
.zsnax{display:flex;gap:5px;margin-top:-4px}
.zsnax span{flex:1;min-width:0;text-align:center;font-size:10.5px;color:#8A8AA3}
.zsnlg{display:flex;gap:14px;font-size:12px;color:#5D5C75}
.zsnlg i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-inline-end:6px;vertical-align:-1px}
.zsnfu{display:flex;flex-direction:column;gap:12px}
.zsnfu>div{display:flex;flex-direction:column;gap:6px}
.zsnfu>div>span{display:flex;justify-content:space-between;gap:10px;font-size:13px}
.zsnfu>div>span b{font-size:15px}
.zsnfu>div>span em{font-style:normal;color:#6B736E;font-size:12.5px}
.zsnfu>div>i{display:block;height:8px;border-radius:99px;background:#EFEFF4;overflow:hidden}
.zsnfu>div>i>u{display:block;height:100%;border-radius:99px;transition:width .7s cubic-bezier(.2,.8,.2,1)}
.zsnpr{justify-content:space-between}
.zsnpr>i{width:42px;height:42px;border-radius:13px;display:grid;place-items:center}
.zsnpr.ok>i{background:#E4F4EC;color:#0A7A4F}.zsnpr.wait>i{background:#FBF1DA;color:#8A5A00}.zsnpr.bad>i{background:#FDECEC;color:#B4462F}
.zsnpr.bad{box-shadow:0 0 0 1.5px #F1B9B0}
.zsnpr .btn{align-self:flex-start;min-height:34px;font-size:13px;padding:0 14px}
.zsnbar{display:flex;flex-direction:column;gap:12px;padding:16px 18px 12px;border-bottom:1px solid #EFEFF4}
.zsnbar>span{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.zsnq{position:relative;display:flex;align-items:center}
.zsnq>svg{position:absolute;inset-inline-start:14px;color:#8A8AA3;pointer-events:none}
.zsnq input{width:100%;height:42px;border-radius:12px;border:1px solid #E1E4DF;background:#F8F8FB;padding:0 44px;font:inherit;font-size:14px;color:#0E1512;outline:none;transition:all .2s}
.zsnq input:focus{background:#FFFFFF;border-color:#29275F;box-shadow:0 0 0 3px rgba(41,39,95,.12)}
.zsnq button{position:absolute;inset-inline-end:6px;width:30px;height:30px;border-radius:8px;border:none;background:transparent;color:#6B736E;display:grid;place-items:center;cursor:pointer}
.zsnty{display:flex;flex-wrap:wrap;gap:6px}
.zsnty button{display:inline-flex;align-items:center;gap:7px;min-height:32px;padding:0 12px;border-radius:99px;border:1px solid #E1E4DF;background:#FFFFFF;font:inherit;font-size:12.5px;font-weight:650;color:#3F3E5C;cursor:pointer;transition:all .2s}
.zsnty button em{font-style:normal;font-size:11.5px;min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#F1F1F6;color:#5D5C75;display:inline-grid;place-items:center}
.zsnty button:hover{border-color:#29275F}
.zsnty button.on{background:#29275F;border-color:#29275F;color:#FFFFFF}
.zsnty button.on em{background:rgba(255,255,255,.18);color:#FFFFFF}
.zsnday{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;gap:10px;padding:9px 18px;background:rgba(248,248,251,.94);backdrop-filter:blur(8px);border-bottom:1px solid #EFEFF4;font-size:12.5px;font-weight:700;color:#29275F;text-transform:capitalize}
.zsnday small{font-weight:500;color:#8A8AA3;text-transform:none}
.zsnr{position:relative;display:flex;align-items:center;gap:12px;padding:12px 18px;border-top:1px solid #F3F3F6;transition:background .2s}
.zsnr:first-of-type{border-top:none}
.zsnr:hover{background:#FAFAFC}
.zsnr.on{background:#F3F3F9}
.zsnr.on::before{content:"";position:absolute;inset-block:8px;inset-inline-start:0;width:3px;border-radius:0 3px 3px 0;background:#29275F}
[dir="rtl"] .zsnr.on::before{border-radius:3px 0 0 3px}
.zsnr>button.zsnhit{position:absolute;inset:0;border:none;background:transparent;cursor:pointer;z-index:0}
.zsnr>*:not(.zsnhit){position:relative;z-index:1;pointer-events:none}
.zsnr>.zsnmore{pointer-events:auto}
.zsnch2{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center}
.zsnch2.mail{background:#EEEEF6;color:#29275F}.zsnch2.wa{background:#E4F4EC;color:#0A7A4F}
.zsnr>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.zsnr b{font-size:14px;line-height:1.35;overflow-wrap:anywhere}
.zsnr small{font-size:12.5px;color:#6B736E;overflow-wrap:anywhere}
.zsnr time{flex:none;font-size:12px;color:#6B736E;white-space:nowrap;font-variant-numeric:tabular-nums}
.zsntr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
[dir="rtl"] .zsntr{align-items:flex-start}
.zsntk{display:flex;align-items:center;gap:3px}
.zsntk i{width:12px;height:4px;border-radius:99px;background:#E4E4EC}
.zsntk i.on{background:#1FA971}.zsntk i.hold{background:#B9B8CC}.zsntk i.bad{background:#CA2228}
.zsnmore{flex:none;display:inline-flex;align-items:center;gap:4px;min-height:28px;padding:0 10px;border-radius:99px;border:1px solid #E1E4DF;background:#FFFFFF;font:inherit;font-size:12px;font-weight:650;color:#29275F;cursor:pointer}
.zsnmore svg{transition:transform .2s}
.zsnmore.open svg{transform:rotate(90deg)}
[dir="rtl"] .zsnmore svg{transform:scaleX(-1)}
[dir="rtl"] .zsnmore.open svg{transform:rotate(90deg)}
.zsnppl{display:flex;flex-direction:column;padding:2px 18px 10px 68px;animation:xin .25s ease both}
[dir="rtl"] .zsnppl{padding:2px 68px 10px 18px}
.zsnppl button{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:36px;padding:0 10px;border:none;border-radius:10px;background:transparent;font:inherit;font-size:13px;color:#3F3E5C;cursor:pointer;text-align:start}
.zsnppl button:hover{background:#F3F3F7}
.zsnppl button.on{background:#EEEEF6;color:#29275F;font-weight:650}
.zsnppl bdi{overflow-wrap:anywhere;min-width:0}
.zsnp{position:sticky;top:0;display:flex;flex-direction:column;gap:16px;padding:20px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(14,21,18,.05),0 24px 48px -32px rgba(20,19,46,.35)}
.zsnph{display:flex;gap:12px;align-items:flex-start}
.zsnph>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.zsnph h2{margin:0;font-size:18px;line-height:1.3;overflow-wrap:anywhere}
.zsnph small{font-size:12.5px;color:#6B736E}
.zsnto{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 12px;border-radius:12px;background:#F6F6F9;font-size:13px;min-width:0}
.zsnto>small{flex:none;color:#6B736E}
.zsnto>bdi{flex:1;min-width:0;overflow-wrap:anywhere}
.zsncp{flex:none;display:inline-flex;align-items:center;gap:5px;min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #E1E4DF;background:#FFFFFF;font:inherit;font-size:11.5px;font-weight:650;color:#29275F;cursor:pointer;transition:all .2s}
.zsncp:hover{border-color:#29275F}
.zsncp.ok{background:#E4F4EC;border-color:#BFE3CF;color:#0A5E3E}
.zsntl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.zsntl li{position:relative;display:flex;gap:12px;padding-bottom:14px}
.zsntl li:last-child{padding-bottom:0}
.zsntl li::before{content:"";position:absolute;inset-inline-start:7px;top:18px;bottom:-2px;width:2px;background:#E9E9F0}
.zsntl li:last-child::before{display:none}
.zsntl li>i{flex:none;width:16px;height:16px;margin-top:2px;border-radius:50%;border:2px solid #D3D3DF;background:#FFFFFF;box-sizing:border-box}
.zsntl li.done>i{border-color:#1FA971;background:#1FA971;box-shadow:inset 0 0 0 3px #FFFFFF}
.zsntl li.done::before{background:#BFE3CF}
.zsntl li.hold>i{border-color:#C27A00;background:#FFFFFF}
.zsntl li.bad>i{border-color:#CA2228;background:#CA2228;box-shadow:inset 0 0 0 3px #FFFFFF}
.zsntl li>span{display:flex;flex-direction:column;gap:1px;min-width:0}
.zsntl b{font-size:13.5px}
.zsntl small{font-size:12.5px;color:#6B736E;overflow-wrap:anywhere}
.zsntl li:not(.done):not(.bad):not(.hold) b{color:#8A8AA3}
.zsnerr{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:12px;background:#FDECEC;color:#8A2A1D;font-size:12.5px;line-height:1.45;overflow-wrap:anywhere}
.zsnerr b{font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.zsnact{display:flex;flex-wrap:wrap;gap:8px}
.zsnact .btn{min-height:38px;font-size:13px;padding:0 14px}
.zsnpv{display:flex;flex-direction:column;gap:10px}
.zsnpv>span{display:flex;align-items:center;justify-content:space-between;gap:10px}
.zsnpv>span>b{font-size:13px;color:#3F3E5C}
.zsnpv .seg button{display:inline-flex;align-items:center;gap:6px}
.zsnstage{display:grid;place-items:center;padding:16px;border-radius:16px;background:linear-gradient(160deg,#F3F3F8,#E9E9F2);overflow:hidden}
.zsnstage.desk{padding:12px}
.zsnbr{width:100%;border-radius:12px;overflow:hidden;background:#FFFFFF;box-shadow:0 18px 36px -20px rgba(20,19,46,.45)}
.zsnbr>span{display:flex;align-items:center;gap:6px;height:28px;padding:0 10px;background:#F3F3F7;border-bottom:1px solid #E9E9F0}
.zsnbr>span i{width:8px;height:8px;border-radius:50%;background:#D3D3DF}
.zsnf{display:block;width:100%;height:520px;border:0;background:#FFFFFF}
.zsnph2{width:268px;max-width:100%;padding:10px;border-radius:38px;background:#14132E;box-shadow:0 24px 44px -22px rgba(20,19,46,.7),inset 0 0 0 2px #2C2B4A}
.zsnph2>div{position:relative;border-radius:30px;overflow:hidden;background:#FFFFFF;height:520px}
.zsnph2>div::before{content:"";position:absolute;top:8px;left:50%;width:76px;height:20px;margin-left:-38px;border-radius:99px;background:#14132E;z-index:3}
.zsnph2 .zsnf{height:100%;padding-top:34px;box-sizing:border-box}
.zsnwa{display:flex;flex-direction:column;height:100%;background:#EFE7DD}
.zsnwah{display:flex;align-items:center;gap:8px;padding:38px 12px 10px;background:#0B5E4A;color:#FFFFFF}
.zsnwah>i{width:30px;height:30px;border-radius:50%;background:#FFFFFF;color:#29275F;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:11px}
.zsnwah b{font-size:13.5px;display:block}.zsnwah small{font-size:11px;opacity:.8}
.zsnwab{flex:1;overflow:auto;padding:14px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.zsnwab>em{align-self:center;font-style:normal;font-size:11px;padding:3px 10px;border-radius:8px;background:rgba(255,255,255,.75);color:#5D5C75}
.zsnwab>p{position:relative;margin:0;max-width:88%;padding:8px 10px 18px;border-radius:4px 12px 12px 12px;background:#FFFFFF;font-size:13px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px 1px rgba(0,0,0,.08);color:#0E1512}
.zsnwab>p>small{position:absolute;inset-inline-end:8px;bottom:4px;font-size:10.5px;color:#8A8AA3;display:inline-flex;gap:3px;align-items:center}
.zsnwab>p>small.read{color:#34B7F1}
@media (max-width:1380px){.zsno{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.zsno>.zsnc:first-child{grid-column:1 / -1}}
@media (max-width:1180px){.zsn{grid-template-columns:minmax(0,1fr)}.zsnp{position:static}}
@media (prefers-reduced-motion:reduce){.zsnch i,.zsnfu u,.zsnppl{transition:none;animation:none}}
/* showcases */''')

I = lambda p, n=16: '<svg class="i" width="%d" height="%d" viewBox="0 0 24 24" aria-hidden="true"><path d="%s"></path></svg>' % (n, n, p)

SENT_VIEW = (
    '</sc-if><sc-if value="{{v.sent}}" hint-placeholder-val="{{ false }}">\n'
    '<div class="xpage fade">\n'
    '<header class="xhd"><span><small>Emails and WhatsApp messages the app sent</small><h1 class="d">Sent</h1></span>'
    '<span class="mrow" style="gap: 8px"><button class="btn bo xbtn" onClick="{{snRetryAll}}" disabled="{{snNoRetry}}" aria-busy="{{busySnAll}}">' + I('{{ic.refresh}}') + '{{snRetryAllT}}</button></span></header>\n'
    '<div class="zsnl" style="margin-bottom: 20px">\n'
    '<sc-if value="{{snLocal}}" hint-placeholder-val="{{ false }}"><div class="zsnw" role="note">' + I('{{ic.help}}', 18) + '<span><b>{{snLocalH}}</b>{{snLocalT}}</span><button type="button" onClick="{{snLocalOff}}" aria-label="Hide this note">' + I('{{snI.x}}') + '</button></div></sc-if>\n'
    '<div class="zsno">\n'
    '<section class="zsnc" aria-label="Messages per day"><small>Last 14 days</small><b class="d">{{sn14}}</b>'
    '<div class="zsnch" role="img" aria-label="{{sn14}}"><sc-for list="{{snBars}}" as="bb" hint-placeholder-count="14"><div class="{{bb.cls}}" title="{{bb.tip}}"><i class="w" style="height: {{bb.w}}"></i><i class="e" style="height: {{bb.e}}"></i></div></sc-for></div>'
    '<div class="zsnax" aria-hidden="true"><sc-for list="{{snBars}}" as="bx" hint-placeholder-count="14"><span>{{bx.lab}}</span></sc-for></div>'
    '<div class="zsnlg"><span><i style="background: #29275F"></i>Email</span><span><i style="background: #1FA971"></i>WhatsApp</span><span><i style="background: #CA2228"></i>Today</span></div></section>\n'
    '<section class="zsnc" aria-label="{{snFunH}}"><small>{{snFunH}}</small><div class="zsnfu"><sc-for list="{{snFunnel}}" as="fu" hint-placeholder-count="3"><div><span><b>{{fu.k}}</b><em><bdi>{{fu.v}}</bdi> · <bdi>{{fu.pl}}</bdi></em></span><i><u style="width: {{fu.p}}; background: {{fu.c}}"></u></i></div></sc-for></div><span>{{snFunT}}</span></section>\n'
    '<section class="zsnc zsnpr {{snProbCls}}" aria-label="Problems"><i>' + I('{{ic.flag}}', 20) + '</i><b class="d" style="font-size: 20px">{{snProbH}}</b><span>{{snProbT}}</span>'
    '<sc-if value="{{snProbAny}}" hint-placeholder-val="{{ false }}"><button class="btn bo" onClick="{{snProbGo}}">{{snProbGoT}}</button></sc-if></section>\n'
    '</div>\n'
    '</div>\n'
    '<div class="zsn">\n'
    '<div class="xbox zil" style="overflow: visible">\n'
    '<div class="zsnbar"><span><b style="font-size: 16px">{{snH}}</b><div class="seg xseg" style="width: 380px; max-width: 100%"><sc-for list="{{snFilters}}" as="sf" hint-placeholder-count="4"><button class="{{sf.cls}}" onClick="{{sf.pick}}" aria-pressed="{{sf.on}}">{{sf.label}}</button></sc-for></div></span>\n'
    '<label class="zsnq">' + I('{{snI.search}}') + '<input type="search" value="{{snQ}}" onChange="{{snOnQ}}" placeholder="{{snQPh}}" aria-label="{{snQPh}}" dir="auto"><sc-if value="{{snHasQ}}" hint-placeholder-val="{{ false }}"><button type="button" onClick="{{snClearQ}}" aria-label="{{snClearQL}}">' + I('{{snI.x}}', 14) + '</button></sc-if></label>\n'
    '<div class="zsnty" role="group" aria-label="Type"><sc-for list="{{snTypes}}" as="ty" hint-placeholder-count="4"><button type="button" class="{{ty.cls}}" onClick="{{ty.pick}}" aria-pressed="{{ty.on}}">{{ty.t}}<em>{{ty.n}}</em></button></sc-for></div></div>\n'
    '<sc-for list="{{snDays}}" as="dy" hint-placeholder-count="2"><div role="list" aria-label="{{dy.t}}"><div class="zsnday"><span>{{dy.t}}</span><small>{{dy.nT}}</small></div>'
    '<sc-for list="{{dy.rows}}" as="sr" hint-placeholder-count="4"><div class="zsnr {{sr.cls}}" role="listitem"><button type="button" class="zsnhit" onClick="{{sr.pick}}" aria-pressed="{{sr.on}}" aria-label="{{sr.subject}}"></button>'
    '<i class="zsnch2 {{sr.chan}}" title="{{sr.chanL}}">' + I('{{sr.icon}}', 18) + '</i>'
    '<span><b dir="auto">{{sr.subject}}</b><small><bdi>{{sr.sub}}</bdi></small></span>'
    '<sc-if value="{{sr.many}}" hint-placeholder-val="{{ false }}"><button type="button" class="zsnmore {{sr.openCls}}" onClick="{{sr.toggle}}" aria-expanded="{{sr.open}}" aria-label="{{sr.openL}}">' + I('{{snI.chev}}', 13) + '</button></sc-if>'
    '<span class="zsntr"><time>{{sr.at}}</time><em class="xpill" style="background: {{sr.pb}}; color: {{sr.pf}}">{{sr.state}}</em><span class="zsntk" title="{{sr.trackL}}" aria-hidden="true"><sc-for list="{{sr.track}}" as="tk" hint-placeholder-count="4"><i class="{{tk.cls}}"></i></sc-for></span></span></div>'
    '<sc-if value="{{sr.open}}" hint-placeholder-val="{{ false }}"><div class="zsnppl"><sc-for list="{{sr.people}}" as="pp" hint-placeholder-count="3"><button type="button" class="{{pp.cls}}" onClick="{{pp.pick}}" aria-pressed="{{pp.on}}"><bdi>{{pp.to}}</bdi><em class="xpill" style="background: {{pp.pb}}; color: {{pp.pf}}">{{pp.state}}</em></button></sc-for></div></sc-if>'
    '</sc-for></div></sc-for>\n'
    '<sc-if value="{{snNone}}" hint-placeholder-val="{{ false }}"><div class="zempty2" style="height: auto; padding: 40px 18px"><b>{{snNoneH}}</b><span>{{snNoneT}}</span></div></sc-if>\n'
    '</div>\n'
    '<sc-if value="{{snHas}}" hint-placeholder-val="{{ true }}"><aside class="zsnp" aria-label="{{sn.aria}}">\n'
    '<div class="zsnph"><i class="zsnch2 {{sn.chan}}" title="{{sn.chanL}}">' + I('{{sn.icon}}', 18) + '</i><span><h2 class="d" dir="auto">{{sn.subject}}</h2><small>{{sn.kind}} · {{sn.lang}}</small></span><em class="xpill" style="background: {{sn.pb}}; color: {{sn.pf}}; flex: none">{{sn.state}}</em></div>\n'
    '<div class="zsnto"><small>To</small><bdi>{{sn.to}}</bdi><button type="button" class="zsncp {{sn.toCls}}" onClick="{{sn.copyTo}}">' + I('{{snI.copy}}', 13) + '{{sn.copyToL}}</button></div>\n'
    '<sc-if value="{{sn.hasId}}" hint-placeholder-val="{{ false }}"><div class="zsnto"><small>{{sn.idL}}</small><bdi style="font-family: ui-monospace, monospace; font-size: 12px">{{sn.pid}}</bdi><button type="button" class="zsncp {{sn.idCls}}" onClick="{{sn.copyId}}">' + I('{{snI.copy}}', 13) + '{{sn.copyIdL}}</button></div></sc-if>\n'
    '<div style="display: flex; flex-direction: column; gap: 10px"><b style="font-size: 13px; color: #3F3E5C">{{sn.stepsL}}</b><ol class="zsntl"><sc-for list="{{sn.steps}}" as="tp" hint-placeholder-count="4"><li class="{{tp.cls}}"><i></i><span><b>{{tp.t}}</b><small>{{tp.at}}</small></span></li></sc-for></ol></div>\n'
    '<sc-if value="{{sn.hasErr}}" hint-placeholder-val="{{ false }}"><div class="zsnerr"><b>{{sn.errL}}</b><span>{{sn.err}}</span></div></sc-if>\n'
    '<div class="zsnact"><sc-if value="{{sn.canRetry}}" hint-placeholder-val="{{ false }}"><button class="btn bp" onClick="{{snRetry}}" disabled="{{busySn}}" aria-busy="{{busySn}}">' + I('{{ic.refresh}}', 15) + '{{sn.retryT}}</button></sc-if>'
    '<sc-if value="{{sn.hasLink}}" hint-placeholder-val="{{ false }}"><a class="btn bo" href="{{sn.linkHref}}" target="{{sn.linkTarget}}" rel="noopener">' + I('{{snI.ext}}', 15) + '{{sn.linkT}}</a></sc-if></div>\n'
    '<sc-if value="{{errSn}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '<div class="zsnpv">\n'
    '<sc-if value="{{sn.isMail}}" hint-placeholder-val="{{ true }}"><span><b>Preview</b><div class="seg xseg" role="group" aria-label="Preview size"><sc-for list="{{sn.devs}}" as="dv" hint-placeholder-count="2"><button type="button" class="{{dv.cls}}" onClick="{{dv.pick}}" aria-pressed="{{dv.on}}">' + I('{{dv.ic}}', 14) + '{{dv.t}}</button></sc-for></div></span>'
    '<div class="zsnstage {{sn.frameCls}}"><sc-if value="{{sn.isDesk}}" hint-placeholder-val="{{ true }}"><div class="zsnbr"><span aria-hidden="true"><i></i><i></i><i></i></span><iframe class="zsnf" title="{{sn.aria}}" src="{{sn.src}}" sandbox="" loading="lazy"></iframe></div></sc-if>'
    '<sc-if value="{{sn.isPhone}}" hint-placeholder-val="{{ false }}"><div class="zsnph2"><div><iframe class="zsnf" title="{{sn.aria}}" src="{{sn.src}}" sandbox="" loading="lazy"></iframe></div></div></sc-if></div></sc-if>\n'
    '<sc-if value="{{sn.isWa}}" hint-placeholder-val="{{ false }}"><span><b>Preview</b></span><div class="zsnstage"><div class="zsnph2"><div><div class="zsnwa"><div class="zsnwah"><i>BJB</i><span><b>BJB</b><small>WhatsApp Business</small></span></div>'
    '<div class="zsnwab"><em>{{sn.waTime}}</em><p dir="auto">{{sn.body}}<small class="{{sn.waTick}}">{{sn.waTime}} ✓✓</small></p></div></div></div></div></div></sc-if>\n'
    '</div>\n'
    '</aside></sc-if>\n'
    '</div>\n'
    '</div>\n'
    '</sc-if><sc-if value="{{v.reviews}}" hint-placeholder-val="{{ false }}">')
rep('</sc-if><sc-if value="{{v.reviews}}" hint-placeholder-val="{{ false }}">', SENT_VIEW)
