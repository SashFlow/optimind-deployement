import type { Prisma } from "../generated/client";

export type SessionReportFields = {
	chatHistory: unknown | null;
	metrics: unknown | null;
	events: unknown | null;
	usage: unknown | null;
	traces: unknown | null;
	logs: unknown | null;
	meta: unknown | null;
};

const SPLIT_KEYS = new Set([
	"chat_history",
	"history",
	"conversation",
	"messages",
	"metrics",
	"metrics_flush",
	"events",
	"usage",
	"model_usage",
	"traces",
	"trace",
	"logs",
	"log",
]);

function asRecord(value: unknown): Record<string, unknown> | null {
	if (!value || typeof value !== "object" || Array.isArray(value)) {
		return null;
	}
	return value as Record<string, unknown>;
}

function toJson(value: unknown): Prisma.InputJsonValue {
	return value as Prisma.InputJsonValue;
}

/** Map report fields to Prisma update data (skips null/undefined). */
export function reportFieldsToPrismaData(
	fields: Partial<SessionReportFields>,
): Prisma.AgentSessionUpdateInput {
	const data: Prisma.AgentSessionUpdateInput = {};

	if (fields.chatHistory != null) {
		data.reportChatHistory = toJson(fields.chatHistory);
	}
	if (fields.metrics != null) {
		data.reportMetrics = toJson(fields.metrics);
	}
	if (fields.events != null) {
		data.reportEvents = toJson(fields.events);
	}
	if (fields.usage != null) {
		data.reportUsage = toJson(fields.usage);
	}
	if (fields.traces != null) {
		data.reportTraces = toJson(fields.traces);
	}
	if (fields.logs != null) {
		data.reportLogs = toJson(fields.logs);
	}
	if (fields.meta != null) {
		data.reportMeta = toJson(fields.meta);
	}

	return data;
}

export function sessionReportFieldsFromRow(row: {
	reportChatHistory?: unknown;
	reportMetrics?: unknown;
	reportEvents?: unknown;
	reportUsage?: unknown;
	reportTraces?: unknown;
	reportLogs?: unknown;
	reportMeta?: unknown;
}): SessionReportFields {
	return {
		chatHistory: row.reportChatHistory ?? null,
		metrics: row.reportMetrics ?? null,
		events: row.reportEvents ?? null,
		usage: row.reportUsage ?? null,
		traces: row.reportTraces ?? null,
		logs: row.reportLogs ?? null,
		meta: row.reportMeta ?? null,
	};
}

function firstDefined(...values: unknown[]): unknown | null {
	for (const value of values) {
		if (value !== undefined && value !== null) {
			return value;
		}
	}
	return null;
}

function appendJsonArrays(prev: unknown, next: unknown): unknown | null {
	const prevArr = Array.isArray(prev) ? prev : [];
	const nextArr = Array.isArray(next) ? next : [];
	if (prevArr.length === 0 && nextArr.length === 0) {
		if (next !== undefined && next !== null && !Array.isArray(next)) {
			return next;
		}
		if (prev !== undefined && prev !== null && !Array.isArray(prev)) {
			return prev;
		}
		return nextArr.length || prevArr.length
			? [...prevArr, ...nextArr]
			: null;
	}
	return [...prevArr, ...nextArr];
}

function preferNonEmptyArray(next: unknown, prev: unknown): unknown | null {
	if (Array.isArray(next) && next.length > 0) {
		return next;
	}
	if (Array.isArray(prev) && prev.length > 0) {
		return prev;
	}
	return next ?? prev ?? null;
}

function preferChatHistory(next: unknown, prev: unknown): unknown | null {
	const nextRec = asRecord(next);
	const prevRec = asRecord(prev);
	const nextItems = Array.isArray(nextRec?.items)
		? nextRec.items
		: Array.isArray(next)
			? next
			: null;
	if (nextItems && nextItems.length > 0) {
		return next;
	}
	const prevItems = Array.isArray(prevRec?.items)
		? prevRec.items
		: Array.isArray(prev)
			? prev
			: null;
	if (prevItems && prevItems.length > 0) {
		return prev;
	}
	return next ?? prev ?? null;
}

const OBSERVABILITY_FLUSH_KEYS = new Set([
	"metrics_flush",
	"metrics",
	"traces",
	"trace",
	"logs",
	"log",
]);

