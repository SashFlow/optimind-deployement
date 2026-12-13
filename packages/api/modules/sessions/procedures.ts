import { ORPCError } from "@orpc/client";
import { type } from "@orpc/server";
import {
	AgentUsageLimitExceededError,
	composeSessionReport,
	consumeAgentTrialToken,
	createAgentSession,
	createEgressJob,
	createSessionEvent,
	createToolCallRecord,
	getAgentByEmbedToken,
	getAgentById,
	getAgentSessionById,
	getAgentSessionUiById,
	getAgentTrialByToken,
	linkCampaignSessionToAgentSession,
	listAgentSessions,
	patchAgentSessionMetadata,
	saveAgentSessionReport,
	sessionReportFieldsFromRow,
	syncCampaignSessionFromAgentSession,
	updateAgentSessionLifecycle,
} from "@repo/database";
import {
	createOutboundRoomWithDispatch,
	createParticipantToken,
	deleteRoom,
	getEgressS3Config,
	getLiveKitConfig,
	recordingFilepath,
	recordingTrackFilepath,
	startRoomCompositeEgress,
	startTrackEgress,
	verifyParticipantToken,
} from "@repo/livekit";
import { logger } from "@repo/logs";
import { z } from "zod";
import { protectedProcedure, publicProcedure } from "../../orpc/procedures";
import { requireOrgMembership } from "../shared/require-org-membership";
import {
	buildDispatchMetadata,
	resolveAvatarProviderId,
	serializeDispatchMetadata,
} from "./lib/dispatch-metadata";
import { backfillTrackEgressJobsFromStorage } from "./lib/backfill-egress-from-storage";
import {
	inferEgressContentType,
	resolveEgressPlayableUrl,
} from "./lib/egress-media-url";
import { resolveSessionEndUser, toDispatchEndUser } from "./lib/end-user";
import {
	MAX_END_USER_FILE_BYTES,
	uploadEndUserBytes,
	uploadEndUserFile,
	withSignedFileUrls,
} from "./lib/end-user-files";
import { checkFaceAccessories } from "./lib/face-accessory-check";
import { ocrSessionIdCard } from "./lib/id-card-ocr";
import { generateEndUserMemoriesSafe } from "./lib/memories";
import {
	enqueuePostProcessingSafe,
	maybeEnqueuePostProcessingForVideo,
} from "./lib/enqueue-post-processing";
import {
	isMetricsOnlyReport,
	persistSessionArtifacts,
} from "./lib/normalize-report";
import {
	finalizeSessionEgressJobs,
	reconcileOpenEgressJobs,
} from "./lib/reconcile-egress";
import {
	getDeepvueKycConfig,
	requestAadhaarOkycOtp,
	verifyAadhaarOkycOtp,
} from "./lib/deepvue-kyc";
import {
	hostFromOriginOrReferer,
	isEmbedHostAllowed,
} from "./lib/embed-origins";
import { withSessionLocationMetadata } from "./lib/session-location";
import { buildJoinRoomLink } from "./lib/service-session";
import { workerProcedure } from "./lib/worker-procedure";
import type {
	GetEmbedAgentOutput,
	GetTrialLinkOutput,
	PublicAgentPreview,
	SpatialRealWarmupCredentials,
	StartPublicSessionOutput,
} from "./public-types";

const AGENT_NAME = process.env.AGENT_NAME || "demo-agent";

async function createAgentSessionWithQuota(
	data: Parameters<typeof createAgentSession>[0],
) {
	try {
		return await createAgentSession(data);
	} catch (error) {
		if (error instanceof AgentUsageLimitExceededError) {
			throw new ORPCError("FORBIDDEN", {
				message:
					"This agent has reached its trial usage limit. Contact your administrator.",
			});
		}
		throw error;
	}
}

/**
 * SpatialReal app id, handed out only with a started web session so it stays
 * out of the client bundle (the browser SDK still needs it at runtime).
 */
function getSpatialRealAppId(): string | null {
	return process.env.SPATIALREAL_APP_ID?.trim() || null;
}

function getSpatialRealApiKey(): string | null {
	return process.env.SPATIALREAL_API_KEY?.trim() || null;
}

/**
 * Spatius App ID for AvatarKit. Returned with web sessions; the API key stays
 * on the voice worker (never exposed to the browser).
 */
function getSpatiusAppId(): string | null {
	return process.env.SPATIUS_APP_ID?.trim() || null;
}

async function mintSpatialRealSessionToken(): Promise<string | null> {
	const apiKey = getSpatialRealApiKey();
	if (!apiKey) {
		return null;
	}

	try {
		const res = await fetch(
			"https://api.spatialreal.com/v1/auth/session-token",
			{
				method: "POST",
				headers: {
					"X-API-KEY": apiKey,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					expire_at: Math.floor(Date.now() / 1000) + 3600,
				}),
			},
		);

		if (!res.ok) {
			logger.error("SpatialReal session-token mint failed", {
				status: res.status,
				body: await res.text().catch(() => null),
			});
			return null;
		}

		const data = (await res.json()) as { session_token?: unknown };
		return typeof data.session_token === "string"
			? data.session_token
			: null;
	} catch (error) {
		logger.error("SpatialReal session-token mint error", { error });
		return null;
	}
}

async function mintSpatialRealClientCredentials(opts: {
	sessionId: string;
	roomName: string;
}): Promise<{
	spatialRealAppId: string | null;
	spatialRealSessionToken: string | null;
	spatialRealRendererToken: string | null;
}> {
	const spatialRealAppId = getSpatialRealAppId();
	if (!spatialRealAppId) {
		return {
			spatialRealAppId: null,
			spatialRealSessionToken: null,
			spatialRealRendererToken: null,
		};
	}

	const spatialRealSessionToken = await mintSpatialRealSessionToken();

	let spatialRealRendererToken: string | null = null;
	try {
		spatialRealRendererToken = await createParticipantToken({
			identity: `spatialreal-renderer-${opts.sessionId}`,
			name: "SpatialReal Renderer",
			roomName: opts.roomName,
		});
	} catch (error) {
		logger.error("SpatialReal renderer LiveKit token mint failed", {
			error,
			sessionId: opts.sessionId,
			roomName: opts.roomName,
		});
	}

	return {
		spatialRealAppId,
		spatialRealSessionToken,
		spatialRealRendererToken,
	};
}

function getSpatiusClientCredentials(): { spatiusAppId: string | null } {
	return { spatiusAppId: getSpatiusAppId() };
}

/** App id + session token only — enough for client-side avatar asset warmup. */
async function mintSpatialRealWarmupCredentials(): Promise<SpatialRealWarmupCredentials> {
	const spatialRealAppId = getSpatialRealAppId();
	if (!spatialRealAppId) {
		return {
			spatialRealAppId: null,
			spatialRealSessionToken: null,
		};
	}

	return {
		spatialRealAppId,
		spatialRealSessionToken: await mintSpatialRealSessionToken(),
	};
}

function configRecordingEnabled(config: unknown): boolean {
	if (!config || typeof config !== "object") {
		return false;
	}
	const c = config as {
		recording_enabled?: boolean;
		recordingEnabled?: boolean;
	};
	return Boolean(c.recording_enabled ?? c.recordingEnabled);
}

type EgressMode = "track" | "room_composite";

function configEgressMode(config: unknown): EgressMode {
	if (!config || typeof config !== "object") {
		return "track";
	}
	const c = config as {
		egress_mode?: string;
		egressMode?: string;
	};
	const raw = (c.egress_mode ?? c.egressMode ?? "track")
		.toString()
		.trim()
		.toLowerCase()
		.replace(/-/g, "_");
	if (
		raw === "room_composite" ||
		raw === "roomcomposite" ||
		raw === "composite"
	) {
		return "room_composite";
	}
	return "track";
}

