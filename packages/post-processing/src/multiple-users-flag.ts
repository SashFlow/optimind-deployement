import type {
	PostProcessingMultipleUsersEvent,
	PostProcessingMultipleUsersFlagResult,
} from "@repo/utils";
import {
	listProctoringEvents,
	type ProctoringEventRow,
} from "./proctoring-events";

function detailFromEvent(event: ProctoringEventRow): string | null {
	const details = event.details;
	if (!details || typeof details !== "object" || Array.isArray(details)) {
		return event.state;
	}
	const record = details as Record<string, unknown>;
	for (const key of ["message", "detail", "reason", "label", "summary"]) {
		const value = record[key];
		if (typeof value === "string" && value.trim()) {
			return value.trim();
		}
	}
	const faceCount = record.faceCount ?? record.personCount;
	if (typeof faceCount === "number") {
		return `${faceCount} detected`;
	}
	return event.state;
}

/**
 * Flag multiple users from live proctoring `multiple_people` warnings.
 */
export function computeMultipleUsersFlag(session: {
	events?: Array<{
		eventType?: string | null;
		occurredAt?: Date | string | null;
		payload?: unknown;
	}> | null;
}): PostProcessingMultipleUsersFlagResult {
	const all = listProctoringEvents(session);
	const events = all.filter((event) => event.type === "multiple_people");

	if (events.length === 0) {
		// Completed with clear when proctoring ran but never raised the warning,
		// or when no proctoring events exist at all (still a determinate CLEAR).
		return {
			status: "completed",
			detected: false,
			eventCount: 0,
			events: [],
		};
	}

	const rows: PostProcessingMultipleUsersEvent[] = events.map((event) => ({
		occurredAt:
			event.occurredAt instanceof Date
				? event.occurredAt.toISOString()
				: typeof event.occurredAt === "string"
					? event.occurredAt
					: null,
		detail: detailFromEvent(event),
	}));

	return {
		status: "completed",
		detected: true,
		eventCount: rows.length,
		events: rows,
	};
}
