import {
	CompareFacesCommand,
	RekognitionClient,
} from "@aws-sdk/client-rekognition";

export type FaceMatchCompareResult = {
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

function firstNonEmpty(...values: Array<string | undefined>): string {
	for (const value of values) {
		const trimmed = value?.trim();
		if (trimmed) {
			return trimmed;
		}
	}
	return "";
}

function awsErrorCode(error: unknown): string {
	if (!error || typeof error !== "object") {
		return "";
	}
	const record = error as {
		name?: unknown;
		Code?: unknown;
		__type?: unknown;
	};
	for (const value of [record.name, record.Code, record.__type]) {
		if (typeof value === "string" && value.trim()) {
			return value.trim();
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
	sourceBytes: Uint8Array | Buffer;
	targetBytes: Uint8Array | Buffer;
	similarityThreshold?: number;
}): Promise<FaceMatchCompareResult> {
	const rekognition = getRekognitionClient();
	if (!rekognition) {
		throw new Error(
			"Face matching is not configured (AWS_RECOGNITION_ACCESS_KEY_ID / AWS_RECOGNITION_SECRET_ACCESS_KEY)",
		);
	}

	const threshold = args.similarityThreshold ?? 80;
	const sourceBytes = Buffer.isBuffer(args.sourceBytes)
		? args.sourceBytes
		: Buffer.from(args.sourceBytes);
	const targetBytes = Buffer.isBuffer(args.targetBytes)
		? args.targetBytes
		: Buffer.from(args.targetBytes);

	let response;
	try {
		response = await rekognition.send(
			new CompareFacesCommand({
				SourceImage: { Bytes: sourceBytes },
				TargetImage: { Bytes: targetBytes },
				SimilarityThreshold: threshold,
				// NONE is the AWS default. AUTO often filters webcam / soft-focus
				// faces and surfaces as InvalidParameterException.
				QualityFilter: "NONE",
			}),
		);
	} catch (error) {
		const code = awsErrorCode(error);
		if (
			code === "InvalidParameterException" ||
			/invalid parameter/i.test(
				error instanceof Error ? error.message : "",
			)
		) {
			throw new Error(
				"No face detected in the ID photo or face capture (or the face was too small / obscured).",
			);
		}
		if (code === "InvalidImageFormatException") {
			throw new Error(
				"Unsupported image format. Rekognition only accepts JPEG or PNG.",
			);
		}
		throw error;
	}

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
