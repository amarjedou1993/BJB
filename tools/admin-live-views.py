# Run by tools/make-admin-live.py (exec, same globals: src, rep, cut, AV).
# Pipeline, showcases, reviews and site content on real data, plus their sheets.

# ---------------------------------------------------------------- styles for these views
rep('/* showcases */', '''.zcards{display:flex;flex-direction:column;gap:8px;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:2px;margin:-2px;scrollbar-width:thin}
.zcempty{padding:14px 10px;border-radius:14px;border:1.5px dashed #D3D5DE;font-size:12.5px;color:#6B736E;text-align:center}
button.zcadd{border:none;background:transparent;cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;transition:background .2s,color .2s}
button.zcadd:hover{background:rgba(255,255,255,.7);color:#29275F}
.zdacts{display:flex;gap:8px;flex-wrap:wrap}
.zdacts .btn{min-height:36px;padding:0 13px;font-size:13px;background:rgba(255,255,255,.1);color:#FFFFFF;border:1px solid rgba(255,255,255,.16)}
.zdacts .btn:hover{background:rgba(255,255,255,.18);color:#FFFFFF}
.zdeal .xerr{color:#FFB4AE}
.zpempty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:420px;padding:40px;border-radius:26px;background:#FFFFFF;text-align:center;box-shadow:0 0 0 1px rgba(14,21,18,.05)}
.zpempty b{font-size:22px}
.zpempty span{max-width:440px;font-size:14.5px;line-height:1.5;color:#5B635E}
.zpempty i{width:64px;height:64px;border-radius:20px;display:grid;place-items:center;background:#E9E9F3;color:#29275F}
.zscf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.zart{display:flex;gap:6px;flex-wrap:wrap}
.zscnote{font-size:12.5px;color:#6B736E}
.zscbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.zrempty{grid-column:1/-1;padding:36px;border-radius:24px;background:#FFFFFF;text-align:center;color:#5B635E;box-shadow:0 0 0 1px rgba(14,21,18,.05)}
.zrempty b{display:block;font-size:18px;color:#0E1512;margin-bottom:6px}
.zlimg{width:22px;height:22px;object-fit:contain}
.zlgseg{display:flex;gap:6px}
.zshp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.zshp button{height:56px;border-radius:14px;border:1px solid #E3E5E1;background:#FFFFFF;cursor:pointer;display:grid;place-items:center;color:#14132E}
.zshp button.on{border-color:#29275F;box-shadow:0 0 0 2px #29275F}
.xfld textarea{min-height:96px;border:1px solid #E3E5E1;border-radius:12px;padding:10px 12px;font:inherit;font-size:14.5px;resize:vertical;box-sizing:border-box;width:100%}
.xfld textarea:focus{outline:2px solid #29275F;outline-offset:1px}
.xfld small{font-weight:500;color:#6B736E}
.xok2{font-size:13px;font-weight:600;color:#0D7A50}
/* showcases */''')

# ---------------------------------------------------------------- pipeline
rep('<path d="{{ic.plus}}"></path></svg>Add lead</button></span></header>',
    '<path d="{{ic.plus}}"></path></svg>Add lead</button></span></header>\n<sc-if value="{{noDeals}}" hint-placeholder-val="{{ false }}"><div class="zpempty"><i><svg class="i" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.kanban}}"></path></svg></i><b>No leads yet</b><span>Briefs from the start form land here. Share the form link with a prospect, or add a lead you met in person.</span><span class="mrow" style="gap: 8px; justify-content: center; flex-wrap: wrap"><button class="btn bp" onClick="{{copyForm}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.link}}"></path></svg>{{copyLabel}}</button><button class="btn bo" onClick="{{openLead}}">Add lead</button></span></div></sc-if>\n<sc-if value="{{hasDeals}}" hint-placeholder-val="{{ true }}">')
rep('<button class="btn bp xbtn"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>Add lead</button>',
    '<button class="btn bp xbtn" onClick="{{openLead}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>Add lead</button>')
i = src.index('<button class="zdc {{col.c1.cls}}"')
j = src.index('<span class="zcadd">', i)
CARD = ('<div class="zcards"><sc-for list="{{col.cards}}" as="cd" hint-placeholder-count="2"><button class="zdc {{cd.cls}}" onClick="{{cd.pick}}" aria-pressed="{{cd.on}}" style="animation-delay: {{cd.d}}"><span class="mrow" style="gap: 8px"><i class="ztile" style="background: {{cd.tc}}">{{cd.ini}}</i><b>{{cd.client}}</b><em class="zfitp" style="background: {{cd.fb}}; color: {{cd.ff}}">{{cd.fit}}</em></span><span class="zdt">{{cd.t}}</span><span class="zdm"><b>{{cd.val}}</b><span class="mrow" style="gap: 6px"><small>{{cd.age}}</small>'
        + AV('cd.av', 22) + '</span></span></button></sc-for><sc-if value="{{col.none}}" hint-placeholder-val="{{ false }}"><span class="zcempty">{{col.noneT}}</span></sc-if></div>\n')
