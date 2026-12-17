#!/usr/bin/env python3
"""Builds design/v13/MobileAdminLive.dc.html: the v13 phone studio (MobileAdmin.dc.html) on real data.
Today (month total, figures, what needs you, active projects), the inbox, and one item at a time
(a lead, a client message or request with a reply; a receipt to confirm; a late invoice to remind;
a review to approve). Logic in tools/mobile-admin-live.logic.js; data and actions are the desktop
studio's (src/lib/admin-space.ts, src/app/[locale]/admin/actions.ts)."""
import sys

src = open("design/v13/MobileAdmin.dc.html", encoding="utf-8").read()


def rep(old, new, count=1):
    global src
    n = src.count(old)
    if n != count:
        sys.exit("expected %d, found %d: %s" % (count, n, old[:140]))
    src = src.replace(old, new)


# header: search filters the inbox
rep('</style>', '.mq:focus{outline:none;border-color:rgba(255,255,255,.5)!important;box-shadow:0 0 0 4px rgba(255,255,255,.1)}\n.mq::-webkit-search-cancel-button{display:none}\n.mq::placeholder{color:rgba(255,255,255,.5)}\n</style>')
rep('<button class="ib" aria-label="Search">', '<button class="ib" aria-label="Search" onClick="{{toggleSearch}}" aria-expanded="{{searchOn}}">')
rep('</header>\n', '</header>\n<sc-if value="{{searchOn}}" hint-placeholder-val="{{ false }}"><div style="padding: 0 12px 10px"><input id="m-q" class="mq" type="search" autocomplete="off" value="{{q}}" onChange="{{onQ}}" placeholder="Search clients, leads, invoices" aria-label="Search" style="width: 100%; height: 46px; border-radius: 14px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: #FFFFFF; padding: 0 14px; font-size: 15px"></div></sc-if>\n', 1)

# today
rep('Invoiced in December · sample</span>', '{{hero.lbl}}</span>')
rep('<b class="d" style="display: block; font-size: 38px; margin-top: 10px">1,040,000 <span style="font-size: 16px">MRU</span></b>',
    '<b class="d" style="display: block; font-size: 38px; margin-top: 10px">{{hero.total}} <span style="font-size: 16px">MRU</span></b>')
rep('<span style="font-size: 13px; color: #A8D9BE">+22% vs November</span>', '<span style="font-size: 13px; color: {{hero.dc}}">{{hero.delta}}</span>')
rep('<button class="act" onClick="{{n.done}}" style="flex: 1; background: #E0A526; color: #0E1512">{{n.a}}</button>',
    '<button class="act" onClick="{{n.done}}" disabled="{{n.busy}}" aria-busy="{{n.busy}}" style="flex: 1; background: #E0A526; color: #0E1512">{{n.a}}</button>')
rep('Nothing waiting. Good work.</div></sc-if>', 'Nothing waiting. Good work.</div></sc-if>\n<sc-if value="{{errToday}}" hint-placeholder-val="{{ false }}"><div class="card" role="alert" style="padding: 12px 14px; color: #FFB4AE; font-size: 13.5px">{{errT}}</div></sc-if>')
rep('<div class="card" style="overflow: hidden"><sc-for list="{{projects}}"', '<sc-if value="{{noPrj}}" hint-placeholder-val="{{ false }}"><div class="card" style="padding: 14px; font-size: 14px" class="mut">No active project yet.</div></sc-if>\n<div class="card" style="overflow: hidden"><sc-for list="{{projects}}"')

# inbox
rep('<sc-for list="{{items}}" as="it" hint-placeholder-count="6">', '<sc-if value="{{noItems}}" hint-placeholder-val="{{ false }}"><div class="card" role="status" style="padding: 16px; font-size: 14.5px; color: #C9C8E4">{{noItemsT}}</div></sc-if>\n<sc-for list="{{items}}" as="it" hint-placeholder-count="6">')

