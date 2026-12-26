import {
	AgentUsageLimitExceededError,
	countActivePhoneSessions,
	countDispatchedQueuedPhoneSessions,
	createAgentSession,
	createSessionEvent,
	getAgentById,
	getAgentSessionById,
	getAgentSessionUiById,
	getMaxConcurrentPhoneSessions,
	getOrganizationById,
	getPhoneQueuePosition,
	patchAgentSessionMetadata,
	updateAgentSessionLifecycle,
} from "@repo/database";
import { enqueuePhoneDial, removePhoneDialJob } from "@repo/jobs";
import {
	createOutboundRoomWithDispatch,
	createParticipantToken,
	deleteRoom,
	getLiveKitConfig,
} from "@repo/livekit";
import { logger } from "@repo/logs";
import {
	getReportPdf,
	getSessionReport,
	REPORT_PDF_NAME,
} from "@repo/post-processing/report";
import { getBaseUrl } from "@repo/utils";
import { backfillTrackEgressJobsFromStorage } from "./backfill-egress-from-storage";
import { configEgressMode, configRecordingEnabled } from "./config-helpers";
import {
	buildDispatchMetadata,
	serializeDispatchMetadata,
} from "./dispatch-metadata";
import {
	inferEgressContentType,
	resolveEgressPlayableUrl,
} from "./egress-media-url";
import { resolveSessionEndUser, toDispatchEndUser } from "./end-user";
import { withSignedFileUrls } from "./end-user-files";
import {
	finalizeSessionEgressJobs,
	reconcileOpenEgressJobs,
} from "./reconcile-egress";
import { withSessionLocationMetadata } from "./session-location";

const AGENT_NAME = process.env.AGENT_NAME || "demo-agent";

export class ServiceSessionError extends Error {
	constructor(
		message: string,
		readonly code:
			| "NOT_FOUND"
			| "BAD_REQUEST"
			| "FORBIDDEN"
			| "CONFLICT"
			| "USAGE_LIMIT",
	) {
		super(message);
		this.name = "ServiceSessionError";
	}
}

export type ServiceEndUserInput = {
	external_id?: string;
	name?: string;
	email?: string;
	phone?: string;
};

function asRecord(value: unknown): Record<string, unknown> {
	if (value && typeof value === "object" && !Array.isArray(value)) {
		return value as Record<string, unknown>;
	}
	return {};
}

async function resolvePublishedAgent(agentId: string, organizationId: string) {
	const agent = await getAgentById(agentId);
	if (!agent || agent.organizationId !== organizationId) {
		throw new ServiceSessionError("Agent not found", "NOT_FOUND");
	}
	const version = agent.publishedVersion ?? agent.draftVersion;
	if (!version) {
		throw new ServiceSessionError(
			"Agent has no version to dispatch",
			"BAD_REQUEST",
		);
	}
	return { agent, version };
}

async function resolveApiEndUser(params: {
	organizationId: string;
	agentId: string;
	endUser?: ServiceEndUserInput;
	variables?: Record<string, unknown>;
	fallbackPhone?: string;
}) {
	const endUser = params.endUser ?? {};
	const contactMetadata = {
		...(params.variables ?? {}),
		...(endUser.name ? { name: endUser.name } : {}),
		...(endUser.email ? { email: endUser.email } : {}),
		...(endUser.phone ? { phone: endUser.phone } : {}),
	};

	if (endUser.external_id?.trim()) {
		return resolveSessionEndUser(
			{
				organizationId: params.organizationId,
				agentId: params.agentId,
			},
			{
				kind: "external",
				externalId: endUser.external_id.trim(),
				name: endUser.name,
				metadata: contactMetadata,
			},
		);
	}

	const phone = endUser.phone?.trim() || params.fallbackPhone?.trim();
	if (phone) {
		return resolveSessionEndUser(
			{
				organizationId: params.organizationId,
				agentId: params.agentId,
			},
			{ kind: "phone", phone, contactMetadata },
		);
	}

	return resolveSessionEndUser(
		{ organizationId: params.organizationId, agentId: params.agentId },
		{ kind: "anonymous", name: endUser.name },
	);
}

