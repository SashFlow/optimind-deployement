import {
	GetObjectCommand,
	HeadObjectCommand,
	S3Client,
} from "@aws-sdk/client-s3";
import { config } from "@repo/config";
import { getEgressS3Config } from "@repo/livekit";
import { logger } from "@repo/logs";
import { getSignedUrl } from "@repo/storage";
import {
	inferEgressContentType,
	isEgressAudioOnly,
	resolveEgressObjectRef,
	resolveEgressPlayableUrl,
} from "./egress-media-url";
import type { MediaPart } from "./types";

/**
 * Download cap for source recordings. Typical 5–10 min composites sit around
 * 100–200 MiB; Gemini later sees a 1 fps downsample, so this is a worker
 * memory bound rather than the inline-request limit.
 */
const MAX_VIDEO_BYTES = 512 * 1024 * 1024;
const MAX_AUDIO_BYTES = 40 * 1024 * 1024;

async function streamToBuffer(body: unknown): Promise<Buffer> {
	if (!body) {
		return Buffer.alloc(0);
	}
	if (Buffer.isBuffer(body)) {
		return body;
	}
	if (body instanceof Uint8Array) {
		return Buffer.from(body);
	}
	if (typeof Blob !== "undefined" && body instanceof Blob) {
		return Buffer.from(await body.arrayBuffer());
	}
	const chunks: Buffer[] = [];
	for await (const chunk of body as AsyncIterable<Uint8Array | string>) {
		chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
	}
	return Buffer.concat(chunks);
}

/** Download an end-user SessionFile from object storage. */
export async function downloadEndUserFile(storageKey: string): Promise<Buffer> {
	const bucket = config.storage.bucketNames.endUserFiles;
	const signed = await getSignedUrl(storageKey, {
		bucket,
		expiresIn: 5 * 60,
	});
	const response = await fetch(signed);
	if (!response.ok) {
		throw new Error(
			`Failed to download session file (${response.status}): ${storageKey}`,
		);
	}
	return Buffer.from(await response.arrayBuffer());
}

type EgressJobLike = {
	fileUrl?: string | null;
	outputUrls?: string[] | null;
	destination?: unknown;
	metadata?: unknown;
	status?: string;
	sizeBytes?: number | null;
	type?: string;
};

function asRecord(value: unknown): Record<string, unknown> {
	if (!value || typeof value !== "object" || Array.isArray(value)) {
		return {};
	}
	return value as Record<string, unknown>;
}

function trackRole(job: EgressJobLike): string | null {
	const role = asRecord(job.metadata).role;
	return typeof role === "string" ? role : null;
}

function createRecordingsS3Client() {
	const cfg = getEgressS3Config();
	if (!cfg) {
		return null;
	}
	return new S3Client({
		region: cfg.region,
		endpoint: cfg.endpoint,
		forcePathStyle: Boolean(cfg.endpoint),
		credentials: {
			accessKeyId: cfg.accessKey,
			secretAccessKey: cfg.secret,
		},
		requestChecksumCalculation: "WHEN_REQUIRED",
		responseChecksumValidation: "WHEN_REQUIRED",
	});
}

/** Prefer merged room video, then user_video track, over any other non-audio egress. */
function scoreVideoEgressJob(job: EgressJobLike): number {
	if (job.status !== "COMPLETE" || isEgressAudioOnly(job)) {
		return -1;
	}
	if (typeof job.sizeBytes === "number" && job.sizeBytes > MAX_VIDEO_BYTES) {
		return -1;
	}
	const meta = asRecord(job.metadata);
	const role = typeof meta.role === "string" ? meta.role : null;
	const source = typeof meta.source === "string" ? meta.source : null;
	if (
		(job.type === "ROOM_COMPOSITE" || meta.kind === "room_composite") &&
		source !== "track_merge"
	) {
		return 120;
	}
	if (source === "track_merge") {
		return 110;
	}
	if (job.type === "ROOM_COMPOSITE") {
		return 100;
	}
	if (role === "user_video") {
		return 80;
	}
	if (job.type === "PARTICIPANT") {
		return 50;
	}
	return 10;
}