export const list = protectedProcedure
	.route({
		method: "GET",
		path: "/sessions",
		tags: ["Sessions"],
		summary: "List agent sessions",
	})
	.input(
		z.object({
			organizationId: z.string(),
			agentId: z.string().optional(),
			status: z
				.enum(["QUEUED", "ACTIVE", "COMPLETED", "FAILED", "CANCELLED"])
				.optional(),
			endUserId: z.string().optional(),
			/** Matches end-user name/email/phone/identity, session id, room, numbers. */
			q: z.string().max(200).optional(),
			take: z.number().int().min(1).max(100).optional(),
			skip: z.number().int().min(0).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		await requireOrgMembership(input.organizationId, context.user.id);
		const sessions = await listAgentSessions(input.organizationId, input);
		return { sessions };
	});

export const get = protectedProcedure
	.route({
		method: "GET",
		path: "/sessions/{id}",
		tags: ["Sessions"],
		summary: "Get agent session with artifacts",
	})
	.input(z.object({ id: z.string() }))
	.handler(async ({ input, context }) => {
		const existing = await getAgentSessionUiById(input.id);
		if (!existing) {
			throw new ORPCError("NOT_FOUND");
		}
		await requireOrgMembership(existing.organizationId, context.user.id);

		await reconcileOpenEgressJobs(existing.egressJobs);
		const backfilled = await backfillTrackEgressJobsFromStorage(existing);
		if (backfilled > 0) {
			// Egress files existed without jobs (common local-fallback race);
			// retry body analysis that previously ran without video.
			void maybeEnqueuePostProcessingForVideo(input.id);
		}
		const session = (await getAgentSessionUiById(input.id)) ?? existing;

		const egressJobs = await Promise.all(
			session.egressJobs.map(async (job) => {
				const meta =
					job.metadata &&
					typeof job.metadata === "object" &&
					!Array.isArray(job.metadata)
						? (job.metadata as Record<string, unknown>)
						: {};
				const audioOnly =
					typeof meta.audioOnly === "boolean"
						? meta.audioOnly
						: session.channel === "SIP" ||
							session.channel === "PHONE";
				const enriched = {
					...job,
					metadata: { ...meta, audioOnly },
				};
				return {
					...enriched,
					audioOnly,
					playableContentType: inferEgressContentType(enriched),
					playableUrl: await resolveEgressPlayableUrl(enriched),
				};
			}),
		);

		return {
			session: {
				...session,
				egressJobs,
				files: await withSignedFileUrls(session.files),
			},
		};
	});

export const create = protectedProcedure
	.route({
		method: "POST",
		path: "/sessions",
		tags: ["Sessions"],
		summary: "Create LiveKit agent session + room dispatch",
	})
	.input(
		z.object({
			organizationId: z.string(),
			agentId: z.string(),
			agentVersionId: z.string().optional(),
			channel: z.enum(["WEB", "SIP", "PHONE"]).default("WEB"),
			direction: z
				.enum(["NONE", "INBOUND", "OUTBOUND", "WEB"])
				.default("NONE"),
			recordingEnabled: z.boolean().optional(),
			phoneNumber: z.string().optional(),
			fromNumber: z.string().optional(),
			sipTrunkId: z.string().optional(),
			livekitSipTrunkId: z.string().optional(),
			campaignId: z.string().optional(),
			campaignContactId: z.string().optional(),
			campaignSessionId: z.string().optional(),
			source: z
				.enum(["web", "campaign", "reschedule", "inbound", "phone"])
				.default("web"),
			participantName: z.string().default("user"),
			contactMetadata: z.record(z.string(), z.unknown()).optional(),
			roomName: z.string().optional(),
			agentName: z.string().optional(),
			mintParticipantToken: z.boolean().default(true),
		}),
	)
	.handler(async ({ input, context }) => {
		await requireOrgMembership(input.organizationId, context.user.id);

		const agent = await getAgentById(input.agentId);
		if (!agent || agent.organizationId !== input.organizationId) {
			throw new ORPCError("NOT_FOUND", { message: "Agent not found" });
		}

		const version = input.agentVersionId
			? [agent.draftVersion, agent.publishedVersion].find(
					(item) => item?.id === input.agentVersionId,
				)
			: (agent.publishedVersion ?? agent.draftVersion);
		if (!version) {
			throw new ORPCError("BAD_REQUEST", {
				message: "Agent has no version to dispatch",
			});
		}

		const configSnapshot =
			(version.config as Record<string, unknown>) ?? {};
		const recordingEnabled =
			input.recordingEnabled ?? configRecordingEnabled(configSnapshot);
		const egressMode = configEgressMode(configSnapshot);

		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
		const roomName =
			input.roomName ??
			`SESSION_${timestamp}_${Math.floor(Math.random() * 10_000)}`;

		// Campaign / reschedule calls belong to the contact being dialled;
		// everything else to the logged-in user starting the session.
		const contactPhone =
			input.source === "campaign" || input.source === "reschedule"
				? input.phoneNumber
				: undefined;
		const endUser = await resolveSessionEndUser(
			{ organizationId: input.organizationId, agentId: agent.id },
			contactPhone
				? {
						kind: "phone",
						phone: contactPhone,
						contactMetadata: input.contactMetadata,
					}
				: { kind: "user", user: context.user },
		);

		const session = await createAgentSessionWithQuota({
			organizationId: input.organizationId,
			agentId: agent.id,
			endUserId: endUser.id,
			roomName: roomName,
			channel: input.channel,
			direction: input.direction,
			sipTrunkId: input.sipTrunkId,
			fromNumber: input.fromNumber,
			toNumber: input.phoneNumber,
			configSnapshot,
			recordingEnabled,
			metadata: withSessionLocationMetadata(
				{
					source: input.source,
					campaignId: input.campaignId,
					campaignContactId: input.campaignContactId,
				},
				input.contactMetadata,
			),
			countTowardUsageLimit: context.user.role !== "admin",
		});

		if (input.campaignSessionId) {
			await linkCampaignSessionToAgentSession(
				input.campaignSessionId,
				session.id,
			);
		}

		const dispatchMetadata = await buildDispatchMetadata({
			organization_id: input.organizationId,
			agent_id: agent.id,
			agent_version_id: version.id,
			session_id: session.id,
			config: configSnapshot,
			source: input.source,
			campaign_id: input.campaignId ?? null,
			campaign_contact_id: input.campaignContactId ?? null,
			phone_number: input.phoneNumber ?? null,
			from_number: input.fromNumber ?? null,
			sip_trunk_id: input.sipTrunkId ?? null,
			livekit_sip_trunk_id: input.livekitSipTrunkId ?? null,
			direction: input.direction,
			channel: input.channel,
			contact_metadata: input.contactMetadata ?? {},
			end_user: toDispatchEndUser(endUser),
			recording_enabled: recordingEnabled,
			egress_mode: egressMode,
		});
		const metadataJson = serializeDispatchMetadata(dispatchMetadata);
		const agentName = input.agentName ?? AGENT_NAME;

		let participantToken: string | null = null;
		const cfg = getLiveKitConfig();

		await createOutboundRoomWithDispatch({
			roomName,
			agentName,
			metadata: metadataJson,
		});

		if (input.channel === "WEB" && input.mintParticipantToken) {
			const identity = `user-${Math.floor(Math.random() * 10_000)}`;
			participantToken = await createParticipantToken({
				identity,
				name: input.participantName,
				roomName,
			});
		}

		const spatialReal =
			input.channel === "WEB"
				? await mintSpatialRealClientCredentials({
						sessionId: session.id,
						roomName,
					})
				: {
						spatialRealAppId: null,
						spatialRealSessionToken: null,
						spatialRealRendererToken: null,
					};
		const spatious =
			input.channel === "WEB"
				? getSpatiusClientCredentials()
				: { spatiusAppId: null };

		return {
			session,
			roomName,
			serverUrl: cfg.url,
			participantToken,
			dispatchMetadata,
			...spatialReal,
			...spatious,
		};
	});

function trialUnavailableReason(trial: {
	enabled: boolean;
	expiresAt: Date | null;
	usageLimit: number;
	usageCount: number;
	hasPublishedVersion: boolean;
}): "disabled" | "expired" | "exhausted" | "unpublished" | null {
	if (!trial.enabled) {
		return "disabled";
	}
	if (trial.expiresAt && trial.expiresAt.getTime() < Date.now()) {
		return "expired";
	}
	if (trial.usageCount >= trial.usageLimit) {
		return "exhausted";
	}
	if (!trial.hasPublishedVersion) {
		return "unpublished";
	}
	return null;
}

function normalizeTrialDefaultValues(raw: unknown): Array<{
	label: string;
	value: string;
}> {
	if (!Array.isArray(raw)) {
		return [];
	}
	return raw
		.map((item) => {
			const entry = item as { label?: string; value?: string };
			return {
				label: typeof entry.label === "string" ? entry.label : "",
				value: typeof entry.value === "string" ? entry.value : "",
			};
		})
		.filter((item) => item.label.trim() || item.value.trim());
}

function normalizeTrialVariables(raw: unknown): Array<{
	name: string;
	variable_type: "link" | "text" | "number" | "file";
	required: boolean;
	default_values: Array<{
		label: string;
		value: string;
	}>;
}> {
	const allowed = new Set(["link", "text", "number", "file"]);
	if (Array.isArray(raw)) {
		return raw
			.map((item) => {
				const v = item as {
					name?: string;
					variable_type?: string;
					required?: boolean;
					default_values?: unknown;
				};
				const name = (v.name ?? "").trim();
				const variable_type = allowed.has(v.variable_type ?? "")
					? (v.variable_type as "link" | "text" | "number" | "file")
					: "text";
				return {
					name,
					variable_type,
					required: Boolean(v.required),
					default_values: normalizeTrialDefaultValues(
						v.default_values,
					),
				};
			})
			.filter((item) => item.name.length > 0);
	}
	if (raw && typeof raw === "object" && !Array.isArray(raw)) {
		return Object.keys(raw as Record<string, unknown>).map((name) => ({
			name,
			variable_type: "text" as const,
			required: false,
			default_values: [],
		}));
	}
	return [];
}

const DEFAULT_TRIAL_SESSION_MODALITIES = {
	call_type: "web" as const,
	audio_track: "mandatory" as const,
	video_track: "optional" as const,
	chat: "optional" as const,
	memory: true,
	proctoring: {
		enabled: false,
		proactive_response: false,
		id_verification: false,
		face_verification: false,
		body_verification: false,
		body_capture_interval_seconds: 5,
	},
	otp_input: {
		enabled: false,
	},
	aadhaar_otp_input: {
		enabled: false,
	},
	confirmation_input: {
		enabled: false,
	},
	memory_test: {
		enabled: false,
	},
	drawing_test: {
		enabled: false,
	},
	location_tracking: "disabled" as const,
};

function normalizeTrialSessionModalities(
	raw: unknown,
): PublicAgentPreview["sessionModalities"] {
	const source =
		raw && typeof raw === "object" && !Array.isArray(raw)
			? (raw as Record<string, unknown>)
			: {};
	const callType: PublicAgentPreview["sessionModalities"]["call_type"] =
		source.call_type === "phone" ||
		source.call_type === "web" ||
		source.call_type === "both"
			? source.call_type
			: DEFAULT_TRIAL_SESSION_MODALITIES.call_type;
	const asTrack = (
		value: unknown,
		fallback: "mandatory" | "optional",
	): "mandatory" | "optional" =>
		value === "mandatory" || value === "optional" ? value : fallback;
	const asLocationTracking = (
		value: unknown,
		fallback: "disabled" | "mandatory",
	): "disabled" | "mandatory" => {
		if (value === "mandatory" || value === "optional") {
			return "mandatory";
		}
		if (value === "disabled") {
			return "disabled";
		}
		return fallback;
	};
	const clampBodyInterval = (value: unknown): number => {
		const n =
			typeof value === "number" && Number.isFinite(value)
				? value
				: DEFAULT_TRIAL_SESSION_MODALITIES.proctoring
						.body_capture_interval_seconds;
		return Math.min(30, Math.max(2, Math.round(n)));
	};
	const proctoringRaw =
		source.proctoring &&
		typeof source.proctoring === "object" &&
		!Array.isArray(source.proctoring)
			? (source.proctoring as Record<string, unknown>)
			: {};
	const otpInputRaw =
		source.otp_input &&
		typeof source.otp_input === "object" &&
		!Array.isArray(source.otp_input)
			? (source.otp_input as Record<string, unknown>)
			: {};
	const aadhaarOtpInputRaw =
		source.aadhaar_otp_input &&
		typeof source.aadhaar_otp_input === "object" &&
		!Array.isArray(source.aadhaar_otp_input)
			? (source.aadhaar_otp_input as Record<string, unknown>)
			: {};
	const confirmationInputRaw =
		source.confirmation_input &&
		typeof source.confirmation_input === "object" &&
		!Array.isArray(source.confirmation_input)
			? (source.confirmation_input as Record<string, unknown>)
			: {};
	const memoryTestRaw =
		source.memory_test &&
		typeof source.memory_test === "object" &&
		!Array.isArray(source.memory_test)
			? (source.memory_test as Record<string, unknown>)
			: {};
	const drawingTestRaw =
		source.drawing_test &&
		typeof source.drawing_test === "object" &&
		!Array.isArray(source.drawing_test)
			? (source.drawing_test as Record<string, unknown>)
			: {};

	return {
		call_type: callType,
		audio_track: asTrack(
			source.audio_track,
			DEFAULT_TRIAL_SESSION_MODALITIES.audio_track,
		),
		video_track: asTrack(
			source.video_track,
			DEFAULT_TRIAL_SESSION_MODALITIES.video_track,
		),
		chat: asTrack(source.chat, DEFAULT_TRIAL_SESSION_MODALITIES.chat),
		memory:
			typeof source.memory === "boolean"
				? source.memory
				: DEFAULT_TRIAL_SESSION_MODALITIES.memory,
		proctoring: {
			enabled: Boolean(
				proctoringRaw.enabled ??
					DEFAULT_TRIAL_SESSION_MODALITIES.proctoring.enabled,
			),
			proactive_response: Boolean(
				proctoringRaw.proactive_response ??
					DEFAULT_TRIAL_SESSION_MODALITIES.proctoring
						.proactive_response,
			),
			id_verification: Boolean(
				proctoringRaw.id_verification ??
					DEFAULT_TRIAL_SESSION_MODALITIES.proctoring.id_verification,
			),
			face_verification: Boolean(
				proctoringRaw.face_verification ??
					DEFAULT_TRIAL_SESSION_MODALITIES.proctoring
						.face_verification,
			),
			body_verification: Boolean(
				proctoringRaw.body_verification ??
					DEFAULT_TRIAL_SESSION_MODALITIES.proctoring
						.body_verification,
			),
			body_capture_interval_seconds: clampBodyInterval(
				proctoringRaw.body_capture_interval_seconds ??
					DEFAULT_TRIAL_SESSION_MODALITIES.proctoring
						.body_capture_interval_seconds,
			),
		},
		otp_input: {
			enabled: Boolean(
				otpInputRaw.enabled ??
					DEFAULT_TRIAL_SESSION_MODALITIES.otp_input.enabled,
			),
		},
		aadhaar_otp_input: {
			enabled: Boolean(
				aadhaarOtpInputRaw.enabled ??
					(source.aadhaar_otp_input == null
						? otpInputRaw.enabled
						: DEFAULT_TRIAL_SESSION_MODALITIES.aadhaar_otp_input
								.enabled),
			),
		},
		confirmation_input: {
			enabled: Boolean(
				confirmationInputRaw.enabled ??
					DEFAULT_TRIAL_SESSION_MODALITIES.confirmation_input.enabled,
			),
		},
		memory_test: {
			enabled: Boolean(
				memoryTestRaw.enabled ??
					DEFAULT_TRIAL_SESSION_MODALITIES.memory_test.enabled,
			),
		},
		drawing_test: {
			enabled: Boolean(
				drawingTestRaw.enabled ??
					DEFAULT_TRIAL_SESSION_MODALITIES.drawing_test.enabled,
			),
		},
		location_tracking: asLocationTracking(
			source.location_tracking,
			DEFAULT_TRIAL_SESSION_MODALITIES.location_tracking,
		),
	};
}

function normalizeTrialMaxDurationSeconds(raw: unknown): number | null {
	if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) {
		return null;
	}
	return Math.floor(raw);
}

