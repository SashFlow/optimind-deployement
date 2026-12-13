import { z } from "zod";

export const MERGE_TRACKS_QUEUE = "merge-tracks" as const;
export const MERGE_TRACKS_JOB_NAME = "merge-tracks" as const;

export const mergeTracksJobDataSchema = z.object({
	sessionId: z.string().min(1),
	organizationId: z.string().min(1),
	mergeJobId: z.string().min(1),
});

export type MergeTracksJobData = z.infer<typeof mergeTracksJobDataSchema>;

/** BullMQ custom job ids cannot contain `:`. */
export function mergeTracksJobId(sessionId: string): string {
	return `merge-tracks-${sessionId}`;
}

export const POST_PROCESSING_QUEUE = "post-processing" as const;
export const POST_PROCESSING_JOB_NAME = "post-processing" as const;

export const postProcessingJobDataSchema = z.object({
	sessionId: z.string().min(1),
	force: z.boolean().optional(),
});

export type PostProcessingJobData = z.infer<typeof postProcessingJobDataSchema>;

/** BullMQ custom job ids cannot contain `:`. */
export function postProcessingJobId(sessionId: string): string {
	return `post-processing-${sessionId}`;
}

export const PHONE_DIAL_QUEUE = "phone-dial" as const;
export const PHONE_DIAL_JOB_NAME = "phone-dial" as const;

export const phoneDialJobDataSchema = z.object({
	sessionId: z.string().min(1),
	organizationId: z.string().min(1),
});

export type PhoneDialJobData = z.infer<typeof phoneDialJobDataSchema>;

/** BullMQ custom job ids cannot contain `:`. */
export function phoneDialJobId(sessionId: string): string {
	return `phone-dial-${sessionId}`;
}
