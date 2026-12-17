# Run by tools/admin-live-views.py (exec, same globals: src, rep).
# The Careers view: the people who applied (stages, CV, notes, replies in their language) and the
# roles shown on the public Careers page (edited in three languages, with a live preview).

I = lambda p, n=16: '<svg class="i" width="%d" height="%d" viewBox="0 0 24 24" aria-hidden="true"><path d="%s"></path></svg>' % (n, n, p)

rep('/* showcases */', '''.zkr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,520px);gap:20px;align-items:start}
.zkr.one{grid-template-columns:minmax(0,1fr)}
.zkrl{display:flex;flex-direction:column;gap:16px;min-width:0}
.zkrbar{display:flex;flex-direction:column;gap:12px;padding:16px 18px 12px}
.zkrbar>span{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.zkrbar b{font-size:16px}
.zkrpick{width:240px;max-width:100%}
.zkrchips{display:flex;flex-wrap:wrap;gap:6px}
.zkrchips button{min-height:32px;padding:0 12px;border-radius:99px;border:1px solid #E1E4DF;background:#FFFFFF;font:inherit;font-size:12.5px;font-weight:600;color:#47504B;cursor:pointer;transition:all .2s}
.zkrchips button:hover{border-color:#29275F;color:#29275F}
.zkrchips button.on{background:#29275F;border-color:#29275F;color:#FFFFFF}
.zkrr{display:flex;align-items:center;gap:12px;width:100%;padding:12px 18px;border:none;border-top:1px solid #EFEFF4;background:transparent;text-align:start;cursor:pointer;font:inherit;color:#0E1512;transition:background .2s}
.zkrr:hover{background:#F8F8FB}
.zkrr.on{background:#F1F1F8;box-shadow:inset 3px 0 0 #29275F}
[dir="rtl"] .zkrr.on{box-shadow:inset -3px 0 0 #29275F}
.zkrr>i{position:relative;width:38px;height:38px;border-radius:50%;background:#EEEEF6;color:#29275F;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:700;flex:none}
.zkrr.new>i::after{content:"";position:absolute;top:0;inset-inline-end:0;width:10px;height:10px;border-radius:50%;background:#EF3B42;box-shadow:0 0 0 2px #FFFFFF}
.zkrr>span{flex:1;min-width:0}
.zkrr b{display:block;font-size:14px;overflow-wrap:anywhere}
.zkrr small{display:block;font-size:12.5px;color:#6B736E;overflow-wrap:anywhere}
.zkrr time{flex:none;font-size:12px;color:#6B736E;white-space:nowrap}
.zkrr .xpill{flex:none}
.zkrp{position:sticky;top:0;display:flex;flex-direction:column;gap:16px;padding:20px;border-radius:24px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(14,21,18,.05),0 12px 30px -22px rgba(14,21,18,.35)}
.zkrp>*{flex-shrink:0}
.zkrhd{display:flex;align-items:flex-start;gap:14px}
.zkrhd>i{width:52px;height:52px;border-radius:50%;background:#29275F;color:#FFFFFF;display:grid;place-items:center;font-style:normal;font-size:17px;font-weight:700;flex:none}
.zkrhd>span{flex:1;min-width:0}
.zkrhd h2{margin:0;font-size:20px;line-height:1.2;overflow-wrap:anywhere}
.zkrhd small{display:block;margin-top:3px;font-size:13px;color:#6B736E;overflow-wrap:anywhere}
.zkrct{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.zkrct>a,.zkrct>span{display:flex;align-items:center;gap:9px;min-width:0;padding:10px 12px;border-radius:12px;background:#F6F6F9;font-size:13px;color:#29275F;text-decoration:none;overflow-wrap:anywhere}
.zkrct>a:hover{background:#EEEEF6}
.zkrct svg{flex:none;color:#6B6A8A}
.zkrct bdi{min-width:0;overflow-wrap:anywhere}
.zkrst{display:flex;align-items:stretch;gap:4px;padding:4px;border-radius:14px;background:#F3F3F7}
.zkrst button{flex:1;min-width:0;min-height:36px;padding:0 6px;border:none;border-radius:10px;background:transparent;font:inherit;font-size:12px;font-weight:650;color:#6B6A8A;cursor:pointer;transition:all .2s;overflow-wrap:anywhere;line-height:1.2}
.zkrst button.done{color:#29275F}
.zkrst button.done::before{content:"✓ "}
.zkrst button.on{background:#29275F;color:#FFFFFF;box-shadow:0 6px 14px -8px rgba(41,39,95,.8)}
.zkrst button:disabled{cursor:default}
.zkrdec{align-self:flex-start;border:none;background:none;padding:0;font:inherit;font-size:12.5px;font-weight:600;color:#B4462F;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.zkrdec.on{color:#5D5C75}
.zkrq{margin:0;padding:14px 16px;border-radius:14px;background:#F6F6F9;border-inline-start:3px solid #CA2228;font-size:14px;line-height:1.6;color:#2B2A44;white-space:pre-wrap;overflow-wrap:anywhere}
.zkrcv{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;box-shadow:inset 0 0 0 1px #EBEBF2;flex-wrap:wrap}
.zkrcv>i{width:40px;height:40px;border-radius:11px;background:#FDECEC;color:#B4462F;display:grid;place-items:center;flex:none}
.zkrcv>span{flex:1 1 160px;min-width:0}
.zkrcv b{display:block;font-size:13.5px;overflow-wrap:anywhere}.zkrcv small{display:block;font-size:12px;color:#6B736E}
.zkrpdf{width:100%;height:460px;border:0;border-radius:14px;background:#F3F3F7}
.zkrrep{display:flex;flex-wrap:wrap;gap:6px}
.zkrrep button{min-height:34px;padding:0 12px;border-radius:10px;border:1px solid #E1E4DF;background:#FFFFFF;font:inherit;font-size:12.5px;font-weight:650;color:#29275F;cursor:pointer;transition:all .2s}
.zkrrep button:hover{border-color:#29275F}
.zkrrep button.on{background:#EEEEF6;border-color:#29275F}
.zkrcmp{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;background:#F6F6F9;animation:xin .35s cubic-bezier(.2,.8,.2,1) both}
.zkrcmp b{font-size:14px}.zkrcmp small{font-size:12.5px;color:#6B736E;line-height:1.5}
.zkrcmp textarea,.zkrnt textarea{font:inherit;font-size:14px;padding:10px 12px;border-radius:12px;border:1px solid #E1E4DF;background:#FFFFFF;color:#0E1512;resize:vertical;outline:none;min-height:84px;width:100%;box-sizing:border-box}
.zkrcmp textarea:focus,.zkrnt textarea:focus{border-color:#29275F;box-shadow:0 0 0 3px rgba(41,39,95,.12)}
.zkrlog{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}
.zkrlog li{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.45}
.zkrlog li>i{width:8px;height:8px;border-radius:50%;background:#29275F;margin-top:5px;flex:none}
.zkrlog li>span{min-width:0;flex:1}
.zkrlog small{display:block;font-size:12px;color:#6B736E}
.zkrlog p{margin:4px 0 0;padding:8px 10px;border-radius:10px;background:#FFF8E6;white-space:pre-wrap;overflow-wrap:anywhere}
.zkrnt{display:flex;flex-direction:column;gap:8px}
.zkrft{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid #EFEFF4;font-size:12.5px;color:#6B736E}
.zkrj{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;border:none;background:transparent;text-align:start;cursor:pointer;color:#0E1512;font:inherit;transition:background .2s}
.zkrj:hover{background:rgba(14,21,18,.04)}
.zkrj.on{background:#FFFFFF;box-shadow:0 0 0 1px rgba(14,21,18,.06),0 12px 24px -18px rgba(14,21,18,.5)}
.zkrj>i{width:10px;height:10px;border-radius:50%;flex:none}
.zkrj>span{flex:1;min-width:0}
.zkrj b{display:block;font-size:14px;overflow-wrap:anywhere}.zkrj small{display:block;font-size:12px;color:#6B736E}
.zkr3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.zkrpv{display:flex;flex-direction:column;gap:12px;padding:20px;border-radius:20px;background:#FFFFFF;overflow:hidden;position:relative}
.zkrpv::before{content:"";position:absolute;inset:0 0 auto;height:5px;background:linear-gradient(90deg,#29275F,#4A4880 60%,#CA2228)}
.zkrpv h3{margin:0;font-size:24px;line-height:1.12;color:#14132E;overflow-wrap:anywhere}
.zkrpv p{margin:0;font-size:13.5px;line-height:1.55;color:#3F3E5C}
.zkrpv .ph{color:#9C9BB5}
.zkrpv ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px}
.zkrpv li{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;color:#2B2A44}
.zkrpv li i{width:18px;height:18px;border-radius:50%;background:#EEEEF6;color:#29275F;display:grid;place-items:center;flex:none;margin-top:1px}
.zkrpv li i svg{width:11px;height:11px}
.zkrpv .tg{display:flex;gap:6px;flex-wrap:wrap}
.zkrpv .tg span{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:99px;font-size:11.5px;font-weight:650;background:#EEEEF6;color:#29275F}
.zkrpv .tg span+span{background:#F3F3F7;color:#5D5C75}
.zkrpv>b{font-size:13px;color:#14132E}
@media (max-width:1366px){.zkr{grid-template-columns:minmax(0,1fr) minmax(0,440px)}}
@media (max-width:1180px){.zkr{grid-template-columns:minmax(0,1fr)}.zkrp{position:static}}
@media (max-width:760px){.zkrct,.zkr3{grid-template-columns:minmax(0,1fr)}}
/* showcases */''')

