import { ORPCError } from "@orpc/client";
import { listPostProcessingReports } from "@repo/database";
import {
	parsePostProcessingReport,
	postProcessingReportSchema,
	reportResultSchema,
} from "@repo/utils";
import { z } from "zod";
import { apiKeyProcedure } from "../../orpc/procedures";
import {
	cancelServiceSession,
	enqueuePhoneSession,
	getServiceSessionMedia,
	getServiceSessionReport,
	getServiceSessionReportPdf,
	getServiceSessionResult,
	getServiceSessionStatus,
	ServiceSessionError,
	startWebSession,
} from "../sessions/lib/service-session";
import { recordAudit } from "../shared/audit";

const endUserSchema = z
	.object({
		external_id: z.string().trim().min(1).max(200).optional(),
		name: z.string().trim().max(120).optional(),
		email: z.string().trim().email().optional(),
		phone: z.string().trim().max(32).optional(),
	})
	.optional();

const signedFileSchema = z.looseObject({
	id: z.string(),
	url: z.string().nullable(),
});

const sessionReportOutput = z.object({
	status: z.string(),
	lifecycle: z.string(),
	report: postProcessingReportSchema.nullable(),
	report_pdf: z
		.object({ name: z.string(), type: z.string(), url: z.string() })
		.nullable(),
	post_processing: z
		.unknown()
		.describe("Deprecated: raw run state. Use `report`."),
	files: z.array(signedFileSchema),
	recordings: z.array(signedFileSchema),
});

const variablesSchema = z.record(z.string(), z.unknown()).optional();
const metadataSchema = z.record(z.string(), z.unknown()).optional();

function throwServiceError(error: unknown): never {
	if (error instanceof ServiceSessionError) {
		const map = {
			NOT_FOUND: "NOT_FOUND",
			BAD_REQUEST: "BAD_REQUEST",
			FORBIDDEN: "FORBIDDEN",
			CONFLICT: "CONFLICT",
			USAGE_LIMIT: "FORBIDDEN",
		} as const;
		throw new ORPCError(map[error.code], { message: error.message });
	}
	throw error;
}

function assertAgentMatchesKey(agentId: string, keyAgentId: string) {
	if (agentId !== keyAgentId) {
		throw new ORPCError("FORBIDDEN", {
			message: "API key is not authorized for this agent",
		});
	}
}

export const createWebSession = apiKeyProcedure
	.route({
		method: "POST",
		path: "/sessions/web",
		tags: ["Service API"],
		summary: "Start a web session and return a join link",
	})
	.input(
		z.object({
			agent_id: z.string().min(1),
			endUser: endUserSchema,
			variables: variablesSchema,
			metadata: metadataSchema,
			participant_name: z.string().trim().max(120).optional(),
		}),
	)
	.handler(async ({ input, context }) => {
		assertAgentMatchesKey(input.agent_id, context.agentId);
		try {
			const result = await startWebSession({
				organizationId: context.organizationId,
				agentId: input.agent_id,
				apiKeyId: context.apiKey.id,
				endUser: input.endUser,
				variables: input.variables,
				metadata: input.metadata,
				participantName: input.participant_name,
			});
			await recordAudit({
				headers: context.headers,
				organizationId: context.organizationId,
				actionType: "CREATE",
				resourceType: "session",
				resourceId: result.session_id,
				actorType: "API",
				after: {
					channel: "WEB",
					agentId: input.agent_id,
					apiKeyId: context.apiKey.id,
				},
			});
			return result;
		} catch (error) {
			throwServiceError(error);
		}
	});

export const createPhoneSession = apiKeyProcedure
	.route({
		method: "POST",
		path: "/sessions/phone",
		tags: ["Service API"],
		summary: "Enqueue an outbound phone session",
	})
	.input(
		z.object({
			agent_id: z.string().min(1),
			phone_number: z.string().trim().min(5).max(32),
			endUser: endUserSchema,
			variables: variablesSchema,
			metadata: metadataSchema,
		}),
	)
	.handler(async ({ input, context }) => {
		assertAgentMatchesKey(input.agent_id, context.agentId);
		try {
			const result = await enqueuePhoneSession({
				organizationId: context.organizationId,
				agentId: input.agent_id,
				apiKeyId: context.apiKey.id,
				phoneNumber: input.phone_number,
				endUser: input.endUser,
				variables: input.variables,
				metadata: input.metadata,
			});
			await recordAudit({
				headers: context.headers,
				organizationId: context.organizationId,
				actionType: "CREATE",
				resourceType: "session",
				resourceId: result.session_id,
				actorType: "API",
				after: {
					channel: "PHONE",
					agentId: input.agent_id,
					apiKeyId: context.apiKey.id,
					queue_position: result.queue_position,
				},
			});
			return result;
		} catch (error) {
			throwServiceError(error);
		}
	});

