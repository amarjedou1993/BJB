"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Board } from "@/components/v13/boards";
import * as A from "@/app/[locale]/admin/actions";
import type { AdminSpaceData } from "@/lib/admin-space";

/** The studio board on desktop (real data and actions); the phone keeps the v13 board for now. */
export function AdminLive({ data }: { data: AdminSpaceData }) {
  const router = useRouter();
  const act = useMemo(
    () => ({
      mark: A.mark,
      replyThread: A.replyThread,
      replyLead: A.replyLead,
      setLead: A.setLead,
      replyRequest: A.replyRequest,
      confirmReceipt: A.confirmReceipt,
      rejectReceipt: A.rejectReceipt,
      remind: A.remind,
      setReview: A.setReview,
      createInvoice: A.createInvoice,
      refresh: () => router.refresh(),
    }),
    [router],
  );
  return <Board name="admin-live" mobile="mobile-admin" props={{ data, act }} />;
}
