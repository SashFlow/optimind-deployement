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

/** Avg / fastest / slowest user response times from transcript turn gaps. */
export type PostProcessingUserResponseTimeResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	avgMs?: number;
	fastestMs?: number;
	slowestMs?: number;
	sampleCount?: number;
};

export type PostProcessingMultipleUsersEvent = {
	occurredAt?: string | null;
	detail?: string | null;
};

/** Multiple-users flag derived from proctoring `multiple_people` events. */
export type PostProcessingMultipleUsersFlagResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	detected?: boolean;
	eventCount?: number;
	events?: PostProcessingMultipleUsersEvent[];
};

export type PostProcessingBackgroundAssistanceEvidence = {
	startMs?: number | null;
	detail: string;
};

/** Gemini video analysis for background / proxy assistance. */
export type PostProcessingBackgroundAssistanceResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	detected?: boolean;
	confidence?: number | null;
	evidence?: PostProcessingBackgroundAssistanceEvidence[];
	summary?: string;
};

export type PostProcessingAuditMoment = {
	startSec: number;
	endSec: number;
	phase?: string;
	score: number;
	flags: string;
	speaking?: string;
	context?: string;
};

export type PostProcessingAuditGlance = {
	label: string;
	value: string;
};

/** Local summary generated from a finished Cloud Run audit. */
export type PostProcessingAuditSummary = {
	mode: "audio" | "full";
	durationSec?: number | null;
	headline: string;
	glance: PostProcessingAuditGlance[];
	moments: PostProcessingAuditMoment[];
	highPriorityCount: number;
};

/** Compact pointer stored on post-processing; full stages live on SessionAudit. */
export type PostProcessingSessionAuditResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	mode?: "audio" | "full";
	auditId?: string;
	summary?: PostProcessingAuditSummary;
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
	/** Present when `post_processing.user_response_time` was enabled. */
	userResponseTime?: PostProcessingUserResponseTimeResult;
	/** Present when `post_processing.multiple_users_flag` was enabled. */
	multipleUsersFlag?: PostProcessingMultipleUsersFlagResult;
	/** Present when `post_processing.background_assistance_flag` was enabled. */
	backgroundAssistance?: PostProcessingBackgroundAssistanceResult;
	/** Present when `post_processing.audit.enabled` was enabled. */
	sessionAudit?: PostProcessingSessionAuditResult;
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