function normalizeTrialPhoneNumber(raw: string): string | null {
	const trimmed = raw.trim();
	if (!trimmed) {
		return null;
	}
	const digits = trimmed.replace(/[^\d+]/g, "");
	if (digits.startsWith("+")) {
		const rest = digits.slice(1).replace(/\D/g, "");
		if (rest.length < 8 || rest.length > 15) {
			return null;
		}
		return `+${rest}`;
	}
	const onlyDigits = digits.replace(/\D/g, "");
	if (onlyDigits.length === 10) {
		return `+91${onlyDigits}`;
	}
	if (onlyDigits.length === 12 && onlyDigits.startsWith("91")) {
		return `+${onlyDigits}`;
	}
	if (onlyDigits.length >= 8 && onlyDigits.length <= 15) {
		return `+${onlyDigits}`;
	}
	return null;
}

export const getTrialLink = publicProcedure
	.route({
		method: "GET",
		path: "/sessions/trial-links/{token}",
		tags: ["Sessions"],
		summary: "Get public trial link details",
	})
	.input(z.object({ token: z.string().min(1) }))
	.output(type<GetTrialLinkOutput>())
	.handler(async ({ input }) => {
		const trial = await getAgentTrialByToken(input.token);
		if (!trial?.token) {
			throw new ORPCError("NOT_FOUND", {
				message: "This shared link is invalid",
			});
		}

		const remaining = Math.max(0, trial.usageLimit - trial.usageCount);
		const hasPublishedVersion = Boolean(trial.agent.publishedVersion);
		const unavailableReason = trialUnavailableReason({
			enabled: trial.enabled,
			expiresAt: trial.expiresAt,
			usageLimit: trial.usageLimit,
			usageCount: trial.usageCount,
			hasPublishedVersion,
		});
		const config =
			(trial.agent.publishedVersion?.config as Record<
				string,
				unknown
			> | null) ?? null;
		const avatarConfig =
			config && typeof config.avatar === "object" && config.avatar
				? (config.avatar as {
						enabled?: boolean;
						provider_id?: string | null;
						external_avatar_id?: string | null;
					})
				: null;
		const callEnding =
			config &&
			typeof config.call_ending === "object" &&
			config.call_ending
				? (config.call_ending as Record<string, unknown>)
				: null;

		return {
			trial: {
				id: trial.id,
				label: trial.label,
				token: trial.token,
				enabled: trial.enabled,
				usageLimit: trial.usageLimit,
				usageCount: trial.usageCount,
				remaining,
				expiresAt: trial.expiresAt,
				available: unavailableReason === null,
				unavailableReason,
			},
			agent: {
				id: trial.agent.id,
				name: trial.agent.name,
				avatarEnabled: Boolean(avatarConfig?.enabled),
				// The share page needs these to pick the avatar renderer:
				// anam publishes a video track; spatialreal/spatius render a canvas.
				avatarProvider: resolveAvatarProviderId(
					avatarConfig?.external_avatar_id,
					avatarConfig?.provider_id,
				),
				avatarId: avatarConfig?.external_avatar_id ?? null,
				hasPublishedVersion,
				variables: normalizeTrialVariables(config?.variables),
				sessionModalities: normalizeTrialSessionModalities(
					config?.session_modalities,
				),
				maxDurationSeconds: normalizeTrialMaxDurationSeconds(
					callEnding?.max_duration_seconds,
				),
			},
		};
	});

export const startTrialSession = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/trial-links/{token}/start",
		tags: ["Sessions"],
		summary: "Start a public trial session",
	})
	.input(
		z.object({
			token: z.string().min(1),
			participantName: z.string().min(1).max(120).default("Guest"),
			contactMetadata: z.record(z.string(), z.unknown()).optional(),
			/** When set, the agent calls this number instead of a web session. */
			phoneNumber: z.string().min(1).max(32).optional(),
			/** Visitor details for the trial end user. */
			name: z.string().trim().max(120).optional(),
			email: z.string().trim().email().max(254).optional(),
			contactPhone: z.string().trim().max(32).optional(),
		}),
	)
	.output(type<StartPublicSessionOutput>())
	.handler(async ({ input }) => {
		const existing = await getAgentTrialByToken(input.token);
		if (!existing?.token) {
			throw new ORPCError("NOT_FOUND", {
				message: "This shared link is invalid",
			});
		}

		const precheckReason = trialUnavailableReason({
			enabled: existing.enabled,
			expiresAt: existing.expiresAt,
			usageLimit: existing.usageLimit,
			usageCount: existing.usageCount,
			hasPublishedVersion: Boolean(existing.agent.publishedVersion),
		});
		if (precheckReason) {
			const messages = {
				disabled: "This shared link has been disabled",
				expired: "This shared link has expired",
				exhausted: "This shared link has no sessions left",
				unpublished: "This agent is not published yet",
			} as const;
			throw new ORPCError("FORBIDDEN", {
				message: messages[precheckReason],
			});
		}

		const version = existing.agent.publishedVersion;
		if (!version) {
			throw new ORPCError("BAD_REQUEST", {
				message: "This agent is not published yet",
			});
		}

		const normalizedPhone = input.phoneNumber
			? normalizeTrialPhoneNumber(input.phoneNumber)
			: null;
		if (input.phoneNumber && !normalizedPhone) {
			throw new ORPCError("BAD_REQUEST", {
				message: "Enter a valid phone number",
			});
		}
		const isPhone = Boolean(normalizedPhone);

		const trial = await consumeAgentTrialToken(input.token);
		if (!trial || !trial.token) {
			throw new ORPCError("FORBIDDEN", {
				message: "This shared link is not available anymore",
			});
		}

		const agent = existing.agent;
		const configSnapshot =
			(version.config as Record<string, unknown>) ?? {};
		const recordingEnabled = configRecordingEnabled(configSnapshot);
		const egressMode = configEgressMode(configSnapshot);
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
		const roomName = isPhone
			? `PHONE_SESSION_${Math.floor(Math.random() * 100_000)}`
			: `SESSION_${timestamp}_${Math.floor(Math.random() * 10_000)}`;

		const contactPhone = input.contactPhone
			? (normalizeTrialPhoneNumber(input.contactPhone) ??
				input.contactPhone)
			: null;
		const endUser = await resolveSessionEndUser(
			{ organizationId: agent.organizationId, agentId: agent.id },
			{
				kind: "trial",
				trial: { id: trial.id, label: trial.label },
				name:
					input.name ||
					(input.participantName !== "Guest"
						? input.participantName
						: null),
				email: input.email,
				phone: normalizedPhone ?? contactPhone,
				variables: input.contactMetadata,
			},
		);

		const session = await createAgentSessionWithQuota({
			organizationId: agent.organizationId,
			agentId: agent.id,
			endUserId: endUser.id,
			roomName: roomName,
			channel: isPhone ? "PHONE" : "WEB",
			direction: isPhone ? "OUTBOUND" : "WEB",
			toNumber: normalizedPhone ?? undefined,
			configSnapshot,
			recordingEnabled,
			metadata: withSessionLocationMetadata(
				{
					source: "trial_link",
					trialId: trial.id,
					trialLabel: trial.label,
					channel: isPhone ? "PHONE" : "WEB",
				},
				input.contactMetadata,
			),
		});

		const dispatchMetadata = await buildDispatchMetadata({
			organization_id: agent.organizationId,
			agent_id: agent.id,
			agent_version_id: version.id,
			session_id: session.id,
			config: configSnapshot,
			source: isPhone ? "phone" : "web",
			phone_number: normalizedPhone ?? undefined,
			direction: isPhone ? "OUTBOUND" : "WEB",
			channel: isPhone ? "PHONE" : "WEB",
			contact_metadata: input.contactMetadata ?? {},
			end_user: toDispatchEndUser(endUser),
			recording_enabled: recordingEnabled,
			egress_mode: egressMode,
		});
		const metadataJson = isPhone
			? JSON.stringify({
					...dispatchMetadata,
					interactionMode: "audio",
					scenarioType: "phone",
					persona: input.participantName,
				})
			: serializeDispatchMetadata(dispatchMetadata);
		await createOutboundRoomWithDispatch({
			roomName,
			agentName: AGENT_NAME,
			metadata: metadataJson,
		});

		if (isPhone) {
			return {
				sessionId: session.id,
				roomName,
				channel: "PHONE" as const,
				serverUrl: null,
				participantToken: null,
				phoneNumber: normalizedPhone,
				spatialRealAppId: null,
				spatialRealSessionToken: null,
				spatialRealRendererToken: null,
				spatiusAppId: null,
			};
		}

		const participantToken = await createParticipantToken({
			identity: `user-${Math.floor(Math.random() * 10_000)}`,
			name: input.participantName,
			roomName,
		});

		const cfg = getLiveKitConfig();
		const spatialReal = await mintSpatialRealClientCredentials({
			sessionId: session.id,
			roomName,
		});
		return {
			sessionId: session.id,
			roomName,
			channel: "WEB" as const,
			serverUrl: cfg.url,
			participantToken,
			phoneNumber: null,
			...spatialReal,
			...getSpatiusClientCredentials(),
		};
	});

