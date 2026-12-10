export type FaceMatchResult = {
	matched: boolean;
	similarity: number | null;
	threshold: number;
	sourceFaceConfidence: number | null;
	matchCount: number;
	unmatchedCount: number;
	faces: Array<{
		similarity: number;
		confidence: number | null;
		boundingBox: {
			left: number;
			top: number;
			width: number;
			height: number;
		} | null;
	}>;
};