# one item
rep('<span style="width: 48px; height: 48px; border-radius: 14px; background: #1E4D36; color: #A8D9BE; display: grid; place-items: center; font-weight: 800">DF</span><span style="flex: 1; display: flex; flex-direction: column"><b style="font-size: 16px">Dunefield farm co-op</b><span class="mut" style="font-size: 12.5px">New lead · from AI scoping · sample</span></span></div>',
    '<span style="width: 48px; height: 48px; border-radius: 14px; background: {{it1.bg}}; color: {{it1.c}}; display: grid; place-items: center; font-weight: 800; flex: none">{{it1.ini}}</span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><b style="font-size: 16px; overflow-wrap: anywhere">{{it1.t}}</b><span class="mut" style="font-size: 12.5px">{{it1.sub}}</span></span></div>\n'
    '<sc-if value="{{noIt1}}" hint-placeholder-val="{{ false }}"><span class="mut" style="font-size: 14px">{{noIt1T}}</span></sc-if>')
rep('<div class="row" style="gap: 12px"><svg width="70" height="70" viewBox="0 0 70 70" role="img" aria-label="Fit score 92">',
    '<sc-if value="{{it1.isLead}}" hint-placeholder-val="{{ true }}"><div class="row" style="gap: 12px"><svg width="70" height="70" viewBox="0 0 70 70" role="img" aria-label="{{it1.fitL}}" style="flex: none">')
rep('stroke-dasharray="167.6 182.2" transform="rotate(-90 35 35)"></circle><text x="35" y="41" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="700" font-family="Archivo,sans-serif">92</text></svg><span style="flex: 1; font-size: 13.5px; line-height: 1.5" class="mut">Fit score. Mobile app in Arabic and French, harvest tracking for 40 farms, launch before May.</span></div>',
    'stroke-dasharray="{{it1.dash}} 182.2" transform="rotate(-90 35 35)"></circle><text x="35" y="41" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="700" font-family="Archivo,sans-serif">{{it1.fit}}</text></svg><span style="flex: 1; font-size: 13.5px; line-height: 1.5" class="mut">{{it1.sum}}</span></div></sc-if>\n'
    '<sc-if value="{{it1.notLead}}" hint-placeholder-val="{{ false }}"><span style="font-size: 14.5px; line-height: 1.55; white-space: pre-line; overflow-wrap: anywhere">{{it1.body}}</span></sc-if>\n'
    '<sc-if value="{{it1.hasImg}}" hint-placeholder-val="{{ false }}"><a href="{{it1.img}}" target="_blank" rel="noopener"><img src="{{it1.img}}" alt="{{it1.imgAlt}}" style="display: block; width: 100%; max-height: 320px; object-fit: contain; border-radius: 14px; background: rgba(255,255,255,.05)"></a></sc-if>')
rep('<div style="border-radius: 16px; background: rgba(255,255,255,.05); padding: 14px; display: flex; flex-direction: column; gap: 8px"><span class="row" style="gap: 6px; color: #F0C25A; font-size: 12.5px; font-weight: 700"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>Reply drafted by BJB AI</span><span style="font-size: 14px; line-height: 1.55">Hello Mohamed, thank you for the scope. Could we call on Sunday at 10:00 to go through the harvest flow? We will send a written plan within a week of the call.</span></div>',
    '<sc-if value="{{it1.hasDraft}}" hint-placeholder-val="{{ true }}"><div style="border-radius: 16px; background: rgba(255,255,255,.05); padding: 14px; display: flex; flex-direction: column; gap: 8px"><span class="row" style="gap: 6px; color: #F0C25A; font-size: 12.5px; font-weight: 700"><svg class="i" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="{{ic.spark}}"></path></svg>{{it1.draftH}}</span>'
    '<sc-if value="{{editing}}" hint-placeholder-val="{{ false }}"><textarea id="m-reply" value="{{draft}}" onChange="{{onDraft}}" aria-label="Reply" rows="6" style="width: 100%; border-radius: 12px; border: 1px solid rgba(255,255,255,.16); background: rgba(0,0,0,.2); color: #FFFFFF; padding: 10px 12px; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></sc-if>'
    '<sc-if value="{{notEditing}}" hint-placeholder-val="{{ true }}"><span style="font-size: 14px; line-height: 1.55; white-space: pre-line; overflow-wrap: anywhere">{{draft}}</span></sc-if></div></sc-if>')