export const getEmbedAgent = publicProcedure
	.route({
		method: "GET",
		path: "/sessions/embed/{token}",
		tags: ["Sessions"],
		summary: "Get public embed agent details",
	})
	.input(z.object({ token: z.string().min(1) }))
	.output(type<GetEmbedAgentOutput>())
	.handler(async ({ input }) => {
		const agent = await getAgentByEmbedToken(input.token);
		if (!agent?.token) {
			throw new ORPCError("NOT_FOUND", {
				message: "This embed link is invalid",
			});
		}

		const hasPublishedVersion = Boolean(agent.publishedVersion);
		const unavailableReason = !hasPublishedVersion
			? ("unpublished" as const)
			: null;
		const config =
			(agent.publishedVersion?.config as Record<
				string,
				unknown
			> | null) ?? null;
		const avatarConfig =
			config && typeof config.avatar === "object" && config.avatar
				? (config.avatar as {
						enabled?: boolean;
						provider_id?: string | null;
						external_avatar_id?: string | null;
					})
				: null;
		const callEnding =
			config &&
			typeof config.call_ending === "object" &&
			config.call_ending
				? (config.call_ending as Record<string, unknown>)
				: null;

		return {
			embed: {
				token: agent.token,
				available: unavailableReason === null,
				unavailableReason,
			},
			agent: {
				id: agent.id,
				name: agent.name,
				avatarEnabled: Boolean(avatarConfig?.enabled),
				avatarProvider: resolveAvatarProviderId(
					avatarConfig?.external_avatar_id,
					avatarConfig?.provider_id,
				),
				avatarId: avatarConfig?.external_avatar_id ?? null,
				hasPublishedVersion,
				variables: normalizeTrialVariables(config?.variables),
				sessionModalities: normalizeTrialSessionModalities(
					config?.session_modalities,
				),
				maxDurationSeconds: normalizeTrialMaxDurationSeconds(
					callEnding?.max_duration_seconds,
				),
			},
		};
	});

export const startEmbedSession = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/embed/{token}/start",
		tags: ["Sessions"],
		summary: "Start a public embed session",
	})
	.input(
		z.object({
			token: z.string().min(1),
			participantName: z.string().min(1).max(120).default("Guest"),
			contactMetadata: z.record(z.string(), z.unknown()).optional(),
			/** External end-user id for upsert (query ?id=). */
			externalId: z.string().trim().min(1).max(200).optional(),
			name: z.string().trim().max(120).optional(),
		}),
	)
	.output(type<StartPublicSessionOutput>())
	.handler(async ({ input }) => {
		const agent = await getAgentByEmbedToken(input.token);
		if (!agent?.token) {
			throw new ORPCError("NOT_FOUND", {
				message: "This embed link is invalid",
			});
		}

		const version = agent.publishedVersion;
		if (!version) {
			throw new ORPCError("FORBIDDEN", {
				message: "This agent is not published yet",
			});
		}

		const configSnapshot =
			(version.config as Record<string, unknown>) ?? {};
		const recordingEnabled = configRecordingEnabled(configSnapshot);
		const egressMode = configEgressMode(configSnapshot);
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
		const roomName = `SESSION_${timestamp}_${Math.floor(Math.random() * 10_000)}`;

		const endUser = await resolveSessionEndUser(
			{ organizationId: agent.organizationId, agentId: agent.id },
			input.externalId
				? {
						kind: "external",
						externalId: input.externalId,
						name:
							input.name ||
							(input.participantName !== "Guest"
								? input.participantName
								: null),
						metadata: input.contactMetadata,
					}
				: {
						kind: "anonymous",
						name:
							input.name ||
							(input.participantName !== "Guest"
								? input.participantName
								: null),
					},
		);

		const session = await createAgentSessionWithQuota({
			organizationId: agent.organizationId,
			agentId: agent.id,
			endUserId: endUser.id,
			roomName: roomName,
			channel: "WEB",
			direction: "WEB",
			configSnapshot,
			recordingEnabled,
			metadata: withSessionLocationMetadata(
				{
					source: "embed",
					externalId: input.externalId ?? null,
					channel: "WEB",
				},
				input.contactMetadata,
			),
		});

		const dispatchMetadata = await buildDispatchMetadata({
			organization_id: agent.organizationId,
			agent_id: agent.id,
			agent_version_id: version.id,
			session_id: session.id,
			config: configSnapshot,
			source: "web",
			direction: "WEB",
			channel: "WEB",
			contact_metadata: input.contactMetadata ?? {},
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
			name: input.participantName,
			roomName,
		});

		const cfg = getLiveKitConfig();
		const spatialReal = await mintSpatialRealClientCredentials({
			sessionId: session.id,
			roomName,
		});
		return {
			sessionId: session.id,
			roomName,
			channel: "WEB" as const,
			serverUrl: cfg.url,
			participantToken,
			phoneNumber: null,
			...spatialReal,
			...getSpatiusClientCredentials(),
		};
	});

function embedScriptError(
	status: "UNAUTHORIZED" | "FORBIDDEN" | "BAD_REQUEST" | "NOT_FOUND",
	code:
		| "invalid_token"
		| "domain_not_allowed"
		| "unpublished"
		| "usage_limit"
		| "bad_request",
	message: string,
): never {
	throw new ORPCError(status, {
		message,
		data: { code },
	});
}

/**
 * VoiceAI embed script v1: validate public embed token + parent origin,
 * create a web session, return the same join_room_link as Service API.
 */
