#!/usr/bin/env python3
"""Builds design/v13/SignInLive.dc.html: the v13 sign-in board wired to Better Auth
(email link for clients, password plus authenticator code for the team), same look."""
import sys
src = open("design/v13/SignIn.dc.html", encoding="utf-8").read()

def rep(old, new, count=1):
    global src
    if src.count(old) < count:
        sys.exit("not found: " + old[:90])
    src = src.replace(old, new)

rep('</style>\n</helmet>', '.code{position:relative}\n.code input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:24px;letter-spacing:2em;border:none;background:transparent;caret-color:transparent}\n.code:focus-within .cell.cur{border-color:#0D5C3F;box-shadow:0 0 0 2px #0D5C3F}\n.ferr{color:#B3261E;font-size:14px;font-weight:600}\n</style>\n</helmet>')
rep('<input class="inp" type="email" value="aminata@fleetline.mr" autocomplete="email" dir="ltr">',
    '<input class="inp" type="email" value="{{email}}" onChange="{{onEmail}}" onKeyDown="{{enterLink}}" autocomplete="email" dir="ltr" aria-invalid="{{emailBad}}" aria-describedby="emerr">')
rep('<button class="btn bp" onClick="{{sendLink}}" style="min-height: 54px">{{t.sendLink}}</button>',
    '<sc-if value="{{emailBad}}"><span class="ferr" id="emerr" role="alert">{{errText}}</span></sc-if><button class="btn bp" onClick="{{sendLink}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 54px">{{t.sendLink}}</button>')
rep('<b dir="ltr">a••••@fleetline.mr</b>', '<b dir="ltr">{{masked}}</b>')
rep('<a class="btn bp" href="Client.dc.html" style="min-height: 54px">{{t.openMail}}</a>', '<a class="btn bp" href="{{mailApp}}" style="min-height: 54px">{{t.openMail}}</a>')
rep('<button class="lnk" disabled style="color: #59615C; cursor: default">{{t.resend}}</button>',
    '<button class="lnk" disabled="{{waitOn}}" onClick="{{resend}}" style="color: {{resendC}}; cursor: {{resendCur}}">{{resendT}}</button>')
rep('<input class="inp" type="email" value="moussa@bjb.mr" autocomplete="username" dir="ltr">',
    '<input class="inp" type="email" value="{{email}}" onChange="{{onEmail}}" autocomplete="username" dir="ltr" aria-invalid="{{passBad}}">')
rep('<a href="#reset" style="font-size: 13.5px">{{t.forgot}}</a>', '<a href="Contact.dc.html" style="font-size: 13.5px">{{t.forgot}}</a>')
rep('<input class="inp" type="password" value="••••••••••••" autocomplete="current-password">',
    '<input class="inp" type="password" value="{{pass}}" onChange="{{onPass}}" onKeyDown="{{enterPass}}" autocomplete="current-password" aria-invalid="{{passBad}}" aria-describedby="pserr">')
rep('<button class="btn bp" onClick="{{toCode}}" style="min-height: 54px">{{t.cont}}</button>',
    '<sc-if value="{{passBad}}"><span class="ferr" id="pserr" role="alert">{{errText}}</span></sc-if><button class="btn bp" onClick="{{toCode}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 54px">{{t.cont}}</button>')
rep('<div class="code {{codeCls}}" role="group" aria-label="{{t.codeL}}"><sc-for list="{{digits}}" as="d" hint-placeholder-count="6"><span class="cell {{d.c}}">{{d.v}}</span></sc-for></div>',
    '<div class="code {{codeCls}}"><sc-for list="{{digits}}" as="d" hint-placeholder-count="6"><span class="cell {{d.c}}" aria-hidden="true">{{d.v}}</span></sc-for><input value="{{code}}" onChange="{{onCode}}" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="{{t.codeL}}" aria-invalid="{{codeBad}}" aria-describedby="cderr" autofocus></div>')
rep('<a class="btn bp" href="Admin.dc.html" style="min-height: 54px">{{t.verify}}</a>',
    '<button class="btn bp" onClick="{{verify}}" disabled="{{busy}}" aria-busy="{{busy}}" style="min-height: 54px">{{t.verify}}</button>')
rep('<input type="checkbox" checked style="width: 22px; height: 22px; accent-color: #0D5C3F; margin: 0">',
    '<input type="checkbox" checked="{{trust}}" onChange="{{onTrust}}" style="width: 22px; height: 22px; accent-color: #0D5C3F; margin: 0">')
rep('<span role="alert" style="color: #B3261E; font-size: 14px; font-weight: 600">{{t.badCode}}</span>',
    '<span role="alert" id="cderr" style="color: #B3261E; font-size: 14px; font-weight: 600">{{errText}}</span>')
