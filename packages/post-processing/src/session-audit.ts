import { getSessionAuditBySessionId, upsertSessionAudit } from "@repo/database";
import { loadGcpServiceAccountJson } from "@repo/livekit";
import { logger } from "@repo/logs";
import type {
	PostProcessingAuditMode,
	PostProcessingSessionAuditResult,
} from "@repo/utils";
import { GoogleAuth } from "google-auth-library";
import { buildAuditSummary } from "./audit-summary";
import {
	isEgressAudioOnly,
	resolveEgressPlayableUrl,
} from "./egress-media-url";
import type { PostProcessingSession } from "./variables";

const POLL_MS = 8_000;
const MAX_WAIT_MS = 30 * 60 * 1000;

type EgressJobLike = PostProcessingSession["egressJobs"][number];

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function sleep(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function auditModeEnum(mode: PostProcessingAuditMode) {
	return mode === "full" ? ("FULL" as const) : ("AUDIO" as const);
}

const DEFAULT_VIDEO_AUDIT_API_URL =
	"https://video-audit-api-lcpdnpcrxa-as.a.run.app";

function apiUrl() {
	const configured = process.env.VIDEO_AUDIT_API_URL?.trim();
	return (configured || DEFAULT_VIDEO_AUDIT_API_URL).replace(/\/+$/, "");
}

function requestIdFor(sessionId: string, force?: boolean) {
	const base = sessionId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 48);
	if (!force) {
		return base.slice(0, 64);
	}
	return `${base}-f${Date.now()}`.slice(0, 64);
}

function chatHistoryFromSession(session: PostProcessingSession) {
	const raw = session.reportChatHistory;
	if (Array.isArray(raw) && raw.length > 0) {
		return { items: raw };
	}
	const record = asRecord(raw);
	if (Array.isArray(record.items) && record.items.length > 0) {
		return { items: record.items };
	}
	return null;
}

function isNativeRoomComposite(job: EgressJobLike) {
	const meta = asRecord(job.metadata);
	return (
		(job.type === "ROOM_COMPOSITE" || meta.kind === "room_composite") &&
		meta.source !== "track_merge"
	);
}

function isCompositeRecording(job: EgressJobLike) {
	const meta = asRecord(job.metadata);
	return (
		isNativeRoomComposite(job) ||
		meta.source === "track_merge" ||
		job.type === "ROOM_COMPOSITE" ||
		meta.kind === "room_composite"
	);
}

function scoreVideoJob(job: EgressJobLike): number {
	if (job.status !== "COMPLETE" || isEgressAudioOnly(job)) {
		return -1;
	}
	const meta = asRecord(job.metadata);
	if (isNativeRoomComposite(job)) {
		return 120;
	}
	if (meta.source === "track_merge") {
		return 110;
	}
	if (job.type === "ROOM_COMPOSITE" || meta.kind === "room_composite") {
		return 100;
	}
	if (meta.role === "user_video") {
		return 40;
	}
	return 10;
}

function scoreAudioJob(job: EgressJobLike): number {
	if (job.status !== "COMPLETE") {
		return -1;
	}
	const meta = asRecord(job.metadata);
	if (isNativeRoomComposite(job)) {
		return 120;
	}
	if (meta.source === "track_merge") {
		return 110;
	}
	if (job.type === "ROOM_COMPOSITE" || meta.kind === "room_composite") {
		return 100;
	}
	if (meta.role === "user_audio") {
		return 40;
	}
	if (isEgressAudioOnly(job)) {
		return 30;
	}
	return 10;
}

function pickRecordingJob(
	jobs: EgressJobLike[],
	mode: PostProcessingAuditMode,
): EgressJobLike | null {
	const scored = jobs
		.map((job) => ({
			job,
			score: mode === "full" ? scoreVideoJob(job) : scoreAudioJob(job),
		}))
		.filter((row) => row.score >= 0)
		.sort((a, b) => b.score - a.score);
	return scored.find((row) => isCompositeRecording(row.job))?.job ?? null;
}

