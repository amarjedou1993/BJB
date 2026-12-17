"use client";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Board } from "@/components/v13/boards";
import * as A from "@/app/[locale]/admin/actions";
import type { AdminSpaceData } from "@/lib/admin-space";

/** The studio on real data with its actions: the desktop board, and the phone board below 640px. */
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
      addLead: A.addLead,
      saveDeal: A.saveDeal,
      openClientSpace: A.openClientSpace,
      recordPartPayment: A.recordPartPayment,
      askAboutReceipt: A.askAboutReceipt,
      inviteReview: A.inviteReview,
      newShowcase: A.newShowcase, editShot: A.editShot, shotsAdded: A.shotsAdded,
      saveShowcase: A.saveShowcase,
      translateShowcase: A.translateShowcase,
      deleteShowcase: A.deleteShowcase,
      newStory: A.newStory,
      saveStory: A.saveStory,
      moveStory: A.moveStory,
      translateStory: A.translateStory,
      removeStoryVideo: A.removeStoryVideo,
      storyVideoAdded: A.storyVideoAdded,
      deleteStory: A.deleteStory,
      saveLogo: A.saveLogo,
      addLogo: A.addLogo,
      deleteLogo: A.deleteLogo,
      saveStats: A.saveStats,
      publishSite: A.publishSite,
      retrySend: A.retrySend,
      newJob: A.newJob,
      saveJob: A.saveJob,
      setJobStatus: A.setJobStatus,
      moveJob: A.moveJob,
      deleteJob: A.deleteJob,
      translateJob: A.translateJob,
      setStage: A.setStage,
      noteApplication: A.noteApplication,
      replyApplicant: A.replyApplicant,
      deleteApplication: A.deleteApplication,
      refresh: () => router.refresh(),
    }),
    [router],
  );
  return <Board name="admin-live" mobile="mobile-admin-live" props={{ data, act }} mobileProps={{ data, act }} />;
}
