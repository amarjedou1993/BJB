import type { PublicShowcase, PublicSite } from "@/lib/site-content";
import type { L } from "@/lib/study";

/**
 * The case study page (/work/{slug}) on real data: tools/fix-case.py binds the CaseStudy and
 * MobileCase boards to the values made here from one showcase (the page passes it as `cs`).
 * Texts the board writes itself go through its dictionary; texts made here are written per language.
 */
type Vals = Record<string, unknown>;
type Self = { props?: Record<string, unknown>; state?: Record<string, unknown>; setState?: (o: Record<string, unknown>) => void };
type Lang = "en" | "fr" | "ar";

const CATS = ["Web platform", "Mobile app", "AI assistant", "Design system"];
const CAT_L: Record<Lang, string[]> = {
  en: CATS,
  fr: ["Plateforme web", "Appli mobile", "Assistant IA", "Design system"],
  ar: ["منصة ويب", "تطبيق هاتف", "مساعد ذكاء اصطناعي", "نظام التصميم"],
};
/** Card colours, as the boards draw them: [public card background, light chip, accent]. */
const SW: Array<[string, string, string]> = [
  ["#29275F", "#E9E9F3", "#29275F"], ["#14132E", "#E4E4EC", "#14132E"], ["#EDC163", "#FBF1DA", "#C27A00"],
  ["#E3EEF5", "#E6F1F7", "#0E5A8A"], ["#EEF2FA", "#F1ECFB", "#6B3FA0"], ["#F5EBD6", "#F5EBD6", "#8A6A2F"],
];
const PHASE_C: Array<[string, string]> = [["#FBE9EA", "#A3191F"], ["#F1ECFB", "#6B3FA0"], ["#E9E9F3", "#29275F"], ["#29275F", "#FFFFFF"], ["#0D7A50", "#FFFFFF"], ["#E6F1F7", "#0E5A8A"]];
const AVS = [["#E8EBFF", "#C68B5E", "#2E3BB8", "#2A1A12", 0], ["#FFF1D6", "#8D5A3B", "#12142B", "#1B120D", 1], ["#E4F4EC", "#E0B48F", "#11795A", "#3A2A20", 0], ["#FCE8E4", "#A86B45", "#B4462F", "#20140F", 1], ["#EAF2FA", "#6B4430", "#0E5A8A", "#120C08", 0], ["#F1ECFB", "#D9A579", "#6B3FA0", "#2B1D15", 1], ["#F4F4F6", "#B5784F", "#3D4054", "#18110C", 0], ["#FFF5E9", "#7A4A2F", "#C27A00", "#140D09", 1]] as const;
const HAIR = ["M13 16.5c0-5.2 3.2-8.5 7-8.5s7 3.3 7 8.5c-1.4-2.8-3.6-4-7-4s-5.6 1.2-7 4z", "M10.5 19.5c0-6.5 4.2-11 9.5-11s9.5 4.5 9.5 11c0 3.4-1 6-2.3 8.5h-2.6c1.2-2.4 1.9-4.8 1.9-7.6 0-4.3-2.8-7-6.5-7s-6.5 2.7-6.5 7c0 2.8.7 5.2 1.9 7.6H12.8c-1.3-2.5-2.3-5.1-2.3-8.5z"];
const AV = (i: number) => { const a = AVS[((i % 8) + 8) % 8]; return { bg: a[0], skin: a[1], shirt: a[2], hc: a[3], hair: HAIR[a[4]] }; };

