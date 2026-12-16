import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { openFile } from "@/lib/storage";

/** A company logo uploaded in the studio for the site's logo strip. Public, like the site. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const l = await db.siteLogo.findUnique({ where: { id } });
  if (!l?.storageKey || !l.mime) return new NextResponse("Not found", { status: 404 });
  const o = await openFile(l.storageKey);
  if (!o) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(o.body, {
    headers: {
      "Content-Type": l.mime,
      "Content-Length": String(o.size),
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
      // an SVG is shown as a picture only: no scripts, no outside requests
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
