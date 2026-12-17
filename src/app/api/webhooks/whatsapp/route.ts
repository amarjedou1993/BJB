import { NextResponse } from "next/server";
import { markStatus } from "@/lib/outbox";
import { verifyMeta } from "@/lib/webhook-sign";

/** Meta checks the webhook once when you add it: it must answer with hub.challenge. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (token && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === token) {
    return new Response(q.get("hub.challenge") ?? "", { status: 200 });
  }
  return new Response("forbidden", { status: 403 });
}

type Status = { id: string; status: "sent" | "delivered" | "read" | "failed"; errors?: { code?: number; title?: string; message?: string }[] };

/** Delivery reports from WhatsApp (sent, delivered, read, failed), signed with the app secret. */
export async function POST(req: Request) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  const body = await req.text();
  if (!secret || !verifyMeta(secret, body, req.headers.get("x-hub-signature-256") ?? "")) {
    return NextResponse.json({ error: "bad signature" }, { status: 401 });
  }
  const e = JSON.parse(body) as { entry?: { changes?: { value?: { statuses?: Status[] } }[] }[] };
  for (const entry of e.entry ?? [])
    for (const ch of entry.changes ?? [])
      for (const s of ch.value?.statuses ?? []) {
        if (s.status === "sent") continue;
        const err = s.errors?.[0];
        await markStatus(s.id, s.status, err ? `${err.code ?? ""} ${err.title ?? err.message ?? ""}`.trim() : undefined);
      }
  return NextResponse.json({ ok: true });
}
