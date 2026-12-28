import { db } from "../client";
import type {
	AgentSessionChannel,
	AgentSessionDirection,
	AgentSessionStatus,
	Prisma,
	SessionEndReason,
	SessionEventActor,
	ToolCallStatus,
	TranscriptRole,
	TranscriptStatus,
	UnitSource,
	UsageModality,
} from "../generated/client";
import { isTrialOrganization } from "./organizations";
import {
	isMetricsOnlyReport,
	mergeSessionReportFields,
	reportFieldsToPrismaData,
	sessionReportFieldsFromRow,
	splitSessionReport,
} from "./session-report";

export class AgentUsageLimitExceededError extends Error {
	constructor(message = "Agent usage limit reached") {
		super(message);
		this.name = "AgentUsageLimitExceededError";
	}
}

function toJson(value: unknown): Prisma.InputJsonValue {
	return (value ?? {}) as Prisma.InputJsonValue;
}

function clampInt4(value: number | undefined): number | undefined {
	if (value === undefined || !Number.isFinite(value)) {
		return undefined;
	}
	const floored = Math.floor(value);
	if (floored < 0) {
		return 0;
	}
	if (floored > 2_147_483_647) {
		return 2_147_483_647;
	}
	return floored;
}

const sessionDetailInclude = {
	agent: true,
	transcript: {
		include: { segments: { orderBy: { sequence: "asc" as const } } },
	},
	usages: true,
	egressJobs: { orderBy: { createdAt: "desc" as const } },
	sessionAudit: true,
	toolCalls: { orderBy: { createdAt: "asc" as const } },
	events: { orderBy: { sequence: "asc" as const }, take: 200 },
	campaignSession: true,
	endUser: true,
	files: { orderBy: { createdAt: "desc" as const } },
	callbackSchedules: { orderBy: { scheduledAt: "desc" as const }, take: 20 },
} satisfies Prisma.AgentSessionInclude;

/** Fields shown on agent session list / prev-next navigator (not detail tabs). */
const sessionListSelect = {
	id: true,
	status: true,
	channel: true,
	roomName: true,
	startedAt: true,
	endedAt: true,
	durationMs: true,
	createdAt: true,
	agentId: true,
	errorMessage: true,
	endUser: {
		select: {
			id: true,
			name: true,
			identity: true,
			email: true,
			phone: true,
		},
	},
} satisfies Prisma.AgentSessionSelect;

/**
 * Dashboard session detail (overview / events / memories / files / post-processing).
 * Omits unused heavy blobs: configSnapshot, sipAttrs, usages, toolCalls, full agent.
 */
const sessionUiSelect = {
	id: true,
	createdAt: true,
	updatedAt: true,
	organizationId: true,
	agentId: true,
	roomName: true,
	roomSid: true,
	channel: true,
	direction: true,
	status: true,
	startedAt: true,
	connectedAt: true,
	endedAt: true,
	durationMs: true,
	endReason: true,
	errorCode: true,
	errorMessage: true,
	recordingEnabled: true,
	transcriptStatus: true,
	endUserId: true,
	metadata: true,
	transcript: {
		select: {
			id: true,
			status: true,
			fullText: true,
			language: true,
			wordCount: true,
			segments: {
				orderBy: { sequence: "asc" as const },
				select: {
					id: true,
					sequence: true,
					role: true,
					text: true,
					speakerIdentity: true,
					startMs: true,
					endMs: true,
				},
			},
		},
	},
	egressJobs: {
		orderBy: { createdAt: "desc" as const },
		select: {
			id: true,
			createdAt: true,
			updatedAt: true,
			organizationId: true,
			agentSessionId: true,
			agentId: true,
			externalEgressId: true,
			type: true,
			status: true,
			roomName: true,
			outputUrls: true,
			destination: true,
			fileUrl: true,
			startedAt: true,
			endedAt: true,
			durationMs: true,
			sizeBytes: true,
			errorMessage: true,
			metadata: true,
		},
	},
	events: {
		orderBy: { sequence: "asc" as const },
		take: 200,
		select: {
			id: true,
			sequence: true,
			eventType: true,
			actor: true,
			occurredAt: true,
			createdAt: true,
			payload: true,
		},
	},
	campaignSession: {
		select: {
			id: true,
			status: true,
			outcome: true,
			summary: true,
			recordingUrl: true,
		},
	},
	endUser: {
		select: {
			id: true,
			name: true,
			identity: true,
			email: true,
			phone: true,
			memory: true,
		},
	},
	files: {
		orderBy: { createdAt: "desc" as const },
		select: {
			id: true,
			name: true,
			url: true,
			type: true,
			size: true,
			createdAt: true,
		},
	},
	callbackSchedules: {
		orderBy: { scheduledAt: "desc" as const },
		take: 20,
		select: {
			id: true,
			scheduledAt: true,
			status: true,
			phoneE164: true,
			source: true,
		},
	},
	sessionAudit: {
		select: {
			id: true,
			status: true,
			mode: true,
			error: true,
			durationSec: true,
			summary: true,
			completedAt: true,
		},
	},
} satisfies Prisma.AgentSessionSelect;

