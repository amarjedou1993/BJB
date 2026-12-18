import type { PublicSite } from "@/lib/site-content";
import { STORY_ICONS, STORY_SWATCHES } from "@/lib/story-look";
import { patchCase, whoOf } from "./case-patch";

/**
 * Puts the studio's content (src/lib/site-content.ts) into the public boards: the work cards,
 * the logo strip, the home page figures, the client stories and the review wall. The admin edits these in
 * Showcases, Site content and Reviews. Without a database the boards keep their own content.
 */
type Vals = Record<string, unknown>;
type Self = { props?: Record<string, unknown>; state?: Record<string, unknown>; setState?: (o: Record<string, unknown>) => void };
type Lang = "en" | "fr" | "ar";

export const PUBLIC_BOARDS = new Set([
  "main", "mobile-home", "work-index", "services", "packages", "how-we-work", "about", "contact",
  "privacy", "terms", "careers", "client-space", "not-found", "ai", "case-study", "mobile-case",
]);

/** Category of a showcase: label on the card and the work page filter it belongs to. */
export const CATS: Array<[string, string]> = [["Web platform", "web"], ["Mobile app", "mobile"], ["AI assistant", "ai"], ["Design system", "ds"]];
/** Card colours: [name, public card background, light chip, accent]. */
export const SWATCHES: Array<[string, string, string, string]> = [
  ["Navy", "#29275F", "#E9E9F3", "#29275F"],
  ["Night", "#14132E", "#E4E4EC", "#14132E"],
  ["Saffron", "linear-gradient(160deg,#EDC163 0%,#C98A12 100%)", "#FBF1DA", "#C27A00"],
  ["Sky", "linear-gradient(160deg,#E3EEF5 0%,#C7DCEA 100%)", "#E6F1F7", "#0E5A8A"],
  ["Violet", "linear-gradient(160deg,#EEF2FA 0%,#DCE4F3 100%)", "#F1ECFB", "#6B3FA0"],
  ["Sand", "linear-gradient(160deg,#F5EBD6 0%,#E6D3AE 100%)", "#F5EBD6", "#8A6A2F"],
];
/** The drawing on the card, and the small tag that goes with it. */
export const ARTS: Array<[string, string]> = [["map", "Maps"], ["learn", "Offline"], ["chat", "Arabic NLP"], ["energy", "AI"], ["health", "Payments"], ["ds", "UI kit"]];

const N_PROJECTS: Record<Lang, [string, string]> = { en: ["1 project", "{n} projects"], fr: ["1 projet", "{n} projets"], ar: ["مشروع واحد", "{n} مشاريع"] };
const AVS = [["#E8EBFF", "#C68B5E", "#2E3BB8", "#2A1A12", 0], ["#FFF1D6", "#8D5A3B", "#12142B", "#1B120D", 1], ["#E4F4EC", "#E0B48F", "#11795A", "#3A2A20", 0], ["#FCE8E4", "#A86B45", "#B4462F", "#20140F", 1], ["#EAF2FA", "#6B4430", "#0E5A8A", "#120C08", 0], ["#F1ECFB", "#D9A579", "#6B3FA0", "#2B1D15", 1], ["#F4F4F6", "#B5784F", "#3D4054", "#18110C", 0], ["#FFF5E9", "#7A4A2F", "#C27A00", "#140D09", 1]] as const;
const HAIR = ["M13 16.5c0-5.2 3.2-8.5 7-8.5s7 3.3 7 8.5c-1.4-2.8-3.6-4-7-4s-5.6 1.2-7 4z", "M10.5 19.5c0-6.5 4.2-11 9.5-11s9.5 4.5 9.5 11c0 3.4-1 6-2.3 8.5h-2.6c1.2-2.4 1.9-4.8 1.9-7.6 0-4.3-2.8-7-6.5-7s-6.5 2.7-6.5 7c0 2.8.7 5.2 1.9 7.6H12.8c-1.3-2.5-2.3-5.1-2.3-8.5z"];
const AV = (i: number) => { const a = AVS[((i % 8) + 8) % 8]; return { bg: a[0], skin: a[1], shirt: a[2], hc: a[3], hair: HAIR[a[4]] }; };