function nsToUnixSec(value: string | number): number | null {
	try {
		const ns =
			typeof value === "number" && Number.isFinite(value)
				? BigInt(Math.trunc(value))
				: typeof value === "string" && /^\d+$/.test(value)
					? BigInt(value)
					: null;
		if (ns == null) {
			return null;
		}
		const billion = BigInt(1_000_000_000);
		const seconds = ns / billion;
		const remainder = ns % billion;
		return Number(seconds) + Number(remainder) / 1e9;
	} catch {
		return null;
	}
}

function transcriptOffsetSec(
	job: EgressJobLike,
	session: PostProcessingSession,
): number | null {
	const meta = asRecord(job.metadata);
	if (typeof meta.t0Ns === "string" || typeof meta.t0Ns === "number") {
		const fromMerge = nsToUnixSec(meta.t0Ns);
		if (fromMerge != null) {
			return fromMerge;
		}
	}
	const started = job.startedAt ?? session.startedAt;
	if (started) {
		return new Date(started).getTime() / 1000;
	}
	return null;
}

async function fetchIdToken(audience: string): Promise<string> {
	const json = loadGcpServiceAccountJson();
	const auth = json
		? new GoogleAuth({
				credentials: JSON.parse(json) as Record<string, unknown>,
			})
		: new GoogleAuth();
	const client = await auth.getIdTokenClient(audience);
	const token = await client.idTokenProvider.fetchIdToken(audience);
	if (!token) {
		throw new Error("Failed to mint a Cloud Run identity token.");
	}
	return token;
}

async function apiFetch(
	path: string,
	init: RequestInit & { audience: string },
) {
	const token = await fetchIdToken(init.audience);
	const response = await fetch(`${init.audience}${path}`, {
		...init,
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": "application/json",
			...(init.headers ?? {}),
		},
	});
	const body = (await response.json().catch(() => ({}))) as Record<
		string,
		unknown
	>;
	return { response, body };
}

async function persistBreakdown(args: {
	session: PostProcessingSession;
	mode: PostProcessingAuditMode;
	status: "RUNNING" | "COMPLETED" | "FAILED" | "SKIPPED";
	requestId?: string;
	executionName?: string | null;
	gcsOutputPrefix?: string | null;
	error?: string | null;
	report?: Record<string, unknown> | null;
	summary?: unknown;
}) {
	const report = args.report ?? null;
	const finished =
		args.status === "COMPLETED" ||
		args.status === "FAILED" ||
		args.status === "SKIPPED";
	const existing = await getSessionAuditBySessionId(args.session.id);
	await upsertSessionAudit({
		sessionId: args.session.id,
		organizationId: args.session.organizationId,
		mode: auditModeEnum(args.mode),
		status: args.status,
		requestId: args.requestId ?? null,
		executionName: args.executionName ?? null,
		gcsOutputPrefix: args.gcsOutputPrefix ?? null,
		startedAt:
			args.status === "RUNNING"
				? new Date()
				: (existing?.startedAt ?? new Date()),
		completedAt: finished ? new Date() : null,
		error: args.error ?? null,
		durationSec:
			typeof report?.video_duration_sec === "number"
				? report.video_duration_sec
				: null,
		realtimeFactor:
			typeof report?.realtime_factor === "number"
				? report.realtime_factor
				: null,
		timings: report ? (report.timings ?? null) : null,
		transcript: report ? (report.transcript ?? null) : null,
		diarization: report ? (report.diarization ?? null) : null,
		attribution: report ? (report.attribution ?? null) : null,
		humanCount: report ? (report.human_count ?? null) : null,
		primarySpeaker: report ? (report.primary_speaker ?? null) : null,
		lipsync: report ? (report.lipsync ?? null) : null,
		gaze: report ? (report.gaze ?? null) : null,
		summary: args.summary ?? null,
	});
}

/**
 * Queue the configured Cloud Run audit, persist the stage breakdown, and
 * generate the local summary. Mode comes only from agent config.
 */
