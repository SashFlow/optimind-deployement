export type {
	Block,
	PostProcessingAuditSummary,
	PostProcessingConfig,
	PostProcessingFaceMatchingResult,
	PostProcessingResult,
	PostProcessingSection,
	PostProcessingSectionResult,
	PostProcessingSessionAuditResult,
	PostProcessingStatus,
	PostProcessingUserResponseTimeResult,
} from "@repo/utils";

export type MediaPart = {
	mimeType: string;
	bytes: Buffer;
};
