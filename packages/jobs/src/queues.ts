import { Queue } from "bullmq";
import { getBullMqConnection } from "./connection";
import {
	MERGE_TRACKS_QUEUE,
	type MergeTracksJobData,
	POST_PROCESSING_QUEUE,
	type PostProcessingJobData,
} from "./types";

let mergeTracksQueue: Queue<MergeTracksJobData> | null = null;
let postProcessingQueue: Queue<PostProcessingJobData> | null = null;

const defaultJobOptions = {
	attempts: 3,
	backoff: { type: "exponential" as const, delay: 5000 },
	removeOnComplete: { count: 1000 },
	removeOnFail: { count: 5000 },
};

export function getMergeTracksQueue(): Queue<MergeTracksJobData> {
	if (!mergeTracksQueue) {
		mergeTracksQueue = new Queue<MergeTracksJobData>(MERGE_TRACKS_QUEUE, {
			connection: getBullMqConnection(),
			defaultJobOptions,
		});
	}
	return mergeTracksQueue;
}

export function getPostProcessingQueue(): Queue<PostProcessingJobData> {
	if (!postProcessingQueue) {
		postProcessingQueue = new Queue<PostProcessingJobData>(
			POST_PROCESSING_QUEUE,
			{
				connection: getBullMqConnection(),
				defaultJobOptions,
			},
		);
	}
	return postProcessingQueue;
}