rep('<button class="lnk" onClick="{{backPass}}">{{t.backup}}</button>', '<button class="lnk" onClick="{{toBackup}}">{{backupT}}</button>')

SHOW_CSS = r"""
/* ---- richer sign-in (Amar, 15 Dec): animated app showcase, card form, thin scrollbar ---- */
@keyframes sfin{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes sfade{from{opacity:0}to{opacity:1}}
@keyframes sglow{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.15)}}
@keyframes sdrift{to{transform:translate(44px,44px)}}
@keyframes sfloat{0%,100%{transform:translateY(0) rotate(4deg)}50%{transform:translateY(-12px) rotate(4deg)}}
@keyframes sbar{0%,4%{transform:scaleY(.08)}16%,90%{transform:scaleY(1)}100%{transform:scaleY(.08)}}
@keyframes sring{0%,4%{stroke-dashoffset:113}22%,90%{stroke-dashoffset:51}100%{stroke-dashoffset:113}}
@keyframes sgnt{0%,6%{transform:scaleX(0)}26%,90%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes scur{0%,18%{transform:translate(120px,150px);opacity:0}24%{opacity:1}36%{transform:translate(0,0)}38%{transform:translate(0,0) scale(.86)}40%,62%{transform:translate(0,0) scale(1);opacity:1}72%,100%{transform:translate(-60px,90px);opacity:0}}
@keyframes sbtn{0%,38%{background:#29275F;color:#FFFFFF}40%,90%{background:#1F8A5B;color:#FFFFFF}100%{background:#29275F}}
@keyframes sbtx{0%,38%{opacity:1}40%,90%{opacity:0}100%{opacity:1}}
@keyframes sbck{0%,38%{opacity:0;transform:scale(.4)}42%,90%{opacity:1;transform:scale(1)}100%{opacity:0}}
@keyframes stoast{0%,40%{opacity:0;transform:translate(-50%,18px) scale(.96)}46%,80%{opacity:1;transform:translate(-50%,0) scale(1)}86%,100%{opacity:0;transform:translate(-50%,-10px)}}
@keyframes smsg{0%{opacity:0;transform:translateX(26px)}8%,90%{opacity:1;transform:none}100%{opacity:0}}
@keyframes spay{0%,44%{opacity:0;transform:translateY(16px)}52%,92%{opacity:1;transform:none}100%{opacity:0}}
@keyframes sstamp{0%,58%{opacity:0;transform:rotate(-12deg) scale(2)}63%,92%{opacity:1;transform:rotate(-12deg) scale(1)}100%{opacity:0}}
@keyframes sdot{0%,100%{box-shadow:0 0 0 0 rgba(202,34,40,.55)}60%{box-shadow:0 0 0 8px rgba(202,34,40,0)}}
.shw{display:none}
.pane{background:radial-gradient(90% 40% at 100% 0%,rgba(41,39,95,.09),transparent 70%),radial-gradient(70% 35% at 0% 100%,rgba(202,34,40,.06),transparent 70%),#F6F6F9}
@media (min-width:900px){
 .si:not(.ph){height:100vh;height:100dvh;min-height:0;overflow:hidden}
 .si:not(.ph) .brand{height:100vh;height:100dvh;padding:40px 48px;gap:24px;background:radial-gradient(120% 90% at 85% 10%,#3B3880 0%,#29275F 38%,#15143A 100%)}
 .si:not(.ph) .brand>svg:first-child{animation:sfade 1.2s ease both}
 .si:not(.ph) .brand>svg:first-child rect{animation:sdrift 18s linear infinite;transform-box:fill-box}
 .si:not(.ph) .brand h2{font-size:36px!important;animation:sfin .9s cubic-bezier(.2,.8,.2,1) .35s both}
 .si:not(.ph) .brand li{animation:sfin .7s cubic-bezier(.2,.8,.2,1) both}
 .si:not(.ph) .brand li:nth-child(1){animation-delay:.5s}.si:not(.ph) .brand li:nth-child(2){animation-delay:.62s}.si:not(.ph) .brand li:nth-child(3){animation-delay:.74s}
 .si:not(.ph) .pane{height:100vh;height:100dvh;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(41,39,95,.28) transparent;background:radial-gradient(70% 50% at 100% 0%,rgba(41,39,95,.07),transparent 70%),radial-gradient(50% 40% at 0% 100%,rgba(202,34,40,.05),transparent 70%),#F6F6F9}
 .si:not(.ph) .pane::-webkit-scrollbar{width:8px}
 .si:not(.ph) .pane::-webkit-scrollbar-track{background:transparent}
 .si:not(.ph) .pane::-webkit-scrollbar-thumb{background:rgba(41,39,95,.22);border-radius:99px;border:2px solid transparent;background-clip:padding-box}
 .si:not(.ph) .pane::-webkit-scrollbar-thumb:hover{background:rgba(41,39,95,.42);background-clip:padding-box}
 .si:not(.ph) .box2{max-width:460px;padding:40px;border-radius:28px;background:rgba(255,255,255,.9);box-shadow:0 0 0 1px rgba(41,39,95,.07),0 40px 80px -50px rgba(41,39,95,.45);backdrop-filter:blur(8px);animation:sfin .8s cubic-bezier(.2,.8,.2,1) .1s both;margin:24px auto}
 .shw{display:block;position:relative;height:420px;flex:none;width:100%;max-width:620px}
}
@media (min-width:900px) and (max-height:820px){.si:not(.ph) .brand ul{display:none!important}}
@media (min-width:900px) and (max-height:700px){.shw{height:420px;transform:scale(.72);transform-origin:top left;margin-bottom:-118px}.si[dir=rtl] .shw{transform-origin:top right}.si:not(.ph) .brand{padding-top:28px;padding-bottom:28px}}
.box2>*{animation:sfin .65s cubic-bezier(.2,.8,.2,1) both}
.box2>*:nth-child(1){animation-delay:.18s}.box2>*:nth-child(2){animation-delay:.26s}.box2>*:nth-child(3){animation-delay:.34s}.box2>*:nth-child(4){animation-delay:.42s}.box2>*:nth-child(5){animation-delay:.5s}.box2>*:nth-child(6){animation-delay:.58s}.box2>*:nth-child(n+7){animation-delay:.66s}
.seg{position:relative;isolation:isolate}
.seg:before{content:'';position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:999px;background:#FFFFFF;box-shadow:0 1px 3px rgba(20,19,46,.12),0 6px 14px -8px rgba(20,19,46,.3);transition:transform .45s cubic-bezier(.2,.9,.2,1.15);z-index:-1}
.seg:has(button:nth-child(2)[aria-pressed=true]):before{transform:translateX(100%)}
.si[dir=rtl] .seg:before{left:auto;right:4px}
.si[dir=rtl] .seg:has(button:nth-child(2)[aria-pressed=true]):before{transform:translateX(-100%)}
.seg button[aria-pressed=true]{background:transparent!important;box-shadow:none!important;color:#29275F}
.seg button{transition:color .3s}
.inp{transition:border-color .25s,box-shadow .25s,background .25s}
.inp:hover{border-color:#A9A8C2}
.inp:focus{outline:none;border-color:#29275F;box-shadow:0 0 0 4px rgba(41,39,95,.12)}
.btn.bp{position:relative;overflow:hidden;background:linear-gradient(135deg,#36338A,#29275F 55%,#1E1C4A);box-shadow:0 10px 24px -12px rgba(41,39,95,.7);transition:transform .2s,box-shadow .3s}
.btn.bp:after{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:skewX(-20deg);transition:left .7s cubic-bezier(.2,.8,.2,1)}
.btn.bp:hover:after{left:120%}
.btn.bp:hover{box-shadow:0 16px 30px -14px rgba(41,39,95,.8);transform:translateY(-1px)}
.btn.bp:active{transform:translateY(0) scale(.985)}
.lsg button{transition:background .25s,color .25s}
.sw-glow{position:absolute;border-radius:50%;filter:blur(50px);opacity:.55;animation:sglow 14s ease-in-out infinite}
.sw-glow.g1{width:260px;height:260px;background:#CA2228;top:-30px;right:40px;opacity:.35}
.sw-glow.g2{width:300px;height:300px;background:#5B57C9;bottom:-60px;left:-30px;animation-duration:18s;animation-direction:reverse}
.sw-web{position:absolute;left:0;top:18px;width:74%;height:350px;border-radius:16px;background:#F6F6F9;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 40px 80px -30px rgba(0,0,0,.6);overflow:hidden;animation:sfin 1s cubic-bezier(.2,.8,.2,1) .2s both;color:#14132E;direction:ltr}
.sw-top{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;background:#FFFFFF;border-bottom:1px solid #ECECF2}
.sw-top i{width:9px;height:9px;border-radius:50%;background:#DCDCE6}
.sw-url{margin:0 auto;padding:3px 14px;border-radius:99px;background:#F2F2F7;font-size:10.5px;color:#6E6D88}
.sw-body{display:grid;grid-template-columns:64px 1fr;height:calc(100% - 30px)}
.sw-side{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 0;background:#FFFFFF;border-right:1px solid #ECECF2}
.sw-side b{font-family:'Archivo',sans-serif;font-weight:800;font-size:12px;color:#29275F;margin-bottom:6px}
.sw-side span{width:28px;height:8px;border-radius:4px;background:#E6E6EF}
.sw-side span.on{background:#29275F}
.sw-main{display:flex;flex-direction:column;gap:10px;padding:14px;min-width:0}
.sw-hello small{display:block;font-size:10px;color:#6E6D88}.sw-hello b{font-family:'Archivo',sans-serif;font-size:17px;letter-spacing:-.01em}
.sw-row{display:grid;grid-template-columns:1fr 1.4fr;gap:10px}
.sw-card{background:#FFFFFF;border-radius:12px;box-shadow:0 0 0 1px #ECECF2;padding:10px 12px}
.sw-ring{display:flex;align-items:center;gap:10px}
.sw-ring svg{width:48px;height:48px;transform:rotate(-90deg)}
.sw-ring .trk{fill:none;stroke:#ECECF2;stroke-width:5}
.sw-ring .arc{fill:none;stroke:#CA2228;stroke-width:5;stroke-linecap:round;stroke-dasharray:113;stroke-dashoffset:113;animation:sring 12s cubic-bezier(.4,0,.2,1) infinite}
.sw-ring b{display:block;font-family:'Archivo',sans-serif;font-size:18px}.sw-ring small,.sw-bars small{font-size:9.5px;color:#6E6D88}
.sw-bars .bars{display:flex;align-items:flex-end;gap:6px;height:40px;margin-top:6px}
.sw-bars .bars i{flex:1;height:var(--h);border-radius:3px 3px 1px 1px;background:linear-gradient(180deg,#4A47A8,#29275F);transform-origin:bottom;animation:sbar 12s cubic-bezier(.2,.8,.2,1) infinite}
.sw-bars .bars i:nth-child(2){animation-delay:.08s}.sw-bars .bars i:nth-child(3){animation-delay:.16s}.sw-bars .bars i:nth-child(4){animation-delay:.24s}.sw-bars .bars i:nth-child(5){animation-delay:.32s}.sw-bars .bars i:nth-child(6){animation-delay:.4s}.sw-bars .bars i:nth-child(7){animation-delay:.48s;background:linear-gradient(180deg,#E5484D,#CA2228)}
.sw-appr{display:flex;align-items:center;gap:10px}
.sw-thumb{width:38px;height:38px;border-radius:9px;background:linear-gradient(150deg,#E9E8F6,#CFCDEB);position:relative;flex:none;overflow:hidden}
.sw-thumb:after{content:'';position:absolute;left:8px;right:8px;top:7px;bottom:0;border-radius:5px 5px 0 0;background:#FFFFFF;box-shadow:0 0 0 1px #D9D8EC}
.sw-appr>span:nth-child(2){flex:1;min-width:0}
.sw-appr b{display:block;font-size:12px}.sw-appr small{font-size:10px;color:#6E6D88}
.sw-btn{position:relative;padding:6px 14px;border-radius:99px;font-size:10.5px;font-weight:700;animation:sbtn 12s ease infinite}
.sw-btn em{font-style:normal;animation:sbtx 12s ease infinite}
.sw-btn svg{position:absolute;inset:0;margin:auto;width:14px;height:14px;animation:sbck 12s ease infinite}
.sw-gantt{display:flex;flex-direction:column;gap:7px}
.sw-gantt div{display:grid;grid-template-columns:62px 1fr;align-items:center;gap:8px;font-size:9.5px;color:#6E6D88}
.sw-gantt i{display:block;height:9px;border-radius:5px;transform-origin:left;animation:sgnt 12s cubic-bezier(.2,.8,.2,1) infinite}
.sw-gantt div:nth-child(1) i{width:55%;background:#1F8A5B}
.sw-gantt div:nth-child(2) i{width:78%;margin-left:18%;background:#29275F;animation-delay:.15s}
.sw-gantt div:nth-child(3) i{width:30%;margin-left:62%;background:#D9D8EC;animation-delay:.3s}
.sw-cur{position:absolute;right:40px;top:214px;width:20px;height:24px;animation:scur 12s cubic-bezier(.5,0,.2,1) infinite;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25));z-index:3}
.sw-toast{position:absolute;left:50%;bottom:16px;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:12px;background:#14132E;color:#FFFFFF;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 16px 30px -14px rgba(0,0,0,.6);animation:stoast 12s cubic-bezier(.2,.8,.2,1) infinite;z-index:4}
.sw-toast i{width:16px;height:16px;border-radius:50%;background:#1F8A5B;display:grid;place-items:center}
.sw-phone{position:absolute;right:0;top:44px;width:176px;height:350px;border-radius:30px;background:#0E0D24;padding:7px;box-shadow:0 0 0 1px rgba(255,255,255,.14),0 40px 70px -24px rgba(0,0,0,.7);animation:sfloat 6s ease-in-out infinite;z-index:5}
.sw-phone .scr{position:relative;height:100%;border-radius:24px;background:#F6F6F9;overflow:hidden;padding:30px 10px 10px;display:flex;flex-direction:column;gap:7px;color:#14132E}
.sw-phone .scr:before{content:'';position:absolute;top:7px;left:50%;width:54px;height:15px;margin-left:-27px;border-radius:99px;background:#0E0D24}
.sw-phone .pt{display:flex;align-items:center;justify-content:space-between;font-family:'Archivo',sans-serif;font-weight:800;font-size:14px;margin-bottom:2px}
.sw-phone .pt i{width:8px;height:8px;border-radius:50%;background:#CA2228;animation:sdot 1.6s ease-out infinite}
.sw-msg{display:flex;gap:7px;align-items:center;padding:7px;border-radius:11px;background:#FFFFFF;box-shadow:0 0 0 1px #ECECF2;animation:smsg 12s cubic-bezier(.2,.8,.2,1) infinite}
.sw-msg:nth-of-type(2){animation-delay:.35s}.sw-msg:nth-of-type(3){animation-delay:.7s}
.sw-msg u{width:22px;height:22px;border-radius:50%;flex:none;background:linear-gradient(150deg,#5B57C9,#29275F)}
.sw-msg:nth-of-type(2) u{background:linear-gradient(150deg,#F07A7E,#CA2228)}
.sw-msg:nth-of-type(3) u{background:linear-gradient(150deg,#8E8DA8,#4A4966)}
.sw-msg span{min-width:0}.sw-msg b{display:block;font-size:9.5px}.sw-msg small{display:block;font-size:8.5px;color:#6E6D88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sw-pay{position:relative;margin-top:auto;padding:11px;border-radius:14px;background:linear-gradient(150deg,#36338A,#1E1C4A);color:#FFFFFF;animation:spay 12s cubic-bezier(.2,.8,.2,1) infinite}
.sw-pay small{display:block;font-size:8.5px;opacity:.7}.sw-pay b{display:block;font-family:'Archivo',sans-serif;font-size:15px;margin-top:3px}
.sw-pay em{position:absolute;right:10px;top:12px;font-style:normal;font-family:'Archivo',sans-serif;font-weight:800;font-size:10px;letter-spacing:.06em;text-transform:uppercase;padding:3px 7px;border:1.5px solid #FFFFFF;color:#FFFFFF;border-radius:6px;animation:sstamp 12s cubic-bezier(.2,1.6,.4,1) infinite}
.sw-live{position:absolute;left:18px;top:-6px;display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:99px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);font-size:11.5px;font-weight:600;color:#FFFFFF;z-index:6;backdrop-filter:blur(6px);animation:sfin .8s cubic-bezier(.2,.8,.2,1) .6s both}
.sw-live i{width:7px;height:7px;border-radius:50%;background:#FF6B70;animation:sdot 1.6s ease-out infinite}
"""
SHOW_HTML = r"""<div class="shw" aria-hidden="true">
<span class="sw-glow g1"></span><span class="sw-glow g2"></span>
<div class="sw-web">
<div class="sw-top"><i></i><i></i><i></i><span class="sw-url">{{sc.url}}</span></div>
<div class="sw-body">
<div class="sw-side"><b>BJB</b><span class="on"></span><span></span><span></span><span></span><span></span></div>
<div class="sw-main">
<div class="sw-hello"><small>{{sc.hello}}</small><b>{{sc.proj}}</b></div>
<div class="sw-row">
<div class="sw-card sw-ring"><svg viewBox="0 0 44 44"><circle class="trk" cx="22" cy="22" r="18"></circle><circle class="arc" cx="22" cy="22" r="18"></circle></svg><span><b>55%</b><small>{{sc.done}}</small></span></div>
<div class="sw-card sw-bars"><small>{{sc.week}}</small><div class="bars"><i style="--h: 38%"></i><i style="--h: 62%"></i><i style="--h: 48%"></i><i style="--h: 80%"></i><i style="--h: 56%"></i><i style="--h: 90%"></i><i style="--h: 70%"></i></div></div>
</div>
<div class="sw-card sw-appr"><span class="sw-thumb"></span><span><b>{{sc.ks}}</b><small>{{sc.ready}}</small></span><span class="sw-btn"><em>{{sc.approve}}</em><svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></span></div>
<div class="sw-card sw-gantt"><div>{{sc.g1}}<i></i></div><div>{{sc.g2}}<i></i></div><div>{{sc.g3}}<i></i></div></div>
</div>
</div>
<svg class="sw-cur" viewBox="0 0 26 30"><path d="M2 2 L2 24 L8 18 L12 28 L16 26 L12 16 L21 16 Z" fill="#14132E" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"></path></svg>
<div class="sw-toast"><i><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></i>{{sc.approved}}</div>
</div>
<div class="sw-phone"><div class="scr">
<div class="pt">{{sc.inbox}}<i></i></div>
<div class="sw-msg"><u></u><span><b>Yahya S.</b><small>{{sc.m1}}</small></span></div>
<div class="sw-msg"><u></u><span><b>Aïcha B.</b><small>{{sc.m2}}</small></span></div>
<div class="sw-msg"><u></u><span><b>BJB AI</b><small>{{sc.m3}}</small></span></div>
<div class="sw-pay"><small>INV-0043 · {{sc.due}}</small><b>135,000 MRU</b><em>{{sc.paid}}</em></div>
</div></div>
<span class="sw-live"><i></i>{{sc.live}}</span>
</div>
<div style="position: relative; display: flex; flex-direction: column; gap: 18px; max-width: 520px">"""

