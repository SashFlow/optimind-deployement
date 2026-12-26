import { db } from "../client";
import type { Prisma, SessionReportResult } from "../generated/client";

export async function getPostProcessingReportRow(sessionId: string) {
	return db.sessionReport.findUnique({ where: { sessionId } });
}

export async function upsertPostProcessingReport(input: {
	sessionId: string;
	organizationId: string;
	agentId: string;
	schemaVersion: number;
	applicantName: string | null;
	sessionDate: Date | null;
	durationSec: number | null;
	result: SessionReportResult;
	avgResponseMs: number | null;
	livenessResult: string | null;
	report: unknown;
}) {
	const { sessionId, report, ...columns } = input;
	const data = {
		...columns,
		report: report as Prisma.InputJsonValue,
	};
	return db.sessionReport.upsert({
		where: { sessionId },
		create: { sessionId, ...data },
		update: { ...data, revision: { increment: 1 } },
	});
}

/** Record the cached PDF, unless the report changed while it was rendering. */
export async function setPostProcessingReportPdf(input: {
	sessionId: string;
	revision: number;
	storageKey: string;
}) {
	return db.sessionReport.updateMany({
		where: { sessionId: input.sessionId, revision: input.revision },
		data: {
			pdfStorageKey: input.storageKey,
			pdfRevision: input.revision,
		},
	});
}

export async function listPostProcessingReports(input: {
	organizationId: string;
	agentId: string;
	from?: Date;
	to?: Date;
	result?: SessionReportResult;
	limit: number;
	cursor?: string;
}) {
	const rows = await db.sessionReport.findMany({
		where: {
			organizationId: input.organizationId,
			agentId: input.agentId,
			result: input.result,
			sessionDate:
				input.from || input.to
					? { gte: input.from, lte: input.to }
					: undefined,
		},
		orderBy: [{ sessionDate: "desc" }, { id: "desc" }],
		take: input.limit + 1,
		...(input.cursor ? { cursor: { id: input.cursor }, skip: 1 } : {}),
		select: {
			id: true,
			sessionId: true,
			updatedAt: true,
			report: true,
		},
	});
	const page = rows.slice(0, input.limit);
	return {
		items: page,
		nextCursor:
			rows.length > input.limit
				? (page[page.length - 1]?.id ?? null)
				: null,
	};
}
