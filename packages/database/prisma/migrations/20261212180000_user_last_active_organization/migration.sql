-- Persist last active organization across login sessions.
ALTER TABLE "user" ADD COLUMN "lastActiveOrganizationId" TEXT;