export async function createAgentSession(data: {
	/** Pre-reserved id; omit to let the database generate one. */
	id?: string;
	organizationId: string;
	agentId: string;
	roomName: string;
	roomSid?: string;
	channel?: AgentSessionChannel;
	direction?: AgentSessionDirection;
	sipTrunkId?: string;
	sipDispatchRuleId?: string;
	sipCallId?: string;
	fromNumber?: string;
	toNumber?: string;
	sipAttrs?: unknown;
	configSnapshot?: unknown;
	recordingEnabled?: boolean;
	endUserId?: string;
	metadata?: unknown;
	startedAt?: Date;
	/**
	 * When false, skip Trial org agent usage counting (e.g. global admin).
	 * Defaults to true.
	 */
	countTowardUsageLimit?: boolean;
}) {
	const countTowardUsageLimit = data.countTowardUsageLimit !== false;

	return db.$transaction(async (tx) => {
		if (countTowardUsageLimit) {
			const agent = await tx.agent.findUnique({
				where: { id: data.agentId },
				select: {
					id: true,
					organizationId: true,
					usageLimit: true,
					organization: { select: { metadata: true } },
				},
			});
			if (
				agent &&
				agent.organizationId === data.organizationId &&
				isTrialOrganization(agent.organization.metadata) &&
				agent.usageLimit != null
			) {
				const updated = await tx.agent.updateMany({
					where: {
						id: agent.id,
						usageCount: { lt: agent.usageLimit },
					},
					data: { usageCount: { increment: 1 } },
				});
				if (updated.count === 0) {
					throw new AgentUsageLimitExceededError();
				}
			}
		}

		return tx.agentSession.create({
			data: {
				id: data.id,
				organizationId: data.organizationId,
				agentId: data.agentId,
				roomName: data.roomName,
				roomSid: data.roomSid,
				channel: data.channel ?? "WEB",
				direction: data.direction ?? "NONE",
				sipTrunkId: data.sipTrunkId,
				sipDispatchRuleId: data.sipDispatchRuleId,
				sipCallId: data.sipCallId,
				fromNumber: data.fromNumber,
				toNumber: data.toNumber,
				sipAttrs: toJson(data.sipAttrs),
				configSnapshot: toJson(data.configSnapshot),
				recordingEnabled: data.recordingEnabled ?? false,
				endUserId: data.endUserId,
				metadata: toJson(data.metadata),
				status: "QUEUED",
				startedAt: data.startedAt ?? new Date(),
			},
			include: sessionDetailInclude,
		});
	});
}

export async function getAgentSessionById(id: string) {
	return db.agentSession.findUnique({
		where: { id },
		include: sessionDetailInclude,
	});
}

/** Lean session payload for the SaaS session detail tabs. */
export async function getAgentSessionUiById(id: string) {
	return db.agentSession.findUnique({
		where: { id },
		select: sessionUiSelect,
	});
}

export async function getAgentSessionByRoomName(roomName: string) {
	return db.agentSession.findFirst({
		where: { roomName },
		orderBy: { createdAt: "desc" },
		include: sessionDetailInclude,
	});
}