start = src.index("class Component extends DCLogic")
end = src.index("</script>", start)
logic = r'''
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MSG = {
  en: { email: 'Enter a valid email address, like name@company.mr.', tEmail0: 'Enter your work email.', tEmail: 'Enter a valid work email, like name@bjb.mr.', tPass0: 'Enter your password.', pass: 'Wrong email or password.', many: 'Too many tries. Wait a minute, then try again.', code6: 'Enter the 6 digits shown in your authenticator app.', backup0: 'Enter one of your backup codes.', backupBad: 'That backup code did not work. Each code works once.', code: 'That code did not work. Try the newest code in your app.', net: 'Something went wrong. Check your connection and try again.', backup: 'Use a backup code instead', totp: 'Use the code from my app' },
  fr: { email: 'Saisissez une adresse e-mail valide, par exemple nom@entreprise.mr.', tEmail0: 'Saisissez votre e-mail professionnel.', tEmail: 'Saisissez un e-mail professionnel valide, par exemple nom@bjb.mr.', tPass0: 'Saisissez votre mot de passe.', many: 'Trop de tentatives. Attendez une minute, puis réessayez.', code6: 'Saisissez les 6 chiffres affichés dans votre application d’authentification.', backup0: 'Saisissez l’un de vos codes de secours.', backupBad: 'Ce code de secours ne fonctionne pas. Chaque code ne sert qu’une fois.', pass: 'E-mail ou mot de passe incorrect.', code: 'Ce code ne fonctionne pas. Essayez le code le plus récent de votre application.', net: 'Un problème est survenu. Vérifiez votre connexion et réessayez.', backup: 'Utiliser plutôt un code de secours', totp: 'Utiliser le code de mon application' },
  ar: { email: 'أدخل بريدًا إلكترونيًا صحيحًا، مثل \u2066name@company.mr\u2069.', tEmail0: 'أدخل بريد العمل.', tEmail: 'أدخل بريد عمل صحيحًا، مثل \u2066name@bjb.mr\u2069.', tPass0: 'أدخل كلمة المرور.', many: 'محاولات كثيرة. انتظر دقيقة ثم حاول مجددًا.', code6: 'أدخل الأرقام الستة الظاهرة في تطبيق المصادقة.', backup0: 'أدخل أحد رموزك الاحتياطية.', backupBad: 'هذا الرمز الاحتياطي غير صحيح. كل رمز يُستخدم مرة واحدة.', pass: 'البريد أو كلمة المرور غير صحيحة.', code: 'هذا الرمز غير صحيح. جرّب أحدث رمز في تطبيقك.', net: 'حدث خطأ. تحقق من اتصالك وحاول مجددًا.', backup: 'استخدم رمزًا احتياطيًا بدلًا من ذلك', totp: 'استخدم الرمز من تطبيقي' },
};
const WAIT = 45;
const SC = {
  en: { url: 'bjb.mr/client', hello: 'Good morning, Aminata', proj: 'Driver dispatch app', done: 'done', week: 'Tasks this week', ks: 'Key screens v3', ready: 'Ready for your review', approve: 'Approve', approved: 'Approved. The team starts the next step.', inbox: 'Inbox', m1: 'Staging 0.9.4 is live', m2: 'Arabic labels on the map', m3: 'Your week: 6% closer', paid: 'Paid', due: 'due 20 Dec', g1: 'Design', g2: 'Build', g3: 'Launch', live: 'Live project space' },
  fr: { url: 'bjb.mr/client', hello: 'Bonjour, Aminata', proj: 'App de livraison', done: 'fait', week: 'Tâches cette semaine', ks: 'Écrans clés v3', ready: 'Prêts pour votre avis', approve: 'Valider', approved: 'Validé. L’équipe lance l’étape suivante.', inbox: 'Boîte de réception', m1: 'La version 0.9.4 est en ligne', m2: 'Libellés arabes sur la carte', m3: 'Votre semaine : +6 %', paid: 'Payé', due: 'échéance 20 déc.', g1: 'Design', g2: 'Développement', g3: 'Lancement', live: 'Espace projet en direct' },
  ar: { url: 'bjb.mr/client', hello: 'صباح الخير، أميناتا', proj: 'تطبيق توزيع الطلبات', done: 'منجز', week: 'مهام هذا الأسبوع', ks: 'الشاشات الرئيسية v3', ready: 'جاهزة لمراجعتك', approve: 'موافقة', approved: 'تمت الموافقة. يبدأ الفريق الخطوة التالية.', inbox: 'صندوق الوارد', m1: 'الإصدار 0.9.4 متاح الآن', m2: 'تسميات عربية على الخريطة', m3: 'أسبوعك: تقدم 6٪', paid: 'مدفوع', due: 'الاستحقاق 20 ديسمبر', g1: 'التصميم', g2: 'التطوير', g3: 'الإطلاق', live: 'مساحة مشروعك مباشرة' },
};

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { view: p.view === 'team' ? 'tPass' : 'cEmail', email: '', pass: '', code: '', trust: true, busy: false, err: '', wait: 0, backup: false };
    this.timer = null;
  }
  componentDidMount() {
    const q = new URLSearchParams(window.location.search);
    if (q.get('error')) this.setState({ view: 'cExpired' });
  }
  componentWillUnmount() { clearInterval(this.timer); }
  get auth() { return this.props.authClient; }
  lang() { return this.props.lang || 'en'; }
  countdown() {
    clearInterval(this.timer);
    this.setState({ wait: WAIT });
    this.timer = setInterval(() => this.setState((s) => { if (s.wait <= 1) { clearInterval(this.timer); return { wait: 0 }; } return { wait: s.wait - 1 }; }), 1000);
  }
  async sendLink() {
    const email = this.state.email.trim();
    if (!EMAIL_RE.test(email)) { this.setState({ err: 'email', view: 'cEmail' }); return; }
    this.setState({ busy: true, err: '' });
    const l = this.lang();
    const { error } = await this.auth.signIn.magicLink({ email, callbackURL: '/' + l + '/client', errorCallbackURL: '/' + l + '/link-expired' });
    // An unknown email gets the same answer as a known one, so nobody can test who has an account.
    if (error && (error.status >= 500 || error.status === 429)) { this.setState({ busy: false, err: error.status === 429 ? 'many' : 'net' }); return; }
    this.setState({ busy: false, view: 'cSent' });
    this.countdown();
  }
  async signInTeam() {
    const email = this.state.email.trim();
    if (!email) { this.setState({ err: 'tEmail0' }); return; }
    if (!EMAIL_RE.test(email)) { this.setState({ err: 'tEmail' }); return; }
    if (!this.state.pass) { this.setState({ err: 'tPass0' }); return; }
    this.setState({ busy: true, err: '' });
    const { data, error } = await this.auth.signIn.email({ email, password: this.state.pass });
    if (error) { this.setState({ busy: false, err: error.status >= 500 ? 'net' : error.status === 429 ? 'many' : 'pass' }); return; }
    if (data && data.twoFactorRedirect) { this.setState({ busy: false, view: 'tCode', code: '', pass: '' }); return; }
    window.location.assign('/' + this.lang() + '/admin');
  }
  async verify() {
    const code = this.state.code.trim();
    if (this.state.backup && !code) { this.setState({ err: 'backup0' }); return; }
    if (!this.state.backup && !/^\d{6}$/.test(code)) { this.setState({ err: 'code6' }); return; }
    this.setState({ busy: true, err: '' });
    const res = this.state.backup
      ? await this.auth.twoFactor.verifyBackupCode({ code, trustDevice: this.state.trust })
      : await this.auth.twoFactor.verifyTotp({ code, trustDevice: this.state.trust });
    if (res.error) { this.setState({ busy: false, err: res.error.status >= 500 ? 'net' : res.error.status === 429 ? 'many' : this.state.backup ? 'backupBad' : 'code', code: '' }); return; }
    window.location.assign('/' + this.lang() + '/admin');
  }
  renderVals() {
    const s = this.state, P = this.props;
    const lang = this.lang(), t = T[lang] || T.en, m = MSG[lang] || MSG.en;
    const v = s.view;
    const HS = { cEmail: ['hC', 'sC'], cSent: ['hS', 'sS'], cExpired: ['hE', 'sE'], tPass: ['hT', 'sT'], tCode: ['hK', 'sK'] }[v];
    const go = (x) => () => this.setState({ view: x, err: '', busy: false });
    const enter = (fn) => (e) => { if (e.key === 'Enter') { e.preventDefault(); fn(); } };
    const em = s.email.trim(), at = em.indexOf('@');
    const masked = at > 0 ? em[0] + '••••' + em.slice(at) : em;
    const digits = s.backup ? [] : Array.from({ length: 6 }, (_, i) => ({ v: s.code[i] || '', c: i === Math.min(s.code.length, 5) ? 'cur' : '' }));
    const codeBad = ['code', 'code6', 'backup0', 'backupBad'].includes(s.err) || (['net', 'many'].includes(s.err) && v === 'tCode');
    return {
      rootCls: P.phone === 'yes' ? 'ph' : '', sc: SC[lang] || SC.en, ic: IC, t, lang, dir: lang === 'ar' ? 'rtl' : 'ltr',
      langs: [['en', 'EN'], ['fr', 'FR'], ['ar', 'ع']].map(([c, l]) => ({ code: c, t: l, on: lang === c, pick: () => {} })),
      heading: t[HS[0]], sub: t[HS[1]],
      showSeg: v === 'cEmail' || v === 'tPass', isClient: v[0] === 'c', isTeam: v[0] === 't', pickClient: go('cEmail'), pickTeam: go('tPass'),
      cEmail: v === 'cEmail', cSent: v === 'cSent', cExpired: v === 'cExpired', tPass: v === 'tPass', tCode: v === 'tCode',
      showNew: v[0] === 'c',
      email: s.email, onEmail: (e) => this.setState({ email: e.target.value, err: '' }),
      pass: s.pass, onPass: (e) => this.setState({ pass: e.target.value, err: '' }),
      code: s.code, onCode: (e) => { const val = s.backup ? e.target.value.slice(0, 11) : e.target.value.replace(/\D/g, '').slice(0, 6); this.setState({ code: val, err: '' }, () => { if (!this.state.backup && val.length === 6) this.verify(); }); },
      trust: s.trust, onTrust: (e) => this.setState({ trust: e.target.checked }),
      emailBad: s.err === 'email' || (['net', 'many'].includes(s.err) && v === 'cEmail'), passBad: ['pass', 'tEmail0', 'tEmail', 'tPass0'].includes(s.err) || (['net', 'many'].includes(s.err) && v === 'tPass'), codeBad, codeCls: codeBad ? 'bad' : '',
      errText: m[s.err] || '',
      busy: s.busy,
      sendLink: () => this.sendLink(), enterLink: enter(() => this.sendLink()),
      toCode: () => this.signInTeam(), enterPass: enter(() => this.signInTeam()),
      verify: () => this.verify(),
      useWa: () => { window.location.assign('/' + lang + '/contact'); },
      other: go('cEmail'), masked,
      mailApp: 'mailto:',
      waitOn: s.wait > 0, resend: () => { if (!s.wait) this.sendLink(); },
      resendT: s.wait > 0 ? t.resend.replace('0:42', '0:' + String(s.wait).padStart(2, '0')) : t.resend.replace(/ (in|dans|بعد) 0:42/, ''),
      resendC: s.wait > 0 ? '#59615C' : '#0D5C3F', resendCur: s.wait > 0 ? 'default' : 'pointer',
      backupT: s.backup ? m.totp : m.backup,
      toBackup: () => this.setState({ backup: !s.backup, code: '', err: '' }),
      digits,
    };
  }
}
'''
src = src[:start] + logic.strip() + "\n" + src[end:]
# ---------------------------------------------------------------- richer look and animated showcase
rep('.ferr{color:#B3261E;font-size:14px;font-weight:600}\n</style>', '.ferr{color:#B3261E;font-size:14px;font-weight:600}\n' + SHOW_CSS + '</style>')
rep('<div style="position: relative; display: flex; flex-direction: column; gap: 18px; max-width: 520px">', SHOW_HTML)
open("design/v13/SignInLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