function exceedsByteLimit(
	sizeBytes: number | null | undefined,
	maxBytes: number,
): boolean {
	return typeof sizeBytes === "number" && sizeBytes > maxBytes;
}

async function headObjectSize(
	client: S3Client,
	bucket: string,
	key: string,
): Promise<number | null> {
	try {
		const head = await client.send(
			new HeadObjectCommand({
				Bucket: bucket,
				Key: key,
			}),
		);
		return typeof head.ContentLength === "number"
			? head.ContentLength
			: null;
	} catch {
		return null;
	}
}

/**
 * True when the egress object exists in storage and is within the download cap.
 * Used by the post-processing wait loop so we do not pull the full recording
 * on every retry.
 */
async function egressJobReady(
	job: EgressJobLike,
	maxBytes: number,
): Promise<boolean> {
	if (exceedsByteLimit(job.sizeBytes, maxBytes)) {
		logger.warn("Egress recording exceeds download limit", {
			sizeBytes: job.sizeBytes,
			maxBytes,
			type: job.type,
		});
		return false;
	}

	const objectRef = await resolveEgressObjectRef(job);
	const client = objectRef ? createRecordingsS3Client() : null;
	if (objectRef && client) {
		const sizeBytes = await headObjectSize(
			client,
			objectRef.bucket,
			objectRef.key,
		);
		if (sizeBytes === 0) {
			return false;
		}
		if (exceedsByteLimit(sizeBytes, maxBytes)) {
			logger.warn("Egress recording exceeds download limit", {
				bucket: objectRef.bucket,
				key: objectRef.key,
				sizeBytes,
				maxBytes,
			});
			return false;
		}
		if (sizeBytes != null && sizeBytes > 0) {
			return true;
		}
	}

	const url = await resolveEgressPlayableUrl(job);
	return Boolean(url);
}

async function downloadEgressJobBytes(
	job: EgressJobLike,
	maxBytes: number,
): Promise<MediaPart | null> {
	if (exceedsByteLimit(job.sizeBytes, maxBytes)) {
		logger.warn("Skipping oversized egress download", {
			sizeBytes: job.sizeBytes,
			maxBytes,
			type: job.type,
		});
		return null;
	}

	const objectRef = await resolveEgressObjectRef(job);
	const client = objectRef ? createRecordingsS3Client() : null;
	if (objectRef && client) {
		try {
			const sizeBytes = await headObjectSize(
				client,
				objectRef.bucket,
				objectRef.key,
			);
			if (exceedsByteLimit(sizeBytes, maxBytes)) {
				logger.warn("Skipping oversized egress download", {
					bucket: objectRef.bucket,
					key: objectRef.key,
					sizeBytes,
					maxBytes,
				});
				return null;
			}
			const response = await client.send(
				new GetObjectCommand({
					Bucket: objectRef.bucket,
					Key: objectRef.key,
				}),
			);
			const bytes = await streamToBuffer(response.Body);
			if (bytes.byteLength > 0 && bytes.byteLength <= maxBytes) {
				return {
					mimeType: inferEgressContentType(job, objectRef.key),
					bytes,
				};
			}
			if (bytes.byteLength > maxBytes) {
				logger.warn("Skipping oversized egress download", {
					bucket: objectRef.bucket,
					key: objectRef.key,
					sizeBytes: bytes.byteLength,
					maxBytes,
				});
				return null;
			}
		} catch {
			// Fall through to signed URL fetch.
		}
	}

	// Prefer the resolved object key (with LiveKit-appended extension) for MIME
	// even when the GetObject path failed and we fall back to a signed URL.
	const mimeType = inferEgressContentType(job, objectRef?.key ?? undefined);
	const url = await resolveEgressPlayableUrl(job);
	if (!url) {
		return null;
	}
	const response = await fetch(url);
	if (!response.ok) {
		return null;
	}
	const bytes = Buffer.from(await response.arrayBuffer());
	if (bytes.byteLength === 0) {
		return null;
	}
	if (bytes.byteLength > maxBytes) {
		logger.warn("Skipping oversized egress download", {
			sizeBytes: bytes.byteLength,
			maxBytes,
		});
		return null;
	}
	return { mimeType, bytes };
}

