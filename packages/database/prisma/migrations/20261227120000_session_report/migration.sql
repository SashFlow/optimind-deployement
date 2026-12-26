-- CreateEnum
CREATE TYPE "public"."SessionReportResult" AS ENUM ('CLEAR', 'REVIEW', 'NEGATIVE');

-- CreateTable
CREATE TABLE "public"."session_report" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "schemaVersion" INTEGER NOT NULL,
    "revision" INTEGER NOT NULL DEFAULT 1,
    "applicantName" TEXT,
    "sessionDate" TIMESTAMP(3),
    "durationSec" INTEGER,
    "result" "public"."SessionReportResult" NOT NULL,
    "avgResponseMs" INTEGER,
    "livenessResult" TEXT,
    "report" JSONB NOT NULL,
    "pdfStorageKey" TEXT,
    "pdfRevision" INTEGER,

    CONSTRAINT "session_report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "session_report_sessionId_key" ON "public"."session_report"("sessionId");

-- CreateIndex
CREATE INDEX "session_report_organizationId_agentId_sessionDate_idx" ON "public"."session_report"("organizationId", "agentId", "sessionDate");

-- CreateIndex
CREATE INDEX "session_report_organizationId_result_idx" ON "public"."session_report"("organizationId", "result");

-- AddForeignKey
ALTER TABLE "public"."session_report" ADD CONSTRAINT "session_report_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."session_report" ADD CONSTRAINT "session_report_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "public"."agent_session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