const pick = (t: { en: string; fr: string; ar: string }, l: Lang) => (t[l] || t.en || t.fr || t.ar || "").trim();

/** One work card in the shape the public boards draw. */
export function workCard(x: PublicSite["showcases"][number], l: Lang) {
  const cat = CATS[x.category] ?? CATS[0];
  const art = ARTS.find((a) => a[0] === x.art) ?? ARTS[1];
  return { id: x.id, href: `/work/${x.slug}`, client: whoOf(x, l), line: pick(x.title, l), out: pick(x.outcome, l), k1: cat[0], k2: art[1], cats: [cat[1]], type: art[0], bg: (SWATCHES[x.swatch] ?? SWATCHES[0])[1], shots: x.shots ?? [] };
}

/** The real screens of a showcase, as the browser and phone frames of its card play them:
 * each screen shows for eight seconds (a long one scrolls slowly), then the next fades in. */
function framesOf(w: ReturnType<typeof workCard>) {
  const play = (list: typeof w.shots) =>
    list.map((sh, i) => ({ src: sh.src, alt: `${w.client}: ${w.line}`.slice(0, 160), anim: list.length > 1 ? `wkf${Math.min(list.length, 8)}` : "none", dl: `${i * 8}s`, t: `${list.length * 8}s` }));
  const webShots = play(w.shots.filter((x) => x.kind === "web").slice(0, 8));
  const phoneShots = play(w.shots.filter((x) => x.kind === "phone").slice(0, 8));
  const hasShots = webShots.length + phoneShots.length > 0;
  return { hasShots, hasWeb: webShots.length > 0, hasPhone: phoneShots.length > 0, webShots, phoneShots, devCls: webShots.length && phoneShots.length ? "both" : "" };
}

/** Repeats a short list until it fills a marquee row, then doubles it for the loop. */
function row<T>(list: T[], min = 5) {
  if (!list.length) return list;
  const out: T[] = [];
  while (out.length < min) out.push(...list);
  return out.concat(out);
}

const CASE_L: Record<Lang, string> = { en: "Case study", fr: "Étude de cas", ar: "دراسة حالة" };
const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const NO_WORK: Record<Lang, string> = { en: "No project matches “{q}”", fr: "Aucun projet ne correspond à « {q} »", ar: "لا يوجد مشروع يطابق «{q}»" };

