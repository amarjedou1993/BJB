-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "replies" JSONB;

-- CreateTable
CREATE TABLE "InboxMark" (
    "userId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "readAt" TIMESTAMP(3),
    "archivedAt" TIMESTAMP(3),
    "flagged" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "InboxMark_pkey" PRIMARY KEY ("userId","key")
);

-- AddForeignKey
ALTER TABLE "InboxMark" ADD CONSTRAINT "InboxMark_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
