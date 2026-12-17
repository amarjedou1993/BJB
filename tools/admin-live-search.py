# Run by tools/admin-live-views.py (exec, same globals: src, rep).
# Studio search: the sidebar field opens a results panel (tools/admin-live-search.logic.js).

rep('/* showcases */', '/* studio search */\n' + open('tools/search-panel.css', encoding='utf-8').read().split('\n', 1)[1] + '/* showcases */')

# the field: its own query, a results panel, and the shortcut hint
rep('<input placeholder="Search" title="Search clients, leads, invoices" aria-label="Search the studio" type="search" value="{{q}}" onChange="{{onQ}}">',
    '<input placeholder="Search" title="Search clients, leads, invoices" aria-label="Search the studio" type="search" role="combobox" aria-expanded="{{gOn}}" aria-controls="xgs-list" aria-autocomplete="list" aria-activedescendant="{{gAct}}" autocomplete="off" value="{{gq}}" onChange="{{onGq}}" onFocus="{{onGFocus}}" onBlur="{{onGBlur}}" onKeyDown="{{onGKey}}"><kbd aria-hidden="true">/</kbd>')

rep('<aside class="xsb dark" aria-label="BJB Studio">',
    '<sc-if value="{{gOn}}" hint-placeholder-val="{{ false }}"><div class="xgs" style="top: {{gTop}}px; inset-inline-start: {{gLeft}}px" onMouseDown="{{gKeep}}">'
    '<div class="xgsl" id="xgs-list" role="listbox" aria-label="Search results">'
    '<sc-for list="{{gGroups}}" as="gg" hint-placeholder-count="2"><div class="xgsg" role="group" aria-label="{{gg.t}}"><small>{{gg.t}}</small>'
    '<sc-for list="{{gg.items}}" as="gi" hint-placeholder-count="3"><button type="button" tabindex="-1" class="xgsi {{gi.cls}}" id="{{gi.id}}" role="option" aria-selected="{{gi.on}}" onClick="{{gi.run}}" onMouseMove="{{gi.hover}}">'
    '<i style="background: {{gi.bg}}; color: {{gi.fg}}"><svg class="i" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{{gi.ic}}"></path></svg></i>'
    '<span><b><bdi>{{gi.t1}}<mark>{{gi.t2}}</mark>{{gi.t3}}</bdi></b><small><bdi>{{gi.sub}}</bdi></small></span><kbd aria-hidden="true">↵</kbd></button></sc-for></div></sc-for>'
    '<sc-if value="{{gNone}}" hint-placeholder-val="{{ false }}"><div class="xgsnone"><b>{{gNoneT}}</b>Try a client, a lead, an invoice number or a word from a message.</div></sc-if>'
    '</div>'
    '<div class="xgsft" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd>to move</span><span><kbd>↵</kbd>to open</span><span><kbd>esc</kbd>to close</span><span><kbd>/</kbd>to search from anywhere</span></div>'
    '</div></sc-if>\n<aside class="xsb dark" aria-label="BJB Studio">')

# invoices opened from search show only that invoice, with a chip to show them all again
rep('<b style="font-size: 16px">{{invH}}</b><div class="seg xseg" style="width: 300px; max-width: 100%"><sc-for list="{{invFilters}}" as="iff" hint-placeholder-count="4"><button class="{{iff.cls}}" onClick="{{iff.pick}}">{{iff.label}}</button></sc-for></div></span>',
    '<b style="font-size: 16px">{{invH}}</b><div class="seg xseg" style="width: 300px; max-width: 100%"><sc-for list="{{invFilters}}" as="iff" hint-placeholder-count="4"><button class="{{iff.cls}}" onClick="{{iff.pick}}">{{iff.label}}</button></sc-for></div></span>'
    '<sc-if value="{{qOn}}" hint-placeholder-val="{{ false }}"><span class="xqchip"><span>{{qChip}}</span><button type="button" aria-label="Show all invoices" onClick="{{qClear}}"><svg class="i" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg></button></span></sc-if>')
