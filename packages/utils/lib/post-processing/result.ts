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

export type PostProcessingAuditKpi = {
	kpi: string;
	result: string;
	status: string;
};

export type PostProcessingAuditPhase = {
	name: string;
	startSec: number;
	endSec: number;
	checks: string;
};

export type PostProcessingAuditInterval = {
	startSec: number;
	endSec: number;
	durationSec: number;
	label: string;
	extra?: string;
};

export type PostProcessingAuditLipsync = {
	turns: number;
	good: number;
	fair: number;
	poor: number;
	poorTurns: number[];
};

/** Local summary generated from a finished Cloud Run audit. */
export type PostProcessingAuditSummary = {
	mode: "audio" | "full";
	durationSec?: number | null;
	headline: string;
	glance: PostProcessingAuditGlance[];
	moments: PostProcessingAuditMoment[];
	highPriorityCount: number;
	disposition?: "Clear" | "Review" | "Negative";
	insight?: string;
	kpis?: PostProcessingAuditKpi[];
	phases?: PostProcessingAuditPhase[];
	speech?: {
		agentSec: number;
		applicantSec: number;
		backgroundSec: number;
		noiseSec: number;
	};
	extraPerson?: PostProcessingAuditInterval[];
	backgroundSpeech?: PostProcessingAuditInterval[];
	poorLipsync?: PostProcessingAuditInterval[];
	gazeAway?: Array<
		PostProcessingAuditInterval & { direction?: string; speaking?: string }
	>;
	lipsync?: PostProcessingAuditLipsync;
	/** Most people seen in frame at once (full mode only). */
	maxOnScreen?: number;
};

/** English version of the transcript, turn for turn. */
export type PostProcessingTranslatedTranscriptResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	turns?: Array<{
		role: string;
		text: string;
		startMs: number | null;
		endMs: number | null;
	}>;
};

/** Question / answer rows with the wording cleaned up. */
export type PostProcessingCleanedResponsesResult = {
	status: PostProcessingSectionStatus;
	error?: string;
	rows?: Array<{ question: string; answer: string }>;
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
	/** Present when `post_processing.audit.enabled` was enabled. */
	sessionAudit?: PostProcessingSessionAuditResult;
	/** Present when `appendices.translated_transcript` was enabled. */
	translatedTranscript?: PostProcessingTranslatedTranscriptResult;
	/** Present when `appendices.user_responses` was enabled. */
	cleanedResponses?: PostProcessingCleanedResponsesResult;
	/** PDF file written by runs before reports were built on download. */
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
