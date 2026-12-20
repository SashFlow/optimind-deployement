import { backfillTrackEgressJobsFromStorage } from "@repo/api/modules/sessions/lib/backfill-egress-from-storage";
import { reconcileOpenEgressJobs } from "@repo/api/modules/sessions/lib/reconcile-egress";
import { getAgentSessionById } from "@repo/database";
import type { PostProcessingJobData } from "@repo/jobs";
import { logger } from "@repo/logs";
import {
	downloadSessionMediaTracks,
	downloadSessionRecording,
	runPostProcessing,
} from "@repo/post-processing";

const OPEN_EGRESS = new Set(["STARTING", "ACTIVE", "ENDING"]);
const MEDIA_WAIT_ATTEMPTS = 10;
const MEDIA_WAIT_DELAY_MS = 3_000;

function sleep(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Reconcile / backfill egress, then wait briefly for recordings to land in
 * storage. Post-processing often starts at session end while LiveKit is still
 * finalizing uploads; without this the report marks video/audio unavailable.
 */
async function prepareEgressMedia(sessionId: string): Promise<void> {
	for (let attempt = 1; attempt <= MEDIA_WAIT_ATTEMPTS; attempt++) {
		const session = await getAgentSessionById(sessionId);
		if (!session) {
			return;
		}

		await reconcileOpenEgressJobs(session.egressJobs);
		const afterReconcile =
			(await getAgentSessionById(sessionId)) ?? session;
		await backfillTrackEgressJobsFromStorage(afterReconcile);

		const latest = (await getAgentSessionById(sessionId)) ?? afterReconcile;
		const jobs = latest.egressJobs ?? [];

		if (!latest.recordingEnabled && jobs.length === 0) {
			return;
		}

		const recording = await downloadSessionRecording(jobs);
		if (recording?.bytes.byteLength) {
			logger.info("Post-processing media ready", {
				sessionId,
				attempt,
				kind: "recording",
				bytes: recording.bytes.byteLength,
			});
			return;
		}

		const tracks = await downloadSessionMediaTracks(jobs);
		if (
			tracks.userVideo?.bytes.byteLength ||
			tracks.userAudio?.bytes.byteLength ||
			tracks.agentAudio?.bytes.byteLength
		) {
			logger.info("Post-processing media ready", {
				sessionId,
				attempt,
				kind: "tracks",
				labels: tracks.partLabels,
			});
			return;
		}

		const hasOpen = jobs.some((job) => OPEN_EGRESS.has(job.status));
		const hasComplete = jobs.some((job) => job.status === "COMPLETE");

		// Nothing in flight and nothing complete after a couple tries — don't
		// burn the full wait window for sessions that never recorded.
		if (!hasOpen && !hasComplete && attempt >= 2) {
			logger.info("Post-processing media wait stopped (no egress)", {
				sessionId,
				attempt,
				jobCount: jobs.length,
			});
			return;
		}

		if (attempt === MEDIA_WAIT_ATTEMPTS) {
			logger.warn("Post-processing media still unavailable after wait", {
				sessionId,
				attempt,
				jobCount: jobs.length,
				statuses: jobs.map((job) => job.status),
				hasOpen,
				hasComplete,
			});
			return;
		}

		logger.info("Waiting for egress media before post-processing", {
			sessionId,
			attempt,
			jobCount: jobs.length,
			hasOpen,
			hasComplete,
		});
		await sleep(MEDIA_WAIT_DELAY_MS);
	}
}

export async function handlePostProcessing(
	data: PostProcessingJobData,
): Promise<void> {
	logger.info("Starting post-processing job", {
		sessionId: data.sessionId,
		force: Boolean(data.force),
	});
	await prepareEgressMedia(data.sessionId);
	await runPostProcessing(data.sessionId, { force: data.force });
	logger.info("Finished post-processing job", {
		sessionId: data.sessionId,
	});
}
