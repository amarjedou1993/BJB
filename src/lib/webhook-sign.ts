import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/** Verifies a Resend (Svix) signature: HMAC-SHA256 of "id.timestamp.body" with the whsec_ secret. */
export function verifySvix(secret: string, id: string, ts: string, body: string, header: string) {
  if (!id || !ts || !header) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const want = createHmac("sha256", key).update(`${id}.${ts}.${body}`).digest();
  return header.split(" ").some((part) => {
    const [v, sig] = part.split(",");
    if (v !== "v1" || !sig) return false;
    const got = Buffer.from(sig, "base64");
    return got.length === want.length && timingSafeEqual(got, want);
  });
}

/** Verifies Meta's X-Hub-Signature-256: HMAC-SHA256 of the raw body with the app secret, in hex. */
export function verifyMeta(secret: string, body: string, header: string) {
  const sig = header.replace(/^sha256=/, "");
  const want = createHmac("sha256", secret).update(body).digest("hex");
  return sig.length === want.length && timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}
