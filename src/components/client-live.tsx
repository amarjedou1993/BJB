"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Board } from "@/components/v13/boards";
import * as A from "@/app/[locale]/client/actions";
import type { ClientSpaceData } from "@/lib/client-space";

type UploadOpts = { projectId: string; folder?: string; threadId?: string; silent?: boolean };

/** Sends one file to /api/files. Resolves with its id and name, or throws. */
async function upload(file: File, o: UploadOpts) {
  const fd = new FormData();
  fd.set("file", file);
  fd.set("projectId", o.projectId);
  if (o.folder) fd.set("folder", o.folder);
  if (o.threadId) fd.set("threadId", o.threadId);
  if (o.silent) fd.set("silent", "1");
  const res = await fetch("/api/files", { method: "POST", body: fd });
  if (!res.ok) throw new Error(({ 401: "auth", 403: "forbidden", 413: "big", 422: "empty" } as Record<number, string>)[res.status] ?? "net");
  return (await res.json()) as { id: string; name: string };
}

/** The client space boards (desktop and phone), given the signed-in client's data and actions. */
export function ClientLive({ data }: { data: ClientSpaceData }) {
  const router = useRouter();
  const act = useMemo(
    () => ({
      markRead: A.markRead,
      reply: A.reply,
      approve: A.approve,
      sendReceipt: A.sendReceipt,
      submitRequest: A.submitRequest,
      submitReview: A.submitReview,
      setThread: A.setThread,
      upload,
      refresh: () => router.refresh(),
      project: (id: string) => {
        const u = new URL(window.location.href);
        u.searchParams.set("p", id);
        router.replace(u.pathname + u.search, { scroll: false });
      },
    }),
    [router],
  );
  const props = { data, act } as Record<string, unknown>;
  return <Board name="client-live" mobile="mobile-client-live" props={props} mobileProps={props} />;
}
