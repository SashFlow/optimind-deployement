import { db, getAgentSessionById } from "@repo/database";
import { enqueuePostProcessing } from "@repo/jobs";
import { logger } from "@repo/logs";

function asRecord(value: unknown): Record<string, unknown> {
	if (value && typeof value === "object" && !Array.isArray(value)) {
		return value as Record<string, unknown>;
	}
	return {};
}

function readPostProcessingStatus(metadata: unknown): string | undefined {
	const status = asRecord(asRecord(metadata).postProcessing).status;
	return typeof status === "string" ? status : undefined;
}

/**
 * Persist pending so the UI shows in-progress before the worker starts.
 * Leave completed/skipped alone so the worker can apply its missing-variable
 * idempotency check on late-egress retries.
 */
async function markPostProcessingPending(
	sessionId: string,
	opts?: { force?: boolean },
): Promise<void> {
	try {
		const session = await getAgentSessionById(sessionId);
		if (!session) {
			return;
		}
		const metadata = asRecord(session.metadata);
		const existing = asRecord(metadata.postProcessing);
		const status =
			typeof existing.status === "string" ? existing.status : undefined;
		if (status === "running" || status === "pending") {
			return;
		}
		if (!opts?.force && (status === "completed" || status === "skipped")) {
			return;
		}
		await db.agentSession.update({
			where: { id: sessionId },
			data: {
				metadata: {
					...metadata,
					postProcessing: {
						...existing,
						status: "pending",
						startedAt:
							typeof existing.startedAt === "string"
								? existing.startedAt
								: new Date().toISOString(),
					},
				},
			},
		});
	} catch (error) {
		logger.warn("Failed to mark post-processing pending", {
			sessionId,
			error,
		});
	}
}

/**
 * Enqueue BullMQ post-processing. Soft-fails (logs) if Redis is unavailable.
 */
export async function enqueuePostProcessingSafe(
	sessionId: string,
	opts?: { force?: boolean },
): Promise<void> {
	try {
		await markPostProcessingPending(sessionId, opts);
		await enqueuePostProcessing({
			sessionId,
			force: opts?.force,
		});
	} catch (error) {
		logger.error("Failed to enqueue post-processing job", {
			sessionId,
			force: Boolean(opts?.force),
			error,
		});
	}
}

/**
 * When egress finishes after an earlier completed/skipped run, re-enqueue so
 * the worker can pick up newly available media (idempotent inside the pipeline).
 */
export async function maybeEnqueuePostProcessingForVideo(
	sessionId: string,
): Promise<void> {
	try {
		const session = await getAgentSessionById(sessionId);
		const status = session
			? readPostProcessingStatus(session.metadata)
			: undefined;
		if (status !== "completed" && status !== "skipped") {
			return;
		}
		await enqueuePostProcessingSafe(sessionId);
	} catch (error) {
		logger.error("Failed to enqueue post-processing retry", {
			sessionId,
			error,
		});
	}
}
