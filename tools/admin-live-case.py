# Run by tools/admin-live-views.py (exec, same globals: src, rep).
# Showcases: the case study page of the selected project (tools/admin-live-case.logic.js).

rep('/* showcases */', '''/* case study page */
.zcase{grid-column:2/-1;display:flex;flex-direction:column;gap:22px;padding:24px;min-width:0}
.zcaseh{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}
.zcaseh h2{margin:0;font-size:22px;letter-spacing:-0.02em}
.zcaseh p{margin:4px 0 0;font-size:13px;color:#6B736E;line-height:1.45;max-width:560px}
.zcaddr{display:flex;align-items:center;min-width:0;border-radius:12px;border:1px solid #E1E4DF;background:#FAFAF8;overflow:hidden;transition:border-color .2s,box-shadow .2s}
.zcaddr:focus-within{border-color:#0D5C3F;box-shadow:0 0 0 3px rgba(13,92,63,.12);background:#FFFFFF}
.zcaddr span{flex:none;padding:0 4px 0 12px;font-size:13.5px;color:#8A89A6;white-space:nowrap}
.zcaddr input{flex:1;min-width:80px;border:none;background:transparent;font:inherit;font-size:14.5px;padding:10px 12px 10px 0;outline:none;color:#0E1512}
.zcsec{display:flex;flex-direction:column;gap:12px;padding-top:20px;border-top:1px solid #EEF0EC}
.zcsec>b{font-size:15px;letter-spacing:-0.01em}
.zcsec>b small{font-weight:500;font-size:12.5px;color:#8A89A6;margin-inline-start:6px}
.zcg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.zcg4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.zcrow{display:flex;align-items:flex-end;gap:8px;min-width:0}
.zcrow>.zfld{flex:1;min-width:0}
.zcrow>.zfld.sm{flex:0 0 86px}
.zcrow>.zfld.md{flex:0 0 150px}
.zcib{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid #E3E3EC;background:#FFFFFF;color:#29275F;display:grid;place-items:center;cursor:pointer;transition:background .2s,border-color .2s}
.zcib:hover{background:#F4F4FA;border-color:#CFCEDD}
.zcib:disabled{opacity:.35;cursor:default}
.zcib.del:hover{color:#B4462F;border-color:#F2C9C2;background:#FDF1EF}
.zcib svg{width:16px;height:16px}
.zcadd{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:99px;border:1.5px dashed #CFCEDD;background:#FBFBFD;color:#29275F;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:border-color .2s,background .2s}
.zcadd:hover{border-color:#29275F;background:#F4F4FA}
.zcadd svg{width:15px;height:15px}
.zcstory{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;background:#F6F6F9;box-shadow:inset 0 0 0 1px #ECECF2}
.zcstory>small{font-size:12px;font-weight:700;color:#29275F;letter-spacing:.02em}
.zcwk{position:relative;height:8px;border-radius:99px;background:#ECECF3;margin:2px 0 4px}
.zcwk i{position:absolute;top:0;bottom:0;border-radius:99px;background:#29275F}
.zcph{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;background:#F6F6F9;box-shadow:inset 0 0 0 1px #ECECF2}
.zcchips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px;border-radius:12px;border:1px solid #E1E4DF;background:#FAFAF8;min-height:46px;transition:border-color .2s,box-shadow .2s}
.zcchips:focus-within{border-color:#0D5C3F;box-shadow:0 0 0 3px rgba(13,92,63,.12);background:#FFFFFF}
.zcchips span{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 4px 0 12px;border-radius:99px;background:#E9E9F3;color:#29275F;font-size:13px;font-weight:600}
.zcchips span button{width:22px;height:22px;border-radius:99px;border:none;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}
.zcchips span button:hover{background:rgba(20,19,46,.1)}
.zcchips span button svg{width:12px;height:12px}
.zcchips input{flex:1;min-width:140px;border:none;background:transparent;font:inherit;font-size:14px;padding:6px 8px;outline:none}
.zcav{flex:none;width:40px;height:40px;border-radius:99px;border:none;padding:0;overflow:hidden;cursor:pointer;box-shadow:0 0 0 2px #FFFFFF,0 0 0 3px #E1E4DF;transition:box-shadow .2s}
.zcav:hover{box-shadow:0 0 0 2px #FFFFFF,0 0 0 3px #29275F}
.zcav svg{display:block;width:40px;height:40px}
.zclead{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:99px;background:#E4F4EC;color:#0A5E3E;font-size:11.5px;font-weight:700;white-space:nowrap}
.zccap{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.zccap>div{display:flex;flex-direction:column;gap:8px;padding:8px;border-radius:16px;background:#F6F6F9;box-shadow:inset 0 0 0 1px #ECECF2;min-width:0}
.zccap i{position:relative;display:block;height:96px;border-radius:10px;overflow:hidden;background:#FFFFFF}
.zccap i.ph{width:52px;align-self:center;border-radius:10px;border:3px solid #14132E}
.zccap i img{display:block;width:100%;height:auto}
.zccap i em{position:absolute;top:5px;inset-inline-start:5px;min-width:18px;height:18px;padding:0 5px;border-radius:99px;background:rgba(20,19,46,.8);color:#FFFFFF;font-size:10.5px;font-weight:700;font-style:normal;display:grid;place-items:center}
@media (max-width:1366px){.zcase{grid-column:2}.zcg4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1180px){.zcase{grid-column:auto}}
@media (max-width:760px){.zcg2,.zcg4{grid-template-columns:minmax(0,1fr)}.zcrow{flex-wrap:wrap}.zcrow>.zfld.sm,.zcrow>.zfld.md{flex:1 1 120px}}
/* showcases */''')

