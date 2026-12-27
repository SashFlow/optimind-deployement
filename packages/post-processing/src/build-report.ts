/**
 * Assemble the stored report document from a finished post-processing run.
 * Pure: no database, storage or model calls.
 */
import {
	type Block,
	isSectionedPostProcessingResult,
	type PostProcessingAuditSummary,
	type PostProcessingConfig,
	type PostProcessingReport,
	type PostProcessingReportAudit,
	type PostProcessingResult,
	postProcessingReportSchema,
	REPORT_SCHEMA_VERSION,
	type ReportResult,
	stripAgentDirectives,
} from "@repo/utils";
import { buildAuditSummary, MAX_PEOPLE_ALLOWED } from "./audit-summary";
import {
	listProctoringEvents,
	type ProctoringEventRow,
} from "./proctoring-events";
import {
	buildIdentifiers,
	buildResultRows,
	collectUnavailable,
	rebuildAuditSummary,
	sectionBadge,
	splitReportSections,
} from "./report-context";
import {
	computeUserResponseTime,
	type TranscriptTimingSegment,
} from "./user-response-time";

export type BuildReportArgs = {
	sessionId: string;
	agentName?: string | null;
	endUserName?: string | null;
	/** Email for an organization member, else the end user's identifier. */
	endUserIdentifier?: string | null;
	channel?: string | null;
	startedAt?: Date | string | null;
	endedAt?: Date | string | null;
	/** Session metadata, for ID card and Aadhaar identifiers. */
	metadata?: unknown;
	result: PostProcessingResult;
	config: Pick<PostProcessingConfig, "liveness" | "vitals" | "appendices">;
	/** Raw audit stages, so the summary reflects the current rules. */
	auditStages?: Parameters<typeof rebuildAuditSummary>[1];
	transcriptSegments?: TranscriptTimingSegment[] | null;
	proctoringEvents?: Array<{
		eventType?: string | null;
		occurredAt?: Date | string | null;
		payload?: unknown;
	}>;
	generatedAt?: Date;
};

/** Sections whose content has its own place in the report. */
const HIGH_PRIORITY_SCORE = 5;
const CALL_TIMELINE_MAX_TURNS = 24;
const CALL_TIMELINE_MAX_ROWS = 28;
const CALL_TIMELINE_KEYWORDS =
	/aadhaar|otp|face capture|body scan|date of birth|height|weight|नाम|आधार/;

function toDate(value?: Date | string | null) {
	if (!value) {
		return null;
	}
	const date = value instanceof Date ? value : new Date(value);
	return Number.isNaN(date.getTime()) ? null : date;
}

export function roleLabel(role: string) {
	const normalized = role.trim().toLowerCase();
	if (normalized === "assistant" || normalized === "agent") {
		return "Agent";
	}
	if (normalized === "user") {
		return "User";
	}
	if (normalized === "system") {
		return "System";
	}
	return normalized
		? normalized.charAt(0).toUpperCase() + normalized.slice(1)
		: "Unknown";
}

export function toReportTurns(segments?: TranscriptTimingSegment[] | null) {
	return [...(segments ?? [])]
		.sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0))
		.flatMap((segment) => {
			const text = stripAgentDirectives(segment.text ?? "");
			if (!text) {
				return [];
			}
			return [
				{
					role: roleLabel(segment.role ?? ""),
					text,
					startMs: segment.startMs ?? null,
					endMs: segment.endMs ?? null,
				},
			];
		});
}

function livenessTone(verdict: string) {
	if (/fail|spoof|not live/i.test(verdict)) {
		return "bad" as const;
	}
	if (/review|inconclusive|unclear|suspect|retry/i.test(verdict)) {
		return "warn" as const;
	}
	return "good" as const;
}

/** Label / value facts from a section's key_value and stats blocks. */
function metricsOf(blocks: Block[]): Array<{ label: string; value: string }> {
	return blocks.flatMap((block) => {
		if (block.type === "columns") {
			return block.columns.flatMap((column) => metricsOf(column));
		}
		const items =
			block.type === "key_value"
				? block.pairs
				: block.type === "stats"
					? block.stats
					: [];
		return items.map(({ label, value }) => ({ label, value }));
	});
}