export async function listAgentSessions(
	organizationId: string,
	opts?: {
		agentId?: string;
		status?: AgentSessionStatus;
		endUserId?: string;
		q?: string;
		take?: number;
		skip?: number;
	},
) {
	const q = opts?.q?.trim();
	const contains = { contains: q, mode: "insensitive" as const };
	return db.agentSession.findMany({
		where: {
			organizationId,
			agentId: opts?.agentId,
			status: opts?.status,
			endUserId: opts?.endUserId,
			...(q
				? {
						OR: [
							{ id: { contains: q } },
							{ roomName: contains },
							{ fromNumber: { contains: q } },
							{ toNumber: { contains: q } },
							{
								endUser: {
									OR: [
										{ name: contains },
										{ identity: contains },
										{ email: contains },
										{ phone: { contains: q } },
									],
								},
							},
						],
					}
				: {}),
		},
		select: sessionListSelect,
		orderBy: { createdAt: "desc" },
		take: opts?.take ?? 50,
		skip: opts?.skip ?? 0,
	});
}

export async function updateAgentSessionLifecycle(
	id: string,
	data: {
		status: AgentSessionStatus;
		jobId?: string;
		workerId?: string;
		roomSid?: string;
		endReason?: SessionEndReason;
		errorCode?: string;
		errorMessage?: string;
	},
) {
	const existing = await db.agentSession.findUnique({ where: { id } });
	if (!existing) {
		return null;
	}

	const now = new Date();
	const patch: Prisma.AgentSessionUpdateInput = {
		status: data.status,
	};

	if (data.jobId !== undefined) {
		patch.jobId = data.jobId;
	}
	if (data.workerId !== undefined) {
		patch.workerId = data.workerId;
	}
	if (data.roomSid !== undefined) {
		patch.roomSid = data.roomSid;
	}
	if (data.endReason !== undefined) {
		patch.endReason = data.endReason;
	}
	if (data.errorCode !== undefined) {
		patch.errorCode = data.errorCode;
	}
	if (data.errorMessage !== undefined) {
		patch.errorMessage = data.errorMessage;
	}

	if (data.status === "ACTIVE" && !existing.connectedAt) {
		patch.connectedAt = now;
	}

	if (
		data.status === "COMPLETED" ||
		data.status === "FAILED" ||
		data.status === "CANCELLED"
	) {
		patch.endedAt = now;
		const start = existing.startedAt ?? existing.createdAt;
		patch.durationMs = Math.max(0, now.getTime() - start.getTime());
	}

	return db.agentSession.update({
		where: { id },
		data: patch,
		include: sessionDetailInclude,
	});
}

export async function createSessionEvent(data: {
	organizationId: string;
	sessionId: string;
	eventType: string;
	actor?: SessionEventActor;
	payload?: unknown;
	occurredAt?: Date;
}) {
	const payload = toJson(data.payload);
	const actor = data.actor ?? "AGENT";
	const occurredAt = data.occurredAt ?? new Date();

	// Concurrent worker events can race on (sessionId, sequence); retry on conflict.
	for (let attempt = 0; attempt < 5; attempt++) {
		try {
			return await db.$transaction(async (tx) => {
				const last = await tx.sessionEvent.findFirst({
					where: { sessionId: data.sessionId },
					orderBy: { sequence: "desc" },
					select: { sequence: true },
				});
				const sequence = (last?.sequence ?? 0) + 1;

				return tx.sessionEvent.create({
					data: {
						organizationId: data.organizationId,
						sessionId: data.sessionId,
						sequence,
						eventType: data.eventType,
						actor,
						payload,
						occurredAt,
					},
				});
			});
		} catch (error) {
			const code =
				error && typeof error === "object" && "code" in error
					? String((error as { code?: unknown }).code)
					: "";
			if (code !== "P2002" || attempt === 4) {
				throw error;
			}
		}
	}

	throw new Error("Failed to create session event after retries");
}

