import pg from "pg";

const g = globalThis as unknown as { slugPool?: pg.Pool };
const pool = () => (g.slugPool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 2 }));

/**
 * Whether a case study address is unused, a draft or on the site. The proxy asks before
 * /work/{slug} renders, so an unknown address (or a draft, for a visitor who is not signed in)
 * answers a real 404 instead of a streamed page. If the database cannot answer, the page decides
 * (it calls notFound() itself).
 */
export async function slugState(slug: string): Promise<"none" | "draft" | "live"> {
  try {
    const r = await pool().query<{ published: boolean }>(`select published from "Showcase" where slug = $1 limit 1`, [slug]);
    if (!r.rows.length) return "none";
    return r.rows[0].published ? "live" : "draft";
  } catch {
    return "live";
  }
}
