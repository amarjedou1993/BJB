# Run by tools/admin-live-views.py (exec, same globals: src, rep).
# Showcases: the product screens shown on the site (tools/admin-live-shots.logic.js).

rep('/* showcases */', '''/* product screens */
.zshots{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.zshot{position:relative;display:flex;flex-direction:column;gap:8px;padding:8px;border-radius:16px;background:#F6F6F9;box-shadow:inset 0 0 0 1px #ECECF2;min-width:0}
.zshot>i{position:relative;display:block;height:150px;border-radius:10px;overflow:hidden;background:#FFFFFF;box-shadow:0 10px 24px -16px rgba(20,19,46,.5)}
.zshot>i.ph{width:76px;align-self:center;border-radius:14px;border:4px solid #14132E}
.zshot>i img{display:block;width:100%;height:auto}
.zshot>i em{position:absolute;top:6px;inset-inline-start:6px;min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:rgba(20,19,46,.8);color:#FFFFFF;font-size:11px;font-weight:700;font-style:normal;display:grid;place-items:center}
.zshk{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:10px;background:#ECECF3}
.zshk button{border:none;border-radius:8px;background:transparent;font:inherit;font-size:12px;font-weight:600;color:#5B5A78;padding:5px 0;cursor:pointer}
.zshk button.on{background:#FFFFFF;color:#29275F;box-shadow:0 1px 3px rgba(20,19,46,.12)}
.zshb{display:flex;align-items:center;gap:4px}
.zshb small{flex:1;min-width:0;font-size:11px;color:#8A89A6;font-variant-numeric:tabular-nums}
.zshb button{flex:none;width:28px;height:28px;border-radius:8px;border:1px solid #E3E3EC;background:#FFFFFF;color:#29275F;display:grid;place-items:center;cursor:pointer}
.zshb button:disabled{opacity:.35;cursor:default}
.zshb button.arm{width:auto;padding:0 8px;font:inherit;font-size:11.5px;font-weight:700;color:#B4462F;border-color:#F2C9C2;background:#FDF1EF}
.zshb button svg{width:14px;height:14px}
.zshadd{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:228px;padding:14px;border-radius:16px;border:1.5px dashed #CFCEDD;background:#FBFBFD;color:#29275F;text-align:center;cursor:pointer;transition:border-color .2s,background .2s}
.zshadd:hover,.zshadd:focus-within{border-color:#29275F;background:#F4F4FA}
.zshadd>i{width:40px;height:40px;border-radius:12px;background:#29275F;color:#FFFFFF;display:grid;place-items:center}
.zshadd b{font-size:13.5px}
.zshadd small{font-size:11.5px;color:#6B6A85;line-height:1.4}
.zshadd input{position:absolute;width:1px;height:1px;opacity:0}
/* showcases */''')

ARR = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="%s"></path></svg>'
rep('<span class="zfl2">Drawing on the card</span>',
    '<span class="zfl2">Product screens <small style="font-weight: 500; color: #8A89A6">{{shCount}}</small></span>\n'
    '<div class="zshots">'
    '<sc-for list="{{shots}}" as="sh" hint-placeholder-count="2"><div class="zshot"><i class="{{sh.shape}}" title="{{sh.size}}"><img src="{{sh.src}}" alt="{{sh.alt}}" loading="lazy"><em>{{sh.n}}</em></i>'
    '<span class="zshk" role="group" aria-label="Frame"><button type="button" class="{{sh.webCls}}" aria-pressed="{{sh.isWeb}}" onClick="{{sh.web}}">Browser</button><button type="button" class="{{sh.phoneCls}}" aria-pressed="{{sh.isPhone}}" onClick="{{sh.phone}}">Phone</button></span>'
    '<span class="zshb"><small></small>'
    '<button type="button" aria-label="Move earlier" title="Move earlier" onClick="{{sh.up}}" disabled="{{sh.first}}">' + ARR % 'M15 6l-6 6 6 6' + '</button>'
    '<button type="button" aria-label="Move later" title="Move later" onClick="{{sh.down}}" disabled="{{sh.last}}">' + ARR % 'M9 6l6 6-6 6' + '</button>'
    '<sc-if value="{{sh.rmOn}}" hint-placeholder-val="{{ false }}"><button type="button" class="arm" onClick="{{sh.rm}}">{{sh.rmL}}</button></sc-if>'
    '<sc-if value="{{sh.rmOff}}" hint-placeholder-val="{{ true }}"><button type="button" aria-label="Remove" title="Remove" onClick="{{sh.rm}}">' + ARR % 'M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3' + '</button></sc-if>'
    '</span></div></sc-for>'
    '<sc-if value="{{shCanAdd}}" hint-placeholder-val="{{ true }}"><label class="zshadd"><input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange="{{shFile}}" aria-label="Add screens"><i>' + ARR % 'M12 5v14M5 12h14' + '</i><b>Add screens</b><small>PNG, JPG or WebP, up to 10 MB each. Full-page captures scroll on the site.</small></label></sc-if>'
    '<sc-if value="{{shUping}}" hint-placeholder-val="{{ false }}"><div class="zshadd" role="status" aria-live="polite"><i>' + ARR % 'M12 19V5M5 12l7-7 7 7' + '</i><b>{{shUpT}}</b></div></sc-if>'
    '</div>\n<span class="zscn">{{shNote}}</span>\n'
    '<span class="zfl2">Drawing on the card</span>')
