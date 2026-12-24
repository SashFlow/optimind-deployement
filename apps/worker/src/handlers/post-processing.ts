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
import { resolvePostProcessingConfig } from "@repo/utils";

const OPEN_EGRESS = new Set(["STARTING", "ACTIVE", "ENDING"]);
const MEDIA_WAIT_ATTEMPTS = 10;
const COMPOSITE_WAIT_ATTEMPTS = 40;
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
	const sessionForWait = await getAgentSessionById(sessionId);
	const waitSnapshot =
		sessionForWait?.configSnapshot &&
		typeof sessionForWait.configSnapshot === "object" &&
		!Array.isArray(sessionForWait.configSnapshot)
			? (sessionForWait.configSnapshot as Record<string, unknown>)
			: {};
	const waitModalities =
		waitSnapshot.session_modalities &&
		typeof waitSnapshot.session_modalities === "object" &&
		!Array.isArray(waitSnapshot.session_modalities)
			? (waitSnapshot.session_modalities as Record<string, unknown>)
			: {};
	const waitAudit = resolvePostProcessingConfig(
		waitModalities.post_processing,
	).audit;
	const maxAttempts =
		waitAudit.enabled && waitAudit.mode === "full"
			? COMPOSITE_WAIT_ATTEMPTS
			: MEDIA_WAIT_ATTEMPTS;

	for (let attempt = 1; attempt <= maxAttempts; attempt++) {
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
		const snapshot =
			latest.configSnapshot &&
			typeof latest.configSnapshot === "object" &&
			!Array.isArray(latest.configSnapshot)
				? (latest.configSnapshot as Record<string, unknown>)
				: {};
		const modalities =
			snapshot.session_modalities &&
			typeof snapshot.session_modalities === "object" &&
			!Array.isArray(snapshot.session_modalities)
				? (snapshot.session_modalities as Record<string, unknown>)
				: {};
		const audit = resolvePostProcessingConfig(
			modalities.post_processing,
		).audit;

		if (!latest.recordingEnabled && jobs.length === 0) {
			return;
		}

		const recording = await downloadSessionRecording(jobs);
		const compositeReady = jobs.some((job) => {
			if (job.status !== "COMPLETE") {
				return false;
			}
			const meta =
				job.metadata &&
				typeof job.metadata === "object" &&
				!Array.isArray(job.metadata)
					? (job.metadata as Record<string, unknown>)
					: {};
			return (
				job.type === "ROOM_COMPOSITE" ||
				meta.kind === "room_composite" ||
				meta.source === "track_merge"
			);
		});
		if (audit.enabled && audit.mode === "full") {
			if (recording?.bytes.byteLength && compositeReady) {
				logger.info("Post-processing media ready", {
					sessionId,
					attempt,
					kind: "composite",
					bytes: recording.bytes.byteLength,
				});
				return;
			}
		} else if (recording?.bytes.byteLength) {
			logger.info("Post-processing media ready", {
				sessionId,
				attempt,
				kind: "recording",
				bytes: recording.bytes.byteLength,
			});
			return;
		}

		if (!(audit.enabled && audit.mode === "full")) {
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

		if (attempt === maxAttempts) {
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
