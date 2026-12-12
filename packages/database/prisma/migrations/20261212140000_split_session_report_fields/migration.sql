-- Split agent_session.sessionReport blob into individual JSON columns
-- and add traces / logs fields.

ALTER TABLE "public"."agent_session"
ADD COLUMN "reportChatHistory" JSONB,
ADD COLUMN "reportMetrics" JSONB,
ADD COLUMN "reportEvents" JSONB,
ADD COLUMN "reportUsage" JSONB,
ADD COLUMN "reportTraces" JSONB,
ADD COLUMN "reportLogs" JSONB,
ADD COLUMN "reportMeta" JSONB;

-- Backfill from the legacy merged blob when present.
UPDATE "public"."agent_session"
SET
  "reportChatHistory" = COALESCE(
    "sessionReport"->'chat_history',
    "sessionReport"->'history',
    "sessionReport"->'conversation'
  ),
  "reportMetrics" = "sessionReport"->'metrics',
  "reportEvents" = "sessionReport"->'events',
  "reportUsage" = COALESCE(
    "sessionReport"->'usage',
    "sessionReport"->'model_usage'
  ),
  "reportTraces" = COALESCE(
    "sessionReport"->'traces',
    "sessionReport"->'trace'
  ),
  "reportLogs" = COALESCE(
    "sessionReport"->'logs',
    "sessionReport"->'log'
  ),
  "reportMeta" = CASE
    WHEN "sessionReport" IS NULL THEN NULL
    ELSE (
      SELECT COALESCE(jsonb_object_agg(key, value), '{}'::jsonb)
      FROM jsonb_each("sessionReport")
      WHERE key NOT IN (
        'chat_history',
        'history',
        'conversation',
        'messages',
        'metrics',
        'events',
        'usage',
        'model_usage',
        'traces',
        'trace',
        'logs',
        'log'
      )
    )
  END
WHERE "sessionReport" IS NOT NULL;

ALTER TABLE "public"."agent_session" DROP COLUMN "sessionReport";