SV = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="%s"></path></svg>'
TRASH = SV % 'M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3'
UP = SV % 'M18 15l-6-6-6 6'
PLUS = SV % 'M12 5v14M5 12h14'
X = SV % 'M18 6L6 18M6 6l12 12'
IFV = '<sc-if value="{{%s}}" hint-placeholder-val="{{ %s }}">'
AVS = ('<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="{{tm.av.bg}}"></rect><path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{tm.av.shirt}}"></path>'
       '<rect x="17" y="22" width="6" height="7" fill="{{tm.av.skin}}"></rect><circle cx="20" cy="17.5" r="7" fill="{{tm.av.skin}}"></circle><path d="{{tm.av.hair}}" fill="{{tm.av.hc}}"></path></svg>')

CASE = (
    IFV % ('czOn', 'true')
    + '<section class="xbox zcase" aria-label="Case study page">'
    '<div class="zcaseh"><span style="min-width: 0"><h2 class="d">Case study page</h2><p>{{czPrevNote}}</p></span>'
    '<span class="mrow" style="gap: 8px; flex-wrap: wrap"><div class="seg xseg"><sc-for list="{{langTabs}}" as="lt" hint-placeholder-count="3"><button class="{{lt.cls}}" onClick="{{lt.pick}}"><i class="zdot" style="background: {{lt.dot}}"></i>{{lt.label}}</button></sc-for></div>'
    '<a class="btn bo" href="{{czHref}}" target="_blank" rel="noopener" style="min-height: 38px; font-size: 13.5px"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.eye}}"></path></svg>{{czPrevT}}</a></span></div>'
    '<label class="zfld"><small>Page address</small><span class="zcaddr" dir="ltr"><span>{{czHost}}</span><input value="{{czSlug}}" onChange="{{onCzSlug}}" maxlength="60" spellcheck="false" autocomplete="off" aria-label="Page address"></span></label>'
    # introduction
    '<div class="zcsec"><b>Introduction <small>{{czLang}}</small></b>'
    '<label class="zfld"><small>Under the title</small><textarea rows="3" value="{{czLede}}" onChange="{{onCzLede}}" dir="{{czDir}}" placeholder="{{phLede}}" maxlength="600"></textarea></label>'
    '<div class="zcg2"><label class="zfld"><small>Launched</small><input value="{{czLaunch}}" onChange="{{onCzLaunch}}" dir="{{czDir}}" placeholder="{{phLaunch}}" maxlength="60"></label>'
    '<div class="zfld"><small>Client name on the site</small><button class="zsw" style="margin-inline-start: 0; min-height: 42px" onClick="{{togCzAnon}}" role="switch" aria-checked="{{czAnon}}"><i style="background: {{czAnonBg}}"><u style="transform: translateX({{czAnonX}})"></u></i><span style="text-align: start">Hide the client’s name</span></button></div></div>'
    '<span class="zscn" style="color: #6B736E">{{czAnonT}}</span>'
    + IFV % ('czAnon', 'false') + '<label class="zfld"><small>Shown instead of the name</small><input value="{{czAlias}}" onChange="{{onCzAlias}}" dir="{{czDir}}" placeholder="{{phAlias}}" maxlength="80"></label></sc-if>'
    '</div>'
    # what we built and the facts
    '<div class="zcsec"><b>What we built <small>{{czLang}}</small></b>'
    '<sc-for list="{{czBuilt}}" as="bl" hint-placeholder-count="3"><div class="zcrow"><label class="zfld"><small>{{bl.label}}</small><input value="{{bl.v}}" onChange="{{bl.on}}" dir="{{czDir}}" placeholder="{{phBuilt}}" maxlength="120"></label>'
    '<button type="button" class="zcib" onClick="{{bl.up}}" disabled="{{bl.first}}" aria-label="Move up" title="Move up">' + UP + '</button>'
    '<button type="button" class="zcib del" onClick="{{bl.rm}}" aria-label="Remove" title="Remove">' + TRASH + '</button></div></sc-for>'
    + IFV % ('czCanBuilt', 'true') + '<button type="button" class="zcadd" onClick="{{addCzBuilt}}">' + PLUS + 'Add a line</button></sc-if>'
    '<div class="zcg4"><sc-for list="{{czFacts}}" as="fc" hint-placeholder-count="4"><label class="zfld"><small>{{fc.k}}</small><input value="{{fc.v}}" onChange="{{fc.on}}" dir="{{czDir}}" placeholder="{{fc.ph}}" maxlength="80"></label></sc-for></div>'
    '</div>'
    # results
    '<div class="zcsec"><b>Results <small>Up to four big figures · {{czLang}}</small></b>'
    '<sc-for list="{{czRes}}" as="rs" hint-placeholder-count="2"><div class="zcrow"><label class="zfld md"><small>{{rs.label}}</small><input value="{{rs.v}}" onChange="{{rs.onV}}" dir="{{czDir}}" placeholder="{{phRv}}" maxlength="24"></label>'
    '<label class="zfld"><small>What it measures</small><input value="{{rs.l}}" onChange="{{rs.onL}}" dir="{{czDir}}" placeholder="{{phRl}}" maxlength="120"></label>'
    '<button type="button" class="zcib del" onClick="{{rs.rm}}" aria-label="Remove" title="Remove">' + TRASH + '</button></div></sc-for>'
    + IFV % ('czCanRes', 'true') + '<button type="button" class="zcadd" onClick="{{addCzRes}}">' + PLUS + 'Add a figure</button></sc-if>'
    '</div>'
    # story
    '<div class="zcsec"><b>The story <small>{{czLang}}</small></b><div class="zcg2" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))">'
    '<sc-for list="{{czStory}}" as="sy" hint-placeholder-count="3"><div class="zcstory"><small>{{sy.k}}</small>'
    '<label class="zfld"><small>Heading</small><input value="{{sy.t}}" onChange="{{sy.onT}}" dir="{{czDir}}" placeholder="{{sy.ph}}" maxlength="160"></label>'
    '<label class="zfld"><small>Text</small><textarea rows="5" value="{{sy.p}}" onChange="{{sy.onP}}" dir="{{czDir}}" placeholder="{{sy.php}}" maxlength="1200"></textarea></label></div></sc-for>'
    '</div></div>'
    # weeks
    '<div class="zcsec"><b>Week by week <small>{{czLang}}</small></b>'
    '<div class="zcrow"><label class="zfld sm"><small>Weeks</small><input type="number" min="1" max="52" inputmode="numeric" value="{{czWeeks}}" onChange="{{onCzWeeks}}" placeholder="10"></label>'
    + IFV % ('czNoWeeks', 'true') + '<span class="zscn" style="color: #6B736E; padding-bottom: 12px">Write how many weeks the project took, then add its phases.</span></sc-if></div>'
    '<sc-for list="{{czPh}}" as="ph" hint-placeholder-count="2"><div class="zcph">'
    '<div class="zcrow"><label class="zfld"><small>{{ph.label}}</small><input value="{{ph.n}}" onChange="{{ph.onN}}" dir="{{czDir}}" placeholder="{{phPn}}" maxlength="60"></label>'
    '<label class="zfld sm"><small>From week</small><input type="number" min="1" max="{{czWkMax}}" inputmode="numeric" value="{{ph.a}}" onChange="{{ph.onA}}"></label>'
    '<label class="zfld sm"><small>To week</small><input type="number" min="{{ph.a}}" max="{{czWkMax}}" inputmode="numeric" value="{{ph.b}}" onChange="{{ph.onB}}"></label>'
    '<button type="button" class="zcib del" onClick="{{ph.rm}}" aria-label="Remove" title="Remove">' + TRASH + '</button></div>'
    '<div class="zcwk" aria-hidden="true"><i style="inset-inline-start: {{ph.bx}}; width: {{ph.bw}}"></i></div>'
    '<label class="zfld"><small>On the bar</small><input value="{{ph.d}}" onChange="{{ph.onD}}" dir="{{czDir}}" placeholder="{{phPd}}" maxlength="80"></label></div></sc-for>'
    + IFV % ('czCanPh', 'true') + '<button type="button" class="zcadd" onClick="{{addCzPh}}">' + PLUS + 'Add a phase</button></sc-if>'
    '<label class="zfld"><small>Built with <span style="font-weight: 500">(type a name, then Enter)</span></small><span class="zcchips"><sc-for list="{{czStack}}" as="sk" hint-placeholder-count="3"><span>{{sk.t}}<button type="button" onClick="{{sk.rm}}" aria-label="{{sk.label}}">' + X + '</button></span></sc-for>'
    + IFV % ('czCanStack', 'true') + '<input value="{{czStackQ}}" onChange="{{onCzStackQ}}" onKeyDown="{{czStackKey}}" placeholder="Next.js" maxlength="40" dir="ltr"></sc-if></span></label>'
    '</div>'
    # team
    '<div class="zcsec"><b>The team <small>The first person led the project</small></b>'
    '<sc-for list="{{czTeam}}" as="tm" hint-placeholder-count="2"><div class="zcrow" style="align-items: center"><button type="button" class="zcav" onClick="{{tm.avNext}}" aria-label="{{tm.avL}}" title="{{tm.avL}}">' + AVS + '</button>'
    '<label class="zfld"><small>{{tm.label}}</small><input value="{{tm.n}}" onChange="{{tm.onN}}" dir="auto" placeholder="Moussa K." maxlength="60"></label>'
    '<label class="zfld"><small>Role · {{czLang}}</small><input value="{{tm.r}}" onChange="{{tm.onR}}" dir="{{czDir}}" placeholder="{{phRole}}" maxlength="60"></label>'
    '<label class="zfld sm"><small>Weeks</small><input type="number" min="0" max="52" inputmode="numeric" value="{{tm.w}}" onChange="{{tm.onW}}"></label>'
    + IFV % ('tm.lead', 'true') + '<span class="zclead" style="align-self: flex-end; margin-bottom: 10px">{{tm.leadT}}</span></sc-if>'
    '<button type="button" class="zcib" style="align-self: flex-end" onClick="{{tm.up}}" disabled="{{tm.first}}" aria-label="Move up" title="Move up">' + UP + '</button>'
    '<button type="button" class="zcib del" style="align-self: flex-end" onClick="{{tm.rm}}" aria-label="Remove" title="Remove">' + TRASH + '</button></div></sc-for>'
    + IFV % ('czCanTeam', 'true') + '<button type="button" class="zcadd" onClick="{{addCzTeam}}">' + PLUS + 'Add a person</button></sc-if>'
    '</div>'
    # review
    '<div class="zcsec"><b>Client review</b>'
    '<label class="zfld"><small>Shown next to the team</small><select value="{{czRv}}" onChange="{{onCzRv}}"><sc-for list="{{czRvOpts}}" as="ro" hint-placeholder-count="2"><option value="{{ro.v}}">{{ro.t}}</option></sc-for></select></label>'
    '<span class="zscn" style="color: #6B736E">{{czRvNote}}</span></div>'
    # captions
    + IFV % ('czHasCaps', 'false') + '<div class="zcsec"><b>Screen captions <small>{{czLang}}</small></b><div class="zccap">'
    '<sc-for list="{{czCaps}}" as="cp" hint-placeholder-count="2"><div><i class="{{cp.ph}}"><img src="{{cp.src}}" alt="" loading="lazy"><em>{{cp.n}}</em></i><input class="zcapin" value="{{cp.v}}" onChange="{{cp.on}}" dir="{{czDir}}" placeholder="{{phCap}}" maxlength="60" aria-label="{{cp.label}}"></div></sc-for>'
    '</div></div></sc-if>'
    '<sc-if value="{{czErr}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>'
    '</section></sc-if>'
)

# after the live preview column, inside the showcases grid
rep('<span class="zscn">{{sc.note}}</span>\n</div>\n</div></sc-if>', '<span class="zscn">{{sc.note}}</span>\n</div>\n' + CASE + '\n</div></sc-if>')
rep('/* case study page */', '/* case study page */\n.zcapin{font:inherit;font-size:13.5px;padding:8px 10px;border-radius:10px;border:1px solid #E1E4DF;background:#FFFFFF;color:#0E1512;outline:none;min-width:0;transition:border-color .2s,box-shadow .2s}\n.zcapin:focus{border-color:#0D5C3F;box-shadow:0 0 0 3px rgba(13,92,63,.12)}')
