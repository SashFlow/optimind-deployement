import "server-only";
import {
	CompareFacesCommand,
	RekognitionClient,
} from "@aws-sdk/client-rekognition";
import type { FaceMatchResult } from "@/lib/playground/face-match";

export type { FaceMatchResult };

function firstNonEmpty(...values: Array<string | undefined>): string {
	for (const value of values) {
		const trimmed = value?.trim();
		if (trimmed) {
			return trimmed;
		}
	}
	return "";
}

export function getRekognitionConfig() {
	const accessKeyId = firstNonEmpty(
		process.env.AWS_RECOGNITION_ACCESS_KEY_ID,
	);
	const secretAccessKey = firstNonEmpty(
		process.env.AWS_RECOGNITION_SECRET_ACCESS_KEY,
	);
	const region = firstNonEmpty(
		process.env.AWS_RECOGNITION_REGION,
		process.env.S3_REGION,
		"ap-northeast-1",
	);

	if (!accessKeyId || !secretAccessKey) {
		return null;
	}

	return { accessKeyId, secretAccessKey, region };
}

let client: RekognitionClient | null = null;

export function getRekognitionClient() {
	const config = getRekognitionConfig();
	if (!config) {
		return null;
	}
	if (!client) {
		client = new RekognitionClient({
			region: config.region,
			credentials: {
				accessKeyId: config.accessKeyId,
				secretAccessKey: config.secretAccessKey,
			},
		});
	}
	return client;
}

export async function compareFaces(args: {
	sourceBytes: Uint8Array;
	targetBytes: Uint8Array;
	similarityThreshold?: number;
}): Promise<FaceMatchResult> {
	const rekognition = getRekognitionClient();
	if (!rekognition) {
		throw new Error(
			"Face matching is not configured (AWS_RECOGNITION_ACCESS_KEY_ID / AWS_RECOGNITION_SECRET_ACCESS_KEY)",
		);
	}

	const threshold = args.similarityThreshold ?? 80;
	const response = await rekognition.send(
		new CompareFacesCommand({
			SourceImage: { Bytes: args.sourceBytes },
			TargetImage: { Bytes: args.targetBytes },
			SimilarityThreshold: threshold,
			QualityFilter: "AUTO",
		}),
	);

	const faces = (response.FaceMatches ?? []).map((match) => {
		const box = match.Face?.BoundingBox;
		return {
			similarity: match.Similarity ?? 0,
			confidence: match.Face?.Confidence ?? null,
			boundingBox:
				box &&
				typeof box.Left === "number" &&
				typeof box.Top === "number" &&
				typeof box.Width === "number" &&
				typeof box.Height === "number"
					? {
							left: box.Left,
							top: box.Top,
							width: box.Width,
							height: box.Height,
						}
					: null,
		};
	});

	const best = faces[0] ?? null;

	return {
		matched: Boolean(best && best.similarity >= threshold),
		similarity: best?.similarity ?? null,
		threshold,
		sourceFaceConfidence: response.SourceImageFace?.Confidence ?? null,
		matchCount: faces.length,
		unmatchedCount: response.UnmatchedFaces?.length ?? 0,
		faces,
	};
}
