import { NextResponse } from "next/server";
import { canSeeProject, getViewer, isTeam } from "@/lib/access";
import { db } from "@/lib/db";
import { MAX_UPLOAD, putFile } from "@/lib/storage";
import { notifyTeam } from "@/lib/notify";

const FOLDERS = ["Requirements", "Designs", "Builds", "Contracts"];

/**
 * Upload one file to a project (multipart form: file, projectId, folder?, threadId?).
 * Clients upload to their own projects; the team uploads anywhere.
 */
export async function POST(req: Request) {
  const viewer = await getViewer();
  if (!viewer) return NextResponse.json({ error: "auth" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  const projectId = String(form?.get("projectId") ?? "");
  if (!(file instanceof File) || !projectId) return NextResponse.json({ error: "bad" }, { status: 400 });
  if (file.size === 0) return NextResponse.json({ error: "empty" }, { status: 422 });
  if (file.size > MAX_UPLOAD) return NextResponse.json({ error: "size" }, { status: 413 });
  if (!(await canSeeProject(viewer, projectId))) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const folder = FOLDERS.includes(String(form?.get("folder"))) ? String(form?.get("folder")) : "Requirements";
  const threadId = String(form?.get("threadId") ?? "") || null;
  if (threadId) {
    const t = await db.thread.findUnique({ where: { id: threadId }, select: { projectId: true } });
    if (!t || t.projectId !== projectId) return NextResponse.json({ error: "bad" }, { status: 400 });
  }
  const key = await putFile(file, projectId);
  const row = await db.fileAsset.create({
    data: {
      projectId,
      name: file.name.slice(0, 200),
      size: file.size,
      mime: file.type || "application/octet-stream",
      storageKey: key,
      uploadedBy: viewer.id,
      folder,
      threadId,
    },
  });
  if (!isTeam(viewer) && form?.get("silent") !== "1") {
    await notifyTeam(projectId, `New file from ${viewer.name}: ${row.name}`, `${viewer.name} shared “${row.name}” in ${folder}.`);
  }
  return NextResponse.json({ id: row.id, name: row.name });
}
