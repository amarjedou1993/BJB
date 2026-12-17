import "server-only";
import { db } from "@/lib/db";
import { removeFile } from "@/lib/storage";

/** Deletes applications (and their CV) kept past their date, as the privacy page promises. */
export async function purgeApplications(now = new Date()) {
  const old = await db.application.findMany({ where: { keepUntil: { lt: now } }, select: { id: true, cvKey: true }, take: 200 });
  for (const a of old) {
    if (a.cvKey) await removeFile(a.cvKey).catch(() => {});
    await db.application.delete({ where: { id: a.id } }).catch(() => {});
  }
  return old.length;
}
