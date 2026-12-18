import { getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";
import { openFile } from "@/lib/storage";

/** An applicant's CV, for the team only. Opens in the browser's PDF viewer (?dl=1 downloads it). */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const viewer = await getViewer();
  if (!viewer || !isTeam(viewer)) return new Response("forbidden", { status: 403 });
  const { id } = await ctx.params;
  const a = await db.application.findUnique({ where: { id }, select: { cvKey: true, cvName: true } });
  const f = a?.cvKey ? await openFile(a.cvKey) : null;
  if (!a || !f) return new Response("not found", { status: 404 });
  const name = (a.cvName || "cv.pdf").replace(/["\\\r\n]/g, "_");
  const dl = new URL(req.url).searchParams.get("dl") === "1";
  return new Response(f.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(f.size),
      "Content-Disposition": `${dl ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(name)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
