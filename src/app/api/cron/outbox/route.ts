import { NextResponse } from "next/server";
import { retryDue } from "@/lib/outbox";

/**
 * Sends again the emails and WhatsApp messages whose retry time has come. Call it every few
 * minutes (a cron job on the server, or Vercel Cron) with the header
 * "Authorization: Bearer <CRON_SECRET>".
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const n = await retryDue(50);
  return NextResponse.json({ ok: true, tried: n });
}
