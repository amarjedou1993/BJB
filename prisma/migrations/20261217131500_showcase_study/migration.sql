-- AlterTable
ALTER TABLE "Showcase" ADD COLUMN     "slug" TEXT,
ADD COLUMN     "study" JSONB NOT NULL DEFAULT '{}';

-- CreateIndex
CREATE UNIQUE INDEX "Showcase_slug_key" ON "Showcase"("slug");