const WATCH: Record<Lang, string> = { en: "Watch {n}’s story", fr: "Voir l’histoire de {n}", ar: "شاهد قصة {n}" };
const AVG: Record<Lang, [string, string, string]> = {
  en: ["Average from 1 review", "Average from {n} reviews", "{a} out of 5 stars"],
  fr: ["Moyenne sur 1 avis", "Moyenne sur {n} avis", "{a} sur 5 étoiles"],
  ar: ["المتوسط من تقييم واحد", "المتوسط من {n} تقييمات", "{a} من 5 نجوم"],
};
const fmtAvg = (a: number, l: Lang) => (l === "fr" ? a.toFixed(1).replace(".", ",") : a.toFixed(1));
const secsL = (n: number) => (n ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}` : "");
const first = (name: string) => { const w = name.trim().split(/\s+/); return /^(dr|pr)\.?$/i.test(w[0] ?? "") && w[1] ? `${w[0]} ${w[1]}` : w[0] ?? ""; };

/** The client stories on the home page: the board's player, tabs and auto-advance, on the studio's stories. */
function patchStories(v: Vals, self: Self | undefined, site: PublicSite, l: Lang) {
  const S = site.stories;
  const sc = site.score;
  v.rsScore = sc.n > 0;
  if (sc.n > 0) {
    const a = Math.round(sc.avg * 10) / 10;
    v.rsAvg = fmtAvg(a, l);
    v.rsAvgT = sc.n === 1 ? AVG[l][0] : AVG[l][1].replace("{n}", String(sc.n));
    v.rsAvgL = AVG[l][2].replace("{a}", fmtAvg(a, l));
    for (let i = 1; i <= 5; i++) v["rs" + "S" + i] = i <= Math.round(a) ? "#E0A526" : "#D9D9E3";
  }
  v.hasStories = S.length > 0;
  if (!S.length) { v.vidOn = false; return; }
  const n = S.length;
  const st = (Number(self?.state?.st ?? 0) % n + n) % n;
  const sk = Number(self?.state?.sk ?? 0);
  const set = (o: Record<string, unknown>) => self?.setState?.(o);
  const x = S[st];
  const sw = STORY_SWATCHES[x.swatch] ?? STORY_SWATCHES[0];
  const mets = x.metrics.map((m) => ({ v: pick(m.v, l), l: pick(m.l, l) })).filter((m) => m.v || m.l);
  const statV = pick(x.statValue, l), statL = pick(x.statLabel, l);
  v.story = {
    n: x.name, r: pick(x.role, l), co: x.company, av: AV(x.avatar), bg: sw[1], dot: sw[2], len: secsL(x.secs),
    sk: statL, sv: statV, icon: (STORY_ICONS.find((i) => i[0] === x.icon) ?? STORY_ICONS[0])[2], q: pick(x.quote, l),
    watch: WATCH[l].replace("{n}", first(x.name)), mets, hasStat: !!(statV || statL), hasMets: mets.length > 0,
    metCols: `repeat(${Math.max(1, mets.length)},1fr)`, hasVid: x.video,
    play: () => set({ vid: x.id, pzWas: !!self?.state?.pz, pz: true }),
  };
  v.stories = S.map((y, i) => ({
    n: y.name, co: y.company, av: AV(y.avatar), on: st === i, cls: st === i ? "on" : "", pg: st === i ? (sk % 2 ? "pA" : "pB") : "",
    pick: () => set({ st: i, sk: sk + 1 }),
    end: () => { if ((Number(self?.state?.st ?? 0) % n + n) % n === i && !self?.state?.vid) set({ st: (i + 1) % n, sk: Number(self?.state?.sk ?? 0) + 1 }); },
  }));
  v.rsCols = `repeat(${n <= 4 ? n : 3},minmax(0,1fr))`;
  const vid = String(self?.state?.vid ?? "");
  const playing = S.find((y) => y.id === vid && y.video);
  const close = () => set({ vid: "", pz: !!self?.state?.pzWas });
  v.vidOn = !!playing;
  v.vidSrc = playing ? `/api/site/story/${playing.id}/video` : "";
  v.vidClose = close;
  v.vidBg = (e: { target: unknown; currentTarget: unknown }) => { if (e.target === e.currentTarget) close(); };
  v.vidKey = (e: { key: string }) => { if (e.key === "Escape") close(); };
}

export function patchPublic(name: string, v: Vals, self: Self | undefined, site: PublicSite | null, lang: string): Vals {
  if (!site || !PUBLIC_BOARDS.has(name)) return v;
  const l = (["en", "fr", "ar"].includes(lang) ? lang : "en") as Lang;
  const cards = site.showcases.map((x) => workCard(x, l));

  if (name === "case-study" || name === "mobile-case") patchCase(name, v, self, site, l);

  // footer: Careers joins the Company column while a role is open
  if (Array.isArray(v.footCols) && site.jobs?.length) {
    v.footCols = (v.footCols as Array<Record<string, unknown>>).map((c) => (c.ah === "About.dc.html" ? { ...c, e: "Careers", eh: "/careers" } : c));
  }

  // footer: "Case study" opens the first project on the site
  if (Array.isArray(v.footCols) && site.showcases.length) {
    const f = site.showcases[0];
    v.footCols = (v.footCols as Array<Record<string, unknown>>).map((c) => (c.ch === "CaseStudy.dc.html" ? { ...c, c: `${CASE_L[l]}: ${whoOf(f, l)}`, ch: `/work/${f.slug}` } : c));
  }

  if (name === "mobile-home") {
    if (Array.isArray(v.logos) && site.logos.length) v.logos = site.logos.map((g) => g.name);
    if (Array.isArray(v.stats) && site.stats.length === 4) {
      const old = v.stats as Array<Record<string, unknown>>;
      v.stats = site.stats.map((st, i) => ({ ...old[i], v: st.v, l: pick(st.l, l) }));
    }
    if (Array.isArray(v.works)) {
      v.works = site.showcases.slice(0, 3).map((x) => { const sw = SWATCHES[x.swatch] ?? SWATCHES[0]; return { href: `/work/${x.slug}`, t: whoOf(x, l), d: pick(x.title, l), k: (CATS[x.category] ?? CATS[0])[0], bg: sw[1], c: sw[3] }; });
    }
    return v;
  }

  // logo strip (home)
  if (site.logos.length) {
    const L = site.logos.map((g) => ({ name: g.name, path: g.path, fill: g.fill, img: g.file ? `/api/site/logo/${g.id}` : "" }));
    if (Array.isArray(v.logos)) v.logos = [...L, ...L];
    if (Array.isArray(v.logos2)) { const R = [...L].reverse(); v.logos2 = [...R, ...R]; }
  }

  // home figures
  if (site.stats.length === 4) {
    if (Array.isArray(v.stats)) {
      const old = v.stats as Array<Record<string, unknown>>;
      v.stats = site.stats.map((st, i) => ({ ...old[i], v: st.v, l: pick(st.l, l) }));
    }
    ["tsa", "tsb", "tsc", "tsd"].forEach((k, i) => {
      if (v[k] && typeof v[k] === "object") v[k] = { ...(v[k] as object), v: site.stats[i].v, l: pick(site.stats[i].l, l) };
    });
  }

  if (name === "main" && "stories" in v) patchStories(v, self, site, l);

  // review wall: approved reviews, featured first; none yet, no wall (never the sample reviews)
  if ("hasWall" in v) v.hasWall = site.reviews.length > 0;
  if (Array.isArray(v.rw1) && site.reviews.length) {
    const R = site.reviews.map((r) => {
      const st: Record<string, string> = {};
      for (let i = 1; i <= 5; i++) st["s" + i] = i <= r.stars ? "#E0A526" : "#D9D9E3";
      return { q: r.q, n: r.n, r: [r.role, r.company].filter(Boolean).join(", "), av: AV(r.a), ...st };
    });
    const half = Math.ceil(R.length / 2);
    const a = R.slice(0, half), b = R.length > 1 ? R.slice(half) : R;
    v.rw1 = row(a);
    v.rw2 = row(b.length ? b : a);
  }

  // work cards: the home page shows the first three, the other pages filter by category
  if (Array.isArray(v.works)) {
    const filt = String(self?.state?.filt ?? "all");
    // the Work page search: every word typed must appear in the client, the line, the outcome or the kind
    const wq = String(self?.state?.wq ?? "");
    const words = fold(wq).split(/\s+/).filter(Boolean);
    const hit = (w: (typeof cards)[number]) => words.every((x) => fold([w.client, w.line, w.out, w.k1, w.k2].join(" ")).includes(x));
    const list = name === "main" ? cards.slice(0, 3) : cards.filter((w) => (filt === "all" || w.cats.includes(filt)) && hit(w));
    if (name !== "main" && self?.setState) {
      v.wq = wq;
      v.onWq = (e: { target: { value: string } }) => self.setState!({ wq: e.target.value });
      v.wqClear = () => self.setState!({ wq: "", filt: "all" });
      v.wqOn = wq.length > 0;
      v.noWorks = list.length === 0;
      v.noWorksT = NO_WORK[l].replace("{q}", wq.trim());
    }
    const even = list.length % 2 === 0;
    v.works = list.map((w, i) => {
      const full = i === 0 || (even && i === list.length - 1);
      const fr = framesOf(w), art = (t: string) => !fr.hasShots && w.type === t;
      return { ...w, ...fr, span: full ? "1 / -1" : "auto", h: full ? "600px" : "460px", dl: (i * 0.06).toFixed(2) + "s", isMap: art("map"), isLearn: art("learn"), isChat: art("chat"), isEnergy: art("energy"), isHealth: art("health"), isDs: art("ds") };
    });
    if ("worksN" in v) v.worksN = list.length === 1 ? N_PROJECTS[l][0] : N_PROJECTS[l][1].replace("{n}", String(list.length));
  }
  return v;
}