const TX = {
  weeks: { en: ["1 week", "{n} weeks"], fr: ["1 semaine", "{n} semaines"], ar: ["أسبوع واحد", "{n} أسابيع"] },
  launched: { en: "Launched {d}", fr: "Lancé en {d}", ar: "أُطلق في {d}" },
  plan: { en: "{N} weeks, week by week.", fr: "{N} semaines, semaine par semaine.", ar: "{N} أسابيع، أسبوعًا بأسبوع." },
  plan1: { en: "One week, day by day.", fr: "Une semaine, jour après jour.", ar: "أسبوع واحد، يومًا بيوم." },
  wk: { en: "W{n}", fr: "S{n}", ar: "{n}" },
  span1: { en: "Week {n}", fr: "Semaine {n}", ar: "الأسبوع {n}" },
  span: { en: "Weeks {a}–{b}", fr: "Semaines {a} à {b}", ar: "الأسابيع {a}–{b}" },
  screen: { en: "Screen {n}", fr: "Écran {n}", ar: "الشاشة {n}" },
  open: { en: "View {s} full screen", fr: "Voir {s} en plein écran", ar: "عرض {s} بملء الشاشة" },
  of: { en: "{n} of {m}", fr: "{n} sur {m}", ar: "{n} من {m}" },
  viewer: { en: "Screens of {w}", fr: "Écrans de {w}", ar: "شاشات {w}" },
  stars: { en: "{n} out of 5 stars", fr: "{n} sur 5 étoiles", ar: "{n} من 5 نجوم" },
  rating: { en: "Rating", fr: "Note", ar: "التقييم" },
  praised: { en: "Praised for", fr: "Points forts", ar: "أشاد بـ" },
  aspect: { en: { communication: "communication", design: "design", on_time: "on time" }, fr: { communication: "la communication", design: "le design", on_time: "les délais" }, ar: { communication: "التواصل", design: "التصميم", on_time: "الالتزام بالمواعيد" } },
  sampleQ: { en: "Operations lead, Fleetline (sample)", fr: "Responsable des opérations, Fleetline (exemple)", ar: "مسؤولة العمليات، Fleetline (مثال)" },
  facts: ["Timeline", "Team", "Languages", "Package"],
  storyK: ["The challenge", "Our approach", "The result"],
} as const;
const WORDS: Record<Lang, string[]> = {
  en: ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"],
  fr: ["", "Une", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix", "Onze", "Douze"],
  ar: ["", "أسبوع", "أسبوعان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر"],
};
/** Icons the phone board does not draw itself. */
const ICONS: Record<string, string> = {
  target: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M6 12a6 6 0 1 0 12 0a6 6 0 1 0-12 0M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  pentool: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.59 7.59M9 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  trend: "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6", x: "M18 6L6 18M6 6l12 12", left: "M15 18l-6-6 6-6", right: "M9 18l6-6-6-6",
  eye: "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
};
const SAMPLE_TAG: Record<Lang, string> = { en: "sample client", fr: "client fictif", ar: "عميل افتراضي" };
const SAMPLE_Q = "We see every milestone, every file and every invoice in one place. It is the first agency where I never had to chase an update.";

const pick = (t: L | undefined, l: Lang) => (t ? (t[l] || t.en || t.fr || t.ar || "").trim() : "");
const fill = (t: string, o: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(o[k] ?? ""));
const weeksT = (n: number, l: Lang) => (n === 1 ? TX.weeks[l][0] : fill(TX.weeks[l][1], { n }));

/** Who the page names: the client, or the description that stands in for it. */
export const whoOf = (x: PublicShowcase, l: Lang) => (x.study.anon ? pick(x.study.alias, l) || CAT_L[l][x.category] || "" : x.client);

let opener: HTMLElement | null = null;
/** While the full-size viewer is open, a key pressed before focus reaches it (the page is still
 *  settling) is handed to the viewer instead of being lost. */
let keyGuard: ((e: KeyboardEvent) => void) | null = null;
const KEYS = ["ArrowRight", "ArrowLeft", "Escape", "Home", "End"];
function guardKeys(on: boolean) {
  if (keyGuard) document.removeEventListener("keydown", keyGuard, true);
  keyGuard = null;
  if (!on) return;
  keyGuard = (e) => {
    const lb = document.querySelector(".cslb") as HTMLElement | null;
    if (!lb || lb.contains(document.activeElement) || !KEYS.includes(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    lb.focus();
    lb.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, bubbles: true, cancelable: true }));
  };
  document.addEventListener("keydown", keyGuard, true);
}
let downX: number | null = null;
let moved = false;