function proctorEventDetail(event: ProctoringEventRow): string | null {
	const details = (event.details ?? {}) as Record<string, unknown>;
	for (const key of ["message", "detail", "reason", "label", "summary"]) {
		const value = details[key];
		if (typeof value === "string" && value.trim()) {
			return value.trim();
		}
	}
	return event.state;
}

function callTimeline(
	summary: PostProcessingAuditSummary,
	turns: ReturnType<typeof toReportTurns>,
): PostProcessingReportAudit["callTimeline"] {
	const audit = summary.moments.map((moment) => ({
		atSec: moment.startSec,
		source: "Audit" as const,
		event: `${moment.score >= HIGH_PRIORITY_SCORE ? "High priority. " : ""}${moment.flags}${
			moment.context ? ` ${moment.context}` : ""
		}`,
	}));
	const highlights =
		turns.length <= CALL_TIMELINE_MAX_TURNS
			? turns
			: turns.filter(
					(turn, index) =>
						index === 0 ||
						index === turns.length - 1 ||
						turn.role === "System" ||
						CALL_TIMELINE_KEYWORDS.test(turn.text.toLowerCase()),
				);
	const call = highlights.slice(0, CALL_TIMELINE_MAX_TURNS).map((turn) => ({
		atSec: (turn.startMs ?? 0) / 1000,
		source: "Call" as const,
		event: `${turn.role}: ${turn.text}`,
	}));
	return [...audit, ...call]
		.sort((a, b) => a.atSec - b.atSec)
		.slice(0, CALL_TIMELINE_MAX_ROWS);
}

function auditDisposition(summary: PostProcessingAuditSummary): ReportResult {
	return (
		summary.disposition ??
		(summary.highPriorityCount > 0
			? "Negative"
			: summary.moments.length > 0
				? "Review"
				: "Clear")
	);
}

function buildAudit(
	summary: PostProcessingAuditSummary,
	turns: ReturnType<typeof toReportTurns>,
): PostProcessingReportAudit {
	const phases = summary.phases ?? [];
	const gaze = summary.gazeAway ?? [];
	const extra = summary.extraPerson ?? [];
	// Every track is kept, so an empty row reads as "nothing detected".
	const tracks: PostProcessingReportAudit["timeline"]["tracks"] = (
		[
			["extra_person", "Extra people", extra],
			[
				"background_speech",
				"Background speech",
				summary.backgroundSpeech,
			],
			["gaze", "Gaze away", gaze],
			["lipsync_poor", "Lip sync poor", summary.poorLipsync],
		] as const
	).map(([id, label, rows]) => ({
		id,
		// An audio audit only listens, so the video rows were never checked.
		label:
			summary.mode === "audio" && id !== "background_speech"
				? `${label} (not checked)`
				: label,
		intervals: (rows ?? []).map((row) => ({
			startSec: row.startSec,
			endSec: row.endSec,
			label: row.label,
		})),
	}));
	const durationSec =
		summary.durationSec ??
		Math.max(
			0,
			...tracks.flatMap((track) =>
				track.intervals.map((interval) => interval.endSec),
			),
		);

	return {
		mode: summary.mode,
		disposition: auditDisposition(summary),
		headline: summary.headline,
		insight: summary.insight,
		durationSec: summary.durationSec ?? null,
		kpis:
			summary.kpis ??
			summary.glance.map((row) => ({
				kpi: row.label,
				result: row.value,
				status: "Recorded",
			})),
		phases,
		timeline: { durationSec, tracks },
		reviewMoments: summary.moments,
		callTimeline: callTimeline(summary, turns),
		gaze:
			summary.mode === "full"
				? {
						episodes: gaze.map((row) => ({
							startSec: row.startSec,
							endSec: row.endSec,
							durationSec: row.durationSec,
							direction: row.direction || row.label,
							speaking: row.speaking,
						})),
					}
				: undefined,
		extraPerson:
			summary.maxOnScreen != null
				? {
						allowed: MAX_PEOPLE_ALLOWED,
						maxOnScreen: summary.maxOnScreen,
						intervals: extra.map((row) => ({
							startSec: row.startSec,
							endSec: row.endSec,
							durationSec: row.durationSec,
							people: Number(row.extra) || MAX_PEOPLE_ALLOWED + 1,
						})),
					}
				: undefined,
		lipSync: summary.lipsync
			? {
					turns: summary.lipsync.turns,
					good: summary.lipsync.good,
					fair: summary.lipsync.fair,
					poor: summary.lipsync.poor,
					poorTurnsSec: summary.lipsync.poorTurns,
				}
			: undefined,
	};
}