/** True when the payload is an observability flush (metrics/traces/logs only). */
export function isMetricsOnlyReport(report: unknown): boolean {
	const root = asRecord(report);
	if (!root) {
		return true;
	}
	if (root.metrics_flush === true) {
		return true;
	}
	const keys = Object.keys(root);
	if (keys.length === 0) {
		return true;
	}
	return keys.every((k) => OBSERVABILITY_FLUSH_KEYS.has(k));
}

/**
 * Split a worker `make_session_report()` payload (plus optional top-level
 * metrics / traces / logs) into individual storage fields.
 */
export function splitSessionReport(
	report: unknown,
	extras?: {
		metrics?: unknown;
		traces?: unknown;
		logs?: unknown;
		usage?: unknown;
	},
): SessionReportFields {
	const root = asRecord(report) ?? {};

	const chatHistory = firstDefined(
		root.chat_history,
		root.history,
		root.conversation,
		Array.isArray(root.messages) ? { items: root.messages } : null,
	);

	const metrics = firstDefined(extras?.metrics, root.metrics);
	const events = firstDefined(root.events);
	const usage = firstDefined(extras?.usage, root.usage, root.model_usage);
	const traces = firstDefined(extras?.traces, root.traces, root.trace);
	const logs = firstDefined(extras?.logs, root.logs, root.log);

	const meta: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(root)) {
		if (SPLIT_KEYS.has(key)) {
			continue;
		}
		meta[key] = value;
	}
	if (root.metrics_flush !== undefined) {
		meta.metrics_flush = root.metrics_flush;
	}

	return {
		chatHistory,
		metrics,
		events,
		usage,
		traces,
		logs,
		meta: Object.keys(meta).length > 0 ? meta : null,
	};
}

/**
 * Merge incoming report fields into previously stored fields.
 * Metrics / traces / logs append when both sides are arrays.
 */
export function mergeSessionReportFields(
	existing: SessionReportFields,
	incoming: SessionReportFields,
	opts?: { metricsOnly?: boolean },
): SessionReportFields {
	if (opts?.metricsOnly) {
		// Observability flush: append metrics/traces/logs without wiping
		// chat history, events, or usage already stored on the session.
		return {
			...existing,
			metrics: appendJsonArrays(existing.metrics, incoming.metrics),
			traces: appendJsonArrays(existing.traces, incoming.traces),
			logs: appendJsonArrays(existing.logs, incoming.logs),
			meta: (() => {
				const prev = asRecord(existing.meta) ?? {};
				const next = asRecord(incoming.meta) ?? {};
				if (
					next.metrics_flush === undefined &&
					Object.keys(next).length === 0
				) {
					return existing.meta;
				}
				return {
					...prev,
					...next,
					metrics_flush:
						next.metrics_flush ?? prev.metrics_flush ?? true,
				};
			})(),
		};
	}

	return {
		chatHistory: preferChatHistory(
			incoming.chatHistory,
			existing.chatHistory,
		),
		metrics: appendJsonArrays(existing.metrics, incoming.metrics),
		events: preferNonEmptyArray(incoming.events, existing.events),
		usage: incoming.usage ?? existing.usage,
		traces: appendJsonArrays(existing.traces, incoming.traces),
		logs: appendJsonArrays(existing.logs, incoming.logs),
		meta: (() => {
			const prev = asRecord(existing.meta) ?? {};
			const next = asRecord(incoming.meta) ?? {};
			if (
				Object.keys(prev).length === 0 &&
				Object.keys(next).length === 0
			) {
				return incoming.meta ?? existing.meta;
			}
			return { ...prev, ...next };
		})(),
	};
}

/** Recompose a legacy-shaped report object for artifact extractors / workflows. */
export function composeSessionReport(
	fields: SessionReportFields,
): Record<string, unknown> {
	const meta = asRecord(fields.meta) ?? {};
	return {
		...meta,
		...(fields.chatHistory != null
			? { chat_history: fields.chatHistory }
			: {}),
		...(fields.metrics != null ? { metrics: fields.metrics } : {}),
		...(fields.events != null ? { events: fields.events } : {}),
		...(fields.usage != null ? { usage: fields.usage } : {}),
		...(fields.traces != null ? { traces: fields.traces } : {}),
		...(fields.logs != null ? { logs: fields.logs } : {}),
	};
}