src = src[:i] + CARD + src[j:]
rep('<span class="zcadd"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>Add</span>',
    '<button class="zcadd" onClick="{{col.add}}" aria-label="{{col.addL}}"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>Add</button>')
rep('<aside class="zdeal {{dlAnim}}">', '<aside class="zdeal {{dlAnim}}" id="zdeal">')
rep('<span><b style="font-size: 16px">{{deal.client}}</b><small>{{deal.src}}</small></span>', '<span style="min-width: 0"><b style="font-size: 16px">{{deal.client}}</b><small>{{deal.src}}</small></span>')
rep('<div class="zdai"><span class="mrow" style="gap: 7px"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg><b>BJB AI</b></span><p>{{deal.ai}}</p></div>',
    '<div class="zdai"><span class="mrow" style="gap: 7px"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg><b>Next step</b></span><p>{{deal.ai}}</p></div>')
rep('<button class="btn bp" style="min-height: 44px; display: {{deal.advd}}" onClick="{{advance}}">{{deal.next}}<svg',
    '<button class="btn bp" style="min-height: 44px; display: {{deal.advd}}" onClick="{{advance}}" disabled="{{busyAd}}" aria-busy="{{busyAd}}">{{deal.next}}<svg')
rep('<div><b>Won.</b> The client space is ready to open.</div></div>\n</aside>\n</div>\n</div>',
    '<div><b>Won.</b> {{deal.wonT}}</div></div>\n'
    '<sc-if value="{{deal.canOpen}}" hint-placeholder-val="{{ false }}"><button class="btn bp" style="min-height: 44px" onClick="{{openSpace}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.users}}"></path></svg>Open the client space</button></sc-if>\n'
    '<div class="zdacts"><button class="btn" onClick="{{dealInbox}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.msg}}"></path></svg>Open the conversation</button><button class="btn" onClick="{{editDeal}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.pen}}"></path></svg>Edit</button><sc-if value="{{deal.canLose}}" hint-placeholder-val="{{ true }}"><button class="btn" onClick="{{loseDeal}}">{{deal.loseL}}</button></sc-if></div>\n'
    '<sc-if value="{{errAd}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '</aside>\n</div>\n</sc-if>\n</div>')

# ---------------------------------------------------------------- showcases
rep('<button class="btn bo xbtn"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.eye}}"></path></svg>View on the site</button><button class="btn bp xbtn"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New showcase</button>',
    '<a class="btn bo xbtn" href="{{workHref}}" target="_blank" rel="noopener"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.eye}}"></path></svg>View on the site</a><button class="btn bp xbtn" onClick="{{newSc}}" disabled="{{busyNs}}" aria-busy="{{busyNs}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New showcase</button>')
rep('<div class="zsc">\n<div class="zscl">', '<sc-if value="{{noSc}}" hint-placeholder-val="{{ false }}"><div class="zpempty"><i><svg class="i" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.image}}"></path></svg></i><b>No showcases yet</b><span>A showcase is a project card on the work page and the home page. Start one, write its title in one language, and publish it when it is ready.</span><button class="btn bp" onClick="{{newSc}}">New showcase</button></div></sc-if>\n<sc-if value="{{hasSc}}" hint-placeholder-val="{{ true }}"><div class="zsc">\n<div class="zscl">')
rep('<span class="mrow" style="justify-content: space-between"><b style="font-size: 17px">{{sc.client}}</b><button class="zsw" onClick="{{togglePub}}" role="switch" aria-checked="{{sc.pub}}">',
    '<span class="mrow" style="justify-content: space-between; gap: 12px"><b style="font-size: 17px; min-width: 0; overflow-wrap: anywhere">{{sc.client}}</b><button class="zsw" onClick="{{togglePub}}" role="switch" aria-checked="{{sc.pub}}" disabled="{{busyPb}}">')
rep('<label class="zfld"><small>Title</small>', '<label class="zfld"><small>Client</small><input value="{{sc.clientV}}" onChange="{{onClient}}" placeholder="Company name" maxlength="80"></label>\n<label class="zfld"><small>Title</small>')
rep('onChange="{{onTitle}}" dir="{{sc.dir}}" placeholder="{{sc.ph1}}">', 'onChange="{{onTitle}}" dir="{{sc.dir}}" placeholder="{{sc.ph1}}" maxlength="300">')
rep('onChange="{{onOut}}" dir="{{sc.dir}}" placeholder="{{sc.ph2}}"></textarea>', 'onChange="{{onOut}}" dir="{{sc.dir}}" placeholder="{{sc.ph2}}" maxlength="300"></textarea>')
rep('<span class="zfl2">Cover colour</span>', '<span class="zfl2">Drawing on the card</span>\n<div class="zart"><sc-for list="{{arts}}" as="ar" hint-placeholder-count="6"><button class="zcat {{ar.cls}}" onClick="{{ar.pick}}" aria-pressed="{{ar.on}}">{{ar.t}}</button></sc-for></div>\n<span class="zfl2">Cover colour</span>')
rep('<sc-for list="{{cats}}" as="ct" hint-placeholder-count="4"><button class="zcat {{ct.cls}}" onClick="{{ct.pick}}">', '<sc-for list="{{cats}}" as="ct" hint-placeholder-count="4"><button class="zcat {{ct.cls}}" onClick="{{ct.pick}}" aria-pressed="{{ct.on}}">')
rep('<div class="mrow" style="gap: 10px"><sc-for list="{{swatches}}" as="sw" hint-placeholder-count="5"><button class="zswt" style="background: {{sw.c}}; box-shadow: 0 0 0 3px #FFFFFF, 0 0 0 5px {{sw.ring}}" onClick="{{sw.pick}}" aria-label="{{sw.name}}">',
    '<div class="mrow" style="gap: 10px; flex-wrap: wrap"><sc-for list="{{swatches}}" as="sw" hint-placeholder-count="6"><button class="zswt" style="background: {{sw.c}}; box-shadow: 0 0 0 3px #FFFFFF, 0 0 0 5px {{sw.ring}}" onClick="{{sw.pick}}" aria-label="{{sw.name}}" aria-pressed="{{sw.on}}">')
rep('<button class="btn bo" style="min-height: 38px; font-size: 13.5px; align-self: flex-start"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>Translate the missing languages with BJB AI</button>\n</div>',
    '<div class="zscbar"><button class="btn bo" style="min-height: 38px; font-size: 13.5px" onClick="{{translate}}" disabled="{{busyTr}}" aria-busy="{{busyTr}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>Translate the missing languages with BJB AI</button><sc-if value="{{sc.canDel}}" hint-placeholder-val="{{ false }}"><button class="btn bo" style="min-height: 38px; font-size: 13.5px; color: #B4462F" onClick="{{delSc}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.trash}}"></path></svg>{{sc.delL}}</button></sc-if><span class="zscnote" role="status">{{sc.saveT}}</span></div>\n'
    '<sc-if value="{{errSc}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n</div>')
rep('<span class="zscn">{{sc.note}}</span>\n</div>\n</div>\n</div>', '<span class="zscn">{{sc.note}}</span>\n</div>\n</div></sc-if>\n</div>')

# ---------------------------------------------------------------- reviews
rep('<div class="seg xseg" style="width: 380px"><sc-for list="{{tFilters}}" as="tf" hint-placeholder-count="4"><button class="{{tf.cls}}" onClick="{{tf.pick}}">{{tf.label}}</button></sc-for></div><button class="btn bp xbtn">',
    '<div class="seg xseg" style="width: 380px; max-width: 100%"><sc-for list="{{tFilters}}" as="tf" hint-placeholder-count="4"><button class="{{tf.cls}}" onClick="{{tf.pick}}" aria-pressed="{{tf.on}}">{{tf.label}}</button></sc-for></div><button class="btn bp xbtn" onClick="{{openInvite}}">')
rep('<b class="d">4.9</b><span><span class="zrvs" style="font-size: 18px">★★★★★</span><small>Average from 31 clients · sample</small></span></span><span><small>Waiting for you</small><b class="d">{{pendingT}}</b></span><span><small>On the home page</small><b class="d">{{featN}}</b></span><span><small>Shown with a name</small><b class="d">92%</b></span></div>',
    '<b class="d">{{rvAvg}}</b><span><span class="zrvs" style="font-size: 18px" aria-label="{{rvAvgL}}">{{rvAvgS}}</span><small>{{rvAvgT}}</small></span></span><span><small>Waiting for you</small><b class="d">{{pendingT}}</b></span><span><small>On the home page</small><b class="d">{{featN}}</b></span><span><small>Shown with a name</small><b class="d">{{namedP}}</b></span></div>')
rep('<span class="zrvs" style="color: {{t.s5}}">★★★★★</span>', '<span class="zrvs" aria-label="{{t.starsL}}">{{t.stars}}</span>')
rep('<span class="zrcf"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.shield}}"></path></svg>Client chose: {{t.consent}}</span>',
    '<span class="zrcf"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.shield}}"></path></svg>{{t.consent}}</span>')
rep('<button class="btn bp" style="min-height: 34px; padding: 0 14px; font-size: 13px; display: {{t.apd}}" onClick="{{t.approve}}">', '<button class="btn bp" style="min-height: 34px; padding: 0 14px; font-size: 13px; display: {{t.apd}}" onClick="{{t.approve}}" disabled="{{t.busy}}">')
rep('<button class="btn bo" style="min-height: 34px; padding: 0 14px; font-size: 13px; display: {{t.hd}}" onClick="{{t.hide}}">Hide</button><button class="zsw" style="display: {{t.ftd}}" onClick="{{t.feature}}" role="switch" aria-checked="{{t.feat}}">',
    '<button class="btn bo" style="min-height: 34px; padding: 0 14px; font-size: 13px; display: {{t.hd}}" onClick="{{t.hide}}" disabled="{{t.busy}}">Hide</button><button class="zsw" style="display: {{t.ftd}}" onClick="{{t.feature}}" role="switch" aria-checked="{{t.feat}}" disabled="{{t.busy}}">')
rep('</div>\n</sc-for>\n</div>\n</div>\n</sc-if><sc-if value="{{v.site}}"',
    '<sc-if value="{{t.err}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n</div>\n</sc-for>\n<sc-if value="{{noT}}" hint-placeholder-val="{{ false }}"><div class="zrempty"><b>{{noTT}}</b>{{noTS}}</div></sc-if>\n</div>\n</div>\n</sc-if><sc-if value="{{v.site}}"')

# ---------------------------------------------------------------- site content
rep('<button class="btn bp xbtn" onClick="{{publishSite}}">', '<button class="btn bp xbtn" onClick="{{publishSite}}" disabled="{{siteOff}}" aria-busy="{{busyPs}}">')
rep('<small class="mut" style="display: block; font-size: 12.5px">{{logoCount}} of 8 shown · drag order with the arrows</small></span><button class="btn bo" style="min-height: 34px; padding: 0 12px; font-size: 13px">',
    '<small class="mut" style="display: block; font-size: 12.5px">{{logoCountT}}</small></span><button class="btn bo" style="min-height: 34px; padding: 0 12px; font-size: 13px" onClick="{{openLogo}}">')
rep('<span class="zlgo"><svg width="22" height="22" viewBox="0 0 40 40" aria-hidden="true"><path d="{{lg.path}}" fill="{{lg.fill}}" stroke="#0E1512" stroke-width="3" stroke-linejoin="round"></path></svg></span>',
    '<span class="zlgo"><sc-if value="{{lg.img}}" hint-placeholder-val="{{ false }}"><img class="zlimg" src="{{lg.img}}" alt=""></sc-if><sc-if value="{{lg.drawn}}" hint-placeholder-val="{{ true }}"><svg width="22" height="22" viewBox="0 0 40 40" aria-hidden="true"><path d="{{lg.path}}" fill="{{lg.fill}}" stroke="#0E1512" stroke-width="3" stroke-linejoin="round"></path></svg></sc-if></span>')
rep('<button class="xib" onClick="{{lg.up}}" aria-label="Move up">', '<button class="xib" onClick="{{lg.up}}" aria-label="Move up" disabled="{{lg.first}}">')
rep('<button class="xib" onClick="{{lg.down}}" aria-label="Move down">', '<button class="xib" onClick="{{lg.down}}" aria-label="Move down" disabled="{{lg.last}}">')
rep('<i style="background: {{lg.swbg}}"><u style="transform: translateX({{lg.swx}})"></u></i></button></div></sc-for>',
    '<i style="background: {{lg.swbg}}"><u style="transform: translateX({{lg.swx}})"></u></i></button><button class="xib" onClick="{{lg.del}}" aria-label="{{lg.delL}}" title="{{lg.delL}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.trash}}"></path></svg></button></div></sc-for>\n'
    '<sc-if value="{{noLogos}}" hint-placeholder-val="{{ false }}"><div class="zcempty" style="margin: 8px 18px">No logos yet. Add the companies you work with.</div></sc-if>\n<sc-if value="{{errLg}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert" style="padding: 8px 18px; display: block">{{errT}}</span></sc-if>')
rep('<b style="font-size: 16px">Home page figures</b>', '<span class="mrow" style="justify-content: space-between; gap: 10px; flex-wrap: wrap"><b style="font-size: 16px">Home page figures</b><div class="seg xseg" style="min-width: 0"><sc-for list="{{stLangs}}" as="sl2" hint-placeholder-count="3"><button class="{{sl2.cls}}" onClick="{{sl2.pick}}" aria-pressed="{{sl2.on}}">{{sl2.t}}</button></sc-for></div></span>')
rep('<input class="d" value="{{se.v}}" onChange="{{se.onV}}" aria-label="Figure {{se.n}}"><input value="{{se.l}}" onChange="{{se.onL}}" aria-label="Label {{se.n}}">',
    '<input class="d" value="{{se.v}}" onChange="{{se.onV}}" aria-label="{{se.vL}}" maxlength="12"><input value="{{se.l}}" onChange="{{se.onL}}" aria-label="{{se.lL}}" dir="{{stDir}}" placeholder="{{se.ph}}" maxlength="300">')
rep('<small class="mut" style="font-size: 12px">BJB AI translates the labels into French and Arabic when you publish. Sample figures until you replace them.</small>',
    '<small class="mut" style="font-size: 12px">{{stNote}}</small>\n<sc-if value="{{errSt}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>')
rep('<div class="zplg"><sc-for list="{{logosOn}}" as="lo" hint-placeholder-count="7"><span><svg width="20" height="20" viewBox="0 0 40 40" aria-hidden="true"><path d="{{lo.path}}" fill="{{lo.fillD}}" stroke="#DDE9E2" stroke-width="3" stroke-linejoin="round"></path></svg>{{lo.name}}</span></sc-for></div>',
    '<div class="zplg"><sc-for list="{{logosOn}}" as="lo" hint-placeholder-count="7"><span><sc-if value="{{lo.img}}" hint-placeholder-val="{{ false }}"><img class="zlimg" src="{{lo.img}}" alt="" style="width: 20px; height: 20px"></sc-if><sc-if value="{{lo.drawn}}" hint-placeholder-val="{{ true }}"><svg width="20" height="20" viewBox="0 0 40 40" aria-hidden="true"><path d="{{lo.path}}" fill="{{lo.fillD}}" stroke="#DDE9E2" stroke-width="3" stroke-linejoin="round"></path></svg></sc-if>{{lo.name}}</span></sc-for></div>')

# ---------------------------------------------------------------- sheets (lead, client space, review invite, logo)
SHEET = lambda key, label, body: (
    '<sc-if value="{{%s}}" hint-placeholder-val="{{ false }}"><div class="xsheetbg" onClick="{{sheetBg}}"><div class="xsheet" role="dialog" aria-modal="true" aria-label="%s">\n'
    '<span class="mrow" style="justify-content: space-between"><h2 class="d">{{%sH}}</h2><button class="xib" aria-label="Close" onClick="{{closeSheet}}"><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.x}}"></path></svg></button></span>\n'
    % (key, label, key) + body + '\n</div></div></sc-if>\n')
FOOT = lambda send, busy, label: ('<sc-if value="{{errSh}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '<div class="mrow" style="gap: 8px; justify-content: flex-end"><button class="btn bo" onClick="{{closeSheet}}">Cancel</button><button class="btn bp" onClick="{{%s}}" disabled="{{%s}}" aria-busy="{{%s}}">%s</button></div>' % (send, busy, busy, label))
LEAD = SHEET('leadOn', 'Lead', '<span class="mut" style="font-size: 14px; line-height: 1.5">{{ls.sub}}</span>\n'
    '<div class="xrow2"><label class="xfld">Contact name<input value="{{ls.name}}" onChange="{{ls.onName}}" placeholder="Salem B." maxlength="80" disabled="{{ls.edit}}"></label><label class="xfld">Business<input value="{{ls.business}}" onChange="{{ls.onBusiness}}" placeholder="Dunefield co-op" maxlength="120" disabled="{{ls.edit}}"></label></div>\n'
    '<sc-if value="{{ls.isNew}}" hint-placeholder-val="{{ true }}"><div class="xrow2"><label class="xfld">Phone or WhatsApp<input inputmode="tel" value="{{ls.phone}}" onChange="{{ls.onPhone}}" placeholder="+222 22 00 00 00" maxlength="16"></label><label class="xfld">Email <small>(optional)</small><input type="email" value="{{ls.email}}" onChange="{{ls.onEmail}}" placeholder="name@company.mr" maxlength="120"></label></div></sc-if>\n'
    '<label class="xfld">What they want to build<input value="{{ls.title}}" onChange="{{ls.onTitle}}" placeholder="Farm co-op marketplace app" maxlength="120"></label>\n'
    '<sc-if value="{{ls.isNew}}" hint-placeholder-val="{{ true }}"><label class="xfld">Notes<textarea value="{{ls.idea}}" onChange="{{ls.onIdea}}" placeholder="What they told you, in a few lines." maxlength="2000"></textarea></label></sc-if>\n'
    '<div class="xrow2"><label class="xfld">Value (MRU)<input inputmode="numeric" value="{{ls.value}}" onChange="{{ls.onValue}}" placeholder="600000" maxlength="13"></label>'
    '<sc-if value="{{ls.isNew}}" hint-placeholder-val="{{ true }}"><label class="xfld">Came from<select value="{{ls.source}}" onChange="{{ls.onSource}}"><sc-for list="{{ls.sources}}" as="so" hint-placeholder-count="5"><option value="{{so.k}}">{{so.t}}</option></sc-for></select></label></sc-if></div>\n'
    '<sc-if value="{{ls.isNew}}" hint-placeholder-val="{{ true }}"><div class="xrow2"><label class="xfld">Stage<select value="{{ls.status}}" onChange="{{ls.onStatus}}"><sc-for list="{{ls.stages}}" as="sg" hint-placeholder-count="4"><option value="{{sg.k}}" data-dot="{{sg.dot}}">{{sg.t}}</option></sc-for></select></label><label class="xfld">Write to them in<select value="{{ls.replyIn}}" onChange="{{ls.onReplyIn}}"><option value="fr">Français</option><option value="ar">العربية</option><option value="en">English</option></select></label></div></sc-if>\n'
    + FOOT('ls.send', 'busySh', '{{ls.btn}}'))
SPACE = SHEET('spaceOn', 'Open the client space', '<span class="mut" style="font-size: 14px; line-height: 1.5">The client gets an email with a sign-in link. Their project, a welcome message and your team are ready when they arrive.</span>\n'
    '<div class="xrow2"><label class="xfld">Name<input value="{{cs.name}}" onChange="{{cs.onName}}" maxlength="80"></label><label class="xfld">Email<input type="email" value="{{cs.email}}" onChange="{{cs.onEmail}}" placeholder="name@company.mr" maxlength="120"></label></div>\n'
    '<div class="xrow2"><label class="xfld">Company<input value="{{cs.company}}" onChange="{{cs.onCompany}}" maxlength="120"></label><label class="xfld">Language of the email<select value="{{cs.locale}}" onChange="{{cs.onLocale}}"><option value="fr">Français</option><option value="ar">العربية</option><option value="en">English</option></select></label></div>\n'
    '<label class="xfld">Project<input value="{{cs.project}}" onChange="{{cs.onProject}}" maxlength="120"></label>\n'
    + FOOT('cs.send', 'busySh', 'Open and send the link'))
INVITE = SHEET('inviteOn', 'Invite a review', '<span class="mut" style="font-size: 14px; line-height: 1.5">The client sees it in their inbox with a button to post a review. They choose if their name can be shown.</span>\n'
    '<label class="xfld">Project<select value="{{iv.project}}" onChange="{{iv.onProject}}"><sc-for list="{{iv.projects}}" as="ip" hint-placeholder-count="2"><option value="{{ip.id}}">{{ip.t}}</option></sc-for></select></label>\n'
    '<label class="xfld">Message<textarea value="{{iv.body}}" onChange="{{iv.onBody}}" maxlength="2000"></textarea></label>\n'
    + FOOT('iv.send', 'busySh', 'Send the invitation'))
LOGO = SHEET('logoOn', 'Add logo', '<span class="mut" style="font-size: 14px; line-height: 1.5">Upload their logo (SVG, PNG or WebP, up to 1 MB), or pick a simple mark. It shows on the site after you publish.</span>\n'
    '<label class="xfld">Company name<input value="{{lgs.name}}" onChange="{{lgs.onName}}" placeholder="Harbor Nine" maxlength="60"></label>\n'
    '<label class="xfld">Logo file <small>(optional)</small><input type="file" accept="image/svg+xml,image/png,image/webp" onChange="{{lgs.onFile}}"></label>\n'
    '<sc-if value="{{lgs.noFile}}" hint-placeholder-val="{{ true }}"><span class="xfld">Or a mark<div class="zshp"><sc-for list="{{lgs.shapes}}" as="sh" hint-placeholder-count="8"><button class="{{sh.cls}}" onClick="{{sh.pick}}" aria-label="{{sh.t}}" aria-pressed="{{sh.on}}"><svg width="26" height="26" viewBox="0 0 40 40" aria-hidden="true"><path d="{{sh.path}}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path></svg></button></sc-for></div></span></sc-if>\n'
    '<sc-if value="{{lgs.hasFile}}" hint-placeholder-val="{{ false }}"><span class="xok2">{{lgs.fileT}}</span></sc-if>\n'
    + FOOT('lgs.send', 'busySh', 'Add logo'))
rep('<sc-if value="{{sheetOn}}" hint-placeholder-val="{{ false }}"><div class="xsheetbg"', LEAD + SPACE + INVITE + LOGO + '<sc-if value="{{sheetOn}}" hint-placeholder-val="{{ false }}"><div class="xsheetbg"')

# ---------------------------------------------------------------- receipt: amount check and mismatch (AdminStates board)
rep('<small class="mut" style="font-size: 12px">Check the receipt against these, then confirm the payment.</small>\n<sc-if value="{{rcOpen}}" hint-placeholder-val="{{ true }}">',
    '<small class="mut" style="font-size: 12px">Check the receipt against these, then confirm the payment.</small>\n'
    '<sc-if value="{{rcOpen}}" hint-placeholder-val="{{ true }}"><label class="xfld zamt">Amount on the receipt (MRU)<input inputmode="numeric" value="{{rcAmt}}" onChange="{{onRcAmt}}" placeholder="{{rc.amtPh}}" maxlength="13" aria-describedby="zamth"><small id="zamth">{{rc.amtH}}</small></label></sc-if>\n'
    '<sc-if value="{{partDone}}" hint-placeholder-val="{{ false }}"><div class="xok" style="padding: 12px 14px" role="status"><span><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.check}}"></path></svg></span><div>{{partT}}</div></div></sc-if>'
    '<sc-if value="{{rcMis}}" hint-placeholder-val="{{ false }}"><div class="zmis" role="alert"><span class="mrow" style="gap: 10px; align-items: flex-start"><i><svg class="i" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.alert}}"></path></svg></i><span><b>{{rcMisT}}</b><small>{{rcMisS}}</small></span></span>'
    '<div class="mrow" style="gap: 8px; flex-wrap: wrap"><sc-if value="{{rcPartOk}}" hint-placeholder-val="{{ true }}"><button class="btn bp" onClick="{{partPay}}" disabled="{{busyPp}}" aria-busy="{{busyPp}}">Record as part payment</button></sc-if><button class="btn bo" onClick="{{toggleRej}}" aria-expanded="{{rejOpen}}">Reject with a note</button><button class="btn bo" onClick="{{toggleAsk}}" aria-expanded="{{askOpen}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.msg}}"></path></svg>Ask the client</button></div>'
    '<sc-if value="{{askOpen}}" hint-placeholder-val="{{ false }}"><textarea class="xnote" value="{{askNote}}" onChange="{{onAskNote}}" aria-label="Question for the client" maxlength="2000"></textarea><div class="mrow" style="gap: 8px"><button class="btn bp" onClick="{{askSend}}" disabled="{{busyAk}}" aria-busy="{{busyAk}}">Send the question</button></div></sc-if>'
    '<sc-if value="{{asked}}" hint-placeholder-val="{{ false }}"><span class="xok2" role="status">Question sent. It shows in their inbox, and they get an email.</span></sc-if>'
    '<sc-if value="{{errPp}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if></div></sc-if>\n'
    '<sc-if value="{{rcOpen}}" hint-placeholder-val="{{ true }}">')
rep('onClick="{{confirm}}" disabled="{{busyCf}}" aria-busy="{{busyCf}}">', 'onClick="{{confirm}}" disabled="{{cfOff}}" aria-busy="{{busyCf}}">')
rep('/* showcases */', '''.zamt{max-width:320px}
.zmis{display:flex;flex-direction:column;gap:12px;padding:14px 16px;border-radius:16px;background:#FFF6E6;box-shadow:inset 0 0 0 1px rgba(224,165,38,.45)}
.zmis i{width:32px;height:32px;border-radius:10px;background:rgba(224,165,38,.18);color:#8A5E00;display:grid;place-items:center;flex:none}
.zmis b{display:block;font-size:14.5px;color:#14132E}
.zmis small{display:block;font-size:13px;color:#5B635E;margin-top:2px;line-height:1.45}
.zmis .btn{min-height:38px;padding:0 14px;font-size:13.5px}
/* showcases */''')

# ---------------------------------------------------------------- sheets: rounded frame, inner scroll, fixed head and foot
# The sheet itself is the rounded frame and never scrolls (a scrollbar on it squares the corners);
# the body scrolls inside it, with the title row and the buttons row held in place.
import re as _re
_n = 0
for _m in list(_re.finditer(r'<div class="xsheet" role="dialog" aria-modal="true" aria-label="[^"]*">', src))[::-1]:
    _close = src.index('\n</div></div></sc-if>', _m.end())
    src = src[:_m.end()] + '<div class="xshs">' + src[_m.end():_close] + '\n</div>' + src[_close:]
    _n += 1
assert _n == 5, _n
rep('.xsheet h2{margin:0;font-size:24px}\n', '.xsheet h2{margin:0;font-size:24px}\n'
    '.xsheet{overflow:hidden;padding:0;gap:0}\n'
    '.xshs{display:flex;flex-direction:column;gap:14px;min-height:0;flex:1 1 auto;overflow-y:auto;overscroll-behavior:contain;padding:0 22px 0 28px;margin:14px 6px 14px 0;scrollbar-width:thin;scrollbar-color:rgba(41,39,95,.24) transparent}\n.xshs>*{flex-shrink:0}\n'
    '.xshs>.mrow:first-child{position:sticky;top:0;z-index:2;background:#FFFFFF;margin:0 -22px 0 -28px;padding:10px 22px 4px 28px}\n'
    '.xshs>.mrow:last-child{position:sticky;bottom:0;z-index:2;background:#FFFFFF;margin:4px -22px 0 -28px;padding:14px 22px 10px 28px;box-shadow:0 -1px 0 #EEEEF3}\n'
    '.xshs:dir(rtl){padding:0 28px 0 22px;margin:14px 0 14px 6px}\n.xshs:dir(rtl)>.mrow:first-child{margin:0 -28px 0 -22px;padding:10px 28px 4px 22px}\n.xshs:dir(rtl)>.mrow:last-child{margin:4px -28px 0 -22px;padding:14px 28px 10px 22px}\n'
    '.xfld input,.xfld select,.xfld textarea{font-weight:500}\n'
    '.zrbig small{display:block;margin-top:4px}\n.zlr .xib:disabled{opacity:.28;cursor:default;pointer-events:none}\n'
    '.xfld input[inputmode=tel]:dir(rtl),.xfld input[inputmode=numeric]:dir(rtl),.xfld input[type=email]:dir(rtl){direction:ltr;text-align:right}\n'
    '.xfld>span.xlab{display:flex;align-items:baseline;gap:6px}\n'
    '.xfld select{appearance:none;-webkit-appearance:none;padding-inline-end:38px;cursor:pointer;background:#FFFFFF url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'14\' height=\'14\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%235B5A78\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E") no-repeat right 14px center}\n'
    '.xfld select:dir(rtl){background-position:left 14px center}\n'
    '.xfld input[type=file]{padding:5px 6px;line-height:32px;color:#5B635E;cursor:pointer}\n'
    '.xfld input[type=file]::file-selector-button{border:none;border-radius:9px;background:#EEEEF6;color:#29275F;font:inherit;font-weight:600;font-size:13.5px;padding:0 14px;height:32px;margin-inline-end:12px;cursor:pointer}\n'
    '.xfld input[type=file]::file-selector-button:hover{background:#E3E3F0}\n'
    '.xpage,.xlist,.xrs,.zscl,.zboard,.zcol{scrollbar-width:thin;scrollbar-color:rgba(41,39,95,.22) transparent}\n')
# Labels with an "(optional)" note keep it on the label's line.
for _t in ('Email <small>(optional)</small>', 'Logo file <small>(optional)</small>'):
    _c = src.count('<label class="xfld">' + _t)
    assert _c == 1, (_t, _c)
    src = src.replace('<label class="xfld">' + _t, '<label class="xfld"><span class="xlab">' + _t + '</span>')

# ---------------------------------------------------------------- pipeline: summary strip, roomy cards, lead details in a side panel
rep('<span class="zsum"><small>Open value</small><b class="d">{{pipeSum}}</b></span>', '')
rep('<sc-if value="{{hasDeals}}" hint-placeholder-val="{{ true }}">\n<div class="zpipe">',
    '<sc-if value="{{hasDeals}}" hint-placeholder-val="{{ true }}">\n'
    '<div class="zkpis"><sc-for list="{{pkpis}}" as="kp" hint-placeholder-count="4"><span class="zkpi {{kp.cls}}"><small>{{kp.l}}</small><b class="d">{{kp.v}}</b><em>{{kp.s}}</em></span></sc-for></div>\n'
    '<div class="zpipe">')
_a = src.index('<button class="zdc {{cd.cls}}"')
_b = src.index('</button></sc-for>', _a)
src = src[:_a] + ('<button class="zdc {{cd.cls}}" onClick="{{cd.pick}}" aria-pressed="{{cd.on}}" style="animation-delay: {{cd.d}}">'
    '<span class="zdh"><i class="ztile" style="background: {{cd.tc}}">{{cd.ini}}</i><span class="zdn"><b>{{cd.client}}</b><small title="{{cd.whoT}}">{{cd.who}}</small></span>'
    '<em class="zfitp" style="background: {{cd.fb}}; color: {{cd.ff}}" title="{{cd.fitL}}">{{cd.fit}}</em></span>'
    '<span class="zdt">{{cd.t}}</span>'
    '<span class="zdm"><b>{{cd.val}}</b><span class="zage" style="color: {{cd.ac}}" title="{{cd.ageL}}"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.clock}}"></path></svg>{{cd.age}}</span></span>'
    '<i class="zdbar" aria-hidden="true" style="display: {{cd.bar}}"><u style="width: {{cd.prog}}; background: {{cd.ac}}"></u></i>') + src[_b:]
rep('<aside class="zdeal {{dlAnim}}" id="zdeal">\n',
    '<sc-if value="{{dealOpen}}" hint-placeholder-val="{{ false }}"><div class="zdbg" onClick="{{closeDeal}}"></div>'
    '<aside class="zdeal {{dlAnim}}" id="zdeal" role="dialog" aria-label="{{deal.client}}"><div class="zdin">\n')
rep('<em class="xpill" style="background: rgba(255,255,255,.1); color: #F2C45A">{{deal.stage}}</em></span>',
    '<span class="mrow" style="gap: 8px; flex: none"><em class="xpill" style="background: rgba(255,255,255,.1); color: #F2C45A">{{deal.stage}}</em>'
    '<button class="zdx" onClick="{{closeDeal}}" aria-label="Close"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.x}}"></path></svg></button></span></span>')
rep('</aside>\n</div>\n</sc-if>', '</div></aside></sc-if>\n</div>\n</sc-if>')
rep('<b>{{deal.fit}} / 100</b>', '<b><bdi dir="ltr">{{deal.fit}} / 100</bdi></b>')
exec(open("tools/admin-live-stories.py", encoding="utf-8").read())
exec(open("tools/admin-live-sent.py", encoding="utf-8").read())
exec(open("tools/admin-live-careers.py", encoding="utf-8").read())
exec(open("tools/admin-live-shots.py", encoding="utf-8").read())
exec(open("tools/admin-live-case.py", encoding="utf-8").read())
exec(open("tools/admin-live-search.py", encoding="utf-8").read())
exec(open("tools/admin-live-polish.py", encoding="utf-8").read())
