import { logger } from "@repo/logs";
import { getPostProcessingQueue } from "./queues";
import {
	POST_PROCESSING_JOB_NAME,
	type PostProcessingJobData,
	postProcessingJobDataSchema,
	postProcessingJobId,
} from "./types";

const IN_FLIGHT_STATES = new Set([
	"active",
	"waiting",
	"delayed",
	"prioritized",
	"waiting-children",
]);

export async function enqueuePostProcessing(
	data: PostProcessingJobData,
): Promise<{ jobId: string; enqueued: boolean }> {
	const payload = postProcessingJobDataSchema.parse(data);
	const jobId = postProcessingJobId(payload.sessionId);
	const queue = getPostProcessingQueue();

	const existing = await queue.getJob(jobId);
	if (existing) {
		const state = await existing.getState();
		if (!payload.force && IN_FLIGHT_STATES.has(state)) {
			logger.info("post-processing job already in flight", {
				jobId,
				state,
				sessionId: payload.sessionId,
			});
			return { jobId, enqueued: false };
		}
		// Force, completed, failed, or unknown — remove so we can re-add.
		await existing.remove();
	}

	await queue.add(POST_PROCESSING_JOB_NAME, payload, { jobId });
	logger.info("Enqueued post-processing job", {
		jobId,
		sessionId: payload.sessionId,
		force: Boolean(payload.force),
	});
	return { jobId, enqueued: true };
}
