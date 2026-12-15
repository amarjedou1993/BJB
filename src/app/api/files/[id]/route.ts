import { NextResponse } from "next/server";
import { canSeeProject, getViewer } from "@/lib/access";
import { db } from "@/lib/db";
import { openFile } from "@/lib/storage";

/** Download a project file. Only people who can see the project get it. */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const viewer = await getViewer();
  if (!viewer) return new NextResponse("Sign in first", { status: 401 });
  const f = await db.fileAsset.findUnique({ where: { id } });
  if (!f || !(await canSeeProject(viewer, f.projectId))) return new NextResponse("Not found", { status: 404 });
  if (f.url) return NextResponse.redirect(f.url);
  const o = await openFile(f.storageKey);
  if (!o) return new NextResponse("Not found", { status: 404 });
  const inline = new URL(req.url).searchParams.get("inline") === "1" && /^(image\/(png|jpeg|gif|webp|avif)|application\/pdf|video\/(mp4|webm))$/.test(f.mime);
  return new NextResponse(o.body, {
    headers: {
      "Content-Type": f.mime,
      "Content-Length": String(o.size),
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
      "Cache-Control": "private, max-age=3600",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; media-src 'self'; sandbox",
    },
  });
}
