import type { PostProcessingUserResponseTimeResult } from "@repo/utils";

export type TranscriptTimingSegment = {
	role?: string | null;
	startMs?: number | null;
	endMs?: number | null;
	sequence?: number | null;
	text?: string | null;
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

/**
 * Compute avg / fastest / slowest user response times from agent→user
 * transcript turn gaps (`user.startMs - previousAgent.startMs`).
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
		const gap = segment.startMs - previousAgent.startMs;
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