function pickSessionRecordingJob(
	jobs: EgressJobLike[],
): EgressJobLike | undefined {
	return [...jobs]
		.map((job) => ({ job, score: scoreVideoEgressJob(job) }))
		.filter((row) => row.score >= 0)
		.sort((a, b) => b.score - a.score)[0]?.job;
}

/** Whether a playable room recording is present in storage. */
export async function sessionRecordingReady(
	jobs: EgressJobLike[],
): Promise<boolean> {
	const candidate = pickSessionRecordingJob(jobs);
	if (!candidate) {
		return false;
	}
	return egressJobReady(candidate, MAX_VIDEO_BYTES);
}

/**
 * Best-effort download of a playable room recording for body assessment.
 * Skips audio-only / oversized / incomplete egress.
 */
export async function downloadSessionRecording(
	jobs: EgressJobLike[],
): Promise<MediaPart | null> {
	const candidate = pickSessionRecordingJob(jobs);
	if (!candidate) {
		return null;
	}
	return downloadEgressJobBytes(candidate, MAX_VIDEO_BYTES);
}

export type SessionMediaTracks = {
	userVideo: MediaPart | null;
	userAudio: MediaPart | null;
	agentAudio: MediaPart | null;
	/** Prompt labels for attached parts, in userVideo → userAudio → agentAudio order. */
	partLabels: string[];
};

function pickCompleteRole(
	jobs: EgressJobLike[],
	role: string,
): EgressJobLike | null {
	return (
		jobs.find(
			(job) => job.status === "COMPLETE" && trackRole(job) === role,
		) ?? null
	);
}

function integrityPartLabel(job: EgressJobLike, fallback: string): string {
	const meta = asRecord(job.metadata);
	if (typeof meta.role === "string" && meta.role.trim()) {
		return meta.role;
	}
	if (meta.source === "track_merge") {
		return "session_recording_merged";
	}
	if (job.type === "ROOM_COMPOSITE" || meta.kind === "room_composite") {
		return isEgressAudioOnly(job)
			? "room_composite_audio"
			: "room_composite";
	}
	return fallback;
}

function listScoredVideoJobs(jobs: EgressJobLike[]): EgressJobLike[] {
	return [...jobs]
		.map((job) => ({ job, score: scoreVideoEgressJob(job) }))
		.filter((row) => row.score >= 0)
		.sort((a, b) => b.score - a.score)
		.map((row) => row.job);
}

/** Audio-only room composites / merges (no track roles) for integrity review. */
function listAudioOnlyCompositeJobs(jobs: EgressJobLike[]): EgressJobLike[] {
	return jobs.filter((job) => {
		if (job.status !== "COMPLETE" || !isEgressAudioOnly(job)) {
			return false;
		}
		const meta = asRecord(job.metadata);
		const isComposite =
			job.type === "ROOM_COMPOSITE" ||
			meta.kind === "room_composite" ||
			meta.source === "track_merge";
		if (!isComposite) {
			return false;
		}
		if (
			typeof job.sizeBytes === "number" &&
			job.sizeBytes > MAX_AUDIO_BYTES
		) {
			return false;
		}
		return true;
	});
}

async function firstDownloadable(
	candidates: EgressJobLike[],
	maxBytes: number,
): Promise<{ part: MediaPart; job: EgressJobLike } | null> {
	const seen = new Set<EgressJobLike>();
	for (const job of candidates) {
		if (!job || seen.has(job)) {
			continue;
		}
		seen.add(job);
		const part = await downloadEgressJobBytes(job, maxBytes);
		if (part) {
			return { part, job };
		}
	}
	return null;
}

