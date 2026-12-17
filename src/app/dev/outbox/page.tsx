import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

/** Local mailbox: every email and WhatsApp message the app sent, newest first. Development only. */
async function Messages() {
  await connection();
  if (process.env.NODE_ENV === "production" && process.env.SHOW_DEV_OUTBOX !== "1") notFound();
  const rows = await db.outbox.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  if (!rows.length) return <p>No messages yet. Ask for a sign-in link or send a brief from /start.</p>;
  return (
    <ol style={{ listStyle: "none", padding: 0, display: "grid", gap: 12 }}>
      {rows.map((m) => (
        <li key={m.id} data-testid="outbox-item" style={{ background: "#fff", borderRadius: 12, padding: 16, border: "1px solid #E4E4EC" }}>
          <div style={{ fontSize: 12, color: "#6B6A85" }}>
            {m.createdAt.toLocaleString("en-GB")} · {m.channel} · to <b>{m.to}</b>
            {" · "}{m.status === "local" ? "kept locally" : m.status}{m.error ? `: ${m.error}` : ""}
          </div>
          <div style={{ fontWeight: 700, margin: "6px 0" }}>{m.subject}</div>
          {m.link && (
            <a href={m.link} data-testid="outbox-link" style={{ color: "#CA2228", fontWeight: 600, wordBreak: "break-all" }}>
              Open the link
            </a>
          )}
          {m.html ? (
            <details style={{ marginTop: 8 }}>
              <summary style={{ cursor: "pointer", fontSize: 13, color: "#29275F", fontWeight: 600 }}>See the email</summary>
              <iframe title={m.subject ?? "Email"} srcDoc={m.html} sandbox="" style={{ width: "100%", height: 560, border: 0, borderRadius: 10, marginTop: 8, background: "#F3F3F7" }} />
            </details>
          ) : null}
          <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 14, margin: "8px 0 0" }}>{m.body}</pre>
        </li>
      ))}
    </ol>
  );
}

export default function Outbox() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 20px" }}>
      <h1 style={{ fontSize: 24, margin: "0 0 4px" }}>Outbox</h1>
      <p style={{ margin: "0 0 20px", color: "#6B6A85" }}>Messages the app sent while running on this computer. Reload to see new ones.</p>
      <Suspense fallback={<p>Loading…</p>}>
        <Messages />
      </Suspense>
    </main>
  );
}
