"use client";
/**
 * BJB's own dropdown (Pick) and date field (DatePick). The boards' <select> and
 * <input type="date"> compile to these (tools/dc2jsx.py), so every page gets the same look:
 * a field with a chevron that opens a floating card (a bottom sheet on phones), full keyboard
 * use, type-to-jump, a search box on long lists, right-to-left in Arabic, and the browser's
 * own grey widgets never show.
 *
 * Both call onChange with { target: { value, name } }, like the native fields, so the
 * boards' handlers (e.target.value) work unchanged.
 */
import * as React from "react";
import { createPortal } from "react-dom";

type Opt = { value: string; label: string; disabled?: boolean; dot?: string; hint?: string };
type FakeEvent = { target: { value: string; name?: string }; currentTarget: { value: string; name?: string } };
type Lang = "fr" | "ar" | "en";

const WORDS: Record<Lang, Record<string, string>> = {
  en: { search: "Search", none: "Nothing matches", choose: "Choose", date: "Choose a date", today: "Today", w1: "In 1 week", w2: "In 2 weeks", m1: "In 30 days", prev: "Previous month", next: "Next month", clear: "Clear", close: "Close" },
  fr: { search: "Rechercher", none: "Aucun résultat", choose: "Choisir", date: "Choisir une date", today: "Aujourd’hui", w1: "Dans 1 semaine", w2: "Dans 2 semaines", m1: "Dans 30 jours", prev: "Mois précédent", next: "Mois suivant", clear: "Effacer", close: "Fermer" },
  ar: { search: "بحث", none: "لا توجد نتائج", choose: "اختر", date: "اختر تاريخًا", today: "اليوم", w1: "بعد أسبوع", w2: "بعد أسبوعين", m1: "بعد 30 يومًا", prev: "الشهر السابق", next: "الشهر التالي", clear: "مسح", close: "إغلاق" },
};

const CHEVRON = "m6 9 6 6 6-6";
const CHECK = "M20 6 9 17l-5-5";

function langOf(el: Element | null): Lang {
  const l = (el?.closest("[lang]")?.getAttribute("lang") || (typeof document !== "undefined" ? document.documentElement.lang : "") || "en").slice(0, 2);
  return l === "fr" || l === "ar" ? l : "en";
}

function textOf(n: React.ReactNode): string {
  if (n == null || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(textOf).join("");
  if (React.isValidElement(n)) return textOf((n.props as { children?: React.ReactNode }).children);
  return "";
}

/** The <option>s, however deep the boards' lists and fragments put them. */
function optionsOf(children: React.ReactNode): Opt[] {
  const out: Opt[] = [];
  const walk = (n: React.ReactNode) => {
    React.Children.forEach(n, (c) => {
      if (!React.isValidElement(c)) return;
      const p = c.props as Record<string, unknown> & { children?: React.ReactNode };
      if (c.type === "option") {
        const label = textOf(p.children).trim();
        out.push({ value: p.value == null ? label : String(p.value), label, disabled: !!p.disabled, dot: p["data-dot"] as string | undefined, hint: p["data-hint"] as string | undefined });
      } else walk(p.children);
    });
  };
  walk(children);
  return out;
}

const fake = (value: string, name?: string): FakeEvent => ({ target: { value, name }, currentTarget: { value, name } });

function useNarrow() {
  const [n, setN] = React.useState(false);
  React.useEffect(() => {
    const q = window.matchMedia("(max-width: 640px)");
    const f = () => setN(q.matches);
    f();
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return n;
}

/** Where the floating card goes: under the field, or above it when there is no room below. */
function usePlace(open: boolean, anchor: React.RefObject<HTMLElement | null>, want: number, minW = 0) {
  const [pos, setPos] = React.useState<React.CSSProperties & { up?: boolean }>({});
  React.useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const el = anchor.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vw = window.innerWidth, vh = window.innerHeight, gap = 8, edge = 12;
      const below = vh - r.bottom - gap - edge, above = r.top - gap - edge;
      const up = below < Math.min(want, 260) && above > below;
      const width = Math.min(Math.max(r.width, minW), vw - edge * 2);
      const rtl = getComputedStyle(el).direction === "rtl";
      let left = rtl ? r.right - width : r.left;
      left = Math.max(edge, Math.min(left, vw - width - edge));
      setPos({ position: "fixed", left, width, maxHeight: Math.max(160, Math.min(want, up ? above : below)), ...(up ? { bottom: vh - r.top + gap } : { top: r.bottom + gap }), up });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, anchor, want, minW]);
  return pos;
}

/** Keys and clicks inside the card stay there: the sheet or panel behind must not see them. */
const stop = (e: React.SyntheticEvent) => e.stopPropagation();

/** Closes on a press outside the field and the card. */
function useOutside(open: boolean, refs: React.RefObject<HTMLElement | null>[], close: () => void) {
  React.useEffect(() => {
    if (!open) return;
    const f = (e: PointerEvent) => {
      if (refs.some((r) => r.current && r.current.contains(e.target as Node))) return;
      close();
    };
    document.addEventListener("pointerdown", f, true);
    return () => document.removeEventListener("pointerdown", f, true);
  }, [open, refs, close]);
}

function labelOf(el: HTMLElement | null) {
  const l = el?.closest("label");
  if (!l) return "";
  let t = "";
  l.childNodes.forEach((n) => {
    if (n.nodeType === 3) t += n.textContent;
    else if (n instanceof HTMLElement && !n.contains(el) && n.tagName !== "BUTTON") t += n.textContent;
  });
  return t.replace(/\s+/g, " ").trim();
}

function Sheet({ title, onClose, children, dir }: { title: string; onClose: () => void; children: React.ReactNode; dir: string }) {
  return (
    <div className="bjp-sheetbg" dir={dir} onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }} onClick={stop} onKeyDown={stop}>
      <div className="bjp-sheet" role="dialog" aria-modal="true" aria-label={title || undefined}>
        <span className="bjp-grip" aria-hidden="true" />
        {title ? <b className="bjp-stitle">{title}</b> : null}
        {children}
      </div>
    </div>
  );
}