export const initEmbedV1 = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/embed/v1/init",
		tags: ["Sessions"],
		summary: "Initialize VoiceAI embed script session",
	})
	.input(
		z.object({
			token: z.string().min(1),
			agentId: z.string().min(1),
			metadata: z.record(z.string(), z.unknown()).optional(),
			name: z.string().trim().max(120).optional(),
			externalId: z.string().trim().min(1).max(200).optional(),
			participantName: z.string().min(1).max(120).optional(),
			ui: z
				.object({
					theme: z.enum(["light", "dark"]).optional(),
				})
				.optional(),
		}),
	)
	.output(
		type<{
			session_id: string;
			join_room_link: string;
		}>(),
	)
	.handler(async ({ input, context }) => {
		const agent = await getAgentByEmbedToken(input.token);
		if (!agent?.token || agent.id !== input.agentId) {
			embedScriptError(
				"UNAUTHORIZED",
				"invalid_token",
				"Invalid embed token or agent id",
			);
		}

		const originHost =
			hostFromOriginOrReferer(context.headers.get("origin")) ??
			hostFromOriginOrReferer(context.headers.get("referer"));
		if (!isEmbedHostAllowed(originHost, agent.embedAllowedDomains)) {
			embedScriptError(
				"FORBIDDEN",
				"domain_not_allowed",
				originHost
					? `Domain "${originHost}" is not allowed to embed this agent. Add it under Access → Embed.`
					: "This domain is not allowed to embed this agent (missing Origin). Add the site hostname under Access → Embed.",
			);
		}

		const version = agent.publishedVersion;
		if (!version) {
			embedScriptError(
				"FORBIDDEN",
				"unpublished",
				"This agent is not published yet",
			);
		}

		const configSnapshot =
			(version.config as Record<string, unknown>) ?? {};
		const recordingEnabled = configRecordingEnabled(configSnapshot);
		const egressMode = configEgressMode(configSnapshot);
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
		const roomName = `SESSION_${timestamp}_${Math.floor(Math.random() * 10_000)}`;
		const contactMetadata = { ...(input.metadata ?? {}) };
		const participantName =
			input.participantName?.trim() ||
			input.name?.trim() ||
			(typeof contactMetadata.customer_name === "string"
				? contactMetadata.customer_name.trim()
				: "") ||
			"Guest";

		const endUser = await resolveSessionEndUser(
			{ organizationId: agent.organizationId, agentId: agent.id },
			input.externalId
				? {
						kind: "external",
						externalId: input.externalId,
						name:
							input.name ||
							(participantName !== "Guest"
								? participantName
								: null),
						metadata: contactMetadata,
					}
				: {
						kind: "anonymous",
						name:
							input.name ||
							(participantName !== "Guest"
								? participantName
								: null),
					},
		);

		let session: Awaited<ReturnType<typeof createAgentSessionWithQuota>>;
		try {
			session = await createAgentSessionWithQuota({
				organizationId: agent.organizationId,
				agentId: agent.id,
				endUserId: endUser.id,
				roomName,
				channel: "WEB",
				direction: "WEB",
				configSnapshot,
				recordingEnabled,
				metadata: withSessionLocationMetadata(
					{
						source: "embed-script",
						externalId: input.externalId ?? null,
						channel: "WEB",
						embedOrigin: originHost,
						theme: input.ui?.theme ?? null,
						...(input.metadata ?? {}),
					},
					contactMetadata,
				),
			});
		} catch (error) {
			if (
				error instanceof ORPCError &&
				error.message.includes("trial usage limit")
			) {
				embedScriptError(
					"FORBIDDEN",
					"usage_limit",
					"This agent has reached its trial usage limit",
				);
			}
			throw error;
		}

		const dispatchMetadata = await buildDispatchMetadata({
			organization_id: agent.organizationId,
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
			name: participantName,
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
	});

/**
 * Join-page check for embed iframes: parent origin must match session embedOrigin
 * and remain on the agent's allowlist.
 */
export const checkEmbedFrame = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/embed/v1/frame-check",
		tags: ["Sessions"],
		summary: "Validate parent origin for an embed join iframe",
	})
	.input(
		z.object({
			sessionId: z.string().min(1),
			parentOrigin: z.string().min(1).optional(),
		}),
	)
	.output(
		type<{
			allowed: boolean;
			code: "ok" | "domain_not_allowed" | "invalid_session" | null;
		}>(),
	)
	.handler(async ({ input, context }) => {
		const session = await getAgentSessionById(input.sessionId);
		if (!session) {
			return {
				allowed: false,
				code: "invalid_session" as const,
			};
		}

		const metadata =
			(session.metadata as Record<string, unknown> | null) ?? {};
		if (metadata.source !== "embed-script") {
			// Non-script joins (Service API links) skip domain gating.
			return { allowed: true, code: "ok" as const };
		}

		const parentHost =
			hostFromOriginOrReferer(input.parentOrigin) ??
			hostFromOriginOrReferer(context.headers.get("referer")) ??
			hostFromOriginOrReferer(context.headers.get("origin"));

		const embedOrigin =
			typeof metadata.embedOrigin === "string"
				? metadata.embedOrigin.toLowerCase()
				: null;

		const agentDomains = session.agent?.embedAllowedDomains ?? [];
		const matchesStored =
			Boolean(parentHost) &&
			Boolean(embedOrigin) &&
			parentHost === embedOrigin;
		const onAllowlist = isEmbedHostAllowed(parentHost, agentDomains);

		if (matchesStored && onAllowlist) {
			return { allowed: true, code: "ok" as const };
		}

		return {
			allowed: false,
			code: "domain_not_allowed" as const,
		};
	});

/**
 * Mint SpatialReal credentials for prejoin avatar asset warmup (configure preview).
 * Does not create a LiveKit room or dispatch an agent.
 */
export const warmSpatialRealCredentials = protectedProcedure
	.route({
		method: "POST",
		path: "/sessions/spatialreal-warmup",
		tags: ["Sessions"],
		summary: "Mint SpatialReal credentials for avatar preload",
	})
	.input(
		z.object({
			organizationId: z.string(),
			agentId: z.string(),
		}),
	)
	.output(type<SpatialRealWarmupCredentials>())
	.handler(async ({ input, context }) => {
		await requireOrgMembership(input.organizationId, context.user.id);

		const agent = await getAgentById(input.agentId);
		if (!agent || agent.organizationId !== input.organizationId) {
			throw new ORPCError("NOT_FOUND", { message: "Agent not found" });
		}

		return mintSpatialRealWarmupCredentials();
	});

/**
 * Mint SpatialReal credentials for prejoin avatar asset warmup (share / trial link).
 */
export const warmTrialSpatialRealCredentials = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/trial-links/{token}/spatialreal-warmup",
		tags: ["Sessions"],
		summary: "Mint SpatialReal credentials for trial-link avatar preload",
	})
	.input(z.object({ token: z.string().min(1) }))
	.output(type<SpatialRealWarmupCredentials>())
	.handler(async ({ input }) => {
		const existing = await getAgentTrialByToken(input.token);
		if (!existing?.token) {
			throw new ORPCError("NOT_FOUND", {
				message: "This shared link is invalid",
			});
		}

		const precheckReason = trialUnavailableReason({
			enabled: existing.enabled,
			expiresAt: existing.expiresAt,
			usageLimit: existing.usageLimit,
			usageCount: existing.usageCount,
			hasPublishedVersion: Boolean(existing.agent.publishedVersion),
		});
		if (precheckReason) {
			const messages = {
				disabled: "This shared link has been disabled",
				expired: "This shared link has expired",
				exhausted: "This shared link has no sessions left",
				unpublished: "This agent is not published yet",
			} as const;
			throw new ORPCError("FORBIDDEN", {
				message: messages[precheckReason],
			});
		}

		return mintSpatialRealWarmupCredentials();
	});

/**
 * Mint SpatialReal credentials for prejoin avatar asset warmup (embed link).
 */
export const warmEmbedSpatialRealCredentials = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/embed/{token}/spatialreal-warmup",
		tags: ["Sessions"],
		summary: "Mint SpatialReal credentials for embed avatar preload",
	})
	.input(z.object({ token: z.string().min(1) }))
	.output(type<SpatialRealWarmupCredentials>())
	.handler(async ({ input }) => {
		const agent = await getAgentByEmbedToken(input.token);
		if (!agent?.token) {
			throw new ORPCError("NOT_FOUND", {
				message: "This embed link is invalid",
			});
		}

		if (!agent.publishedVersion) {
			throw new ORPCError("FORBIDDEN", {
				message: "This agent is not published yet",
			});
		}

		return mintSpatialRealWarmupCredentials();
	});

const egressTrackSchema = z.object({
	role: z.enum(["user_audio", "user_video", "agent_audio"]),
	kind: z.literal("track").optional(),
	trackId: z.string().min(1),
	filepath: z.string().min(1).optional(),
});

const registeredEgressTrackSchema = z.object({
	role: z.enum(["user_audio", "user_video", "agent_audio"]),
	kind: z.literal("track").optional(),
	trackId: z.string().min(1).optional(),
	filepath: z.string().min(1),
	externalEgressId: z.string().min(1),
	status: z
		.enum(["STARTING", "ACTIVE", "ENDING", "COMPLETE", "FAILED", "ABORTED"])
		.optional(),
});

const registeredCompositeSchema = z.object({
	kind: z.literal("room_composite").optional(),
	filepath: z.string().min(1),
	externalEgressId: z.string().min(1),
	status: z
		.enum(["STARTING", "ACTIVE", "ENDING", "COMPLETE", "FAILED", "ABORTED"])
		.optional(),
});

const egressModeSchema = z.enum(["track", "room_composite"]);

type EgressTrackInput = z.infer<typeof egressTrackSchema>;
type RegisteredEgressTrackInput = z.infer<typeof registeredEgressTrackSchema>;
type RegisteredCompositeInput = z.infer<typeof registeredCompositeSchema>;

async function registerEgressJobsForSession(
	session: NonNullable<Awaited<ReturnType<typeof getAgentSessionById>>>,
	opts: {
		tracks?: RegisteredEgressTrackInput[];
		composite?: RegisteredCompositeInput;
		audioOnly?: boolean;
		mode?: EgressMode;
	},
) {
	const s3 = getEgressS3Config();
	const resolvedAudioOnly =
		opts.audioOnly ??
		(session.channel === "SIP" || session.channel === "PHONE");
	const existingIds = new Set(
		session.egressJobs
			.map((job) => job.externalEgressId)
			.filter((id): id is string => Boolean(id)),
	);
	const jobs = [];

	if (
		opts.composite &&
		(opts.mode === "room_composite" || !opts.tracks?.length)
	) {
		if (!existingIds.has(opts.composite.externalEgressId)) {
			const filepath = opts.composite.filepath;
			const job = await createEgressJob({
				organizationId: session.organizationId,
				type: "ROOM_COMPOSITE",
				agentSessionId: session.id,
				agentId: session.agentId,
				campaignSessionId: session.campaignSession?.id,
				externalEgressId: opts.composite.externalEgressId,
				roomName: session.roomName,
				status: opts.composite.status ?? "ACTIVE",
				startedAt: new Date(),
				destination: s3
					? {
							bucket: s3.bucket,
							region: s3.region,
							filepath,
							endpoint: s3.endpoint ?? null,
						}
					: { filepath },
				fileUrl: s3 ? `s3://${s3.bucket}/${filepath}` : undefined,
				outputUrls: s3 ? [`s3://${s3.bucket}/${filepath}`] : [],
				metadata: {
					audioOnly: resolvedAudioOnly,
					kind: "room_composite",
					source: "worker_register",
				},
			});
			jobs.push(job);
			existingIds.add(opts.composite.externalEgressId);
		}
		return { jobs };
	}

	for (const track of opts.tracks ?? []) {
		if (existingIds.has(track.externalEgressId)) {
			continue;
		}
		const filepath = track.filepath;
		const job = await createEgressJob({
			organizationId: session.organizationId,
			type: "TRACK",
			agentSessionId: session.id,
			agentId: session.agentId,
			campaignSessionId: session.campaignSession?.id,
			externalEgressId: track.externalEgressId,
			roomName: session.roomName,
			status: track.status ?? "ACTIVE",
			startedAt: new Date(),
			destination: s3
				? {
						bucket: s3.bucket,
						region: s3.region,
						filepath,
						endpoint: s3.endpoint ?? null,
					}
				: { filepath },
			fileUrl: s3 ? `s3://${s3.bucket}/${filepath}` : undefined,
			outputUrls: s3 ? [`s3://${s3.bucket}/${filepath}`] : [],
			metadata: {
				audioOnly: resolvedAudioOnly,
				role: track.role,
				kind: "track",
				trackId: track.trackId,
				source: "worker_register",
			},
		});
		jobs.push(job);
		existingIds.add(track.externalEgressId);
	}
	return { jobs };
}

