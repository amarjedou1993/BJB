import "dotenv/config";
import pg from "pg";

/** Reads one value straight from the database, to check what the app saved. */
export async function one<T = Record<string, unknown>>(sql: string, args: unknown[] = []): Promise<T | undefined> {
  const c = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await c.connect();
  try {
    return (await c.query(sql, args)).rows[0] as T | undefined;
  } finally {
    await c.end();
  }
}

/** The id of the test client's sample project. */
export const e2eProjectId = async () =>
  (await one<{ id: string }>(
    `select p.id from "Project" p join "Client" c on c.id = p."clientId" where c.name = 'Fleetline Logistics (tests)' limit 1`,
  ))!.id;
