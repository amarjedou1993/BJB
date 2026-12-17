-- Real sending: branded HTML, delivery status, retries and provider ids
ALTER TABLE "Outbox" ADD COLUMN "html" TEXT,
ADD COLUMN "locale" TEXT NOT NULL DEFAULT 'fr',
ADD COLUMN "kind" TEXT,
ADD COLUMN "status" TEXT NOT NULL DEFAULT 'queued',
ADD COLUMN "attempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "nextTryAt" TIMESTAMP(3),
ADD COLUMN "providerId" TEXT,
ADD COLUMN "statusAt" TIMESTAMP(3);

-- Messages already sent keep their state
UPDATE "Outbox" SET "status" = 'sent' WHERE "sentAt" IS NOT NULL;
UPDATE "Outbox" SET "status" = 'failed' WHERE "sentAt" IS NULL AND "error" IS NOT NULL;
-- Kept on the computer, never sent (no Resend key): nothing to retry
UPDATE "Outbox" SET "status" = 'local' WHERE "sentAt" IS NULL AND "error" IS NULL;

CREATE INDEX "Outbox_status_nextTryAt_idx" ON "Outbox"("status", "nextTryAt");
CREATE INDEX "Outbox_providerId_idx" ON "Outbox"("providerId");
