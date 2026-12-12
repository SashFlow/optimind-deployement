import type { PostProcessingJobData } from "@repo/jobs";
import { logger } from "@repo/logs";
import { runPostProcessing } from "@repo/post-processing";

export async function handlePostProcessing(
	data: PostProcessingJobData,
): Promise<void> {
	logger.info("Starting post-processing job", {
		sessionId: data.sessionId,
		force: Boolean(data.force),
	});
	await runPostProcessing(data.sessionId, { force: data.force });
	logger.info("Finished post-processing job", {
		sessionId: data.sessionId,
	});
}
