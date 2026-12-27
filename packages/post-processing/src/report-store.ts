/** Persist report documents, building them on first read for older sessions. */
import {
	db,
	getAgentSessionById,
	getPostProcessingReportRow,
	upsertPostProcessingReport,
} from "@repo/database";
import {
	type PostProcessingConfig,
	type PostProcessingReport,
	type PostProcessingResult,
	parsePostProcessingReport,
	REPORT_SCHEMA_VERSION,
	resolvePostProcessingConfig,
} from "@repo/utils";
import { buildPostProcessingReport, reportableResult } from "./build-report";
import { withAiSummary } from "./report-summary";

type Session = NonNullable<Awaited<ReturnType<typeof getAgentSessionById>>>;

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

/** Organization members are shown by their account, others as end users. */
async function reportPerson(session: Session) {
	const identity = session.endUser?.identity;
	const userId = identity?.startsWith("user:")
		? identity.slice("user:".length)
		: null;
	const member = userId
		? await db.member.findUnique({
				where: {
					organizationId_userId: {
						organizationId: session.organizationId,
						userId,
					},
				},
				include: { user: true },
			})
		: null;
	return member
		? {
				endUserName: member.user.username || member.user.name,
				endUserIdentifier: member.user.email,
			}
		: {
				endUserName: session.endUser?.name,
				endUserIdentifier: identity,
			};
}

async function reportFromSession(
	session: Session,
	result: PostProcessingResult,
	config: PostProcessingConfig,
) {
	const events = await db.sessionEvent.findMany({
		where: { sessionId: session.id },
		orderBy: { sequence: "asc" },
	});
	const audit = session.sessionAudit;
	const report = buildPostProcessingReport({
		sessionId: session.id,
		agentName: session.agent?.name,
		...(await reportPerson(session)),
		channel: session.channel,
		startedAt: session.startedAt,
		endedAt: session.endedAt,
		metadata: session.metadata,
		result,
		config,
		auditStages: audit
			? {
					transcript: audit.transcript,
					attribution: audit.attribution,
					humanCount: audit.humanCount,
					lipsync: audit.lipsync,
					gaze: audit.gaze,
					durationSec: audit.durationSec,
				}
			: null,
		transcriptSegments: session.transcript?.segments,
		proctoringEvents: events,
	});
	// An unfinished run is rebuilt on every read, so it gets no model call.
	return result.status === "completed"
		? withAiSummary(report, result.model ?? config.model)
		: report;
}

async function upsertReport(session: Session, report: PostProcessingReport) {
	const { kpis } = report;
	return upsertPostProcessingReport({
		sessionId: session.id,
		organizationId: session.organizationId,
		agentId: session.agentId,
		schemaVersion: REPORT_SCHEMA_VERSION,
		applicantName: kpis.name,
		sessionDate: kpis.date ? new Date(kpis.date) : null,
		durationSec: kpis.lengthSec,
		result: kpis.result.toUpperCase() as "CLEAR" | "REVIEW" | "NEGATIVE",
		avgResponseMs: kpis.userResponseTime?.avgMs ?? null,
		livenessResult: kpis.liveness?.verdict ?? null,
		report,
	});
}

/** Build and store the report for a run that just finished. */
export async function saveSessionReport(
	session: Session,
	result: PostProcessingResult,
	config: PostProcessingConfig,
) {
	const report = await reportFromSession(session, result, config);
	await upsertReport(session, report);
	return report;
}

export type SessionReportRecord = {
	report: PostProcessingReport;
	/** Null when the report was built on the fly and is not stored. */
	stored: {
		revision: number;
		pdfRevision: number | null;
		pdfStorageKey: string | null;
	} | null;
};

/**
 * The report for a session. Sessions processed before reports were stored get
 * theirs built (and, if the run completed, saved) on first read.
 */
export async function getSessionReport(
	sessionId: string,
): Promise<SessionReportRecord | null> {
	const row = await getPostProcessingReportRow(sessionId);
	const stored = row ? parsePostProcessingReport(row.report) : null;
	if (row && stored) {
		return { report: stored, stored: row };
	}

	const session = await getAgentSessionById(sessionId);
	const result = reportableResult(asRecord(session?.metadata).postProcessing);
	if (!session || !result) {
		return null;
	}
	const config = resolvePostProcessingConfig(
		asRecord(asRecord(session.configSnapshot).session_modalities)
			.post_processing,
	);
	const report = await reportFromSession(session, result, config);
	if (result.status !== "completed") {
		return { report, stored: null };
	}
	try {
		return { report, stored: await upsertReport(session, report) };
	} catch (error) {
		// A concurrent read may have created the row first.
		const existing = await getPostProcessingReportRow(sessionId);
		if (!existing) {
			throw error;
		}
		return { report, stored: existing };
	}
}
