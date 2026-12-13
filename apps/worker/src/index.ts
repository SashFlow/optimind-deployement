import {
	getBullMqConnection,
	MERGE_TRACKS_JOB_NAME,
	MERGE_TRACKS_QUEUE,
	type MergeTracksJobData,
	mergeTracksJobDataSchema,
	PHONE_DIAL_JOB_NAME,
	PHONE_DIAL_QUEUE,
	type PhoneDialJobData,
	phoneDialJobDataSchema,
	POST_PROCESSING_JOB_NAME,
	POST_PROCESSING_QUEUE,
	type PostProcessingJobData,
	postProcessingJobDataSchema,
} from "@repo/jobs";
import { logger } from "@repo/logs";
import { Worker } from "bullmq";
import { handleMergeTracks } from "./handlers/merge-tracks";
import { handlePhoneDial } from "./handlers/phone-dial";
import { handlePostProcessing } from "./handlers/post-processing";

const connection = getBullMqConnection();

const mergeWorker = new Worker<MergeTracksJobData>(
	MERGE_TRACKS_QUEUE,
	async (job) => {
		if (job.name !== MERGE_TRACKS_JOB_NAME) {
			logger.warn("Ignoring unexpected merge job name", {
				name: job.name,
				id: job.id,
			});
			return;
		}
		const data = mergeTracksJobDataSchema.parse(job.data);
		await handleMergeTracks(data);
	},
	{
		connection,
		concurrency: 1,
	},
);

mergeWorker.on("ready", () => {
	logger.info("Track-merge worker ready", { queue: MERGE_TRACKS_QUEUE });
});

mergeWorker.on("failed", (job, error) => {
	logger.error("Track-merge job failed", {
		jobId: job?.id,
		sessionId: job?.data?.sessionId,
		attemptsMade: job?.attemptsMade,
		error,
	});
});

mergeWorker.on("completed", (job) => {
	logger.info("Track-merge job completed", {
		jobId: job.id,
		sessionId: job.data.sessionId,
	});
});

const postProcessingWorker = new Worker<PostProcessingJobData>(
	POST_PROCESSING_QUEUE,
	async (job) => {
		if (job.name !== POST_PROCESSING_JOB_NAME) {
			logger.warn("Ignoring unexpected post-processing job name", {
				name: job.name,
				id: job.id,
			});
			return;
		}
		const data = postProcessingJobDataSchema.parse(job.data);
		await handlePostProcessing(data);
	},
	{
		connection,
		concurrency: 2,
	},
);

postProcessingWorker.on("ready", () => {
	logger.info("Post-processing worker ready", {
		queue: POST_PROCESSING_QUEUE,
	});
});

postProcessingWorker.on("failed", (job, error) => {
	logger.error("Post-processing job failed", {
		jobId: job?.id,
		sessionId: job?.data?.sessionId,
		attemptsMade: job?.attemptsMade,
		error,
	});
});

postProcessingWorker.on("completed", (job) => {
	logger.info("Post-processing job completed", {
		jobId: job.id,
		sessionId: job.data.sessionId,
	});
});

const phoneDialWorker = new Worker<PhoneDialJobData>(
	PHONE_DIAL_QUEUE,
	async (job) => {
		if (job.name !== PHONE_DIAL_JOB_NAME) {
			logger.warn("Ignoring unexpected phone-dial job name", {
				name: job.name,
				id: job.id,
			});
			return;
		}
		const data = phoneDialJobDataSchema.parse(job.data);
		await handlePhoneDial(data);
	},
	{
		connection,
		concurrency: 2,
	},
);

phoneDialWorker.on("ready", () => {
	logger.info("Phone-dial worker ready", { queue: PHONE_DIAL_QUEUE });
});

phoneDialWorker.on("failed", (job, error) => {
	logger.error("Phone-dial job failed", {
		jobId: job?.id,
		sessionId: job?.data?.sessionId,
		attemptsMade: job?.attemptsMade,
		error,
	});
});

phoneDialWorker.on("completed", (job) => {
	logger.info("Phone-dial job completed", {
		jobId: job.id,
		sessionId: job.data.sessionId,
	});
});

async function shutdown(signal: string) {
	logger.info("Shutting down worker", { signal });
	await Promise.all([
		mergeWorker.close(),
		postProcessingWorker.close(),
		phoneDialWorker.close(),
	]);
	process.exit(0);
}

process.on("SIGTERM", () => {
	void shutdown("SIGTERM");
});
process.on("SIGINT", () => {
	void shutdown("SIGINT");
});
