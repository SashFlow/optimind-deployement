export type ProctoringEventRow = {
	type: string;
	action: string;
	state: string | null;
	occurredAt: Date | string | null;
	details: unknown;
};

const PROCTORING_EVENT_PREFIX = "proctoring.";
const PROCTORING_EVENT_TYPES = new Set([
	"multiple_people",
	"additional_device",
	"no_face",
	"gaze_away",
	"lip_sync_mismatch",
	"customer_away",
	"customer_back",
]);

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function asString(value: unknown, fallback = ""): string {
	return typeof value === "string" ? value : fallback;
}

export function isProctoringEventType(eventType: string): boolean {
	if (eventType.startsWith(PROCTORING_EVENT_PREFIX)) {
		return true;
	}
	return PROCTORING_EVENT_TYPES.has(eventType);
}

export function proctoringTypeFromEventType(eventType: string): string {
	return eventType.startsWith(PROCTORING_EVENT_PREFIX)
		? eventType.slice(PROCTORING_EVENT_PREFIX.length)
		: eventType;
}

/**
 * Flatten session events into proctoring rows for reports / flags.
 */
export function listProctoringEvents(
	session: {
		events?: Array<{
			eventType?: string | null;
			occurredAt?: Date | string | null;
			payload?: unknown;
		}> | null;
	},
	options?: { interventionsOnly?: boolean },
): ProctoringEventRow[] {
	const rows: ProctoringEventRow[] = [];
	for (const event of session.events ?? []) {
		const eventType = asString(event.eventType);
		if (!isProctoringEventType(eventType)) {
			continue;
		}
		const payload = asRecord(event.payload);
		const action = asString(payload.action, "silent");
		if (
			options?.interventionsOnly &&
			action !== "say" &&
			action !== "generate_reply"
		) {
			continue;
		}
		rows.push({
			type: proctoringTypeFromEventType(eventType),
			action,
			state: asString(payload.state) || null,
			occurredAt: event.occurredAt ?? null,
			details:
				payload.details &&
				typeof payload.details === "object" &&
				!Array.isArray(payload.details)
					? payload.details
					: {},
		});
	}
	return rows;
}
