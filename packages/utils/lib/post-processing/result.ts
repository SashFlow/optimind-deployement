import type { Block } from "./blocks";

export type PostProcessingStatus =
	| "pending"
	| "running"
	| "completed"
	| "failed"
	| "skipped";

export type PostProcessingSectionStatus = "completed" | "failed" | "skipped";

export type PostProcessingSectionResult = {
	id: string;
	title: string;
	status: PostProcessingSectionStatus;
	/** Why the section failed or was skipped. */
	error?: string;
	blocks: Block[];
	/** Variables the instructions referenced that had no data for this session. */
	missingVariables: string[];
};

/** Stored at `AgentSession.metadata.postProcessing` for section-based runs. */
export type PostProcessingResult = {
	version: 2;
	status: PostProcessingStatus;
	startedAt?: string;
	completedAt?: string;
	error?: string;
	model?: string;
	sections: PostProcessingSectionResult[];
	reportFileId?: string;
};

/** Distinguishes section-based results from the older typed result shape. */
export function isSectionedPostProcessingResult(
	value: unknown,
): value is PostProcessingResult {
	return (
		typeof value === "object" &&
		value !== null &&
		(value as { version?: unknown }).version === 2
	);
}
