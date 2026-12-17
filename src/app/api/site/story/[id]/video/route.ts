import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";
import { filePath, putFile, removeFile, statFile } from "@/lib/storage";
import { STORY_VIDEO_MAX, STORY_VIDEO_TYPES } from "@/lib/story-look";

/**
 * A client story's video. GET plays it (public once the story is published, the team only
 * before) and answers range requests, so browsers can seek. POST uploads or replaces it
 * (multipart form: file, secs), for the BJB team only.
 */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const x = await db.story.findUnique({ where: { id } });
  if (!x?.videoKey || !x.videoMime) return new NextResponse("Not found", { status: 404 });
  if (!x.published) {
    const v = await getViewer();
    if (!v || !isTeam(v)) return new NextResponse("Not found", { status: 404 });
  }
  const size = await statFile(x.videoKey);
  const full = filePath(x.videoKey);
  if (size === null || !full) return new NextResponse("Not found", { status: 404 });
  const head = { "Content-Type": x.videoMime, "Accept-Ranges": "bytes", "Cache-Control": x.published ? "public, max-age=3600" : "private, no-store", "X-Content-Type-Options": "nosniff" };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (m && (m[1] || m[2])) {
    let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    let end = m[1] && m[2] ? Number(m[2]) : size - 1;
    end = Math.min(end, size - 1);
    if (start > end || start >= size) return new NextResponse(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    start = Math.max(0, start);
    const body = Readable.toWeb(createReadStream(full, { start, end })) as ReadableStream;
    return new NextResponse(body, { status: 206, headers: { ...head, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) } });
  }
  const body = Readable.toWeb(createReadStream(full)) as ReadableStream;
  return new NextResponse(body, { headers: { ...head, "Content-Length": String(size) } });
}

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const v = await getViewer();
  if (!v) return NextResponse.json({ error: "auth" }, { status: 401 });
  if (!isTeam(v)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const { id } = await ctx.params;
  const x = await db.story.findUnique({ where: { id } });
  if (!x) return NextResponse.json({ error: "bad" }, { status: 404 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "bad" }, { status: 400 });
  if (!STORY_VIDEO_TYPES.includes(file.type)) return NextResponse.json({ error: "type" }, { status: 415 });
  if (file.size === 0 || file.size > STORY_VIDEO_MAX) return NextResponse.json({ error: "size" }, { status: 413 });
  const secs = Math.round(Number(form?.get("secs") ?? 0));
  const key = await putFile(file, "site/stories");
  await db.story.update({ where: { id }, data: { videoKey: key, videoMime: file.type, videoName: file.name.slice(0, 200), videoSecs: Number.isFinite(secs) && secs > 0 && secs < 36000 ? secs : null } });
  if (x.videoKey) await removeFile(x.videoKey).catch(() => {});
  if (x.published) revalidateTag("site", { expire: 0 });
  return NextResponse.json({ ok: true });
}