type PickProps = Omit<React.HTMLAttributes<HTMLButtonElement>, "onChange" | "defaultValue"> & {
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (e: FakeEvent) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  children?: React.ReactNode;
};

export function Pick({ value, defaultValue, onChange, name, disabled, required, children, className, style, ...rest }: PickProps) {
  const opts = React.useMemo(() => optionsOf(children), [children]);
  const [own, setOwn] = React.useState(defaultValue == null ? (opts[0]?.value ?? "") : String(defaultValue));
  const cur = value == null ? own : String(value);
  const sel = opts.find((o) => o.value === cur);
  const [open, setOpen] = React.useState(false);
  const [act, setAct] = React.useState(0);
  const [q, setQ] = React.useState("");
  const [lang, setLang] = React.useState<Lang>("en");
  const [dir, setDir] = React.useState("ltr");
  const [title, setTitle] = React.useState("");
  const btn = React.useRef<HTMLButtonElement>(null);
  const card = React.useRef<HTMLDivElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const typed = React.useRef({ s: "", t: 0 });
  const narrow = useNarrow();
  const id = React.useId();
  const searchable = opts.length > 7;
  const shown = q ? opts.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) : opts;
  const pos = usePlace(open && !narrow, btn, 340, 220);
  const W = WORDS[lang];

  const close = React.useCallback((focus = true) => {
    setOpen(false);
    setQ("");
    if (focus) btn.current?.focus({ preventScroll: true });
  }, []);
  const refs = React.useMemo(() => [btn, card], []);
  useOutside(open, refs, React.useCallback(() => close(false), [close]));

  const show = () => {
    if (disabled) return;
    setLang(langOf(btn.current));
    setDir(btn.current ? getComputedStyle(btn.current).direction : "ltr");
    setTitle(labelOf(btn.current));
    setAct(Math.max(0, opts.findIndex((o) => o.value === cur)));
    setOpen(true);
  };
  const choose = (o: Opt | undefined) => {
    if (!o || o.disabled) return;
    if (value == null) setOwn(o.value);
    if (o.value !== cur) onChange?.(fake(o.value, name));
    close();
  };

  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => (searchable ? card.current?.querySelector("input") : list.current)?.focus({ preventScroll: true }), 10);
    return () => clearTimeout(t);
  }, [open, searchable]);
  React.useEffect(() => {
    if (!open) return;
    // scroll the list only, never the page behind it
    const box = list.current, el = box?.querySelector<HTMLElement>(`[data-i="${act}"]`);
    if (!box || !el) return;
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 6;
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 6;
  }, [act, open]);

  const move = (d: number, from = act) => {
    if (!shown.length) return;
    let i = from;
    for (let k = 0; k < shown.length; k++) {
      i = (i + d + shown.length) % shown.length;
      if (!shown[i].disabled) break;
    }
    setAct(i);
  };
  const jump = (ch: string) => {
    const t = typed.current, now = Date.now();
    t.s = now - t.t < 700 ? t.s + ch.toLowerCase() : ch.toLowerCase();
    t.t = now;
    const i = shown.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(t.s));
    return i;
  };
  const onListKey = (e: React.KeyboardEvent) => {
    e.stopPropagation();
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); move(1, -1); }
    else if (e.key === "End") { e.preventDefault(); move(-1, shown.length); }
    else if (e.key === "Enter" || (e.key === " " && !searchable)) { e.preventDefault(); choose(shown[act]); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") { close(false); }
    else if (!searchable && e.key.length === 1 && !e.ctrlKey && !e.metaKey) { const i = jump(e.key); if (i >= 0) setAct(i); }
  };
  const onBtnKey = (e: React.KeyboardEvent) => {
    // keys pressed before the list has taken focus still drive it
    if (open) { onListKey(e); return; }
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); e.stopPropagation(); show(); }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // type-to-choose without opening, as native selects do
      const i = jump(e.key);
      if (i >= 0) choose(opts[i]);
    }
  };

  const listbox = (
    <div className="bjp-scroll" ref={list} role="listbox" id={id + "l"} tabIndex={-1} aria-label={title || undefined}
      aria-activedescendant={shown[act] ? `${id}o${act}` : undefined} onKeyDown={onListKey}>
      {shown.length ? shown.map((o, i) => (
        <div key={o.value + i} id={`${id}o${i}`} data-i={i} role="option" aria-selected={o.value === cur} aria-disabled={o.disabled || undefined}
          className={"bjp-opt" + (i === act ? " act" : "") + (o.value === cur ? " on" : "")}
          onPointerMove={() => i !== act && setAct(i)} onClick={() => choose(o)}>
          {o.dot ? <i className="bjp-dot" style={{ background: o.dot }} aria-hidden="true" /> : null}
          <span className="bjp-lab">{o.label}</span>
          {o.hint ? <small className="bjp-hint">{o.hint}</small> : null}
          <svg className="bjp-tick" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={CHECK} /></svg>
        </div>
      )) : <div className="bjp-none">{W.none}</div>}
    </div>
  );
  const search = searchable ? (
    <div className="bjp-search">
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input value={q} placeholder={W.search} aria-label={W.search} aria-controls={id + "l"} onChange={(e) => { setQ(e.target.value); setAct(0); }} onKeyDown={onListKey} />
    </div>
  ) : null;

  return (
    <>
      <button ref={btn} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id + "l" : undefined}
        aria-required={required || undefined} disabled={disabled} className={"bjp-field" + (className ? " " + className : "") + (open ? " open" : "")} style={style}
        onClick={(e) => { e.preventDefault(); if (open) close(); else show(); }} onKeyDown={onBtnKey} {...rest}>
        {sel?.dot ? <i className="bjp-dot" style={{ background: sel.dot }} aria-hidden="true" /> : null}
        <span className={"bjp-val" + (sel ? "" : " ph")}>{sel ? sel.label : WORDS[lang].choose}</span>
        <svg className="bjp-chev" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={CHEVRON} /></svg>
      </button>
      {name ? <input type="hidden" name={name} value={cur} /> : null}
      {open && typeof document !== "undefined" ? createPortal(
        narrow ? (
          <Sheet title={title} dir={dir} onClose={() => close()}>
            <div ref={card} className="bjp-sheetin">{search}{listbox}</div>
          </Sheet>
        ) : (
          <div ref={card} dir={dir} className={"bjp-card" + (pos.up ? " up" : "")} style={{ ...pos, up: undefined, visibility: pos.position ? undefined : "hidden" } as React.CSSProperties} onClick={stop} onPointerDown={stop}>
            {search}{listbox}
          </div>
        ), document.body) : null}
    </>
  );
}

