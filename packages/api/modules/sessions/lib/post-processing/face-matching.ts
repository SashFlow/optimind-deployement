import { logger } from "@repo/logs";
import type { PostProcessingFaceMatchingResult } from "@repo/utils";
import { compareFaces, getRekognitionConfig } from "../face-match";
import { classifySessionFiles } from "./classify-files";
import { downloadEndUserFile } from "./download";

const DEFAULT_SIMILARITY_THRESHOLD = 80;

type SessionFileLike = {
	id: string;
	name: string;
	url: string;
	type: string;
	size: number;
};

type SessionLike = {
	id: string;
	files?: SessionFileLike[] | null;
};

/**
 * Compare the ID card photo (source) against the face capture (target) when
 * both uploads exist. Prefer the cropped ID card; fall back to the full frame.
 */
export async function runFaceMatching(
	session: SessionLike,
): Promise<PostProcessingFaceMatchingResult> {
	if (!getRekognitionConfig()) {
		return {
			status: "failed",
			error: "Face matching is not configured (AWS_RECOGNITION_* credentials).",
		};
	}

	const files = classifySessionFiles(session.files ?? []);
	const source = files.idCard ?? files.idCardFull;
	const target = files.face;

	const missing: string[] = [];
	if (!source) {
		missing.push("id_card_image");
	}
	if (!target) {
		missing.push("face_image");
	}
	if (!source || !target || missing.length > 0) {
		return {
			status: "skipped",
			error: `Not available for this session: ${missing.join(", ")}.`,
			sourceFileId: source?.id,
			targetFileId: target?.id,
		};
	}

	try {
		const [sourceBytes, targetBytes] = await Promise.all([
			downloadEndUserFile(source.url),
			downloadEndUserFile(target.url),
		]);
		const compared = await compareFaces({
			sourceBytes,
			targetBytes,
			similarityThreshold: DEFAULT_SIMILARITY_THRESHOLD,
		});
		return {
			status: "completed",
			matched: compared.matched,
			similarity: compared.similarity,
			threshold: compared.threshold,
			sourceFaceConfidence: compared.sourceFaceConfidence,
			matchCount: compared.matchCount,
			unmatchedCount: compared.unmatchedCount,
			sourceFileId: source.id,
			targetFileId: target.id,
		};
	} catch (error) {
		logger.warn("Post-processing face matching failed", {
			sessionId: session.id,
			error,
		});
		return {
			status: "failed",
			error:
				error instanceof Error ? error.message : "Face matching failed",
			sourceFileId: source.id,
			targetFileId: target.id,
		};
	}
}
