import { logger } from "@repo/logs";
import { getPhoneDialQueue } from "./queues";
import {
	PHONE_DIAL_JOB_NAME,
	type PhoneDialJobData,
	phoneDialJobId,
} from "./types";

export async function enqueuePhoneDial(
	data: PhoneDialJobData,
): Promise<{ jobId: string }> {
	const queue = getPhoneDialQueue();
	const jobId = phoneDialJobId(data.sessionId);
	const existing = await queue.getJob(jobId);
	if (existing) {
		const state = await existing.getState();
		if (
			state === "waiting" ||
			state === "delayed" ||
			state === "active" ||
			state === "prioritized" ||
			state === "waiting-children"
		) {
			logger.info("Phone dial job already queued", {
				sessionId: data.sessionId,
				jobId,
				state,
			});
			return { jobId };
		}
		await existing.remove().catch(() => undefined);
	}

	await queue.add(PHONE_DIAL_JOB_NAME, data, { jobId });
	logger.info("Enqueued phone dial job", {
		sessionId: data.sessionId,
		jobId,
	});
	return { jobId };
}

export async function removePhoneDialJob(sessionId: string): Promise<void> {
	const queue = getPhoneDialQueue();
	const jobId = phoneDialJobId(sessionId);
	const existing = await queue.getJob(jobId);
	if (!existing) {
		return;
	}
	const state = await existing.getState();
	if (state === "active") {
		return;
	}
	await existing.remove().catch(() => undefined);
}