async function startEgressForSession(
	session: NonNullable<Awaited<ReturnType<typeof getAgentSessionById>>>,
	opts: {
		audioOnly?: boolean;
		tracks?: EgressTrackInput[];
		mode?: EgressMode;
	} = {},
) {
	const s3 = getEgressS3Config();
	const resolvedAudioOnly =
		opts.audioOnly ??
		(session.channel === "SIP" || session.channel === "PHONE");
	const mode: EgressMode =
		opts.mode ??
		(opts.tracks && opts.tracks.length > 0 ? "track" : "room_composite");

	if (mode === "track") {
		if (!opts.tracks?.length) {
			throw new ORPCError("BAD_REQUEST", {
				message: "track egress requires at least one track",
			});
		}
		const jobs = [];
		const remotes = [];
		for (const track of opts.tracks) {
			const filepath =
				track.filepath ??
				recordingTrackFilepath({
					organizationId: session.organizationId,
					sessionId: session.id,
					roomName: session.roomName,
					role: track.role,
				});

			const remote = await startTrackEgress({
				roomName: session.roomName,
				trackId: track.trackId,
				filepath,
				s3,
			});
			remotes.push(remote);
			const job = await createEgressJob({
				organizationId: session.organizationId,
				type: "TRACK",
				agentSessionId: session.id,
				agentId: session.agentId,
				campaignSessionId: session.campaignSession?.id,
				externalEgressId: remote.egressId,
				roomName: session.roomName,
				status: "ACTIVE",
				startedAt: new Date(),
				destination: s3
					? {
							bucket: s3.bucket,
							region: s3.region,
							filepath,
							endpoint: s3.endpoint ?? null,
						}
					: { filepath },
				fileUrl: s3 ? `s3://${s3.bucket}/${filepath}` : undefined,
				outputUrls: s3 ? [`s3://${s3.bucket}/${filepath}`] : [],
				metadata: {
					audioOnly: resolvedAudioOnly,
					role: track.role,
					kind: "track",
					trackId: track.trackId,
				},
			});
			jobs.push(job);
		}
		return { jobs, remotes };
	}

	const filepath = recordingFilepath({
		organizationId: session.organizationId,
		sessionId: session.id,
		roomName: session.roomName,
	});

	const remote = await startRoomCompositeEgress({
		roomName: session.roomName,
		filepath,
		audioOnly: resolvedAudioOnly,
		s3,
	});

	const job = await createEgressJob({
		organizationId: session.organizationId,
		type: "ROOM_COMPOSITE",
		agentSessionId: session.id,
		agentId: session.agentId,
		campaignSessionId: session.campaignSession?.id,
		externalEgressId: remote.egressId,
		roomName: session.roomName,
		status: "ACTIVE",
		startedAt: new Date(),
		destination: s3
			? {
					bucket: s3.bucket,
					region: s3.region,
					filepath,
					endpoint: s3.endpoint ?? null,
				}
			: { filepath },
		fileUrl: s3 ? `s3://${s3.bucket}/${filepath}` : undefined,
		outputUrls: s3 ? [`s3://${s3.bucket}/${filepath}`] : [],
		metadata: { audioOnly: resolvedAudioOnly, kind: "room_composite" },
	});

	return { job, remote };
}

export const startSessionEgress = protectedProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/egress",
		tags: ["Sessions"],
		summary: "Start track or room-composite egress for a session",
	})
	.input(
		z.object({
			id: z.string(),
			audioOnly: z.boolean().optional(),
			mode: egressModeSchema.optional(),
			tracks: z.array(egressTrackSchema).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		await requireOrgMembership(session.organizationId, context.user.id);
		return startEgressForSession(session, {
			audioOnly: input.audioOnly,
			mode: input.mode,
			tracks: input.tracks,
		});
	});

export const rerunPostProcessing = protectedProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/post-processing/rerun",
		tags: ["Sessions"],
		summary: "Re-run post-processing analysis for a session",
	})
	.input(z.object({ id: z.string() }))
	.handler(async ({ input, context }) => {
		const existing = await getAgentSessionById(input.id);
		if (!existing) {
			throw new ORPCError("NOT_FOUND");
		}
		await requireOrgMembership(existing.organizationId, context.user.id);

		await reconcileOpenEgressJobs(existing.egressJobs);
		await backfillTrackEgressJobsFromStorage(existing);

		const metadata =
			existing.metadata &&
			typeof existing.metadata === "object" &&
			!Array.isArray(existing.metadata)
				? (existing.metadata as Record<string, unknown>)
				: {};
		const current = metadata.postProcessing;
		const currentStatus =
			current &&
			typeof current === "object" &&
			!Array.isArray(current) &&
			typeof (current as { status?: unknown }).status === "string"
				? (current as { status: string }).status
				: null;
		if (currentStatus === "running" || currentStatus === "pending") {
			throw new ORPCError("BAD_REQUEST", {
				message: "Post-processing is already running for this session",
			});
		}

		void enqueuePostProcessingSafe(input.id, { force: true });

		return {
			ok: true as const,
			status: "running" as const,
		};
	});

export const end = protectedProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/end",
		tags: ["Sessions"],
		summary: "End an active agent session and delete its LiveKit room",
	})
	.input(z.object({ id: z.string() }))
	.handler(async ({ input, context }) => {
		const existing = await getAgentSessionById(input.id);
		if (!existing) {
			throw new ORPCError("NOT_FOUND");
		}
		await requireOrgMembership(existing.organizationId, context.user.id);

		if (existing.status === "COMPLETED" || existing.status === "FAILED") {
			throw new ORPCError("BAD_REQUEST", {
				message: `Session is already ${existing.status.toLowerCase()}`,
			});
		}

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
					logger.error(
						"Failed to delete LiveKit room on session end",
						error,
					);
					throw new ORPCError("INTERNAL_SERVER_ERROR", {
						message: "Failed to end LiveKit room for session",
					});
				}
			}
		}

		if (existing.status === "CANCELLED") {
			await finalizeSessionEgressJobs(existing.egressJobs);
			await ensureRoomDeleted(existing.roomName);
			return { session: existing };
		}

		await finalizeSessionEgressJobs(existing.egressJobs);

		// Mark cancelled first so room_finished webhook won't overwrite as COMPLETED.
		const session = await updateAgentSessionLifecycle(existing.id, {
			status: "CANCELLED",
			endReason: "CANCELLED",
		});
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}

		await createSessionEvent({
			organizationId: session.organizationId,
			sessionId: session.id,
			eventType: "session.ended",
			actor: "SYSTEM",
			payload: {
				reason: "CANCELLED",
				endedByUserId: context.user.id,
			},
		});

		await ensureRoomDeleted(session.roomName);

		return { session };
	});

export const patchLifecycle = workerProcedure
	.route({
		method: "PATCH",
		path: "/internal/sessions/{id}/lifecycle",
		tags: ["Internal"],
		summary: "Update agent session lifecycle (worker)",
	})
	.input(
		z.object({
			id: z.string(),
			status: z.enum([
				"QUEUED",
				"ACTIVE",
				"COMPLETED",
				"FAILED",
				"CANCELLED",
			]),
			jobId: z.string().optional(),
			workerId: z.string().optional(),
			roomSid: z.string().optional(),
			endReason: z
				.enum([
					"COMPLETED",
					"PARTICIPANT_LEFT",
					"ROOM_FINISHED",
					"ERROR",
					"CANCELLED",
					"TIMEOUT",
				])
				.optional(),
			errorCode: z.string().optional(),
			errorMessage: z.string().optional(),
		}),
	)
	.handler(async ({ input }) => {
		const { id, ...data } = input;
		const session = await updateAgentSessionLifecycle(id, data);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}

		if (
			data.status === "COMPLETED" ||
			data.status === "FAILED" ||
			data.status === "CANCELLED"
		) {
			await finalizeSessionEgressJobs(session.egressJobs);
			try {
				await syncCampaignSessionFromAgentSession(session.id);
			} catch {
				// Non-fatal: campaign sync is best-effort
			}
			try {
				const { resumeAgentSessionWait } = await import(
					"../workflows/lib/runner"
				);
				await resumeAgentSessionWait(session.id);
			} catch {
				// Non-fatal: workflow resume is best-effort
			}
			if (data.status === "COMPLETED") {
				await generateEndUserMemoriesSafe(session.id);
				void enqueuePostProcessingSafe(session.id);
			}
		}

		return {
			session: (await getAgentSessionById(session.id)) ?? session,
		};
	});

export const postEvent = workerProcedure
	.route({
		method: "POST",
		path: "/internal/sessions/{id}/events",
		tags: ["Internal"],
		summary: "Append session event (worker)",
	})
	.input(
		z.object({
			id: z.string(),
			eventType: z.string().min(1),
			actor: z.enum(["AGENT", "USER", "SYSTEM", "WORKER"]).optional(),
			payload: z.record(z.string(), z.unknown()).optional(),
		}),
	)
	.handler(async ({ input }) => {
		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		const event = await createSessionEvent({
			organizationId: session.organizationId,
			sessionId: session.id,
			eventType: input.eventType,
			actor: input.actor,
			payload: input.payload ?? {},
		});
		return { event };
	});

export const postToolCall = workerProcedure
	.route({
		method: "POST",
		path: "/internal/sessions/{id}/tool-calls",
		tags: ["Internal"],
		summary: "Record tool call (worker)",
	})
	.input(
		z.object({
			id: z.string(),
			toolName: z.string().min(1),
			arguments: z.record(z.string(), z.unknown()).optional(),
			result: z
				.union([z.string(), z.record(z.string(), z.unknown())])
				.optional(),
			status: z
				.enum(["PENDING", "RUNNING", "COMPLETED", "FAILED"])
				.optional(),
			isError: z.boolean().optional(),
			error: z.string().optional(),
		}),
	)
	.handler(async ({ input }) => {
		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		const result =
			typeof input.result === "string"
				? { text: input.result }
				: (input.result ?? {});
		const toolCall = await createToolCallRecord({
			organizationId: session.organizationId,
			sessionId: session.id,
			toolName: input.toolName,
			arguments: input.arguments ?? {},
			result,
			status: input.status ?? (input.isError ? "FAILED" : "COMPLETED"),
			error:
				input.error ??
				(input.isError ? String(input.result) : undefined),
		});
		return { toolCall };
	});

