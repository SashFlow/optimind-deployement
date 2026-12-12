export type {
	Block,
	PostProcessingConfig,
	PostProcessingFaceMatchingResult,
	PostProcessingResult,
	PostProcessingSection,
	PostProcessingSectionResult,
	PostProcessingStatus,
} from "@repo/utils";

export type MediaPart = {
	mimeType: string;
	bytes: Buffer;
};
