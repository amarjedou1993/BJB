# Run by tools/admin-live-views.py (exec, same globals: src, rep, AV).
# The Stories view: client stories for the home page, edited in three languages, with a live preview.

rep('/* showcases */', '''.zsyl{display:flex;flex-direction:column;gap:6px}
.zsyi{display:flex;align-items:center;gap:12px;padding:8px;border-radius:16px;border:none;background:transparent;text-align:start;cursor:pointer;color:#0E1512;transition:background .2s;font:inherit}
.zsyi:hover{background:rgba(14,21,18,.04)}
.zsyi.on{background:#FFFFFF;box-shadow:0 0 0 1px rgba(14,21,18,.06),0 12px 24px -18px rgba(14,21,18,.5)}
.zsyi>i{width:44px;height:44px;border-radius:14px;overflow:hidden;flex:none;display:grid;place-items:end center}
.zsyi>span{flex:1;min-width:0}
.zsyi b{display:block;font-size:14px;overflow-wrap:break-word}.zsyi small{display:block;font-size:12px}
.zsyhd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.zsyhd>span:first-child{min-width:0}
.zsyhd b{display:block;font-size:17px;overflow-wrap:break-word}
.zsyhd small{display:block;font-size:12.5px;color:#6B736E;margin-top:2px}
.zsyhd .zsw{flex:none}
.zsymv{display:flex;gap:4px;flex:none}
.zsymv .xib:disabled{opacity:.28;cursor:default;pointer-events:none}
.zscf3{display:grid;grid-template-columns:minmax(0,120px) minmax(0,1fr);gap:10px}
.zsyic{display:flex;gap:6px;flex-wrap:wrap}
.zsyic button{width:38px;height:38px;border-radius:12px;border:1px solid #DFE2DC;background:#FFFFFF;color:#29275F;display:grid;place-items:center;cursor:pointer;transition:all .2s}
.zsyic button.on{background:#29275F;border-color:#29275F;color:#FFFFFF}
.zsyav{display:flex;gap:8px;flex-wrap:wrap}
.zsyav button{width:44px;height:44px;border-radius:50%;border:none;padding:0;overflow:hidden;cursor:pointer;box-shadow:0 0 0 2px #FFFFFF,0 0 0 4px transparent;transition:box-shadow .2s,transform .2s}
.zsyav button:hover{transform:scale(1.06)}
.zsyav button.on{box-shadow:0 0 0 2px #FFFFFF,0 0 0 4px #29275F}
.zsyvid{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:14px;background:#F6F6F9;box-shadow:inset 0 0 0 1px #EBEBF2}
.zsyvid>i{width:36px;height:36px;border-radius:11px;background:#29275F;color:#FFFFFF;display:grid;place-items:center;flex:none}
.zsyvid>span{flex:1 1 160px;min-width:0}
.zsyvid b{display:block;font-size:13.5px;overflow-wrap:anywhere}.zsyvid small{display:block;font-size:12px;color:#6B736E}
.zsyup{position:relative;overflow:hidden}
.zsyup input{position:absolute;inset:0;opacity:0;cursor:pointer}
.zsyp{position:relative;height:250px;border-radius:20px;overflow:hidden;transition:background .5s}
.zsyp>svg.av{position:absolute;left:50%;bottom:-8px;width:200px;height:200px;margin-left:-100px}
.zsyco{position:absolute;inset-inline-start:12px;top:12px;display:inline-flex;align-items:center;gap:7px;max-width:calc(100% - 24px);padding:6px 10px;border-radius:99px;background:rgba(255,255,255,.92);font-size:12px;font-weight:700;color:#14132E;box-sizing:border-box}
.zsyco i{width:8px;height:8px;border-radius:50%;flex:none}
.zsyco span{min-width:0;overflow-wrap:anywhere}
.zsyst{position:absolute;inset-inline-end:12px;top:52px;display:flex;align-items:center;gap:9px;max-width:calc(100% - 24px);padding:9px 11px;border-radius:14px;background:rgba(255,255,255,.95);box-shadow:0 14px 28px -14px rgba(0,0,0,.45);box-sizing:border-box}
.zsyst>i{width:28px;height:28px;border-radius:9px;color:#FFFFFF;display:grid;place-items:center;flex:none}
.zsyst small{display:block;font-size:11px;color:#5B635E}.zsyst b{display:block;font-size:16px;color:#14132E}
.zsyst>span{min-width:0;overflow-wrap:anywhere}
.zsypl{position:absolute;left:50%;top:44%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:#FFFFFF;display:grid;place-items:center;box-shadow:0 14px 28px -12px rgba(0,0,0,.5)}
.zsyb{display:flex;flex-direction:column;gap:12px;padding:16px 4px 4px}
.zsyq{margin:0;font-size:16px;line-height:1.4;color:#FFFFFF;overflow-wrap:break-word}
.zsyq.ph{color:#8C8BA8}
.zsywho{display:flex;align-items:center;gap:10px;color:#FFFFFF}
.zsywho>svg{flex:none;border-radius:50%}
.zsywho b{display:block;font-size:13.5px}.zsywho small{display:block;font-size:12px;color:#A9A8C2}
.zsym{display:grid;gap:8px}
.zsym>span{padding:10px 10px 11px;border-radius:12px;background:rgba(255,255,255,.07);min-width:0}
.zsym b{display:block;font-size:15px;color:#FFFFFF;overflow-wrap:anywhere}.zsym small{display:block;font-size:11px;line-height:1.35;color:#A9A8C2;overflow-wrap:break-word}
/* showcases */''')

