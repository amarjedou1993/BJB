import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";
import { putFile } from "@/lib/storage";
import { MAX_SHOTS, SHOT_MAX, SHOT_TYPES, shotsOf } from "@/lib/shots";

/**
 * Adds a product screen to a showcase (multipart form: file, kind web|phone, w, h), for the BJB
 * team only. The site shows it in a browser or phone frame.
 */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const v = await getViewer();
  if (!v) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!isTeam(v)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const { id } = await ctx.params;
  const x = await db.showcase.findUnique({ where: { id } });
  if (!x) return NextResponse.json({ error: "bad" }, { status: 404 });
  const shots = shotsOf(x.shots);
  if (shots.length >= MAX_SHOTS) return NextResponse.json({ error: "full" }, { status: 409 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "bad" }, { status: 400 });
  if (!SHOT_TYPES.includes(file.type)) return NextResponse.json({ error: "type" }, { status: 415 });
  if (file.size === 0 || file.size > SHOT_MAX) return NextResponse.json({ error: "size" }, { status: 413 });
  const num = (k: string) => { const n = Math.round(Number(form?.get(k) ?? 0)); return Number.isFinite(n) && n > 0 && n < 40000 ? n : 0; };
  const w = num("w"), h = num("h");
  // a tall, narrow screen is a phone screen unless the team said otherwise
  const kind = form?.get("kind") === "phone" || form?.get("kind") === "web" ? (form.get("kind") as "web" | "phone") : w && h && w < 700 ? "phone" : "web";
  const key = await putFile(file, "site/showcases");
  await db.showcase.update({ where: { id }, data: { shots: [...shots, { key, kind, mime: file.type, w, h }] } });
  if (x.published) revalidateTag("site", { expire: 0 });
  return NextResponse.json({ ok: true, n: shots.length });
}