export const postReport = workerProcedure
	.route({
		method: "POST",
		path: "/internal/sessions/{id}/report",
		tags: ["Internal"],
		summary:
			"Save session report fields (chat history, metrics, traces, logs, usage)",
	})
	.input(
		z.object({
			id: z.string(),
			report: z.record(z.string(), z.unknown()).default({}),
			usage: z
				.union([
					z.record(z.string(), z.unknown()),
					z.array(z.record(z.string(), z.unknown())),
				])
				.optional(),
			metrics: z.array(z.record(z.string(), z.unknown())).optional(),
			traces: z
				.union([
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			logs: z
				.union([
					z.array(z.unknown()),
					z.record(z.string(), z.unknown()),
				])
				.optional(),
			collectedData: z
				.array(
					z.object({
						key: z.string().min(1),
						value: z.unknown(),
						label: z.string().optional(),
						fieldType: z.string().optional(),
						required: z.boolean().optional(),
					}),
				)
				.optional(),
			isFinal: z.boolean().optional(),
		}),
	)
	.handler(async ({ input }) => {
		const existing = await getAgentSessionById(input.id);
		if (!existing) {
			throw new ORPCError("NOT_FOUND");
		}

		const usageNormalized = Array.isArray(input.usage)
			? { model_usage: input.usage }
			: input.usage;

		const session = await saveAgentSessionReport(input.id, {
			report: input.report,
			usage: usageNormalized,
			metrics: input.metrics,
			traces: input.traces,
			logs: input.logs,
			mergeReport: true,
		});
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}

		// Metrics-only stubs should not wipe transcript extraction; still
		// append metric events via persistSessionArtifacts.
		const storedReport = composeSessionReport(
			sessionReportFieldsFromRow(session),
		);
		const reportForArtifacts = isMetricsOnlyReport(input.report)
			? storedReport
			: {
					...input.report,
					...(input.traces != null ? { traces: input.traces } : {}),
					...(input.logs != null ? { logs: input.logs } : {}),
					...(input.metrics != null
						? { metrics: input.metrics }
						: {}),
				};

		const artifacts = await persistSessionArtifacts({
			organizationId: session.organizationId,
			sessionId: session.id,
			agentId: session.agentId,
			report: reportForArtifacts,
			usage: usageNormalized,
			metrics: input.metrics,
			isFinal: input.isFinal ?? true,
		});

		if (input.collectedData && input.collectedData.length > 0) {
			const prevMeta =
				session.metadata &&
				typeof session.metadata === "object" &&
				!Array.isArray(session.metadata)
					? (session.metadata as Record<string, unknown>)
					: {};
			const { db } = await import("@repo/database");
			await db.agentSession.update({
				where: { id: session.id },
				data: {
					metadata: {
						...prevMeta,
						collectedData: Object.fromEntries(
							input.collectedData.map((f) => [f.key, f.value]),
						),
					} as object,
				},
			});
		}

		try {
			await syncCampaignSessionFromAgentSession(session.id);
		} catch {
			// Non-fatal
		}

		// Report can land after lifecycle COMPLETED; memories need the transcript.
		if (input.isFinal !== false && session.status === "COMPLETED") {
			await generateEndUserMemoriesSafe(session.id);
			void enqueuePostProcessingSafe(session.id);
		}

		return {
			session: await getAgentSessionById(session.id),
			artifacts,
		};
	});

export const startEgressInternal = workerProcedure
	.route({
		method: "POST",
		path: "/internal/sessions/{id}/egress",
		tags: ["Internal"],
		summary: "Start egress for session (worker)",
	})
	.input(
		z.object({
			id: z.string(),
			audioOnly: z.boolean().optional(),
			mode: egressModeSchema.optional(),
			tracks: z.array(egressTrackSchema).optional(),
		}),
	)
	.handler(async ({ input }) => {
		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		return startEgressForSession(session, {
			audioOnly: input.audioOnly,
			mode: input.mode,
			tracks: input.tracks,
		});
	});

export const registerEgressInternal = workerProcedure
	.route({
		method: "POST",
		path: "/internal/sessions/{id}/egress/register",
		tags: ["Internal"],
		summary:
			"Register already-started LiveKit egress jobs for a session (worker fallback)",
	})
	.input(
		z
			.object({
				id: z.string(),
				audioOnly: z.boolean().optional(),
				mode: egressModeSchema.optional(),
				tracks: z.array(registeredEgressTrackSchema).optional(),
				composite: registeredCompositeSchema.optional(),
			})
			.refine(
				(value) =>
					Boolean(value.composite) ||
					(value.tracks && value.tracks.length > 0),
				{ message: "Provide tracks or composite to register" },
			),
	)
	.handler(async ({ input }) => {
		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		return registerEgressJobsForSession(session, {
			tracks: input.tracks,
			composite: input.composite,
			audioOnly: input.audioOnly,
			mode: input.mode,
		});
	});

export const uploadFileInternal = workerProcedure
	.route({
		method: "POST",
		path: "/internal/sessions/{id}/files",
		tags: ["Internal"],
		summary: "Upload a file for the session's end user (worker, multipart)",
	})
	.input(
		z.object({
			id: z.string(),
			file: z.file(),
			name: z.string().max(200).optional(),
		}),
	)
	.handler(async ({ input }) => {
		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		if (!session.endUserId) {
			throw new ORPCError("BAD_REQUEST", {
				message: "Session has no end user",
			});
		}
		if (input.file.size > MAX_END_USER_FILE_BYTES) {
			throw new ORPCError("BAD_REQUEST", {
				message: "File is larger than 25 MB",
			});
		}
		const file = await uploadEndUserFile({
			session: {
				id: session.id,
				organizationId: session.organizationId,
				endUserId: session.endUserId,
			},
			file: input.file,
			name: input.name,
		});
		return { file };
	});

const MAX_PARTICIPANT_FILE_BYTES = 5 * 1024 * 1024;

/** Extract a LiveKit participant JWT from Authorization or an explicit input field. */
function readParticipantToken(
	headers: Headers,
	explicit?: string | null,
): string | null {
	const fromInput = explicit?.trim();
	if (fromInput) {
		return fromInput;
	}
	const auth =
		headers.get("authorization") ?? headers.get("Authorization") ?? "";
	const match = /^Bearer\s+(.+)$/i.exec(auth.trim());
	return match?.[1]?.trim() || null;
}

function decodeBase64Payload(value: string): Uint8Array {
	const trimmed = value.trim();
	const comma = trimmed.indexOf(",");
	const raw =
		trimmed.startsWith("data:") && comma !== -1
			? trimmed.slice(comma + 1)
			: trimmed;
	const buf = Buffer.from(raw, "base64");
	if (buf.byteLength === 0) {
		throw new ORPCError("BAD_REQUEST", {
			message: "Empty file payload",
		});
	}
	return new Uint8Array(buf);
}

export const uploadParticipantFile = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/participant-files",
		tags: ["Sessions"],
		summary:
			"Upload a file for the session's end user (participant JWT auth)",
	})
	.input(
		z.object({
			id: z.string(),
			/**
			 * Base64 (or data-URL) payload. Prefer this over `file` so the client
			 * can use JSON RPC without multipart/FormData, which is flaky in some
			 * Next/Hono runtimes.
			 */
			contentBase64: z.string().min(1).optional(),
			contentType: z.string().max(200).optional(),
			/** @deprecated Prefer contentBase64 — kept for older clients. */
			file: z.file().optional(),
			name: z.string().max(200).optional(),
			/** Optional when Authorization: Bearer <livekit-jwt> is set. */
			participantToken: z.string().min(1).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		const token = readParticipantToken(
			context.headers,
			input.participantToken,
		);
		if (!token) {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Participant token required",
			});
		}

		let claims: Awaited<ReturnType<typeof verifyParticipantToken>>;
		try {
			claims = await verifyParticipantToken(token);
		} catch {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Invalid or expired participant token",
			});
		}

		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		if (session.roomName !== claims.roomName) {
			throw new ORPCError("FORBIDDEN", {
				message: "Token does not match this session",
			});
		}
		if (session.status !== "QUEUED" && session.status !== "ACTIVE") {
			throw new ORPCError("BAD_REQUEST", {
				message: `Session is no longer accepting uploads (status: ${session.status})`,
			});
		}
		if (!session.endUserId) {
			throw new ORPCError("BAD_REQUEST", {
				message: "Session has no end user",
			});
		}

		let bytes: Uint8Array;
		let contentType =
			input.contentType?.trim() || "application/octet-stream";
		let name = input.name?.trim() || "file";

		if (input.contentBase64) {
			bytes = decodeBase64Payload(input.contentBase64);
		} else if (input.file) {
			bytes = new Uint8Array(await input.file.arrayBuffer());
			contentType = input.file.type || contentType;
			name = input.name?.trim() || input.file.name || name;
		} else {
			throw new ORPCError("BAD_REQUEST", {
				message: "contentBase64 or file is required",
			});
		}

		if (bytes.byteLength > MAX_PARTICIPANT_FILE_BYTES) {
			throw new ORPCError("BAD_REQUEST", {
				message: "File is larger than 5 MB",
			});
		}

		try {
			const file = await uploadEndUserBytes({
				session: {
					id: session.id,
					organizationId: session.organizationId,
					endUserId: session.endUserId,
				},
				bytes,
				name,
				contentType,
			});
			return { file };
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "Upload failed";
			throw new ORPCError("INTERNAL_SERVER_ERROR", {
				message: message.slice(0, 500),
			});
		}
	});

type AadhaarOkycMetadata = {
	referenceId: string;
	aadhaarLast4: string;
	requestedAt: number;
	verifiedAt?: number;
};

function readAadhaarOkycMetadata(
	metadata: unknown,
): AadhaarOkycMetadata | null {
	if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
		return null;
	}
	const raw = (metadata as Record<string, unknown>).aadhaarOkyc;
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
		return null;
	}
	const record = raw as Record<string, unknown>;
	const referenceId =
		typeof record.referenceId === "string" ? record.referenceId.trim() : "";
	const aadhaarLast4 =
		typeof record.aadhaarLast4 === "string" ? record.aadhaarLast4 : "";
	const requestedAt =
		typeof record.requestedAt === "number" &&
		Number.isFinite(record.requestedAt)
			? record.requestedAt
			: 0;
	if (!referenceId) {
		return null;
	}
	const verifiedAt =
		typeof record.verifiedAt === "number" &&
		Number.isFinite(record.verifiedAt)
			? record.verifiedAt
			: undefined;
	return { referenceId, aadhaarLast4, requestedAt, verifiedAt };
}