AVB = lambda v, size: ('<svg class="av" width="%d" height="%d" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="{{%s.bg}}"></rect>'
    '<path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{%s.shirt}}"></path><rect x="17" y="22" width="6" height="7" fill="{{%s.skin}}"></rect>'
    '<circle cx="20" cy="17.5" r="7" fill="{{%s.skin}}"></circle><path d="{{%s.hair}}" fill="{{%s.hc}}"></path></svg>') % (size, size, v, v, v, v, v, v)
AVN = lambda v, size: ('<svg class="av" width="%d" height="%d" viewBox="0 0 40 40" aria-hidden="true">'
    '<path d="M6 41c1.2-8 6.8-12.5 14-12.5S32.8 33 34 41z" fill="{{%s.shirt}}"></path><rect x="17" y="22" width="6" height="7" fill="{{%s.skin}}"></rect>'
    '<circle cx="20" cy="17.5" r="7" fill="{{%s.skin}}"></circle><path d="{{%s.hair}}" fill="{{%s.hc}}"></path></svg>') % (size, size, v, v, v, v, v)

STORIES_VIEW = (
    '</sc-if><sc-if value="{{v.stories}}" hint-placeholder-val="{{ false }}">\n'
    '<div class="xpage fade">\n'
    '<header class="xhd"><span><small>Client stories on the home page</small><h1 class="d">Stories</h1></span><span class="mrow" style="gap: 8px">'
    '<a class="btn bo xbtn" href="{{homeHref}}" target="_blank" rel="noopener"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.eye}}"></path></svg>View on the site</a>'
    '<button class="btn bp xbtn" onClick="{{newSy}}" disabled="{{busyNy}}" aria-busy="{{busyNy}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.plus}}"></path></svg>New story</button></span></header>\n'
    '<sc-if value="{{noSy}}" hint-placeholder-val="{{ false }}"><div class="zpempty"><i><svg class="i" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.quote}}"></path></svg></i><b>No stories yet</b>'
    '<span>A story is a client telling, in their own words, what changed for them. It shows on the home page with a figure, three results and an optional video.</span>'
    '<button class="btn bp" onClick="{{newSy}}">New story</button></div></sc-if>\n'
    '<sc-if value="{{hasSy}}" hint-placeholder-val="{{ true }}"><div class="zsc">\n'
    '<div class="zsyl zscl"><sc-for list="{{syList}}" as="yl" hint-placeholder-count="4"><button class="zsyi {{yl.cls}}" onClick="{{yl.pick}}" aria-pressed="{{yl.on}}"><i style="background: {{yl.bg}}">' + AVN('yl.av', 40) + '</i>'
    '<span><b><bdi>{{yl.name}}</bdi></b><small style="color: {{yl.sf}}">{{yl.status}}</small></span></button></sc-for></div>\n'
    '<div class="xbox zsce">\n'
    '<div class="zsyhd"><span><b><bdi>{{sy.title}}</bdi></b><small>{{sy.slot}}</small></span><span class="mrow" style="gap: 10px; flex: none">'
    '<span class="zsymv"><button class="xib" onClick="{{syUp}}" aria-label="Move up" title="Move up" disabled="{{sy.first}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.up}}"></path></svg></button>'
    '<button class="xib" onClick="{{syDown}}" aria-label="Move down" title="Move down" disabled="{{sy.last}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.down}}"></path></svg></button></span>'
    '<button class="zsw" onClick="{{syPub}}" role="switch" aria-checked="{{sy.pub}}" disabled="{{busySyPb}}"><i style="background: {{sy.swbg}}"><u style="transform: translateX({{sy.swx}})"></u></i><span>{{sy.pubLabel}}</span></button></span></div>\n'
    '<div class="seg xseg"><sc-for list="{{syLangs}}" as="yt" hint-placeholder-count="3"><button class="{{yt.cls}}" onClick="{{yt.pick}}" aria-pressed="{{yt.on}}"><i class="zdot" style="background: {{yt.dot}}"></i>{{yt.label}}</button></sc-for></div>\n'
    '<div class="zscf"><label class="zfld"><small>Name</small><input value="{{sy.name}}" onChange="{{syOn.name}}" dir="auto" placeholder="Aminata S." maxlength="60"></label>'
    '<label class="zfld"><small>Company</small><input value="{{sy.company}}" onChange="{{syOn.company}}" dir="auto" placeholder="Fleetline" maxlength="60"></label></div>\n'
    '<label class="zfld"><small>Job title and company · {{sy.langName}}</small><input value="{{sy.role}}" onChange="{{syOn.role}}" dir="{{sy.dir}}" placeholder="{{sy.ph.role}}" maxlength="80"></label>\n'
    '<label class="zfld"><small>What they say · {{sy.langName}}</small><textarea rows="4" value="{{sy.quote}}" onChange="{{syOn.quote}}" dir="{{sy.dir}}" placeholder="{{sy.ph.quote}}" maxlength="600"></textarea></label>\n'
    '<span class="zfl2">Headline figure</span>\n'
    '<div class="zscf3"><label class="zfld"><small>Figure</small><input value="{{sy.statV}}" onChange="{{syOn.statV}}" dir="auto" placeholder="-31%" maxlength="24"></label>'
    '<label class="zfld"><small>What it counts</small><input value="{{sy.statL}}" onChange="{{syOn.statL}}" dir="{{sy.dir}}" placeholder="{{sy.ph.stat}}" maxlength="80"></label></div>\n'
    '<div class="zsyic" role="group" aria-label="Icon"><sc-for list="{{syIcons}}" as="yi" hint-placeholder-count="8"><button class="{{yi.cls}}" onClick="{{yi.pick}}" aria-pressed="{{yi.on}}" aria-label="{{yi.t}}" title="{{yi.t}}"><svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="{{yi.path}}"></path></svg></button></sc-for></div>\n'
    '<span class="zfl2">Results <small style="font-weight: 500">(up to three, empty ones are left out)</small></span>\n'
    '<sc-for list="{{syMets}}" as="ym" hint-placeholder-count="3"><div class="zscf3"><label class="zfld"><small>{{ym.vL}}</small><input value="{{ym.v}}" onChange="{{ym.onV}}" dir="auto" placeholder="{{ym.phV}}" maxlength="24"></label>'
    '<label class="zfld"><small>{{ym.lL}}</small><input value="{{ym.l}}" onChange="{{ym.onL}}" dir="{{sy.dir}}" placeholder="{{ym.phL}}" maxlength="80"></label></div></sc-for>\n'
    '<span class="zfl2">Portrait</span>\n'
    '<div class="zsyav" role="group" aria-label="Portrait"><sc-for list="{{syAvs}}" as="ya" hint-placeholder-count="8"><button class="{{ya.cls}}" onClick="{{ya.pick}}" aria-pressed="{{ya.on}}" aria-label="{{ya.t}}">' + AVB('ya.av', 44) + '</button></sc-for></div>\n'
    '<span class="zfl2">Poster colour</span>\n'
    '<div class="mrow" style="gap: 10px; flex-wrap: wrap"><sc-for list="{{sySw}}" as="ys" hint-placeholder-count="6"><button class="zswt" style="background: {{ys.c}}; box-shadow: 0 0 0 3px #FFFFFF, 0 0 0 5px {{ys.ring}}" onClick="{{ys.pick}}" aria-label="{{ys.name}}" aria-pressed="{{ys.on}}"></button></sc-for></div>\n'
    '<span class="zfl2">Video <small style="font-weight: 500">(optional)</small></span>\n'
    '<div class="zsyvid"><i><svg class="i" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.video}}"></path></svg></i><span><b>{{sy.vidT}}</b><small>{{sy.vidS}}</small></span>'
    '<span class="mrow" style="gap: 8px; flex-wrap: wrap"><label class="btn bo zsyup" style="min-height: 36px; padding: 0 13px; font-size: 13px" aria-busy="{{sy.upBusy}}">{{sy.upL}}<input type="file" accept="video/mp4,video/webm" onChange="{{syFile}}" aria-label="{{sy.upL}}" disabled="{{sy.upBusy}}"></label>'
    '<sc-if value="{{sy.hasVid}}" hint-placeholder-val="{{ false }}"><button class="btn bo" style="min-height: 36px; padding: 0 13px; font-size: 13px; color: #B4462F" onClick="{{syRmVid}}">{{sy.rmL}}</button></sc-if></span></div>\n'
    '<span class="zfl2">Translations</span>\n'
    '<div class="ztr"><sc-for list="{{syTrans}}" as="yr" hint-placeholder-count="3"><span><small>{{yr.n}}</small><span class="zprog"><i style="width: {{yr.w}}; background: {{yr.c}}"></i></span></span></sc-for></div>\n'
    '<div class="zscbar"><button class="btn bo" style="min-height: 38px; font-size: 13.5px" onClick="{{syTranslate}}" disabled="{{busySyTr}}" aria-busy="{{busySyTr}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>Translate the missing languages with BJB AI</button>'
    '<sc-if value="{{sy.canDel}}" hint-placeholder-val="{{ false }}"><button class="btn bo" style="min-height: 38px; font-size: 13.5px; color: #B4462F" onClick="{{syDel}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.trash}}"></path></svg>{{sy.delL}}</button></sc-if>'
    '<span class="zscnote" role="status">{{sy.saveT}}</span></div>\n'
    '<sc-if value="{{errSy}}" hint-placeholder-val="{{ false }}"><span class="xerr" role="alert">{{errT}}</span></sc-if>\n'
    '</div>\n'
    '<div class="zscp">\n'
    '<span class="zfl2" style="color: #A9A8C2">Live preview · {{sy.langName}}</span>\n'
    '<div dir="{{sy.dir}}" class="{{syAnim}}" style="display: flex; flex-direction: column">\n'
    '<div class="zsyp" style="background: {{sy.bg}}">' + AVN('sy.av', 200) +
    '<span class="zsyco"><i style="background: {{sy.dot}}"></i><span><bdi>{{sy.coShow}}</bdi></span></span>'
    '<sc-if value="{{sy.hasStat}}" hint-placeholder-val="{{ true }}"><span class="zsyst"><i style="background: {{sy.dot}}"><svg class="i" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="{{sy.icon}}"></path></svg></i><span><small>{{sy.statLShow}}</small><b class="d"><bdi>{{sy.statVShow}}</bdi></b></span></span></sc-if>'
    '<sc-if value="{{sy.hasVid}}" hint-placeholder-val="{{ false }}"><span class="zsypl" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#14132E"></path></svg></span></sc-if></div>\n'
    '<div class="zsyb"><p class="d zsyq {{sy.qCls}}">{{sy.quoteShow}}</p>'
    '<span class="zsywho">' + AVB('sy.av', 36) + '<span><b><bdi>{{sy.nameShow}}</bdi></b><small>{{sy.roleShow}}</small></span></span>'
    '<sc-if value="{{sy.hasMets}}" hint-placeholder-val="{{ true }}"><div class="zsym" style="grid-template-columns: {{sy.metCols}}"><sc-for list="{{sy.metsShow}}" as="yp" hint-placeholder-count="3"><span><b class="d"><bdi>{{yp.v}}</bdi></b><small>{{yp.l}}</small></span></sc-for></div></sc-if></div>\n'
    '</div>\n'
    '<span class="zscn">{{sy.note}}</span>\n'
    '</div>\n'
    '</div></sc-if>\n'
    '</div>\n'
    '</sc-if><sc-if value="{{v.reviews}}" hint-placeholder-val="{{ false }}">')
rep('</sc-if><sc-if value="{{v.reviews}}" hint-placeholder-val="{{ false }}">', STORIES_VIEW)