export function buildJoinRoomLink(
	sessionId: string,
	participantToken: string,
	serverUrl: string,
): string {
	const base = getBaseUrl().replace(/\/$/, "");
	const url = new URL(`${base}/join/${sessionId}`);
	url.searchParams.set("t", participantToken);
	url.searchParams.set("u", serverUrl);
	return url.toString();
}

export async function startWebSession(params: {
	organizationId: string;
	agentId: string;
	apiKeyId: string;
	endUser?: ServiceEndUserInput;
	variables?: Record<string, unknown>;
	metadata?: Record<string, unknown>;
	participantName?: string;
}) {
	const { agent, version } = await resolvePublishedAgent(
		params.agentId,
		params.organizationId,
	);
	const configSnapshot = (version.config as Record<string, unknown>) ?? {};
	const recordingEnabled = configRecordingEnabled(configSnapshot);
	const egressMode = configEgressMode(configSnapshot);
	const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
	const roomName = `SESSION_${timestamp}_${Math.floor(Math.random() * 10_000)}`;
	const contactMetadata = {
		...(params.variables ?? {}),
		...(params.metadata ?? {}),
	};

	const endUser = await resolveApiEndUser({
		organizationId: params.organizationId,
		agentId: agent.id,
		endUser: params.endUser,
		variables: contactMetadata,
	});

	let session: Awaited<ReturnType<typeof createAgentSession>>;
	try {
		session = await createAgentSession({
			organizationId: params.organizationId,
			agentId: agent.id,
			endUserId: endUser.id,
			roomName,
			channel: "WEB",
			direction: "WEB",
			configSnapshot,
			recordingEnabled,
			metadata: withSessionLocationMetadata(
				{
					source: "api",
					apiKeyId: params.apiKeyId,
					channel: "WEB",
					...(params.metadata ?? {}),
				},
				contactMetadata,
			),
		});
	} catch (error) {
		if (error instanceof AgentUsageLimitExceededError) {
			throw new ServiceSessionError(
				"Agent usage limit exceeded",
				"USAGE_LIMIT",
			);
		}
		throw error;
	}

	const dispatchMetadata = await buildDispatchMetadata({
		organization_id: params.organizationId,
		agent_id: agent.id,
		agent_version_id: version.id,
		session_id: session.id,
		config: configSnapshot,
		source: "web",
		direction: "WEB",
		channel: "WEB",
		contact_metadata: contactMetadata,
		end_user: toDispatchEndUser(endUser),
		recording_enabled: recordingEnabled,
		egress_mode: egressMode,
	});

	await createOutboundRoomWithDispatch({
		roomName,
		agentName: AGENT_NAME,
		metadata: serializeDispatchMetadata(dispatchMetadata),
	});

	const participantToken = await createParticipantToken({
		identity: `user-${Math.floor(Math.random() * 10_000)}`,
		name: params.participantName?.trim() || params.endUser?.name || "Guest",
		roomName,
	});

	const serverUrl = getLiveKitConfig().url;
	return {
		session_id: session.id,
		join_room_link: buildJoinRoomLink(
			session.id,
			participantToken,
			serverUrl,
		),
	};
}