async function requireParticipantSession(args: {
	sessionId: string;
	headers: Headers;
	participantToken?: string | null;
	/** Shown when session status is not QUEUED/ACTIVE. */
	inactiveMessage?: string;
}) {
	const token = readParticipantToken(args.headers, args.participantToken);
	if (!token) {
		throw new ORPCError("UNAUTHORIZED", {
			message: "Participant token required",
		});
	}

	let claims: Awaited<ReturnType<typeof verifyParticipantToken>>;
	try {
		claims = await verifyParticipantToken(token);
	} catch {
		throw new ORPCError("UNAUTHORIZED", {
			message: "Invalid or expired participant token",
		});
	}

	const session = await getAgentSessionById(args.sessionId);
	if (!session) {
		throw new ORPCError("NOT_FOUND");
	}
	if (session.roomName !== claims.roomName) {
		throw new ORPCError("FORBIDDEN", {
			message: "Token does not match this session",
		});
	}
	if (session.status !== "QUEUED" && session.status !== "ACTIVE") {
		const prefix =
			args.inactiveMessage ??
			"Session is no longer accepting Aadhaar OKYC";
		throw new ORPCError("BAD_REQUEST", {
			message: `${prefix} (status: ${session.status})`,
		});
	}

	return { session, claims, token };
}

/**
 * Remint a LiveKit participant JWT for an in-progress session so the client
 * can reconnect after a transient drop without starting a new session.
 */
export const refreshParticipantToken = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/participant-token/refresh",
		tags: ["Sessions"],
		summary:
			"Remint a participant JWT for the same LiveKit room (participant JWT auth)",
	})
	.input(
		z.object({
			id: z.string(),
			participantToken: z.string().min(1).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		const { session, claims } = await requireParticipantSession({
			sessionId: input.id,
			headers: context.headers,
			participantToken: input.participantToken,
			inactiveMessage: "Session is no longer joinable",
		});

		const roomName = session.roomName;
		if (!roomName) {
			throw new ORPCError("BAD_REQUEST", {
				message: "Session has no LiveKit room",
			});
		}

		const participantToken = await createParticipantToken({
			identity: claims.identity,
			name: claims.name,
			roomName,
		});
		const cfg = getLiveKitConfig();
		return {
			sessionId: session.id,
			roomName,
			serverUrl: cfg.url,
			participantToken,
		};
	});

export const requestAadhaarOtp = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/aadhaar/okyc/otp",
		tags: ["Sessions"],
		summary:
			"Request an Aadhaar eKYC OTP via Deepvue (participant JWT auth)",
	})
	.input(
		z.object({
			id: z.string(),
			aadhaar_number: z
				.string()
				.trim()
				.regex(/^\d{12}$/, "Aadhaar number must be 12 digits"),
			participantToken: z.string().min(1).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		if (!getDeepvueKycConfig()) {
			throw new ORPCError("INTERNAL_SERVER_ERROR", {
				message: "Aadhaar eKYC is not configured",
			});
		}

		const { session } = await requireParticipantSession({
			sessionId: input.id,
			headers: context.headers,
			participantToken: input.participantToken,
		});

		try {
			const { referenceId } = await requestAadhaarOkycOtp({
				aadhaarNumber: input.aadhaar_number,
			});

			const aadhaarOkyc: AadhaarOkycMetadata = {
				referenceId,
				aadhaarLast4: input.aadhaar_number.slice(-4),
				requestedAt: Date.now(),
			};
			await patchAgentSessionMetadata(session.id, { aadhaarOkyc });

			return { requested: true as const };
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "OTP request failed";
			throw new ORPCError("BAD_REQUEST", {
				message: message.slice(0, 300),
			});
		}
	});

export const verifyAadhaarOtp = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/aadhaar/okyc/otp/verify",
		tags: ["Sessions"],
		summary:
			"Verify an Aadhaar eKYC OTP via Deepvue (participant JWT auth)",
	})
	.input(
		z.object({
			id: z.string(),
			otp: z
				.string()
				.trim()
				.regex(/^\d{4,12}$/, "OTP must be 4–12 digits"),
			participantToken: z.string().min(1).optional(),
			/** Optional; falls back to session end-user phone when present. */
			mobile_number: z
				.string()
				.trim()
				.regex(/^\d{10}$/, "Mobile must be 10 digits")
				.optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		if (!getDeepvueKycConfig()) {
			throw new ORPCError("INTERNAL_SERVER_ERROR", {
				message: "Aadhaar eKYC is not configured",
			});
		}

		const { session } = await requireParticipantSession({
			sessionId: input.id,
			headers: context.headers,
			participantToken: input.participantToken,
		});

		const existing = readAadhaarOkycMetadata(session.metadata);
		if (!existing?.referenceId) {
			throw new ORPCError("BAD_REQUEST", {
				message: "No Aadhaar OTP request found for this session",
			});
		}

		const endUserPhone =
			session.endUser &&
			typeof session.endUser === "object" &&
			"phone" in session.endUser
				? (session.endUser.phone as string | null | undefined)
				: null;

		try {
			const result = await verifyAadhaarOkycOtp({
				referenceId: existing.referenceId,
				otp: input.otp,
				mobileNumber: input.mobile_number ?? endUserPhone,
			});

			if (result.verified) {
				const ekyc = result.data
					? {
							name:
								typeof result.data.name === "string"
									? result.data.name
									: undefined,
							dateOfBirth:
								typeof result.data.dateOfBirth === "string"
									? result.data.dateOfBirth
									: undefined,
							gender:
								typeof result.data.gender === "string"
									? result.data.gender
									: undefined,
							maskedNumber:
								typeof result.data.maskedNumber === "string"
									? result.data.maskedNumber
									: undefined,
						}
					: undefined;
				await patchAgentSessionMetadata(session.id, {
					aadhaarOkyc: {
						...existing,
						verifiedAt: Date.now(),
						referenceId: existing.referenceId,
						...(ekyc ? { ekyc } : {}),
					},
				});
			}

			return {
				verified: result.verified,
				code: result.code ?? undefined,
			};
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "OTP verify failed";
			throw new ORPCError("BAD_REQUEST", {
				message: message.slice(0, 300),
			});
		}
	});

export const ocrIdCard = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/id-card-ocr",
		tags: ["Sessions"],
		summary:
			"OCR the session's latest ID card capture with a fast LLM (participant JWT auth)",
	})
	.input(
		z.object({
			id: z.string(),
			/** Optional when Authorization: Bearer <livekit-jwt> is set. */
			participantToken: z.string().min(1).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		const token = readParticipantToken(
			context.headers,
			input.participantToken,
		);
		if (!token) {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Participant token required",
			});
		}

		let claims: Awaited<ReturnType<typeof verifyParticipantToken>>;
		try {
			claims = await verifyParticipantToken(token);
		} catch {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Invalid or expired participant token",
			});
		}

		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		if (session.roomName !== claims.roomName) {
			throw new ORPCError("FORBIDDEN", {
				message: "Token does not match this session",
			});
		}
		if (session.status !== "QUEUED" && session.status !== "ACTIVE") {
			throw new ORPCError("BAD_REQUEST", {
				message: `Session is no longer accepting OCR (status: ${session.status})`,
			});
		}

		try {
			const ocr = await ocrSessionIdCard(session.id);
			return { ocr };
		} catch (error) {
			const message =
				error instanceof Error ? error.message : "ID card OCR failed";
			if (message.includes("No ID card image")) {
				throw new ORPCError("BAD_REQUEST", { message });
			}
			if (message.includes("not configured")) {
				throw new ORPCError("INTERNAL_SERVER_ERROR", {
					message: "ID card OCR is not configured",
				});
			}
			throw new ORPCError("INTERNAL_SERVER_ERROR", {
				message: message.slice(0, 500),
			});
		}
	});

export const faceAccessoryCheck = publicProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/face-accessory-check",
		tags: ["Sessions"],
		summary:
			"Check a face-capture JPEG for glasses/headphones with Gemini (participant JWT auth)",
	})
	.input(
		z.object({
			id: z.string(),
			/** Base64 (or data-URL) JPEG payload — not persisted. */
			contentBase64: z.string().min(1),
			contentType: z.string().max(200).optional(),
			/** Optional when Authorization: Bearer <livekit-jwt> is set. */
			participantToken: z.string().min(1).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		const token = readParticipantToken(
			context.headers,
			input.participantToken,
		);
		if (!token) {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Participant token required",
			});
		}

		let claims: Awaited<ReturnType<typeof verifyParticipantToken>>;
		try {
			claims = await verifyParticipantToken(token);
		} catch {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Invalid or expired participant token",
			});
		}

		const session = await getAgentSessionById(input.id);
		if (!session) {
			throw new ORPCError("NOT_FOUND");
		}
		if (session.roomName !== claims.roomName) {
			throw new ORPCError("FORBIDDEN", {
				message: "Token does not match this session",
			});
		}
		if (session.status !== "QUEUED" && session.status !== "ACTIVE") {
			throw new ORPCError("BAD_REQUEST", {
				message: `Session is no longer accepting face checks (status: ${session.status})`,
			});
		}

		let bytes: Uint8Array;
		try {
			bytes = decodeBase64Payload(input.contentBase64);
		} catch (error) {
			if (error instanceof ORPCError) {
				throw error;
			}
			throw new ORPCError("BAD_REQUEST", {
				message: "Invalid image payload",
			});
		}
		if (bytes.byteLength > MAX_PARTICIPANT_FILE_BYTES) {
			throw new ORPCError("BAD_REQUEST", {
				message: `Image exceeds ${MAX_PARTICIPANT_FILE_BYTES} bytes`,
			});
		}

		const mimeType = (input.contentType || "image/jpeg").trim();
		if (!mimeType.toLowerCase().startsWith("image/")) {
			throw new ORPCError("BAD_REQUEST", {
				message: "contentType must be an image/* MIME type",
			});
		}

		try {
			const check = await checkFaceAccessories({
				bytes,
				mimeType,
			});
			return { check };
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "Face accessory check failed";
			if (message.includes("not configured")) {
				throw new ORPCError("INTERNAL_SERVER_ERROR", {
					message: "Face accessory check is not configured",
				});
			}
			throw new ORPCError("INTERNAL_SERVER_ERROR", {
				message: message.slice(0, 500),
			});
		}
	});
