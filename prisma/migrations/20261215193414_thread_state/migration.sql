-- AlterTable
ALTER TABLE "ThreadRead" ADD COLUMN     "archivedAt" TIMESTAMP(3),
ADD COLUMN     "flagged" BOOLEAN NOT NULL DEFAULT false;