async function firstReady(
	candidates: EgressJobLike[],
	maxBytes: number,
): Promise<boolean> {
	const seen = new Set<EgressJobLike>();
	for (const job of candidates) {
		if (!job || seen.has(job)) {
			continue;
		}
		seen.add(job);
		if (await egressJobReady(job, maxBytes)) {
			return true;
		}
	}
	return false;
}

function mediaTrackCandidates(jobs: EgressJobLike[]): {
	videoCandidates: EgressJobLike[];
	roleUserAudio: EgressJobLike | null;
	roleAgentAudio: EgressJobLike | null;
} {
	const roleUserVideo = pickCompleteRole(jobs, "user_video");
	const roleUserAudio = pickCompleteRole(jobs, "user_audio");
	const roleAgentAudio = pickCompleteRole(jobs, "agent_audio");
	return {
		videoCandidates: [roleUserVideo, ...listScoredVideoJobs(jobs)].filter(
			(job): job is EgressJobLike => Boolean(job),
		),
		roleUserAudio,
		roleAgentAudio,
	};
}

/** Whether integrity tracks (video and/or audio) are present in storage. */
export async function sessionMediaTracksReady(
	jobs: EgressJobLike[],
): Promise<boolean> {
	const { videoCandidates, roleUserAudio, roleAgentAudio } =
		mediaTrackCandidates(jobs);
	const videoReady = await firstReady(videoCandidates, MAX_VIDEO_BYTES);
	const audioCandidates = [
		roleUserAudio,
		...(videoReady ? [] : listAudioOnlyCompositeJobs(jobs)),
	].filter((job): job is EgressJobLike => Boolean(job));
	if (videoReady) {
		return true;
	}
	if (await firstReady(audioCandidates, MAX_AUDIO_BYTES)) {
		return true;
	}
	return roleAgentAudio
		? firstReady([roleAgentAudio], MAX_AUDIO_BYTES)
		: false;
}

/**
 * Download egress media for Gemini media-integrity analysis.
 * Supports both egress modes:
 * - track: prefer role-tagged TRACK jobs (user_video / user_audio / agent_audio)
 * - room_composite: fall back to ROOM_COMPOSITE / track_merge (A/V or audio-only)
 * If a preferred job fails to download, tries the next candidate.
 */
export async function downloadSessionMediaTracks(
	jobs: EgressJobLike[],
): Promise<SessionMediaTracks> {
	const { videoCandidates, roleUserAudio, roleAgentAudio } =
		mediaTrackCandidates(jobs);

	const videoHit = await firstDownloadable(videoCandidates, MAX_VIDEO_BYTES);

	// Prefer role-tagged user audio; otherwise fall back to audio-only composites
	// (SIP / phone) when no video track was found.
	const audioCandidates = [
		roleUserAudio,
		...(videoHit ? [] : listAudioOnlyCompositeJobs(jobs)),
	].filter((job): job is EgressJobLike => Boolean(job));

	const audioHit = await firstDownloadable(audioCandidates, MAX_AUDIO_BYTES);

	const agentHit = roleAgentAudio
		? await firstDownloadable([roleAgentAudio], MAX_AUDIO_BYTES)
		: null;

	const partLabels: string[] = [];
	if (videoHit) {
		partLabels.push(integrityPartLabel(videoHit.job, "user_video"));
	}
	if (audioHit) {
		partLabels.push(integrityPartLabel(audioHit.job, "user_audio"));
	}
	if (agentHit) {
		partLabels.push(integrityPartLabel(agentHit.job, "agent_audio"));
	}

	return {
		userVideo: videoHit?.part ?? null,
		userAudio: audioHit?.part ?? null,
		agentAudio: agentHit?.part ?? null,
		partLabels,
	};
}