export function patchCase(name: string, v: Vals, self: Self | undefined, site: PublicSite, l: Lang) {
  const x = (self?.props?.cs as PublicShowcase | undefined) ?? null;
  if (!x) return;
  const S = x.study;
  const ic = { ...ICONS, ...((v.ic ?? {}) as Record<string, string>) };
  v.ic = ic;
  const st = self?.state ?? {};
  const set = (o: Record<string, unknown>) => self?.setState?.(o);
  const rtl = l === "ar";
  if (name === "mobile-case") {
    // the phone board was drawn in English only: give it the page's language and direction
    v.t = { ...((v.t ?? {}) as Record<string, unknown>), dir: rtl ? "rtl" : "ltr" };
    v.lang = l;
    const codes = ["en", "fr", "ar"];
    if (Array.isArray(v.langs)) v.langs = (v.langs as Array<Record<string, unknown>>).map((g, i) => ({ ...g, on: codes[i] === l, bg: codes[i] === l ? "#FFFFFF" : "transparent" }));
  }
  const who = whoOf(x, l);
  const sw = SW[x.swatch] ?? SW[0];
  const review = S.reviewId ? site.reviews.find((r) => r.id === S.reviewId) : undefined;

  // ---- hero
  v.csTitle = pick(x.title, l);
  v.csLede = pick(S.lede, l) || pick(x.outcome, l);
  v.csHasLede = !!v.csLede;
  v.csCat = CATS[x.category] ?? CATS[0];
  v.csWho = who;
  v.csInit = (who.trim()[0] || "B").toUpperCase();
  v.csAcc = sw[2];
  v.csSample = S.sample;
  const rating = review ? review.stars.toFixed(1) : S.sample ? "5.0" : "";
  v.csHasRating = !!rating;
  v.csRating = l === "fr" ? rating.replace(".", ",") : rating;
  v.csHasWeeks = S.weeks > 0;
  v.csWeeksT = S.weeks ? weeksT(S.weeks, l) : "";
  const launched = pick(S.launched, l);
  v.csHasLaunch = !!launched;
  v.csLaunchT = launched ? fill(TX.launched[l], { d: launched }) : "";

  // ---- product screens: real ones in browser and phone frames; the sample keeps the mockup's drawings until it has some
  const shots = x.shots;
  const n = shots.length;
  const cur = n ? ((Number(st.cs ?? 0) % n) + n) % n : 0;
  const mcur = n ? Math.min(n - 1, Math.max(0, Number(st.mcs ?? 0))) : 0;
  const capOf = (i: number) => pick(S.caps[i], l) || fill(TX.screen[l], { n: i + 1 });
  const go = (i: number) => set({ cs: ((i % n) + n) % n });
  const open = (i: number) => {
    if (typeof document !== "undefined") {
      opener = document.activeElement as HTMLElement | null;
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => (document.querySelector(".cslb") as HTMLElement | null)?.focus(), 30);
      guardKeys(true);
    }
    set({ cs: i, lb: true });
  };
  const close = () => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
      guardKeys(false);
      const back = opener;
      setTimeout(() => back?.focus?.(), 30);
    }
    set({ lb: false });
  };
  v.csReal = n > 0;
  v.csDemo = n === 0 && S.sample;
  v.csBg = sw[1];
  v.csHost = who;
  v.csMany = n > 1;
  const realCap = (i: number) => pick(S.caps[i], l);
  v.csCur = n ? realCap(cur) : "";
  v.csHasCur = !!v.csCur;
  v.csThCols = `repeat(${Math.min(Math.max(n, 3), 8)}, minmax(0, 1fr))`;
  v.csShots = shots.map((sh, i) => {
    const cap = capOf(i);
    return {
      cls: i === cur ? "on" : "", on: i === cur, hide: i !== cur, tab: i === cur ? 0 : -1, web: sh.kind === "web", phone: sh.kind === "phone",
      src: sh.src, alt: cap === fill(TX.screen[l], { n: i + 1 }) ? `${who}: ${cap}` : cap, w: sh.w || undefined, h: sh.h || undefined,
      load: i === 0 ? "eager" : "lazy", label: cap, cap: realCap(i), hasCap: !!realCap(i), openL: fill(TX.open[l], { s: cap }),
      open: () => open(i), pick: () => go(i), dw: i === mcur ? "18px" : "6px", dot: i === mcur ? "#0E1512" : "#C9CDC7",
    };
  });
  v.mScroll = (e: { currentTarget: HTMLElement }) => {
    const el = e.currentTarget;
    const i = Math.round(Math.abs(el.scrollLeft) / Math.max(1, el.clientWidth + 8));
    if (i !== mcur) set({ mcs: i });
  };
  v.csPrev = () => go(cur - 1);
  v.csNext = () => go(cur + 1);
  v.csOpen = () => n && open(cur);

  // full-screen viewer: arrows and swipe move, Escape or a click beside the screen closes, Tab stays inside
  const lb = !!st.lb && n > 0;
  v.lbOn = lb;
  v.lbAria = fill(TX.viewer[l], { w: who });
  v.lbCount = fill(TX.of[l], { n: cur + 1, m: n });
  v.lbCap = n ? realCap(cur) : "";
  v.lbSrc = n ? shots[cur].src : "";
  v.lbAlt = n ? (v.csShots as Array<{ alt: string }>)[cur].alt : "";
  v.lbKind = n && shots[cur].kind === "phone" ? "phone" : "";
  v.lbClose = close;
  v.lbPrev = () => go(cur - 1);
  v.lbNext = () => go(cur + 1);
  v.lbKey = (e: KeyboardEvent & { currentTarget: HTMLElement }) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(cur + ((e.key === "ArrowRight") !== rtl ? 1 : -1)); return; }
    if (e.key === "Home") { e.preventDefault(); go(0); return; }
    if (e.key === "End") { e.preventDefault(); go(n - 1); return; }
    if (e.key === "Tab") {
      const f = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("button"));
      if (!f.length) return;
      const a = document.activeElement, first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (a === first || a === e.currentTarget)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    }
  };
  v.lbDown = (e: PointerEvent) => { downX = e.clientX; moved = false; };
  v.lbUp = (e: PointerEvent) => {
    if (downX === null) return;
    const dx = e.clientX - downX;
    downX = null;
    if (Math.abs(dx) > 10) moved = true;
    if (Math.abs(dx) > 50 && n > 1) go(cur + ((dx < 0) !== rtl ? 1 : -1));
  };
  v.lbBg = (e: MouseEvent) => { if (!moved && e.target === e.currentTarget) close(); moved = false; };

  // ---- what we built, facts, the lead
  v.builtList = S.built.map((b) => pick(b, l)).filter(Boolean);
  v.csHasBuilt = (v.builtList as string[]).length > 0;
  v.built = v.builtList;
  const F = S.facts;
  v.facts = [F.timeline, F.team, F.langs, F.pkg].map((f, i) => ({ k: TX.facts[i], v: pick(f, l) })).filter((f) => f.v);
  v.csHasFacts = (v.facts as unknown[]).length > 0;
  v.mHasBuiltSec = !!(v.csHasBuilt || v.csHasFacts);
  v.csFactsPad = v.csHasBuilt ? "14px" : "0px";
  v.csFactsLine = v.csHasBuilt ? "1px solid #E8E8ED" : "none";
  const team = S.team.filter((t) => t.n.trim());
  v.csHasLead = team.length > 0;
  v.csLeadN = team[0]?.n ?? "";
  v.lead = AV(team[0]?.av ?? 0);
  v.mLeadInit = (team[0]?.n ?? "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  v.mWhoTag = S.sample ? `${who}, ${SAMPLE_TAG[l]}` : who;

  // ---- results and story
  const res = S.results.map((r) => ({ v: pick(r.v, l), l: pick(r.l, l) })).filter((r) => r.v || r.l);
  v.results = res;
  v.csHasResults = res.length > 0;
  v.csResCols = `repeat(${Math.max(1, res.length)}, minmax(0, 1fr))`;
  const icons = [ic.target, ic.pentool, ic.trend];
  v.story = S.story.map((s, i) => ({ k: TX.storyK[i] ?? "", h: TX.storyK[i] ?? "", icon: icons[i] ?? ic.target, i: icons[i] ?? ic.target, t: pick(s.t, l), p: pick(s.p, l) })).filter((s) => s.t || s.p);
  v.csHasStory = (v.story as unknown[]).length > 0;

  // ---- weeks
  const W = S.weeks;
  const phases = S.phases.filter((p) => pick(p.n, l) || pick(p.d, l));
  v.csHasPlan = W > 0 && phases.length > 0;
  v.csPlanH = W === 1 ? TX.plan1[l] : fill(TX.plan[l], { N: W <= 12 ? WORDS[l][W] : String(W) });
  const step = Math.ceil(Math.max(1, W) / 12);
  v.csWkGrid = `200px repeat(${Math.max(1, W)}, minmax(0, 1fr))`;
  v.weeks = Array.from({ length: Math.max(1, W) }, (_, i) => ({ t: i % step === 0 ? fill(TX.wk[l], { n: i + 1 }) : "" }));
  v.phases = phases.map((p, i) => {
    const c = PHASE_C[i % PHASE_C.length];
    const d = pick(p.d, l);
    const span = p.a === p.b ? fill(TX.span1[l], { n: p.a }) : fill(TX.span[l], { a: p.a, b: p.b });
    // the bar's words go inside it when they fit at the narrowest layout (a track of about 680px),
    // otherwise beside it, on the side with more room
    const room = ((p.b - p.a + 1) / W) * 680 - 24;
    const inside = !d || d.length * 6.6 <= room;
    const before = (p.a - 1) / W > 1 - p.b / W;
    const x = `${((p.a - 1) / W) * 100}%`;
    return {
      n: pick(p.n, l), d, hasD: !!d, span, x, w: `${((p.b - p.a + 1) / W) * 100}%`, c: c[0], f: c[1], bar: c[1] === "#FFFFFF" ? c[0] : c[1],
      inT: inside ? d : "", outT: inside ? "" : d, out: !inside,
      oS: before ? "auto" : `calc(${(p.b / W) * 100}% + 8px)`,
      oE: before ? `calc(${100 - ((p.a - 1) / W) * 100}% + 8px)` : "auto",
    };
  });
  v.stack = S.stack.map((t) => ({ t }));
  v.csHasStack = S.stack.length > 0;

  // ---- team and the client's review (the sample keeps the mockup's quote)
  v.team = team.map((t) => ({ n: t.n, r: pick(t.r, l), w: t.w ? weeksT(t.w, l) : "", hasW: t.w > 0, av: AV(t.av) }));
  v.mTeamRest = (v.team as unknown[]).slice(1);
  v.csHasTeam = team.length > 0;
  const stars = review ? review.stars : 5;
  const sq: Record<string, unknown> = {};
  for (let i = 1; i <= 5; i++) sq["s" + i] = i <= stars ? "#E0A526" : "#3B3A55";
  if (review) {
    const asp: Array<{ k: string; v: string }> = [{ k: TX.rating[l], v: `${review.stars}/5` }];
    const pr = review.aspects.map((a) => (TX.aspect[l] as Record<string, string>)[a]).filter(Boolean);
    if (pr.length) asp.push({ k: TX.praised[l], v: pr.join(l === "ar" ? "، " : ", ") });
    v.csQ = { q: review.q, n: review.n, r: [review.role, review.company].filter(Boolean).join(", "), ...sq, starsL: fill(TX.stars[l], { n: review.stars }), hasAsp: true, asp, aspCols: asp.length > 1 ? "auto 1fr" : "1fr" };
    v.client = AV(review.a);
  } else if (S.sample) {
    v.client = AV(1);
    v.csQ = { q: SAMPLE_Q, n: "Aminata S.", r: TX.sampleQ[l], ...sq, starsL: fill(TX.stars[l], { n: 5 }), hasAsp: true, asp: [["Communication", "5.0"], ["Quality", "5.0"], ["On time", "4.9"]].map(([k, val]) => ({ k, v: l === "fr" ? val.replace(".", ",") : val })), aspCols: "1fr 1fr 1fr" };
  }
  v.csHasQuote = !!v.csQ;
  v.csHasPeople = !!(v.csHasTeam || v.csHasQuote);
  v.csPeopleCols = v.csHasTeam && v.csHasQuote ? "1fr 1.2fr" : "minmax(0, 860px)";

  // ---- more work: the same kind first, then the rest
  const others = site.showcases.filter((y) => y.id !== x.id);
  const rel = [...others.filter((y) => y.category === x.category), ...others.filter((y) => y.category !== x.category)].slice(0, 3);
  v.related = rel.map((y) => {
    const s2 = SW[y.swatch] ?? SW[0];
    const img = (y.shots.find((s) => s.kind === "web") ?? y.shots[0])?.src ?? "";
    const w2 = whoOf(y, l);
    return { href: `/work/${y.slug}`, img, drawn: !img, bg: s2[1], fg: s2[2], screen: w2, client: w2, sub: [w2, CAT_L[l][y.category]].filter(Boolean).join(" · "), t: pick(y.title, l) };
  });
  v.csHasRel = rel.length > 0;
  void name;
}
