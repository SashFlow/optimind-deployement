import {
	Prisma,
	type SessionAuditMode,
	type SessionAuditStatus,
} from "../generated/client";
import { db } from "../client";

function toJson(
	value: unknown,
): Prisma.InputJsonValue | typeof Prisma.DbNull | undefined {
	if (value === undefined) {
		return undefined;
	}
	if (value === null) {
		return Prisma.DbNull;
	}
	return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

export async function getSessionAuditBySessionId(sessionId: string) {
	return db.sessionAudit.findUnique({
		where: { sessionId },
	});
}

export async function upsertSessionAudit(input: {
	sessionId: string;
	organizationId: string;
	mode: SessionAuditMode;
	status: SessionAuditStatus;
	requestId?: string | null;
	executionName?: string | null;
	gcsOutputPrefix?: string | null;
	startedAt?: Date | null;
	completedAt?: Date | null;
	error?: string | null;
	durationSec?: number | null;
	realtimeFactor?: number | null;
	timings?: unknown;
	transcript?: unknown;
	diarization?: unknown;
	attribution?: unknown;
	humanCount?: unknown;
	primarySpeaker?: unknown;
	lipsync?: unknown;
	gaze?: unknown;
	summary?: unknown;
	summaryFileId?: string | null;
}) {
	const data = {
		organizationId: input.organizationId,
		mode: input.mode,
		status: input.status,
		requestId: input.requestId ?? null,
		executionName: input.executionName ?? null,
		gcsOutputPrefix: input.gcsOutputPrefix ?? null,
		startedAt: input.startedAt ?? null,
		completedAt: input.completedAt ?? null,
		error: input.error ?? null,
		durationSec: input.durationSec ?? null,
		realtimeFactor: input.realtimeFactor ?? null,
		timings: toJson(input.timings),
		transcript: toJson(input.transcript),
		diarization: toJson(input.diarization),
		attribution: toJson(input.attribution),
		humanCount: toJson(input.humanCount),
		primarySpeaker: toJson(input.primarySpeaker),
		lipsync: toJson(input.lipsync),
		gaze: toJson(input.gaze),
		summary: toJson(input.summary),
		summaryFileId: input.summaryFileId ?? null,
	};

	return db.sessionAudit.upsert({
		where: { sessionId: input.sessionId },
		create: {
			sessionId: input.sessionId,
			...data,
		},
		update: data,
	});
}