export async function createToolCallRecord(data: {
	organizationId: string;
	sessionId: string;
	toolName: string;
	arguments?: unknown;
	result?: unknown;
	status?: ToolCallStatus;
	error?: string;
	transcriptSegmentId?: string;
}) {
	const now = new Date();
	return db.toolCallRecord.create({
		data: {
			organizationId: data.organizationId,
			sessionId: data.sessionId,
			toolName: data.toolName,
			arguments: toJson(data.arguments),
			result: toJson(data.result),
			status: data.status ?? "COMPLETED",
			error: data.error,
			transcriptSegmentId: data.transcriptSegmentId,
			startedAt: now,
			completedAt: now,
		},
	});
}

export type TranscriptSegmentInput = {
	sequence: number;
	role: TranscriptRole;
	text: string;
	speakerIdentity?: string;
	startMs?: number;
	endMs?: number;
	confidence?: number;
	isFinal?: boolean;
	interrupted?: boolean;
	messageId?: string;
	metrics?: unknown;
};

export async function upsertTranscriptFromHistory(data: {
	organizationId: string;
	sessionId: string;
	agentId: string;
	status?: TranscriptStatus;
	language?: string;
	segments: TranscriptSegmentInput[];
}) {
	const fullText = data.segments
		.map((s) => s.text)
		.filter(Boolean)
		.join("\n");
	const wordCount = fullText.split(/\s+/).filter((w) => w.length > 0).length;
	const status = data.status ?? "FINAL";

	return db.$transaction(async (tx) => {
		const transcript = await tx.transcript.upsert({
			where: { sessionId: data.sessionId },
			create: {
				organizationId: data.organizationId,
				sessionId: data.sessionId,
				agentId: data.agentId,
				language: data.language,
				status,
				fullText,
				wordCount,
			},
			update: {
				language: data.language,
				status,
				fullText,
				wordCount,
			},
		});

		await tx.transcriptSegment.deleteMany({
			where: { transcriptId: transcript.id },
		});

		if (data.segments.length > 0) {
			await tx.transcriptSegment.createMany({
				data: data.segments.map((s) => ({
					transcriptId: transcript.id,
					sessionId: data.sessionId,
					sequence: s.sequence,
					role: s.role,
					speakerIdentity: s.speakerIdentity,
					text: s.text,
					startMs: clampInt4(s.startMs),
					endMs: clampInt4(s.endMs),
					confidence: s.confidence,
					isFinal: s.isFinal ?? true,
					interrupted: s.interrupted ?? false,
					messageId: s.messageId,
					metrics: toJson(s.metrics),
				})),
			});
		}

		await tx.agentSession.update({
			where: { id: data.sessionId },
			data: { transcriptStatus: status },
		});

		return tx.transcript.findUnique({
			where: { id: transcript.id },
			include: { segments: { orderBy: { sequence: "asc" } } },
		});
	});
}

export async function upsertSessionUsage(data: {
	organizationId: string;
	sessionId: string;
	agentId: string;
	modality: UsageModality;
	provider: string;
	model: string;
	unitSource?: UnitSource;
	inputTokens?: number;
	inputCachedTokens?: number;
	inputCachedAudioTokens?: number;
	inputCachedTextTokens?: number;
	inputCachedImageTokens?: number;
	inputAudioTokens?: number;
	inputTextTokens?: number;
	inputImageTokens?: number;
	outputTokens?: number;
	outputAudioTokens?: number;
	outputTextTokens?: number;
	providerSessionDurationMs?: number;
	charactersCount?: number;
	audioDurationMs?: number;
	totalRequests?: number;
	videoDurationMs?: number;
	callDurationMs?: number;
	billableMinutes?: number;
	participantMinutes?: number;
	egressMinutes?: number;
	egressBytes?: number;
	raw?: unknown;
	isFinal?: boolean;
	capturedAt?: Date;
}) {
	const {
		organizationId,
		sessionId,
		agentId,
		modality,
		provider,
		model,
		unitSource,
		raw,
		isFinal,
		capturedAt,
		...metrics
	} = data;

	return db.sessionUsage.upsert({
		where: {
			sessionId_modality_provider_model: {
				sessionId,
				modality,
				provider,
				model,
			},
		},
		create: {
			organizationId,
			sessionId,
			agentId,
			modality,
			provider,
			model,
			unitSource: unitSource ?? "BYOK",
			...metrics,
			raw: toJson(raw),
			isFinal: isFinal ?? false,
			capturedAt: capturedAt ?? new Date(),
		},
		update: {
			...metrics,
			unitSource: unitSource ?? "BYOK",
			raw: toJson(raw),
			isFinal: isFinal ?? false,
			capturedAt: capturedAt ?? new Date(),
		},
	});
}

