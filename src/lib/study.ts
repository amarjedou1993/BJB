/**
 * The case study page of a showcase (/work/{slug}), as the studio edits it in Showcases.
 * Every text has its English, French and Arabic version; an empty part hides its section on the page.
 */
export type L = { en: string; fr: string; ar: string };
export type Study = {
  /** One or two sentences under the title */
  lede: L;
  /** When it went live, as written on the page ("November 2026") */
  launched: L;
  /** Hide the client's name (government work): the page shows `alias` instead */
  anon: boolean;
  alias: L;
  /** "What we built" list */
  built: L[];
  /** The facts under it: timeline, team, languages, package */
  facts: { timeline: L; team: L; langs: L; pkg: L };
  /** Up to four big figures */
  results: Array<{ v: L; l: L }>;
  /** The challenge, our approach, the result */
  story: Array<{ t: L; p: L }>;
  /** Length in weeks, and the phases drawn on the week grid (weeks a to b, counted from 1) */
  weeks: number;
  phases: Array<{ n: L; a: number; b: number; d: L }>;
  /** "Built with" chips */
  stack: string[];
  /** The team; the first person led the project */
  team: Array<{ n: string; r: L; w: number; av: number }>;
  /** An approved client review shown next to the team */
  reviewId: string;
  /** Captions of the product screens, in the order of the screens */
  caps: L[];
  /** The mockup's sample (Fleetline): drawn screens until real ones are uploaded, and "sample" notes */
  sample: boolean;
};

export const MAX = { built: 8, results: 4, story: 3, phases: 8, stack: 12, team: 8, weeks: 52 } as const;
export const E: L = { en: "", fr: "", ar: "" };

const str = (x: unknown, n = 400) => (typeof x === "string" ? x.slice(0, n) : "");
const tr = (x: unknown, n = 400): L => {
  const o = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
  return { en: str(o.en, n), fr: str(o.fr, n), ar: str(o.ar, n) };
};
const arr = (x: unknown) => (Array.isArray(x) ? x : []);
const int = (x: unknown, lo: number, hi: number, d: number) => {
  const n = Math.round(Number(x));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d;
};

/** Reads a stored study whatever its age: missing parts come back empty. */
export function studyOf(raw: unknown): Study {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const f = (o.facts && typeof o.facts === "object" ? o.facts : {}) as Record<string, unknown>;
  const weeks = int(o.weeks, 0, MAX.weeks, 0);
  return {
    lede: tr(o.lede, 600), launched: tr(o.launched, 60), anon: o.anon === true, alias: tr(o.alias, 80),
    built: arr(o.built).slice(0, MAX.built).map((x) => tr(x, 120)),
    facts: { timeline: tr(f.timeline, 80), team: tr(f.team, 80), langs: tr(f.langs, 80), pkg: tr(f.pkg, 80) },
    results: arr(o.results).slice(0, MAX.results).map((x) => ({ v: tr((x as { v?: unknown })?.v, 24), l: tr((x as { l?: unknown })?.l, 120) })),
    story: arr(o.story).slice(0, MAX.story).map((x) => ({ t: tr((x as { t?: unknown })?.t, 160), p: tr((x as { p?: unknown })?.p, 1200) })),
    weeks,
    phases: arr(o.phases).slice(0, MAX.phases).map((x) => {
      const p = (x ?? {}) as Record<string, unknown>;
      const a = int(p.a, 1, Math.max(1, weeks), 1);
      return { n: tr(p.n, 60), a, b: int(p.b, a, Math.max(1, weeks), a), d: tr(p.d, 80) };
    }),
    stack: arr(o.stack).map((x) => str(x, 40).trim()).filter(Boolean).slice(0, MAX.stack),
    team: arr(o.team).slice(0, MAX.team).map((x) => {
      const p = (x ?? {}) as Record<string, unknown>;
      return { n: str(p.n, 60), r: tr(p.r, 60), w: int(p.w, 0, MAX.weeks, 0), av: int(p.av, 0, 7, 0) };
    }),
    reviewId: str(o.reviewId, 40),
    caps: arr(o.caps).slice(0, 8).map((x) => tr(x, 60)),
    sample: o.sample === true,
  };
}

/** A web address part made from a client name: "Saltpan Energy" becomes "saltpan-energy". */
export function slugify(t: string) {
  return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
export const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])?$/;

/** The case study drawn in the mockup (Fleetline, a sample client), in the three languages. */
export function sampleStudy(t: (en: string) => L): Study {
  const T = (x: string) => t(x);
  return {
    lede: T("A courier company in Nouakchott was assigning orders by phone. We built a dispatch board and a driver app that do it in under a minute."),
    launched: { en: "November 2026", fr: "novembre 2026", ar: "نوفمبر 2026" }, anon: false, alias: E,
    built: ["Dispatch web board", "Driver app for Android", "Closest-driver matching", "Arabic, French and English", "Weekly reports for managers"].map(T),
    facts: { timeline: T("10 weeks, 4 milestones"), team: T("4 people, led by Moussa K."), langs: T("Arabic, French, English"), pkg: T("Standard") },
    results: [["< 1 min", "From new order to assigned driver"], ["−88%", "Fewer calls to the office"], ["40", "Trucks on the app from day one"], ["3", "Languages: Arabic, French, English"]].map(([v, l]) => ({ v: T(v), l: T(l) })),
    story: [
      ["Every order started with a phone call.", "Fleetline runs 40 trucks across Nouakchott. Dispatchers phoned drivers one by one to find someone free, and nobody could tell a client when their delivery would arrive."],
      ["We rode along before we drew a screen.", "Two days in the trucks showed us what drivers need: big buttons, Arabic first, and an app that keeps working when the signal drops. We designed the driver app around one action per screen, and the dispatch board around the map."],
      ["Orders now reach the closest driver on their own.", "The board picks the best free driver by distance and load. Dispatchers step in only when something goes wrong, and clients get a live link to follow their delivery."],
    ].map(([a, b]) => ({ t: T(a), p: T(b) })),
    weeks: 10,
    phases: ([["Discovery", 1, 2, "Ride-alongs, scope"], ["UX and flows", 2, 3, "Driver and dispatcher flows"], ["Key screens", 3, 5, "48 screens, 3 languages"], ["Build", 4, 9, "Weekly demos on staging"], ["Pilot and launch", 9, 10, "10 trucks, then 40"]] as const).map(([n, a, b, d]) => ({ n: T(n), a, b, d: T(d) })),
    stack: ["Next.js", "React Native", "PostgreSQL", "Prisma", "Mapbox", "Socket events", "Expo push", "Cloudflare"],
    team: ([["Moussa K.", "Product lead", 10, 4], ["Aïcha B.", "UI/UX designer", 6, 1], ["Yahya S.", "Full-stack engineer", 8, 0], ["Ely T.", "Mobile engineer", 8, 6]] as const).map(([n, r, w, av]) => ({ n, r: T(r), w, av })),
    reviewId: "", caps: [], sample: true,
  };
}
