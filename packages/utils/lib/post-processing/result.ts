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

/** Rekognition CompareFaces result for ID photo vs face capture. */
export type PostProcessingFaceMatchingResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	matched?: boolean;
	similarity?: number | null;
	threshold?: number;
	sourceFaceConfidence?: number | null;
	matchCount?: number;
	unmatchedCount?: number;
	/** Session file id for the ID card image used as source. */
	sourceFileId?: string;
	/** Session file id for the face capture used as target. */
	targetFileId?: string;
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
	/** Present when `post_processing.face_matching` was enabled for the run. */
	faceMatching?: PostProcessingFaceMatchingResult;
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