export async function saveAgentSessionReport(
	id: string,
	data: {
		report: unknown;
		usage?: unknown;
		metrics?: unknown;
		traces?: unknown;
		logs?: unknown;
		metadataPatch?: unknown;
		mergeReport?: boolean;
	},
) {
	const existing = await db.agentSession.findUnique({ where: { id } });
	if (!existing) {
		return null;
	}

	const metadata = toJson({
		...((existing.metadata as Record<string, unknown>) ?? {}),
		...((data.metadataPatch as Record<string, unknown>) ?? {}),
		...(data.usage ? { session_usage: data.usage } : {}),
	});

	const incomingFields = splitSessionReport(data.report, {
		metrics: data.metrics,
		traces: data.traces,
		logs: data.logs,
		usage: data.usage,
	});

	let fieldsToStore = incomingFields;
	if (data.mergeReport !== false) {
		const existingFields = sessionReportFieldsFromRow(existing);
		fieldsToStore = mergeSessionReportFields(
			existingFields,
			incomingFields,
			{ metricsOnly: isMetricsOnlyReport(data.report) },
		);
	}

	return db.agentSession.update({
		where: { id },
		data: {
			...reportFieldsToPrismaData(fieldsToStore),
			metadata,
		},
		include: sessionDetailInclude,
	});
}

/** Shallow-merge keys into AgentSession.metadata (JSON). */
export async function patchAgentSessionMetadata(
	id: string,
	metadataPatch: Record<string, unknown>,
) {
	const existing = await db.agentSession.findUnique({ where: { id } });
	if (!existing) {
		return null;
	}

	const metadata = toJson({
		...((existing.metadata as Record<string, unknown>) ?? {}),
		...metadataPatch,
	});

	return db.agentSession.update({
		where: { id },
		data: { metadata },
	});
}

/** 1-based position among QUEUED phone sessions for an org (earlier = lower). */
export async function getPhoneQueuePosition(params: {
	organizationId: string;
	sessionId: string;
	createdAt: Date;
}) {
	const ahead = await db.agentSession.count({
		where: {
			organizationId: params.organizationId,
			channel: "PHONE",
			status: "QUEUED",
			createdAt: { lt: params.createdAt },
			id: { not: params.sessionId },
		},
	});
	return ahead + 1;
}

/** Active (in-progress) phone sessions for org concurrency checks. */
export async function countActivePhoneSessions(organizationId: string) {
	return db.agentSession.count({
		where: {
			organizationId,
			channel: "PHONE",
			status: "ACTIVE",
		},
	});
}

/** Phone sessions still waiting for dial dispatch. */
export async function countQueuedPhoneSessions(organizationId: string) {
	return db.agentSession.count({
		where: {
			organizationId,
			channel: "PHONE",
			status: "QUEUED",
		},
	});
}

/**
 * QUEUED phone sessions that already had LiveKit room dispatch
 * (occupy a concurrency slot until ACTIVE or terminal).
 */
export async function countDispatchedQueuedPhoneSessions(
	organizationId: string,
	excludeSessionId?: string,
) {
	const rows = await db.agentSession.findMany({
		where: {
			organizationId,
			channel: "PHONE",
			status: "QUEUED",
			...(excludeSessionId ? { id: { not: excludeSessionId } } : {}),
		},
		select: { metadata: true },
	});
	return rows.filter((row) => {
		const meta =
			row.metadata &&
			typeof row.metadata === "object" &&
			!Array.isArray(row.metadata)
				? (row.metadata as Record<string, unknown>)
				: {};
		return meta.phoneDispatched === true;
	}).length;
}

export async function linkCampaignSessionToAgentSession(
	campaignSessionId: string,
	agentSessionId: string,
) {
	return db.campaignSession.update({
		where: { id: campaignSessionId },
		data: { agentSessionId },
	});
}

/**
 * Sync CampaignSession outcome/recording/duration from a terminal AgentSession.
 */
