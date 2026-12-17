import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";
import { filePath, statFile } from "@/lib/storage";
import { shotsOf } from "@/lib/shots";

/** One product screen of a showcase: public once the showcase is published, the team only before. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string; n: string }> }) {
  const { id, n } = await ctx.params;
  const x = await db.showcase.findUnique({ where: { id } });
  const shot = x ? shotsOf(x.shots)[Number(n)] : undefined;
  if (!x || !shot) return new NextResponse("Not found", { status: 404 });
  if (!x.published) {
    const v = await getViewer();
    if (!v || !isTeam(v)) return new NextResponse("Not found", { status: 404 });
  }
  const size = await statFile(shot.key);
  const full = filePath(shot.key);
  if (size === null || !full) return new NextResponse("Not found", { status: 404 });
  const body = Readable.toWeb(createReadStream(full)) as ReadableStream;
  return new NextResponse(body, {
    headers: { "Content-Type": shot.mime, "Content-Length": String(size), "X-Content-Type-Options": "nosniff", "Cache-Control": x.published ? "public, max-age=300" : "private, no-store" },
  });
}
