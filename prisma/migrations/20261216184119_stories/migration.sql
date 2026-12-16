-- CreateTable
CREATE TABLE "Story" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "avatar" INTEGER NOT NULL DEFAULT 0,
    "swatch" INTEGER NOT NULL DEFAULT 0,
    "icon" TEXT NOT NULL DEFAULT 'target',
    "role" JSONB NOT NULL,
    "quote" JSONB NOT NULL,
    "statLabel" JSONB NOT NULL,
    "statValue" JSONB NOT NULL,
    "metrics" JSONB NOT NULL,
    "videoKey" TEXT,
    "videoMime" TEXT,
    "videoName" TEXT,
    "videoSecs" INTEGER,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Story_pkey" PRIMARY KEY ("id")
);