export const getSessionStatus = apiKeyProcedure
	.route({
		method: "GET",
		path: "/sessions/{id}/status",
		tags: ["Service API"],
		summary: "Get session status (pending, ongoing, completed)",
	})
	.input(z.object({ id: z.string().min(1) }))
	.handler(async ({ input, context }) => {
		try {
			return await getServiceSessionStatus({
				sessionId: input.id,
				organizationId: context.organizationId,
				agentId: context.agentId,
			});
		} catch (error) {
			throwServiceError(error);
		}
	});

export const cancelSession = apiKeyProcedure
	.route({
		method: "POST",
		path: "/sessions/{id}/cancel",
		tags: ["Service API"],
		summary: "Cancel a pending or ongoing session",
	})
	.input(z.object({ id: z.string().min(1) }))
	.handler(async ({ input, context }) => {
		try {
			const result = await cancelServiceSession({
				sessionId: input.id,
				organizationId: context.organizationId,
				agentId: context.agentId,
				apiKeyId: context.apiKey.id,
			});
			await recordAudit({
				headers: context.headers,
				organizationId: context.organizationId,
				actionType: "UPDATE",
				resourceType: "session",
				resourceId: input.id,
				actorType: "API",
				after: { cancelled: true, apiKeyId: context.apiKey.id },
			});
			return result;
		} catch (error) {
			throwServiceError(error);
		}
	});

export const getSessionResult = apiKeyProcedure
	.route({
		method: "GET",
		path: "/sessions/{id}/result",
		tags: ["Service API"],
		summary: "Get transcript, duration, and end reason",
	})
	.input(z.object({ id: z.string().min(1) }))
	.handler(async ({ input, context }) => {
		try {
			return await getServiceSessionResult({
				sessionId: input.id,
				organizationId: context.organizationId,
				agentId: context.agentId,
			});
		} catch (error) {
			throwServiceError(error);
		}
	});

export const getSessionMedia = apiKeyProcedure
	.route({
		method: "GET",
		path: "/sessions/{id}/media",
		tags: ["Service API"],
		summary: "Get signed URLs for recordings and session files",
	})
	.input(z.object({ id: z.string().min(1) }))
	.handler(async ({ input, context }) => {
		try {
			return await getServiceSessionMedia({
				sessionId: input.id,
				organizationId: context.organizationId,
				agentId: context.agentId,
			});
		} catch (error) {
			throwServiceError(error);
		}
	});

export const getSessionReport = apiKeyProcedure
	.route({
		method: "GET",
		path: "/sessions/{id}/report",
		tags: ["Service API"],
		summary: "Get post-processing report JSON with signed file URLs",
	})
	.input(z.object({ id: z.string().min(1) }))
	.output(sessionReportOutput)
	.handler(async ({ input, context }) => {
		try {
			return await getServiceSessionReport({
				sessionId: input.id,
				organizationId: context.organizationId,
				agentId: context.agentId,
			});
		} catch (error) {
			throwServiceError(error);
		}
	});

export const getSessionReportPdf = apiKeyProcedure
	.route({
		method: "GET",
		path: "/sessions/{id}/report.pdf",
		tags: ["Service API"],
		summary: "Download the post-processing report as a PDF",
	})
	.input(z.object({ id: z.string().min(1) }))
	.output(z.file())
	.handler(async ({ input, context }) => {
		try {
			return await getServiceSessionReportPdf({
				sessionId: input.id,
				organizationId: context.organizationId,
				agentId: context.agentId,
			});
		} catch (error) {
			throwServiceError(error);
		}
	});

export const listReports = apiKeyProcedure
	.route({
		method: "GET",
		path: "/reports",
		tags: ["Service API"],
		summary: "List report KPIs for the agent's sessions, newest first",
	})
	.input(
		z.object({
			from: z.iso.datetime().optional(),
			to: z.iso.datetime().optional(),
			result: reportResultSchema.optional(),
			limit: z.coerce.number().int().min(1).max(100).default(25),
			cursor: z.string().min(1).optional(),
		}),
	)
	.output(
		z.object({
			items: z.array(
				z.object({
					session_id: z.string(),
					updated_at: z.string(),
					kpis: postProcessingReportSchema.shape.kpis,
				}),
			),
			next_cursor: z.string().nullable(),
		}),
	)
	.handler(async ({ input, context }) => {
		const page = await listPostProcessingReports({
			organizationId: context.organizationId,
			agentId: context.agentId,
			from: input.from ? new Date(input.from) : undefined,
			to: input.to ? new Date(input.to) : undefined,
			result: input.result?.toUpperCase() as
				| "CLEAR"
				| "REVIEW"
				| "NEGATIVE"
				| undefined,
			limit: input.limit,
			cursor: input.cursor,
		});
		return {
			items: page.items.flatMap((row) => {
				const report = parsePostProcessingReport(row.report);
				return report
					? [
							{
								session_id: row.sessionId,
								updated_at: row.updatedAt.toISOString(),
								kpis: report.kpis,
							},
						]
					: [];
			}),
			next_cursor: page.nextCursor,
		};
	});
