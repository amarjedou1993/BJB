-- AlterTable
ALTER TABLE "Invoice" ADD COLUMN     "paidMru" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'site',
ADD COLUMN     "stageAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "title" TEXT,
ADD COLUMN     "valueMru" INTEGER;

-- AlterTable
ALTER TABLE "Receipt" ADD COLUMN     "amountMru" INTEGER;

-- CreateTable
CREATE TABLE "Showcase" (
    "id" TEXT NOT NULL,
    "client" TEXT NOT NULL,
    "category" INTEGER NOT NULL DEFAULT 0,
    "swatch" INTEGER NOT NULL DEFAULT 0,
    "art" TEXT NOT NULL DEFAULT 'map',
    "title" JSONB NOT NULL,
    "outcome" JSONB NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,
    "projectId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Showcase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteLogo" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL DEFAULT '',
    "fill" TEXT NOT NULL DEFAULT 'none',
    "storageKey" TEXT,
    "mime" TEXT,
    "shown" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteLogo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteStat" (
    "position" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "label" JSONB NOT NULL,

    CONSTRAINT "SiteStat_pkey" PRIMARY KEY ("position")
);

-- CreateTable
CREATE TABLE "SitePublish" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "by" TEXT,
    "content" JSONB NOT NULL,

    CONSTRAINT "SitePublish_pkey" PRIMARY KEY ("id")
);