export function buildPostProcessingReport(
	args: BuildReportArgs,
): PostProcessingReport {
	const { config } = args;
	const include = config.appendices;
	const split = splitReportSections(args.result.sections);
	const livenessOn = config.liveness.enabled || Boolean(split.liveness);
	const vitalsOn = config.vitals.enabled || Boolean(split.vitals);
	const turns = toReportTurns(args.transcriptSegments);
	const proctoring = listProctoringEvents({
		events: args.proctoringEvents ?? [],
	});

	const audit = args.result.sessionAudit;
	const auditSummary =
		audit?.status === "completed"
			? rebuildAuditSummary(
					audit.summary,
					args.auditStages ?? null,
					audit.mode ?? "audio",
					buildAuditSummary,
				)
			: undefined;
	const responseTime = args.result.userResponseTime
		? computeUserResponseTime(args.transcriptSegments)
		: undefined;
	const result: PostProcessingResult = {
		...args.result,
		userResponseTime: responseTime,
		sessionAudit: audit ? { ...audit, summary: auditSummary } : undefined,
	};

	const verdict =
		livenessOn && split.liveness?.status === "completed"
			? (sectionBadge(split.liveness) ?? "Completed")
			: null;
	const liveness =
		verdict && split.liveness
			? {
					verdict,
					tone: livenessTone(verdict),
					blocks: split.liveness.blocks.filter(
						(block) => block.type !== "badge",
					),
				}
			: undefined;

	const checks = buildResultRows({ result, livenessOn, vitalsOn }).map(
		(row) =>
			row.check === "Liveness" && liveness && liveness.tone !== "good"
				? { ...row, status: "Review" }
				: row,
	);

	const face = result.faceMatching;
	const faceMatch =
		face?.status === "completed"
			? {
					matched: Boolean(face.matched),
					similarity: face.similarity ?? null,
					threshold: face.threshold ?? null,
					sourceFaceConfidence: face.sourceFaceConfidence ?? null,
					sourceFileId: face.sourceFileId ?? null,
					targetFileId: face.targetFileId ?? null,
				}
			: undefined;

	const negative =
		auditSummary != null && auditDisposition(auditSummary) === "Negative";
	const incomplete =
		(face != null && face.status !== "completed") ||
		(audit != null && audit.status !== "completed") ||
		(livenessOn && !liveness);
	const overall: ReportResult =
		negative || faceMatch?.matched === false || liveness?.tone === "bad"
			? "Negative"
			: incomplete ||
					(auditSummary != null &&
						auditDisposition(auditSummary) === "Review") ||
					checks.some(
						(row) =>
							row.status === "Review" || row.status === "Watch",
					)
				? "Review"
				: "Clear";

	const startedAt = toDate(args.startedAt);
	const endedAt = toDate(args.endedAt);
	const identifiers = buildIdentifiers({
		sessionId: args.sessionId,
		agentName: args.agentName,
		endUserName: args.endUserName,
		endUserIdentifier: args.endUserIdentifier,
		channel: args.channel,
		durationLabel: "",
		startedLabel: "",
		endedLabel: "",
		metadata: args.metadata,
		idExtraction: split.idExtraction,
		// Name, date and length are KPIs, so they are not repeated here.
	}).filter((row) => !["Started", "Ended", "Duration"].includes(row.label));

	const notes = collectUnavailable({
		result,
		livenessOn,
		vitalsOn,
		transcriptCount: turns.length,
		responseCount: 0,
		proctorCount: proctoring.length,
		include: { ...include, user_responses: false },
	});

	const translated = result.translatedTranscript;
	const translatedTurns =
		include.translated_transcript && translated?.status === "completed"
			? (translated.turns ?? []).flatMap((turn) => {
					const text = stripAgentDirectives(turn.text);
					return text ? [{ ...turn, text }] : [];
				})
			: undefined;
	if (include.translated_transcript && !translatedTurns?.length) {
		notes.push({
			item: "Translated transcript",
			reason:
				translated?.error ??
				"Rerun post-processing to generate the translation.",
		});
	}

	const cleaned = result.cleanedResponses;
	const rows =
		include.user_responses && cleaned?.status === "completed"
			? cleaned.rows
			: undefined;
	if (include.user_responses && !rows?.length) {
		notes.push({
			item: "User responses",
			reason:
				cleaned?.error ??
				"Rerun post-processing to generate the question and answer table.",
		});
	}

	if (auditSummary?.mode === "full") {
		if (auditSummary.maxOnScreen == null) {
			notes.push({
				item: "Extra person report",
				reason: "No headcount is available for this recording.",
			});
		}
		if (!auditSummary.lipsync) {
			notes.push({
				item: "Lip sync report",
				reason: "No speech turns could be scored for lip sync.",
			});
		}
	}

	const custom = split.custom.filter(
		(section) =>
			section.status === "completed" && section.blocks.length > 0,
	);

	const report = {
		schemaVersion: REPORT_SCHEMA_VERSION,
		sessionId: args.sessionId,
		generatedAt: (args.generatedAt ?? new Date()).toISOString(),
		kpis: {
			name: args.endUserName || null,
			identifier: args.endUserIdentifier || null,
			date: startedAt?.toISOString() ?? null,
			lengthSec:
				startedAt && endedAt && endedAt >= startedAt
					? Math.round(
							(endedAt.getTime() - startedAt.getTime()) / 1000,
						)
					: null,
			result: overall,
			disposition: sectionBadge(split.disposition) ?? undefined,
			userResponseTime:
				responseTime?.status === "completed"
					? {
							avgMs: responseTime.avgMs,
							fastestMs: responseTime.fastestMs,
							slowestMs: responseTime.slowestMs,
							sampleCount: responseTime.sampleCount,
						}
					: undefined,
			liveness,
		},
		summary: {
			// Written by the model once the report is assembled.
			insight: "",
			checks,
			identifiers,
		},
		audit: auditSummary ? buildAudit(auditSummary, turns) : undefined,
		proctoringNotes:
			include.proctor_notes && proctoring.length > 0
				? {
						events: proctoring.map((event) => ({
							type: event.type,
							action: event.action,
							detail: proctorEventDetail(event),
							occurredAt:
								toDate(event.occurredAt)?.toISOString() ?? null,
						})),
					}
				: undefined,
		transcript:
			include.transcript && turns.length > 0 ? { turns } : undefined,
		translatedTranscript: translatedTurns?.length
			? { language: "en" as const, turns: translatedTurns }
			: undefined,
		responses: rows?.length ? { rows } : undefined,
		faceMatch,
		vitals:
			vitalsOn && split.vitals?.status === "completed"
				? {
						metrics: metricsOf(split.vitals.blocks),
						blocks: split.vitals.blocks,
					}
				: undefined,
		customSections:
			custom.length > 0
				? custom.map(({ id, title, blocks }) => ({
						id,
						title,
						blocks,
					}))
				: undefined,
		notes,
	};

	// The round trip drops `undefined` sections, so the stored document and the
	// returned one have exactly the same keys.
	return postProcessingReportSchema.parse(
		JSON.parse(JSON.stringify(report)),
	) as unknown as PostProcessingReport;
}

/** Whether a stored metadata blob holds a run a report can be built from. */
export function reportableResult(value: unknown): PostProcessingResult | null {
	if (!isSectionedPostProcessingResult(value)) {
		return null;
	}
	// An unfinished or failed rerun still carries the previous sections.
	return value.status === "completed" || value.sections.length > 0
		? value
		: null;
}