export async function runSessionAudit(args: {
	session: PostProcessingSession;
	mode: PostProcessingAuditMode;
	force?: boolean;
}): Promise<PostProcessingSessionAuditResult> {
	const { session, mode } = args;
	const existing = await getSessionAuditBySessionId(session.id);
	if (
		!args.force &&
		existing?.status === "COMPLETED" &&
		existing.mode === auditModeEnum(mode) &&
		existing.summary
	) {
		return {
			status: "completed",
			mode,
			auditId: existing.requestId ?? existing.id,
			summary:
				existing.summary as PostProcessingSessionAuditResult["summary"],
		};
	}

	const url = apiUrl();
	if (
		!loadGcpServiceAccountJson() &&
		!process.env.GOOGLE_APPLICATION_CREDENTIALS
	) {
		logger.warn(
			"Session audit will try application default credentials for Cloud Run",
			{ sessionId: session.id },
		);
	}

	const chatHistory = chatHistoryFromSession(session);
	if (!chatHistory) {
		const error = "Session chat history is not available yet.";
		await persistBreakdown({
			session,
			mode,
			status: "SKIPPED",
			error,
		});
		return { status: "skipped", mode, error };
	}

	const job = pickRecordingJob(session.egressJobs ?? [], mode);
	if (!job) {
		const error =
			mode === "full"
				? "Full audit requires a completed composite video recording."
				: "No completed composite recording is available for audio audit.";
		await persistBreakdown({
			session,
			mode,
			status: mode === "full" ? "FAILED" : "SKIPPED",
			error,
		});
		return {
			status: mode === "full" ? "failed" : "skipped",
			mode,
			error,
		};
	}

	const recordingUrl = await resolveEgressPlayableUrl(job);
	const offset = transcriptOffsetSec(job, session);
	if (!recordingUrl || offset == null) {
		const error = "Could not sign the session recording or resolve t=0.";
		await persistBreakdown({
			session,
			mode,
			status: "SKIPPED",
			error,
		});
		return { status: "skipped", mode, error };
	}

	const requestId = requestIdFor(session.id, args.force);
	await persistBreakdown({
		session,
		mode,
		status: "RUNNING",
		requestId,
	});

	try {
		const started = await apiFetch("/v1/audits", {
			method: "POST",
			audience: url,
			body: JSON.stringify({
				recording_url: recordingUrl,
				chat_history: chatHistory,
				request_id: requestId,
				transcript_offset_sec: offset,
				wait: false,
				mode,
			}),
		});
		if (started.response.status >= 400 && started.response.status !== 202) {
			throw new Error(
				typeof started.body.detail === "string"
					? started.body.detail
					: `Audit API returned ${started.response.status}`,
			);
		}

		const auditId =
			typeof started.body.id === "string" ? started.body.id : requestId;
		const deadline = Date.now() + MAX_WAIT_MS;
		let payload = started.body;
		while (payload.status !== "succeeded" && payload.status !== "failed") {
			if (Date.now() >= deadline) {
				throw new Error("Timed out waiting for the Cloud Run audit.");
			}
			await sleep(POLL_MS);
			const polled = await apiFetch(`/v1/audits/${auditId}`, {
				method: "GET",
				audience: url,
			});
			if (polled.response.status >= 400) {
				throw new Error(
					typeof polled.body.detail === "string"
						? polled.body.detail
						: `Audit API returned ${polled.response.status}`,
				);
			}
			payload = polled.body;
		}

		if (payload.status !== "succeeded" || !payload.report) {
			throw new Error(
				typeof payload.error === "string"
					? payload.error
					: "Cloud Run audit failed.",
			);
		}

		const report = asRecord(payload.report);
		const summary = buildAuditSummary(report, mode);
		await persistBreakdown({
			session,
			mode,
			status: "COMPLETED",
			requestId: auditId,
			executionName:
				typeof payload.execution === "string"
					? payload.execution
					: null,
			gcsOutputPrefix:
				typeof payload.output_prefix === "string"
					? payload.output_prefix
					: null,
			report,
			summary,
		});
		return {
			status: "completed",
			mode,
			auditId,
			summary,
		};
	} catch (error) {
		const message =
			error instanceof Error ? error.message : "Session audit failed";
		logger.warn("Session audit failed", {
			sessionId: session.id,
			mode,
			error,
		});
		await persistBreakdown({
			session,
			mode,
			status: "FAILED",
			requestId,
			error: message,
		});
		return { status: "failed", mode, error: message };
	}
}
