import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";

/**
 * What the public pages show from the studio: published showcases, the published logos and
 * home page figures, and the client reviews the team approved. Cached under the "site" tag;
 * every studio action that changes one of these calls updateTag("site").
 */
export type Tr = { en: string; fr: string; ar: string };
export type PublicSite = {
  showcases: Array<{ id: string; client: string; category: number; swatch: number; art: string; title: Tr; outcome: Tr }>;
  logos: Array<{ id: string; name: string; path: string; fill: string; file: boolean }>;
  stats: Array<{ v: string; l: Tr }>;
  reviews: Array<{ id: string; q: string; n: string; role: string; company: string; a: number; stars: number; featured: boolean }>;
};

export async function getPublicSite(): Promise<PublicSite | null> {
  "use cache";
  cacheTag("site");
  cacheLife("hours");
  try {
    const [showcases, published, reviews] = await Promise.all([
      db.showcase.findMany({ where: { published: true }, orderBy: [{ position: "asc" }, { createdAt: "asc" }] }),
      db.sitePublish.findUnique({ where: { id: 1 } }),
      db.review.findMany({
        where: { status: { in: ["published", "featured"] }, publicOk: true },
        orderBy: [{ createdAt: "desc" }],
        include: { user: true, project: { include: { client: true } } },
      }),
    ]);
    const content = (published?.content ?? null) as { logos?: PublicSite["logos"]; stats?: PublicSite["stats"] } | null;
    return {
      showcases: showcases.map((x) => ({ id: x.id, client: x.client, category: x.category, swatch: x.swatch, art: x.art, title: x.title as Tr, outcome: x.outcome as Tr })),
      logos: content?.logos ?? [],
      stats: content?.stats ?? [],
      reviews: reviews
        .filter((r) => r.text.trim())
        .sort((a, b) => Number(b.status === "featured") - Number(a.status === "featured"))
        .map((r) => {
          const parts = r.user.name.replace(/\(.*?\)/g, " ").trim().split(/\s+/);
          const n = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : parts[0];
          return { id: r.id, q: r.text, n, role: r.user.title ?? "", company: r.project.client.name.replace(/\s*\(.*?\)\s*/g, ""), a: r.user.avatar, stars: r.stars, featured: r.status === "featured" };
        }),
    };
  } catch {
    // No database (for example while building without one): the pages keep the board's own content.
    return null;
  }
}