export async function syncCampaignSessionFromAgentSession(
	agentSessionId: string,
) {
	const session = await db.agentSession.findUnique({
		where: { id: agentSessionId },
		include: {
			campaignSession: true,
			transcript: {
				include: {
					segments: { orderBy: { sequence: "asc" } },
				},
			},
			egressJobs: { orderBy: { createdAt: "desc" } },
			events: {
				where: {
					eventType: {
						in: [
							"transfer_started",
							"amd_result",
							"reschedule_requested",
							"voicemail_retry_scheduled",
							"end_call",
						],
					},
				},
				orderBy: { sequence: "asc" },
			},
		},
	});

	if (!session?.campaignSession) {
		return null;
	}

	const cs = session.campaignSession;
	const durationSeconds =
		session.durationMs != null
			? Math.round(session.durationMs / 1000)
			: cs.durationSeconds;

	let campaignStatus:
		| "COMPLETED"
		| "FAILED"
		| "ABANDONED"
		| "RESCHEDULED"
		| "IN_PROGRESS" = "IN_PROGRESS";
	if (session.status === "COMPLETED") {
		campaignStatus = "COMPLETED";
	} else if (session.status === "FAILED") {
		campaignStatus = "FAILED";
	} else if (session.status === "CANCELLED") {
		campaignStatus = "ABANDONED";
	}

	let outcome =
		session.endReason?.toLowerCase() ??
		session.status.toLowerCase() ??
		null;

	for (const event of session.events) {
		if (event.eventType === "transfer_started") {
			outcome = "transferred";
		}
		if (event.eventType === "reschedule_requested") {
			outcome = "rescheduled";
			campaignStatus = "RESCHEDULED";
		}
		if (event.eventType === "voicemail_retry_scheduled") {
			outcome = "voicemail";
			campaignStatus = "RESCHEDULED";
		}
		if (event.eventType === "amd_result") {
			const payload =
				event.payload &&
				typeof event.payload === "object" &&
				!Array.isArray(event.payload)
					? (event.payload as Record<string, unknown>)
					: {};
			const category =
				typeof payload.category === "string" ? payload.category : null;
			if (category) {
				outcome = `amd:${category}`;
			}
		}
		if (event.eventType === "end_call") {
			outcome = "completed";
		}
	}

	const recordingUrl =
		session.egressJobs.find(
			(j) => j.status === "COMPLETE" && (j.fileUrl || j.outputUrls[0]),
		)?.fileUrl ??
		session.egressJobs.find((j) => j.outputUrls[0])?.outputUrls[0] ??
		cs.recordingUrl;

	const messages = session.transcript?.segments.map((seg) => ({
		role: seg.role,
		text: seg.text,
		startMs: seg.startMs,
		endMs: seg.endMs,
	}));

	const updated = await db.campaignSession.update({
		where: { id: cs.id },
		data: {
			status: campaignStatus,
			endedAt: session.endedAt ?? new Date(),
			durationSeconds: durationSeconds ?? undefined,
			outcome,
			transcript: session.transcript?.fullText
				? { fullText: session.transcript.fullText }
				: undefined,
			messages: messages ? toJson(messages) : undefined,
			recordingUrl: recordingUrl ?? undefined,
			egressId:
				session.egressJobs[0]?.externalEgressId ??
				cs.egressId ??
				undefined,
			egressStatus:
				session.egressJobs[0]?.status ?? cs.egressStatus ?? undefined,
		},
	});

	if (cs.contactId && outcome) {
		const contactStatus =
			campaignStatus === "RESCHEDULED"
				? ("RESCHEDULED" as const)
				: campaignStatus === "COMPLETED"
					? ("COMPLETED" as const)
					: campaignStatus === "FAILED"
						? ("FAILED" as const)
						: undefined;
		await db.campaignContact.update({
			where: { id: cs.contactId },
			data: {
				lastOutcome: outcome,
				...(contactStatus ? { status: contactStatus } : {}),
			},
		});
	}

	return updated;
}

export async function getEgressJobByExternalEgressId(externalEgressId: string) {
	return db.egressJob.findFirst({
		where: { externalEgressId },
		orderBy: { createdAt: "desc" },
	});
}
