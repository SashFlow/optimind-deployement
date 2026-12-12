/*
  Warnings:

  - You are about to drop the column `contextOverrides` on the `campaign_access_link` table. All the data in the column will be lost.
  - You are about to drop the column `egressBytes` on the `session_usage` table. All the data in the column will be lost.
  - You are about to drop the column `participantMinutes` on the `session_usage` table. All the data in the column will be lost.
  - You are about to drop the column `videoDurationMs` on the `session_usage` table. All the data in the column will be lost.
  - You are about to drop the column `retentionExpiresAt` on the `transcript` table. All the data in the column will be lost.
  - You are about to drop the column `storageUri` on the `transcript` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."campaign_access_link" DROP COLUMN "contextOverrides";

-- AlterTable
ALTER TABLE "public"."session_usage" DROP COLUMN "egressBytes",
DROP COLUMN "participantMinutes",
DROP COLUMN "videoDurationMs";

-- AlterTable
ALTER TABLE "public"."transcript" DROP COLUMN "retentionExpiresAt",
DROP COLUMN "storageUri";
