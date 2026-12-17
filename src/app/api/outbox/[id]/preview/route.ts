import { getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";

/** The email as it was sent, for the studio's Sent view. Team only; shown in a sandboxed frame. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const viewer = await getViewer();
  if (!viewer || !isTeam(viewer)) return new Response("forbidden", { status: 403 });
  const { id } = await ctx.params;
  const m = await db.outbox.findUnique({ where: { id }, select: { html: true, body: true } });
  if (!m) return new Response("not found", { status: 404 });
  const html = m.html ?? `<pre style="font:14px/1.5 sans-serif;white-space:pre-wrap;padding:16px">${m.body.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!)}</pre>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; img-src * data:; style-src 'unsafe-inline'; sandbox",
      "Cache-Control": "private, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
