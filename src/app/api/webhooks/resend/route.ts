import { NextResponse } from "next/server";
import { markStatus } from "@/lib/outbox";
import { verifySvix } from "@/lib/webhook-sign";

const MAP: Record<string, "delivered" | "bounced" | "complained" | "failed"> = {
  "email.delivered": "delivered", "email.bounced": "bounced", "email.complained": "complained", "email.failed": "failed",
};

/** Delivery reports from Resend: delivered, bounced, marked as spam. Set RESEND_WEBHOOK_SECRET. */
export async function POST(req: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  const body = await req.text();
  const h = (k: string) => req.headers.get(k) ?? "";
  if (!secret || !verifySvix(secret, h("svix-id"), h("svix-timestamp"), body, h("svix-signature"))) {
    return NextResponse.json({ error: "bad signature" }, { status: 401 });
  }
  const e = JSON.parse(body) as { type?: string; data?: { email_id?: string; bounce?: { message?: string } } };
  const status = e.type ? MAP[e.type] : undefined;
  if (status && e.data?.email_id) await markStatus(e.data.email_id, status, e.data.bounce?.message);
  return NextResponse.json({ ok: true });
}