export async function enqueuePhoneSession(params: {
	organizationId: string;
	agentId: string;
	apiKeyId: string;
	phoneNumber: string;
	endUser?: ServiceEndUserInput;
	variables?: Record<string, unknown>;
	metadata?: Record<string, unknown>;
}) {
	const { agent, version } = await resolvePublishedAgent(
		params.agentId,
		params.organizationId,
	);
	const configSnapshot = (version.config as Record<string, unknown>) ?? {};
	const recordingEnabled = configRecordingEnabled(configSnapshot);
	const roomName = `PHONE_SESSION_${Math.floor(Math.random() * 100_000)}`;
	const contactMetadata = {
		...(params.variables ?? {}),
		...(params.metadata ?? {}),
	};

	const endUser = await resolveApiEndUser({
		organizationId: params.organizationId,
		agentId: agent.id,
		endUser: params.endUser,
		variables: contactMetadata,
		fallbackPhone: params.phoneNumber,
	});

	const queuedAt = new Date().toISOString();
	let session: Awaited<ReturnType<typeof createAgentSession>>;
	try {
		session = await createAgentSession({
			organizationId: params.organizationId,
			agentId: agent.id,
			endUserId: endUser.id,
			roomName,
			channel: "PHONE",
			direction: "OUTBOUND",
			toNumber: params.phoneNumber,
			configSnapshot,
			recordingEnabled,
			metadata: withSessionLocationMetadata(
				{
					source: "api",
					apiKeyId: params.apiKeyId,
					channel: "PHONE",
					queuedAt,
					phoneDispatched: false,
					agentVersionId: version.id,
					...(params.metadata ?? {}),
				},
				contactMetadata,
			),
		});
	} catch (error) {
		if (error instanceof AgentUsageLimitExceededError) {
			throw new ServiceSessionError(
				"Agent usage limit exceeded",
				"USAGE_LIMIT",
			);
		}
		throw error;
	}

	await enqueuePhoneDial({
		sessionId: session.id,
		organizationId: params.organizationId,
	});

	const queue_position = await getPhoneQueuePosition({
		organizationId: params.organizationId,
		sessionId: session.id,
		createdAt: session.createdAt,
	});

	return {
		session_id: session.id,
		queue_position,
	};
}

/**
 * Dial a queued phone session: create LiveKit room + agent dispatch.
 * Throws ServiceSessionError with CONFLICT when org concurrency is full
 * (caller should delay/retry the job).
 */
export async function dispatchPhoneSession(sessionId: string): Promise<void> {
	const session = await getAgentSessionById(sessionId);
	if (!session) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}
	if (session.status === "CANCELLED") {
		return;
	}
	if (session.status !== "QUEUED") {
		return;
	}
	if (session.channel !== "PHONE") {
		throw new ServiceSessionError(
			"Session is not a phone session",
			"BAD_REQUEST",
		);
	}

	const metadata = asRecord(session.metadata);
	if (metadata.phoneDispatched === true) {
		return;
	}

	const org = await getOrganizationById(session.organizationId);
	const limit = getMaxConcurrentPhoneSessions(org?.metadata);
	const active = await countActivePhoneSessions(session.organizationId);
	// Also count QUEUED sessions that already had room dispatch but are not ACTIVE yet.
	const dispatchedWaiting = await countDispatchedQueuedPhoneSessions(
		session.organizationId,
		session.id,
	);
	if (active + dispatchedWaiting >= limit) {
		throw new ServiceSessionError(
			"Phone concurrency limit reached",
			"CONFLICT",
		);
	}

	const agent = await getAgentById(session.agentId);
	if (!agent || agent.organizationId !== session.organizationId) {
		throw new ServiceSessionError("Agent not found", "NOT_FOUND");
	}
	const version =
		(typeof metadata.agentVersionId === "string"
			? [agent.draftVersion, agent.publishedVersion].find(
					(item) => item?.id === metadata.agentVersionId,
				)
			: null) ??
		agent.publishedVersion ??
		agent.draftVersion;
	if (!version) {
		throw new ServiceSessionError(
			"Agent has no version to dispatch",
			"BAD_REQUEST",
		);
	}

	const configSnapshot =
		(session.configSnapshot as Record<string, unknown>) ??
		(version.config as Record<string, unknown>) ??
		{};
	const recordingEnabled =
		session.recordingEnabled || configRecordingEnabled(configSnapshot);
	const egressMode = configEgressMode(configSnapshot);
	const phoneNumber = session.toNumber;
	if (!phoneNumber) {
		throw new ServiceSessionError(
			"Session has no phone number",
			"BAD_REQUEST",
		);
	}

	const contactMetadata = asRecord(metadata);
	const endUser = session.endUser ? toDispatchEndUser(session.endUser) : null;

	const dispatchMetadata = await buildDispatchMetadata({
		organization_id: session.organizationId,
		agent_id: agent.id,
		agent_version_id: version.id,
		session_id: session.id,
		config: configSnapshot,
		source: "phone",
		phone_number: phoneNumber,
		direction: "OUTBOUND",
		channel: "PHONE",
		contact_metadata: contactMetadata,
		end_user: endUser,
		recording_enabled: recordingEnabled,
		egress_mode: egressMode,
	});

	await createOutboundRoomWithDispatch({
		roomName: session.roomName,
		agentName: AGENT_NAME,
		metadata: serializeDispatchMetadata(dispatchMetadata),
	});

	await patchAgentSessionMetadata(session.id, {
		phoneDispatched: true,
		dispatchedAt: new Date().toISOString(),
	});
}

