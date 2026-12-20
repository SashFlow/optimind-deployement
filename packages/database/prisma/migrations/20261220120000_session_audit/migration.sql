-- CreateEnum
CREATE TYPE "SessionAuditStatus" AS ENUM ('PENDING', 'RUNNING', 'COMPLETED', 'FAILED', 'SKIPPED');

-- CreateEnum
CREATE TYPE "SessionAuditMode" AS ENUM ('AUDIO', 'FULL');

-- CreateTable
CREATE TABLE "session_audit" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "status" "SessionAuditStatus" NOT NULL DEFAULT 'PENDING',
    "mode" "SessionAuditMode" NOT NULL,
    "requestId" TEXT,
    "executionName" TEXT,
    "gcsOutputPrefix" TEXT,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "error" TEXT,
    "durationSec" DOUBLE PRECISION,
    "realtimeFactor" DOUBLE PRECISION,
    "timings" JSONB,
    "transcript" JSONB,
    "diarization" JSONB,
    "attribution" JSONB,
    "humanCount" JSONB,
    "primarySpeaker" JSONB,
    "lipsync" JSONB,
    "gaze" JSONB,
    "summary" JSONB,
    "summaryFileId" TEXT,

    CONSTRAINT "session_audit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "session_audit_sessionId_key" ON "session_audit"("sessionId");

-- CreateIndex
CREATE INDEX "session_audit_organizationId_status_idx" ON "session_audit"("organizationId", "status");

-- AddForeignKey
ALTER TABLE "session_audit" ADD CONSTRAINT "session_audit_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "session_audit" ADD CONSTRAINT "session_audit_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "agent_session"("id") ON DELETE CASCADE ON UPDATE CASCADE;
