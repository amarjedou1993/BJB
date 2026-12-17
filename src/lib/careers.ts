import { z } from "zod";
import { EMAIL_RE, PHONE_RE } from "@/lib/contact-schema";

/**
 * Careers: the roles BJB hires for and the applications people send. Pure helpers shared by the
 * site, the studio and the apply route (no database here).
 */
export type Tr = { en: string; fr: string; ar: string };
export const KINDS = ["full", "intern", "freelance"] as const;
export const PLACES = ["onsite", "hybrid", "remote"] as const;
export const TEAMS = ["design", "engineering", "ai", "product", "sales"] as const;
export const STAGES = ["new", "shortlisted", "interview", "offer", "hired", "declined"] as const;
export type Stage = (typeof STAGES)[number];

/** A CV is a PDF of at most 5 MB. */
export const MAX_CV = 5 * 1024 * 1024;
/** Applications and their CV are deleted this long after the last change. */
export const KEEP_MONTHS = 12;
export const keepUntil = (from = new Date()) => {
  const d = new Date(from);
  d.setUTCMonth(d.getUTCMonth() + KEEP_MONTHS);
  return d;
};

/** A role as the public Careers page shows it, in one language. */
export type PublicJob = {
  id: string; slug: string; kind: string; place: string; team: string;
  title: Tr; summary: Tr; tasks: Tr; needs: Tr; openedAt: string | null;
};

const tr = (x: unknown): Tr => {
  const o = (x && typeof x === "object" ? x : {}) as Partial<Tr>;
  return { en: String(o.en ?? ""), fr: String(o.fr ?? ""), ar: String(o.ar ?? "") };
};
/** The text in the reader's language, or the first one written. */
export const pick = (t: Tr, l: string) => (t[l as keyof Tr] || t.fr || t.en || t.ar || "").trim();
/** One item per line: blank lines and leading dashes or bullets dropped. */
export const lines = (s: string) => s.split(/\r?\n/).map((x) => x.replace(/^\s*[-•*·]\s*/, "").trim()).filter(Boolean);

export function publicJob(j: { id: string; slug: string; kind: string; place: string; team: string; title: unknown; summary: unknown; tasks: unknown; needs: unknown; openedAt: Date | null }): PublicJob {
  return {
    id: j.id, slug: j.slug, kind: j.kind, place: j.place, team: j.team,
    title: tr(j.title), summary: tr(j.summary), tasks: tr(j.tasks), needs: tr(j.needs),
    openedAt: j.openedAt ? j.openedAt.toISOString() : null,
  };
}

/** A slug from the English (or French) title: "Senior Flutter developer" -> "senior-flutter-developer". */
export function slugify(s: string) {
  return s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "role";
}

/** What the apply form sends (the CV comes separately, as a file). */
export const applySchema = z.object({
  jobId: z.string().max(40).optional().default(""),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().min(1).max(200).regex(EMAIL_RE),
  phone: z.string().trim().max(30).optional().default("").refine((v) => !v || PHONE_RE.test(v.replace(/[\s.-]/g, ""))),
  link: z.string().trim().max(300).optional().default("").refine((v) => !v || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v)),
  message: z.string().trim().min(20).max(3000),
  locale: z.enum(["fr", "ar", "en"]),
});

const trIn = (max: number, min = 0) => z.object({
  en: z.string().trim().max(max), fr: z.string().trim().max(max), ar: z.string().trim().max(max),
}).refine((t) => !min || [t.en, t.fr, t.ar].some((x) => x.length >= min));

/** What the studio's role editor sends. At least one language must be written. */
export const jobSchema = z.object({
  id: z.string().max(40).optional(),
  kind: z.enum(KINDS),
  place: z.enum(PLACES),
  team: z.enum(TEAMS),
  title: trIn(90, 3),
  summary: trIn(300, 10),
  tasks: trIn(3000, 10),
  needs: trIn(3000, 10),
});

/** Is the file a PDF? Checks the first bytes, not the name. */
export const isPdf = (head: Uint8Array) => head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46;
