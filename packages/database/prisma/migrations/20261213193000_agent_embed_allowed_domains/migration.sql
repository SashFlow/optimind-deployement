-- AlterTable
ALTER TABLE "agent" ADD COLUMN "embedAllowedDomains" TEXT[] DEFAULT ARRAY[]::TEXT[];
