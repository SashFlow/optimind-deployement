-- Rename livekit-prefixed columns to vendor-neutral names

-- agent_session
ALTER TABLE "public"."agent_session" RENAME COLUMN "livekitRoomName" TO "roomName";
ALTER TABLE "public"."agent_session" RENAME COLUMN "livekitRoomSid" TO "roomSid";
ALTER TABLE "public"."agent_session" RENAME COLUMN "livekitJobId" TO "jobId";
ALTER TABLE "public"."agent_session" RENAME COLUMN "livekitWorkerId" TO "workerId";
ALTER TABLE "public"."agent_session" RENAME COLUMN "livekitSessionReport" TO "sessionReport";
ALTER INDEX "public"."agent_session_livekitRoomName_idx" RENAME TO "agent_session_roomName_idx";
ALTER INDEX "public"."agent_session_livekitRoomSid_idx" RENAME TO "agent_session_roomSid_idx";
ALTER INDEX "public"."agent_session_livekitJobId_idx" RENAME TO "agent_session_jobId_idx";

-- transcript_segment
ALTER TABLE "public"."transcript_segment" RENAME COLUMN "livekitMessageId" TO "messageId";

-- campaign_session
ALTER TABLE "public"."campaign_session" RENAME COLUMN "livekitRoomName" TO "roomName";
ALTER TABLE "public"."campaign_session" RENAME COLUMN "livekitRoomSid" TO "roomSid";
ALTER INDEX "public"."campaign_session_livekitRoomName_idx" RENAME TO "campaign_session_roomName_idx";

-- sip_trunk
ALTER TABLE "public"."sip_trunk" RENAME COLUMN "livekitTrunkId" TO "rtcTrunkId";
ALTER INDEX "public"."sip_trunk_livekitTrunkId_idx" RENAME TO "sip_trunk_rtcTrunkId_idx";

-- dispatch_rule
ALTER TABLE "public"."dispatch_rule" RENAME COLUMN "livekitDispatchRuleId" TO "rtcDispatchRuleId";

-- egress_job
ALTER TABLE "public"."egress_job" RENAME COLUMN "livekitEgressId" TO "externalEgressId";
ALTER INDEX "public"."egress_job_livekitEgressId_idx" RENAME TO "egress_job_externalEgressId_idx";
