import { db } from "@/lib/db";

/** Next free brief reference for this month: BJB-YYMM-001, -002, … (one series for the start form, the contact page and the studio). */
export async function nextLeadRef(now: Date) {
  const prefix = `BJB-${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}-`;
  const last = await db.lead.findFirst({ where: { ref: { startsWith: prefix } }, orderBy: { ref: "desc" }, select: { ref: true } });
  const n = last ? Number(last.ref.slice(prefix.length)) + 1 : 1;
  return prefix + String(n).padStart(3, "0");
}