/* ---------------------------------------------------------------- dates */

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s?: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || "");
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const loc = (l: Lang) => (l === "ar" ? "ar-u-nu-latn" : l === "fr" ? "fr-FR" : "en-GB");

type DateProps = Omit<React.HTMLAttributes<HTMLButtonElement>, "onChange" | "defaultValue"> & {
  value?: string;
  defaultValue?: string;
  onChange?: (e: FakeEvent) => void;
  name?: string;
  min?: string;
  max?: string;
  disabled?: boolean;
  required?: boolean;
  type?: string;
};

export function DatePick({ value, defaultValue, onChange, name, min, max, disabled, required, className, style, type: _t, ...rest }: DateProps) {
  void _t;
  const [own, setOwn] = React.useState(defaultValue || "");
  const cur = value == null ? own : value;
  const [open, setOpen] = React.useState(false);
  const [lang, setLang] = React.useState<Lang>("en");
  const [dir, setDir] = React.useState("ltr");
  const [title, setTitle] = React.useState("");
  const [view, setView] = React.useState(() => parse(cur) || new Date());
  const [focus, setFocus] = React.useState(() => parse(cur) || new Date());
  const [slide, setSlide] = React.useState("");
  const btn = React.useRef<HTMLButtonElement>(null);
  const card = React.useRef<HTMLDivElement>(null);
  const grid = React.useRef<HTMLDivElement>(null);
  const narrow = useNarrow();
  const pos = usePlace(open && !narrow, btn, 420, 316);
  const W = WORDS[lang];
  const today = React.useMemo(() => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const lo = min === "today" ? today : parse(min), hi = parse(max);
  const off = (d: Date) => (lo && d < lo) || (hi && d > hi);
  // fr and ar weeks start on Monday, en (GB) too; a US-style Sunday start is not used here
  const sel = parse(cur);

  const [fmt, setFmt] = React.useState("");
  React.useEffect(() => {
    const l = langOf(btn.current);
    setLang(l);
    setFmt(sel ? new Intl.DateTimeFormat(loc(l), { weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(sel) : "");
  }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = React.useCallback((f = true) => { setOpen(false); if (f) btn.current?.focus({ preventScroll: true }); }, []);
  const refs = React.useMemo(() => [btn, card], []);
  useOutside(open, refs, React.useCallback(() => close(false), [close]));

  const show = () => {
    if (disabled) return;
    const l = langOf(btn.current);
    setLang(l);
    setDir(btn.current ? getComputedStyle(btn.current).direction : "ltr");
    setTitle(labelOf(btn.current));
    const start = parse(cur) || (lo && lo > today ? lo : today);
    setView(start);
    setFocus(start);
    setSlide("");
    setOpen(true);
  };
  const pick = (d: Date) => {
    if (off(d)) return;
    const v = iso(d);
    if (value == null) setOwn(v);
    if (v !== cur) onChange?.(fake(v, name));
    close();
  };
  const goMonth = (n: number) => {
    setSlide(n > 0 ? "nx" : "pv");
    setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1));
    setFocus((f) => { const d = new Date(f.getFullYear(), f.getMonth() + n, 1); const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); return new Date(d.getFullYear(), d.getMonth(), Math.min(f.getDate(), last)); });
  };

  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => grid.current?.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true }), 10);
    return () => clearTimeout(t);
  }, [open, focus]);

  const rtl = dir === "rtl";
  const onKey = (e: React.KeyboardEvent) => {
    e.stopPropagation();
    const k = e.key;
    let d: Date | null = null;
    if (k === "ArrowRight") d = addDays(focus, rtl ? -1 : 1);
    else if (k === "ArrowLeft") d = addDays(focus, rtl ? 1 : -1);
    else if (k === "ArrowDown") d = addDays(focus, 7);
    else if (k === "ArrowUp") d = addDays(focus, -7);
    else if (k === "PageDown") { e.preventDefault(); goMonth(1); return; }
    else if (k === "PageUp") { e.preventDefault(); goMonth(-1); return; }
    else if (k === "Home") d = addDays(focus, -((focus.getDay() + 6) % 7));
    else if (k === "End") d = addDays(focus, 6 - ((focus.getDay() + 6) % 7));
    else if (k === "Enter" || k === " ") { e.preventDefault(); pick(focus); return; }
    else if (k === "Escape") { e.preventDefault(); close(); return; }
    else if (k === "Tab") return;
    if (d) {
      e.preventDefault();
      if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) { setSlide(d > view ? "nx" : "pv"); setView(new Date(d.getFullYear(), d.getMonth(), 1)); }
      setFocus(d);
    }
  };

  const L = loc(lang);
  const monthName = new Intl.DateTimeFormat(L, { month: "long", year: "numeric" }).format(view);
  const wk = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(L, { weekday: "narrow" }).format(new Date(2024, 0, 1 + i)));
  const wkLong = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(L, { weekday: "long" }).format(new Date(2024, 0, 1 + i)));
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7;
  const days = Array.from({ length: 42 }, (_, i) => addDays(first, i - lead));
  const rows = days.slice(35).every((d) => d.getMonth() !== view.getMonth()) ? 5 : 6;
  const quick: [string, Date][] = [[W.today, today], [W.w1, addDays(today, 7)], [W.w2, addDays(today, 14)], [W.m1, addDays(today, 30)]];
  const full = (d: Date) => new Intl.DateTimeFormat(L, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);

  const cal = (
    <div className="bjp-cal" onKeyDown={onKey}>
      <div className="bjp-calhd">
        <button type="button" className="bjp-nav" aria-label={W.prev} onClick={() => goMonth(-1)}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={rtl ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} /></svg></button>
        <b className="bjp-month" aria-live="polite">{monthName}</b>
        <button type="button" className="bjp-nav" aria-label={W.next} onClick={() => goMonth(1)}><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={rtl ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg></button>
      </div>
      <div className="bjp-wk" aria-hidden="true">{wk.map((w, i) => <span key={i} title={wkLong[i]}>{w}</span>)}</div>
      <div ref={grid} className={"bjp-days " + slide} key={view.getFullYear() * 12 + view.getMonth()} role="grid" aria-label={monthName}>
        {Array.from({ length: rows }, (_, r) => (
          <div role="row" key={r} className="bjp-row">
            {days.slice(r * 7, r * 7 + 7).map((d) => {
              const k = iso(d), out = d.getMonth() !== view.getMonth(), dis = off(d), isF = k === iso(focus);
              return (
                <button type="button" role="gridcell" key={k} tabIndex={isF ? 0 : -1} data-focus={isF || undefined} disabled={!!dis}
                  aria-selected={sel ? k === iso(sel) : false} aria-label={full(d)} aria-current={k === iso(today) ? "date" : undefined}
                  className={"bjp-day" + (out ? " out" : "") + (sel && k === iso(sel) ? " on" : "") + (k === iso(today) ? " now" : "")}
                  onClick={() => pick(d)}>{d.getDate()}</button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="bjp-quick">
        {quick.map(([t, d]) => <button type="button" key={t} disabled={!!off(d)} className={"bjp-chip" + (sel && iso(sel) === iso(d) ? " on" : "")} onClick={() => pick(d)}>{t}</button>)}
      </div>
    </div>
  );

  return (
    <>
      <button ref={btn} type="button" aria-haspopup="dialog" aria-expanded={open} disabled={disabled} data-required={required || undefined}
        className={"bjp-field bjp-datef" + (className ? " " + className : "") + (open ? " open" : "")} style={style}
        onClick={(e) => { e.preventDefault(); if (open) close(); else show(); }}
        onKeyDown={(e) => { if (open) { onKey(e); return; } if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); show(); } }} {...rest}>
        <svg className="bjp-calic" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
        <span className={"bjp-val" + (fmt ? "" : " ph")}>{fmt || W.date}</span>
        <svg className="bjp-chev" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={CHEVRON} /></svg>
      </button>
      {name ? <input type="hidden" name={name} value={cur} /> : null}
      {open && typeof document !== "undefined" ? createPortal(
        narrow ? (
          <Sheet title={title || W.date} dir={dir} onClose={() => close()}><div ref={card}>{cal}</div></Sheet>
        ) : (
          <div ref={card} dir={dir} role="dialog" aria-label={title || W.date} className={"bjp-card bjp-calcard" + (pos.up ? " up" : "")}
            style={{ ...pos, up: undefined, maxHeight: undefined, visibility: pos.position ? undefined : "hidden" } as React.CSSProperties} onClick={stop} onPointerDown={stop}>{cal}</div>
        ), document.body) : null}
    </>
  );
}