export function mapServiceStatus(
	status: string,
): "pending" | "ongoing" | "completed" {
	if (status === "QUEUED") {
		return "pending";
	}
	if (status === "ACTIVE") {
		return "ongoing";
	}
	return "completed";
}

export async function getServiceSessionStatus(params: {
	sessionId: string;
	organizationId: string;
	agentId: string;
}) {
	const session = await getAgentSessionById(params.sessionId);
	if (
		!session ||
		session.organizationId !== params.organizationId ||
		session.agentId !== params.agentId
	) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}

	let queue_position: number | null = null;
	if (session.channel === "PHONE" && session.status === "QUEUED") {
		queue_position = await getPhoneQueuePosition({
			organizationId: session.organizationId,
			sessionId: session.id,
			createdAt: session.createdAt,
		});
	}

	return {
		status: mapServiceStatus(session.status),
		lifecycle: session.status,
		queue_position,
	};
}

export async function cancelServiceSession(params: {
	sessionId: string;
	organizationId: string;
	agentId: string;
	apiKeyId?: string;
}) {
	const existing = await getAgentSessionById(params.sessionId);
	if (
		!existing ||
		existing.organizationId !== params.organizationId ||
		existing.agentId !== params.agentId
	) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}

	if (existing.status === "COMPLETED" || existing.status === "FAILED") {
		throw new ServiceSessionError(
			`Session is already ${existing.status.toLowerCase()}`,
			"BAD_REQUEST",
		);
	}

	const sessionChannel = existing.channel;
	const sessionMetadata = asRecord(existing.metadata);

	await removePhoneDialJob(existing.id).catch((error) => {
		logger.warn("Failed to remove phone dial job on cancel", {
			sessionId: existing.id,
			error,
		});
	});

	async function ensureRoomDeleted(roomName: string) {
		try {
			await deleteRoom(roomName);
		} catch (error) {
			const message =
				error instanceof Error ? error.message : String(error);
			const alreadyGone =
				/not found|does not exist|404/i.test(message) ||
				(error as { status?: number })?.status === 404;
			if (!alreadyGone) {
				// Queued phone sessions may never have created a room.
				if (
					sessionChannel === "PHONE" &&
					sessionMetadata.phoneDispatched !== true
				) {
					return;
				}
				logger.error(
					"Failed to delete LiveKit room on session cancel",
					error,
				);
				throw new ServiceSessionError(
					"Failed to end LiveKit room for session",
					"BAD_REQUEST",
				);
			}
		}
	}

	if (existing.status === "CANCELLED") {
		await finalizeSessionEgressJobs(existing.egressJobs);
		await ensureRoomDeleted(existing.roomName);
		return { cancelled: true as const };
	}

	await finalizeSessionEgressJobs(existing.egressJobs);

	const session = await updateAgentSessionLifecycle(existing.id, {
		status: "CANCELLED",
		endReason: "CANCELLED",
	});
	if (!session) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}

	await createSessionEvent({
		organizationId: session.organizationId,
		sessionId: session.id,
		eventType: "session.ended",
		actor: "SYSTEM",
		payload: {
			reason: "CANCELLED",
			cancelledVia: "service_api",
			apiKeyId: params.apiKeyId ?? null,
		},
	});

	await ensureRoomDeleted(session.roomName);
	return { cancelled: true as const };
}