CHECK = I('{{ic.check}}', 12)

CAREERS_VIEW = (
    '</sc-if><sc-if value="{{v.careers}}" hint-placeholder-val="{{ false }}">\n'
    '<div class="xpage fade">\n'
    '<header class="xhd"><span><small>Roles on the Careers page and the people who applied</small><h1 class="d">Careers</h1></span><span class="mrow" style="gap: 8px">'
    '<a class="btn bo xbtn" href="{{krSite}}" target="_blank" rel="noopener">' + I('{{ic.eye}}') + 'View on the site</a>'
    '<button class="btn bp xbtn" onClick="{{krNewRole}}" disabled="{{busyKrNew}}" aria-busy="{{busyKrNew}}">' + I('{{ic.plus}}') + 'New role</button></span></header>\n'
    '<div class="seg xseg" style="align-self: flex-start; margin-bottom: 18px; width: max-content; max-width: 100%"><sc-for list="{{krTabs}}" as="kt" hint-placeholder-count="2"><button class="{{kt.cls}}" onClick="{{kt.pick}}" aria-pressed="{{kt.on}}">{{kt.t}}</button></sc-for></div>\n'
    # ---------------- applications
    '<sc-if value="{{krApps}}" hint-placeholder-val="{{ true }}"><div class="zkr {{krOne}}">\n'
    '<div class="zkrl">\n'
    '<div class="zkg"><sc-for list="{{krKpis}}" as="kk" hint-placeholder-count="4"><div class="zkt"><small>{{kk.k}}</small><b class="d">{{kk.v}}</b><span style="color: {{kk.c}}">{{kk.d}}</span></div></sc-for></div>\n'
    '<div class="xbox zil">\n'
    '<div class="zkrbar"><span><b>{{krH}}</b><span class="zkrpick"><select value="{{krRoleV}}" onChange="{{krOnRole}}" aria-label="Role"><sc-for list="{{krRoleOpts}}" as="kro" hint-placeholder-count="3"><option value="{{kro.v}}">{{kro.t}}</option></sc-for></select></span></span>'
    '<div class="zkrchips" role="group" aria-label="Stage"><sc-for list="{{krStages}}" as="ks" hint-placeholder-count="7"><button class="{{ks.cls}}" onClick="{{ks.pick}}" aria-pressed="{{ks.on}}">{{ks.t}}</button></sc-for></div></div>\n'
    '<sc-for list="{{krRows}}" as="kr" hint-placeholder-count="5"><button class="zkrr {{kr.cls}}" onClick="{{kr.pick}}" aria-pressed="{{kr.on}}"><i aria-hidden="true">{{kr.ini}}</i>'
    '<span><b dir="auto">{{kr.name}}</b><small dir="auto">{{kr.role}}</small></span><time>{{kr.at}}</time><em class="xpill" style="background: {{kr.pb}}; color: {{kr.pf}}">{{kr.state}}</em></button></sc-for>\n'
    '<sc-if value="{{krNone}}" hint-placeholder-val="{{ false }}"><div class="zempty2" style="height: auto"><b>{{krNoneH}}</b><span>{{krNoneT}}</span></div></sc-if>\n'
    '</div>\n'
    '</div>\n'
    '<sc-if value="{{krHas}}" hint-placeholder-val="{{ true }}"><aside class="zkrp" aria-label="{{ap.name}}">\n'
    '<div class="zkrhd"><i aria-hidden="true">{{ap.ini}}</i><span><h2 class="d" dir="auto">{{ap.name}}</h2><small><bdi>{{ap.role}}</bdi> · <bdi>{{ap.ref}}</bdi></small></span><em class="xpill" style="background: {{ap.pb}}; color: {{ap.pf}}; flex: none">{{ap.state}}</em></div>\n'
    '<div class="zkrct"><a href="{{ap.mail}}">' + I('{{ic.send}}', 15) + '<bdi>{{ap.email}}</bdi></a>'
    '<sc-if value="{{ap.hasPhone}}" hint-placeholder-val="{{ false }}"><a href="{{ap.tel}}">' + I('{{ic.phone}}', 15) + '<bdi dir="ltr">{{ap.phone}}</bdi></a></sc-if>'
    '<sc-if value="{{ap.hasLink}}" hint-placeholder-val="{{ false }}"><a href="{{ap.href}}" target="_blank" rel="noopener noreferrer">' + I('{{ic.link}}', 15) + '<bdi dir="ltr">{{ap.link}}</bdi></a></sc-if>'
    '<span>' + I('{{ic.globe}}', 15) + '{{ap.lang}}</span><span>' + I('{{ic.cal}}', 15) + '{{ap.at}}</span></div>\n'
    '<span class="zfl2">Stage</span>\n'
    '<div class="zkrst" role="group" aria-label="Stage"><sc-for list="{{ap.steps}}" as="kp" hint-placeholder-count="5"><button class="{{kp.cls}}" onClick="{{kp.pick}}" aria-pressed="{{kp.on}}" disabled="{{busyKrSt}}">{{kp.t}}</button></sc-for></div>\n'
    '<button class="zkrdec {{ap.decCls}}" onClick="{{ap.decline}}" disabled="{{busyKrSt}}">{{ap.declineL}}</button>\n'
    '<sc-if value="{{errKrSt}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '<span class="zfl2">Their message</span>\n'
    '<p class="zkrq" dir="auto">{{ap.message}}</p>\n'
    '<sc-if value="{{ap.hasCv}}" hint-placeholder-val="{{ true }}"><span class="zfl2">CV</span>\n'
    '<div class="zkrcv"><i>' + I('{{ic.file}}', 18) + '</i><span><b dir="auto">{{ap.cvName}}</b><small>{{ap.cvSize}}</small></span>'
    '<span class="mrow" style="gap: 6px"><a class="btn bo" style="min-height: 34px; padding: 0 12px; font-size: 12.5px" href="{{ap.cvSrc}}" target="_blank" rel="noopener">' + I('{{ic.eye}}', 14) + 'Open</a>'
    '<a class="btn bo" style="min-height: 34px; padding: 0 12px; font-size: 12.5px" href="{{ap.cvDl}}">' + I('{{ic.download}}', 14) + 'Download</a></span></div>\n'
    '<iframe class="zkrpdf" title="{{ap.cvName}}" src="{{ap.cvSrc}}" loading="lazy"></iframe></sc-if>\n'
    '<span class="zfl2">Write to them</span>\n'
    '<div class="zkrrep"><sc-for list="{{krReps}}" as="kw" hint-placeholder-count="3"><button class="{{kw.cls}}" onClick="{{kw.pick}}" aria-pressed="{{kw.on}}" aria-expanded="{{kw.on}}">{{kw.t}}</button></sc-for></div>\n'
    '<sc-if value="{{ap.repOpen}}" hint-placeholder-val="{{ false }}"><div class="zkrcmp"><b>{{ap.repH}}</b><small>{{ap.repD}}</small>'
    '<textarea rows="4" value="{{krRepT}}" onChange="{{krOnRep}}" placeholder="{{ap.repPh}}" maxlength="3000" dir="auto" aria-label="{{ap.repH}}"></textarea>'
    '<sc-if value="{{errKrR}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>'
    '<span class="mrow" style="gap: 8px; flex-wrap: wrap"><button class="btn bp" style="min-height: 38px; font-size: 13.5px" onClick="{{krSendRep}}" disabled="{{busyKrR}}" aria-busy="{{busyKrR}}">' + I('{{ic.send}}', 15) + '{{ap.repSend}}</button>'
    '<button class="btn bo" style="min-height: 38px; font-size: 13.5px" onClick="{{krCancelRep}}">Cancel</button></span></div></sc-if>\n'
    '<ul class="zkrlog"><sc-for list="{{ap.replies}}" as="kh" hint-placeholder-count="1"><li><i></i><span>{{kh.t}}<small>{{kh.by}} · {{kh.at}}</small></span></li></sc-for></ul>\n'
    '<span class="zfl2">Team notes <small style="font-weight: 500">(only the team sees them)</small></span>\n'
    '<div class="zkrnt"><textarea rows="2" value="{{krNoteV}}" onChange="{{krOnNote}}" placeholder="What you thought, what to ask in the call…" maxlength="2000" dir="auto" aria-label="New note"></textarea>'
    '<sc-if value="{{errKrN}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>'
    '<button class="btn bo" style="min-height: 36px; font-size: 13px; align-self: flex-start" onClick="{{krAddNote}}" disabled="{{busyKrN}}" aria-busy="{{busyKrN}}">' + I('{{ic.plus}}', 14) + 'Add note</button></div>\n'
    '<sc-if value="{{ap.hasNotes}}" hint-placeholder-val="{{ false }}"><ul class="zkrlog"><sc-for list="{{ap.notes}}" as="kn" hint-placeholder-count="2"><li><i style="background: #E0A526"></i><span><small>{{kn.by}} · {{kn.at}}</small><p dir="auto">{{kn.t}}</p></span></li></sc-for></ul></sc-if>\n'
    '<div class="zkrft"><span>{{ap.keep}}</span><button class="btn bo" style="min-height: 34px; padding: 0 12px; font-size: 12.5px; color: #B4462F" onClick="{{krDelApp}}">' + I('{{ic.trash}}', 14) + '{{ap.delL}}</button></div>\n'
    '</aside></sc-if>\n'
    '</div></sc-if>\n'
    # ---------------- roles
    '<sc-if value="{{krRoles}}" hint-placeholder-val="{{ false }}">\n'
    '<sc-if value="{{krNoRoles}}" hint-placeholder-val="{{ false }}"><div class="zpempty"><i>' + I('{{ic.brief}}', 28) + '</i><b>No roles yet</b>'
    '<span>A role is a job you are hiring for. Write it in one language, translate it, then open it: it shows on the Careers page and the footer links there.</span>'
    '<button class="btn bp" onClick="{{krNewRole}}">New role</button></div></sc-if>\n'
    '<sc-if value="{{krHasRoles}}" hint-placeholder-val="{{ true }}"><div class="zsc">\n'
    '<div class="zsyl zscl"><sc-for list="{{krJobList}}" as="kj" hint-placeholder-count="3"><button class="zkrj {{kj.cls}}" onClick="{{kj.pick}}" aria-pressed="{{kj.on}}"><i style="background: {{kj.c}}"></i><span><b dir="auto">{{kj.t}}</b><small>{{kj.st}} · {{kj.n}}</small></span></button></sc-for></div>\n'
    '<div class="xbox zsce">\n'
    '<div class="zsyhd"><span><b dir="auto">{{jb.title}}</b><small>{{jb.sub}}</small></span><span class="mrow" style="gap: 10px; flex: none">'
    '<span class="zsymv"><button class="xib" onClick="{{krUp}}" aria-label="Move up" title="Move up" disabled="{{jb.first}}">' + I('{{ic.up}}', 15) + '</button>'
    '<button class="xib" onClick="{{krDown}}" aria-label="Move down" title="Move down" disabled="{{jb.last}}">' + I('{{ic.down}}', 15) + '</button></span></span></div>\n'
    '<div class="seg xseg" role="group" aria-label="Status"><sc-for list="{{krSt}}" as="kz" hint-placeholder-count="3"><button class="{{kz.cls}}" onClick="{{kz.pick}}" aria-pressed="{{kz.on}}" disabled="{{busyKrSs}}">{{kz.t}}</button></sc-for></div>\n'
    '<div class="zkr3"><label class="zfld"><small>Team</small><select value="{{jb.team}}" onChange="{{krOn.team}}"><sc-for list="{{krTeamOpts}}" as="ko" hint-placeholder-count="5"><option value="{{ko.v}}">{{ko.t}}</option></sc-for></select></label>'
    '<label class="zfld"><small>Type</small><select value="{{jb.kind}}" onChange="{{krOn.kind}}"><sc-for list="{{krKindOpts}}" as="ky" hint-placeholder-count="3"><option value="{{ky.v}}">{{ky.t}}</option></sc-for></select></label>'
    '<label class="zfld"><small>Where</small><select value="{{jb.place}}" onChange="{{krOn.place}}"><sc-for list="{{krPlaceOpts}}" as="kl" hint-placeholder-count="3"><option value="{{kl.v}}">{{kl.t}}</option></sc-for></select></label></div>\n'
    '<div class="seg xseg"><sc-for list="{{krLangs}}" as="kg" hint-placeholder-count="3"><button class="{{kg.cls}}" onClick="{{kg.pick}}" aria-pressed="{{kg.on}}"><i class="zdot" style="background: {{kg.dot}}"></i>{{kg.label}}</button></sc-for></div>\n'
    '<label class="zfld"><small>Title · {{jb.langName}}</small><input value="{{jb.tt}}" onChange="{{krOn.title}}" dir="{{jb.dir}}" placeholder="{{jb.ph.title}}" maxlength="90"></label>\n'
    '<label class="zfld"><small>Summary on the role’s card · {{jb.langName}}</small><textarea rows="2" value="{{jb.sm}}" onChange="{{krOn.summary}}" dir="{{jb.dir}}" placeholder="{{jb.ph.summary}}" maxlength="300"></textarea></label>\n'
    '<label class="zfld"><small>What they will do, one per line · {{jb.langName}}</small><textarea rows="5" value="{{jb.tk}}" onChange="{{krOn.tasks}}" dir="{{jb.dir}}" placeholder="{{jb.ph.tasks}}" maxlength="3000"></textarea></label>\n'
    '<label class="zfld"><small>What you look for, one per line · {{jb.langName}}</small><textarea rows="5" value="{{jb.nd}}" onChange="{{krOn.needs}}" dir="{{jb.dir}}" placeholder="{{jb.ph.needs}}" maxlength="3000"></textarea></label>\n'
    '<span class="zfl2">Translations</span>\n'
    '<div class="ztr"><sc-for list="{{krTrans}}" as="kq" hint-placeholder-count="3"><span><small>{{kq.n}}</small><span class="zprog"><i style="width: {{kq.w}}; background: {{kq.c}}"></i></span></span></sc-for></div>\n'
    '<div class="zscbar"><button class="btn bo" style="min-height: 38px; font-size: 13.5px" onClick="{{krTranslate}}" disabled="{{busyKrTr}}" aria-busy="{{busyKrTr}}">' + I('{{ic.spark}}', 15) + 'Translate the missing languages with BJB AI</button>'
    '<sc-if value="{{jb.canDel}}" hint-placeholder-val="{{ false }}"><button class="btn bo" style="min-height: 38px; font-size: 13.5px; color: #B4462F" onClick="{{krDel}}">' + I('{{ic.trash}}', 15) + '{{jb.delL}}</button></sc-if>'
    '<span class="zscnote" role="status">{{jb.saveT}}</span></div>\n'
    '<sc-if value="{{errKr}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '</div>\n'
    '<div class="zscp">\n'
    '<span class="zfl2" style="color: #A9A8C2">Live preview · {{jb.langName}}</span>\n'
    '<div class="zkrpv" dir="{{jb.dir}}"><div class="tg"><span>{{jb.pTeam}}</span><span>{{jb.pMeta}}</span></div>'
    '<h3 class="d">{{jb.pTitle}}</h3><p>{{jb.pSum}}</p>'
    '<b>What you will do</b><ul><sc-for list="{{jb.pTasks}}" as="kv" hint-placeholder-count="2"><li><i>' + CHECK + '</i><span>{{kv.t}}</span></li></sc-for></ul>'
    '<b>What we look for</b><ul><sc-for list="{{jb.pNeeds}}" as="kx" hint-placeholder-count="2"><li><i>' + CHECK + '</i><span>{{kx.t}}</span></li></sc-for></ul></div>\n'
    '<span class="zscn">{{jb.note}}</span>\n'
    '</div>\n'
    '</div></sc-if>\n'
    '</sc-if>\n'
    '</div>\n'
    '</sc-if><sc-if value="{{v.invoices}}" hint-placeholder-val="{{ false }}">')
rep('</sc-if><sc-if value="{{v.invoices}}" hint-placeholder-val="{{ false }}">', CAREERS_VIEW)
