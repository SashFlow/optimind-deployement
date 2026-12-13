-- CreateTable
CREATE TABLE "agent_api_key" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "organizationId" TEXT NOT NULL,
    "agentId" TEXT NOT NULL,
    "name" TEXT NOT NULL DEFAULT 'Secret key',
    "prefix" TEXT NOT NULL,
    "keyHash" TEXT NOT NULL,
    "lastUsedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "createdByUserId" TEXT,

    CONSTRAINT "agent_api_key_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "agent_api_key_keyHash_key" ON "agent_api_key"("keyHash");

-- CreateIndex
CREATE INDEX "agent_api_key_agentId_idx" ON "agent_api_key"("agentId");

-- CreateIndex
CREATE INDEX "agent_api_key_organizationId_idx" ON "agent_api_key"("organizationId");

-- AddForeignKey
ALTER TABLE "agent_api_key" ADD CONSTRAINT "agent_api_key_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_api_key" ADD CONSTRAINT "agent_api_key_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;