rep('<path d="{{ic.check}}"></path></svg>Reply sent on WhatsApp. Lead moved to Call booked.</div></sc-if>\n</div>',
    '<path d="{{ic.check}}"></path></svg>{{sentT}}</div></sc-if>\n<sc-if value="{{errIt}}" hint-placeholder-val="{{ false }}"><div class="card" role="alert" style="padding: 12px 14px; color: #FFB4AE; font-size: 13.5px">{{errT}}</div></sc-if>\n<div style="height: 84px" aria-hidden="true"></div>\n</div>')
rep('<button class="act" style="flex: 1; min-height: 52px; background: rgba(255,255,255,.1); color: #EEF2EE">Edit reply</button><button class="act" onClick="{{send}}" style="flex: 1.4; min-height: 52px; background: #E0A526; color: #0E1512">Send on WhatsApp</button>',
    '<sc-if value="{{it1.hasDraft}}" hint-placeholder-val="{{ true }}"><button class="act" onClick="{{toggleEdit}}" aria-expanded="{{editing}}" style="flex: 1; min-height: 52px; background: rgba(255,255,255,.1); color: #EEF2EE">{{editL}}</button></sc-if><button class="act" onClick="{{send}}" disabled="{{busyIt}}" aria-busy="{{busyIt}}" style="flex: 1.4; min-height: 52px; background: #E0A526; color: #0E1512">{{sendL}}</button>')
rep('<sc-if value="{{notSent}}" hint-placeholder-val="{{ true }}"><div style="position: fixed;', '<sc-if value="{{showBar}}" hint-placeholder-val="{{ true }}"><div style="position: fixed;')

# more: the desktop views, and sign out
rep('<sc-for list="{{desk}}" as="dk" hint-placeholder-count="5"><a href="Admin.dc.html" class="card row" style="gap: 12px; padding: 0 16px; min-height: 58px; color: #EEF2EE; font-size: 15px"><span style="flex: 1">{{dk}}</span>',
    '<sc-for list="{{desk}}" as="dk" hint-placeholder-count="5"><a href="{{dk.href}}" class="card row" style="gap: 12px; padding: 0 16px; min-height: 58px; color: #EEF2EE; font-size: 15px"><span style="flex: 1">{{dk.t}}</span>')
rep('</a></sc-for></div>\n</sc-if>', '</a></sc-for>\n<p class="mut" style="margin: 4px 4px 0; font-size: 12.5px; line-height: 1.5">These open on a computer or a tablet, where the studio has room for the boards and editors.</p>\n<button class="card row" onClick="{{signOut}}" style="width: 100%; border: none; gap: 12px; padding: 0 16px; min-height: 58px; color: #FFB4AE; font-size: 15px; cursor: pointer; margin-top: 8px"><span style="flex: 1; text-align: start">Sign out</span><span class="mut" style="font-size: 12.5px">{{meName}}</span></button></div>\n</sc-if>')
rep('{{tb.n}}</span>', '{{tb.n}}</span>')

rep('class Component extends DCLogic {', 'class SampleMobileAdmin extends DCLogic {')
end = src.index("</script>", src.index("class SampleMobileAdmin"))
logic = open("tools/form-errors.js", encoding="utf-8").read() + "\n" + open("tools/mobile-admin-live.logic.js", encoding="utf-8").read()
src = src[:end] + "\n" + logic.strip() + "\n" + src[end:]
open("design/v13/MobileAdminLive.dc.html", "w", encoding="utf-8").write(src)
print("ok")
