import type { PostProcessingUserResponseTimeResult } from "@repo/utils";

export type TranscriptTimingSegment = {
	role?: string | null;
	startMs?: number | null;
	endMs?: number | null;
	sequence?: number | null;
	text?: string | null;
	/** LiveKit per-turn metrics, including speech start and stop times. */
	metrics?: unknown;
};

function isAgentRole(role: string) {
	const normalized = role.trim().toLowerCase();
	return normalized === "agent" || normalized === "assistant";
}

function isUserRole(role: string) {
	return role.trim().toLowerCase() === "user";
}

function hasStartMs(
	segment: TranscriptTimingSegment,
): segment is TranscriptTimingSegment & { startMs: number } {
	return (
		typeof segment.startMs === "number" && Number.isFinite(segment.startMs)
	);
}

/** Epoch seconds from the turn's metrics, as milliseconds. */
function speechMs(
	segment: TranscriptTimingSegment,
	key: "started_speaking_at" | "stopped_speaking_at",
): number | null {
	const metrics = segment.metrics;
	if (!metrics || typeof metrics !== "object") {
		return null;
	}
	const value = (metrics as Record<string, unknown>)[key];
	return typeof value === "number" && Number.isFinite(value)
		? Math.round(value * 1000)
		: null;
}

/**
 * Time from the agent finishing to the user starting. Speech times from the
 * turn metrics are used when both turns have them; otherwise the transcript
 * offsets, where a missing `endMs` means the gap includes the agent's speech.
 */
function responseGapMs(
	agent: TranscriptTimingSegment & { startMs: number },
	user: TranscriptTimingSegment & { startMs: number },
) {
	const agentStopped = speechMs(agent, "stopped_speaking_at");
	const userStarted = speechMs(user, "started_speaking_at");
	if (agentStopped != null && userStarted != null) {
		return userStarted - agentStopped;
	}
	return user.startMs - (agent.endMs ?? agent.startMs);
}

/**
 * Compute avg / fastest / slowest user response times from agent→user
 * transcript turn gaps (see `responseGapMs`). Interruptions are not counted.
 */
export function computeUserResponseTime(
	segments: TranscriptTimingSegment[] | null | undefined,
): PostProcessingUserResponseTimeResult {
	const ordered = [...(segments ?? [])]
		.filter((segment) => Boolean(asText(segment.text)))
		.sort((a, b) => {
			const seqA = typeof a.sequence === "number" ? a.sequence : 0;
			const seqB = typeof b.sequence === "number" ? b.sequence : 0;
			if (seqA !== seqB) {
				return seqA - seqB;
			}
			const startA = hasStartMs(a) ? a.startMs : Number.POSITIVE_INFINITY;
			const startB = hasStartMs(b) ? b.startMs : Number.POSITIVE_INFINITY;
			return startA - startB;
		});

	if (ordered.length === 0) {
		return {
			status: "skipped",
			error: "No transcript segments were available for this session.",
		};
	}

	const gaps: number[] = [];
	let previousAgent: (TranscriptTimingSegment & { startMs: number }) | null =
		null;

	for (const segment of ordered) {
		const role = typeof segment.role === "string" ? segment.role : "";
		if (isAgentRole(role) && hasStartMs(segment)) {
			previousAgent = segment;
			continue;
		}
		if (!isUserRole(role) || !hasStartMs(segment) || !previousAgent) {
			continue;
		}
		const gap = responseGapMs(previousAgent, segment);
		if (gap >= 0) {
			gaps.push(gap);
		}
		// Only pair each agent turn with the next user response once.
		previousAgent = null;
	}

	if (gaps.length === 0) {
		return {
			status: "skipped",
			error: "Transcript segments do not include usable start times for agent→user gaps.",
			sampleCount: 0,
		};
	}

	const sum = gaps.reduce((acc, value) => acc + value, 0);
	return {
		status: "completed",
		avgMs: Math.round(sum / gaps.length),
		fastestMs: Math.min(...gaps),
		slowestMs: Math.max(...gaps),
		sampleCount: gaps.length,
	};
}

function asText(value: unknown) {
	return typeof value === "string" ? value.trim() : "";
}
