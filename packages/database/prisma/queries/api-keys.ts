import { createHash, randomBytes } from "node:crypto";
import { db } from "../client";

export const MAX_AGENT_API_KEYS = 10;

export function hashApiKeySecret(secret: string): string {
	return createHash("sha256").update(secret).digest("hex");
}

/** Generate a plaintext secret `opt_<32 hex chars>` and its display prefix. */
export function generateApiKeySecret(): { secret: string; prefix: string } {
	const raw = randomBytes(16).toString("hex");
	const secret = `opt_${raw}`;
	const prefix = `opt_${raw.slice(0, 4)}`;
	return { secret, prefix };
}

export async function listAgentApiKeys(agentId: string) {
	return db.agentApiKey.findMany({
		where: { agentId, revokedAt: null },
		orderBy: { createdAt: "desc" },
		select: {
			id: true,
			name: true,
			prefix: true,
			createdAt: true,
			lastUsedAt: true,
			revokedAt: true,
		},
	});
}

export async function countActiveAgentApiKeys(agentId: string) {
	return db.agentApiKey.count({
		where: { agentId, revokedAt: null },
	});
}

export async function createAgentApiKey(data: {
	organizationId: string;
	agentId: string;
	name?: string;
	createdByUserId?: string | null;
}) {
	const { secret, prefix } = generateApiKeySecret();
	const keyHash = hashApiKeySecret(secret);
	const row = await db.agentApiKey.create({
		data: {
			organizationId: data.organizationId,
			agentId: data.agentId,
			name: data.name?.trim() || "Secret key",
			prefix,
			keyHash,
			createdByUserId: data.createdByUserId ?? null,
		},
		select: {
			id: true,
			name: true,
			prefix: true,
			createdAt: true,
			lastUsedAt: true,
		},
	});
	return { ...row, secret };
}

export async function revokeAgentApiKey(id: string, agentId: string) {
	const existing = await db.agentApiKey.findFirst({
		where: { id, agentId, revokedAt: null },
	});
	if (!existing) {
		return null;
	}
	return db.agentApiKey.update({
		where: { id },
		data: { revokedAt: new Date() },
		select: {
			id: true,
			name: true,
			prefix: true,
			createdAt: true,
			lastUsedAt: true,
			revokedAt: true,
		},
	});
}

export async function findAgentApiKeyBySecret(secret: string) {
	const keyHash = hashApiKeySecret(secret);
	return db.agentApiKey.findFirst({
		where: { keyHash, revokedAt: null },
		select: {
			id: true,
			organizationId: true,
			agentId: true,
			name: true,
			prefix: true,
			createdAt: true,
			lastUsedAt: true,
		},
	});
}

export async function touchAgentApiKeyLastUsed(id: string) {
	await db.agentApiKey.update({
		where: { id },
		data: { lastUsedAt: new Date() },
	});
}