export async function getServiceSessionResult(params: {
	sessionId: string;
	organizationId: string;
	agentId: string;
}) {
	const session = await getAgentSessionUiById(params.sessionId);
	if (
		!session ||
		session.organizationId !== params.organizationId ||
		session.agentId !== params.agentId
	) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}

	const transcript = session.transcript
		? {
				status: session.transcript.status,
				full_text: session.transcript.fullText,
				language: session.transcript.language,
				word_count: session.transcript.wordCount,
				segments: session.transcript.segments.map((segment) => ({
					sequence: segment.sequence,
					role: segment.role,
					text: segment.text,
					start_ms: segment.startMs,
					end_ms: segment.endMs,
					speaker_identity: segment.speakerIdentity,
				})),
			}
		: null;

	return {
		status: mapServiceStatus(session.status),
		lifecycle: session.status,
		transcript,
		duration_ms: session.durationMs,
		end_reason: session.endReason,
		started_at: session.startedAt?.toISOString() ?? null,
		connected_at: session.connectedAt?.toISOString() ?? null,
		ended_at: session.endedAt?.toISOString() ?? null,
	};
}

export async function getServiceSessionMedia(params: {
	sessionId: string;
	organizationId: string;
	agentId: string;
}) {
	const existing = await getAgentSessionUiById(params.sessionId);
	if (
		!existing ||
		existing.organizationId !== params.organizationId ||
		existing.agentId !== params.agentId
	) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}

	await reconcileOpenEgressJobs(existing.egressJobs);
	await backfillTrackEgressJobsFromStorage(existing);
	const session = (await getAgentSessionUiById(params.sessionId)) ?? existing;

	const recordings = await Promise.all(
		session.egressJobs.map(async (job) => {
			const meta = asRecord(job.metadata);
			const audioOnly =
				typeof meta.audioOnly === "boolean"
					? meta.audioOnly
					: session.channel === "SIP" || session.channel === "PHONE";
			const enriched = {
				...job,
				metadata: { ...meta, audioOnly },
			};
			return {
				id: job.id,
				type: job.type,
				status: job.status,
				audio_only: audioOnly,
				content_type: inferEgressContentType(enriched),
				url: await resolveEgressPlayableUrl(enriched),
				duration_ms: job.durationMs,
				size_bytes: job.sizeBytes,
			};
		}),
	);

	const files = (await withSignedFileUrls(session.files)).map((file) => ({
		id: file.id,
		name: file.name,
		type: file.type,
		size: file.size,
		url: file.downloadUrl ?? null,
	}));

	return { recordings, files };
}

export async function getServiceSessionReport(params: {
	sessionId: string;
	organizationId: string;
	agentId: string;
}) {
	const media = await getServiceSessionMedia(params);
	const session = await getAgentSessionUiById(params.sessionId);
	if (!session) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}

	const report = (await getSessionReport(params.sessionId))?.report ?? null;

	return {
		status: mapServiceStatus(session.status),
		lifecycle: session.status,
		report,
		report_pdf: report
			? {
					name: REPORT_PDF_NAME,
					type: "application/pdf",
					url: `${getBaseUrl()}/api/v1/sessions/${encodeURIComponent(params.sessionId)}/report.pdf`,
				}
			: null,
		/** Deprecated: the raw run state. Use `report`. */
		post_processing: asRecord(session.metadata).postProcessing ?? null,
		files: media.files,
		recordings: media.recordings,
	};
}

export async function getServiceSessionReportPdf(params: {
	sessionId: string;
	organizationId: string;
	agentId: string;
}) {
	const session = await getAgentSessionUiById(params.sessionId);
	if (
		!session ||
		session.organizationId !== params.organizationId ||
		session.agentId !== params.agentId
	) {
		throw new ServiceSessionError("Session not found", "NOT_FOUND");
	}
	const pdf = await getReportPdf(params.sessionId);
	if (!pdf) {
		throw new ServiceSessionError("Report not found", "NOT_FOUND");
	}
	return new File([new Uint8Array(pdf)], REPORT_PDF_NAME, {
		type: "application/pdf",
	});
}
