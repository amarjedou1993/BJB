import "server-only";
import { shotsOf } from "@/lib/shots";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { MAX_STORIES } from "@/lib/story-look";
import { studyOf, type Study } from "@/lib/study";
import { publicJob, type PublicJob } from "@/lib/careers";

/**
 * What the public pages show from the studio: published showcases and client stories, the
 * published logos and home page figures, and the client reviews the team approved. Cached under the "site" tag;
 * every studio action that changes one of these calls updateTag("site").
 */
export type Tr = { en: string; fr: string; ar: string };
export type PublicShowcase = { id: string; slug: string; client: string; category: number; swatch: number; art: string; title: Tr; outcome: Tr; shots: Array<{ src: string; kind: "web" | "phone"; w: number; h: number }>; study: Study; published: boolean };
export type PublicSite = {
  showcases: PublicShowcase[];
  logos: Array<{ id: string; name: string; path: string; fill: string; file: boolean }>;
  stats: Array<{ v: string; l: Tr }>;
  reviews: Array<{ id: string; q: string; n: string; role: string; company: string; a: number; stars: number; featured: boolean; aspects: string[] }>;
  stories: Array<{ id: string; name: string; company: string; avatar: number; swatch: number; icon: string; role: Tr; quote: Tr; statLabel: Tr; statValue: Tr; metrics: Array<{ v: Tr; l: Tr }>; video: boolean; secs: number }>;
  /** Average stars and count of every approved review, named or not */
  score: { avg: number; n: number };
  /** Open roles, for the Careers page (the footer links to it only while there is one) */
  jobs: PublicJob[];
};

export async function getPublicSite(): Promise<PublicSite | null> {
  "use cache";
  cacheTag("site");
  cacheLife("hours");
  try {
    const [showcases, published, reviews, stories, score, jobs] = await Promise.all([
      db.showcase.findMany({ where: { published: true }, orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
      db.sitePublish.findUnique({ where: { id: 1 } }),
      db.review.findMany({
        where: { status: { in: ["published", "featured"] }, publicOk: true },
        orderBy: [{ createdAt: "desc" }],
        include: { user: true, project: { include: { client: true } } },
      }),
      db.story.findMany({ where: { published: true }, orderBy: [{ position: "asc" }, { createdAt: "asc" }], take: MAX_STORIES }),
      db.review.aggregate({ where: { status: { in: ["published", "featured"] } }, _avg: { stars: true }, _count: true }),
      db.jobPost.findMany({ where: { status: "open" }, orderBy: [{ position: "asc" }, { openedAt: "desc" }] }),
    ]);
    const content = (published?.content ?? null) as { logos?: PublicSite["logos"]; stats?: PublicSite["stats"] } | null;
    return {
      showcases: showcases.map(publicShowcase),
      logos: content?.logos ?? [],
      stats: content?.stats ?? [],
      stories: stories.map((x) => ({
        id: x.id, name: x.name, company: x.company, avatar: x.avatar, swatch: x.swatch, icon: x.icon,
        role: x.role as Tr, quote: x.quote as Tr, statLabel: x.statLabel as Tr, statValue: x.statValue as Tr,
        metrics: (x.metrics as Array<{ v: Tr; l: Tr }>) ?? [], video: !!x.videoKey, secs: x.videoSecs ?? 0,
      })),
      score: { avg: score._avg.stars ?? 0, n: score._count },
      jobs: jobs.map(publicJob),
      reviews: reviews
        .filter((r) => r.text.trim())
        .sort((a, b) => Number(b.status === "featured") - Number(a.status === "featured"))
        .map((r) => {
          const parts = r.user.name.replace(/\(.*?\)/g, " ").trim().split(/\s+/);
          const n = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];
          return { id: r.id, q: r.text, n, role: r.user.title ?? "", company: r.project.client.name.replace(/\s*\(.*?\)\s*/g, ""), a: r.user.avatar, stars: r.stars, featured: r.status === "featured", aspects: r.aspects };
        }),
    };
  } catch {
    // No database (for example while building without one): the pages keep the board's own content.
    return null;
  }
}

type ShowcaseRow = { id: string; slug: string | null; client: string; category: number; swatch: number; art: string; title: unknown; outcome: unknown; shots: unknown; study: unknown; published: boolean };

/** A showcase as the public pages draw it: its work card and its case study page. */
export function publicShowcase(x: ShowcaseRow): PublicShowcase {
  return {
    id: x.id, slug: x.slug ?? x.id, client: x.client, category: x.category, swatch: x.swatch, art: x.art, title: x.title as Tr, outcome: x.outcome as Tr,
    shots: shotsOf(x.shots).map((sh, n) => ({ src: `/api/site/showcase/${x.id}/shot/${n}?k=${sh.key.slice(-8)}`, kind: sh.kind, w: sh.w, h: sh.h })),
    study: studyOf(x.study), published: x.published,
  };
}

/** Every showcase address, drafts included: an unknown one is a plain 404, a draft waits for the team check. */
export async function showcaseSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("site");
  cacheLife("hours");
  try {
    return (await db.showcase.findMany({ select: { slug: true } })).map((x) => x.slug ?? "").filter(Boolean);
  } catch {
    return [];
  }
}
