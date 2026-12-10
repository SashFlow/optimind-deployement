import { auth } from "@repo/auth";
import { NextResponse } from "next/server";
import {
	compareFaces,
	getRekognitionConfig,
} from "@/lib/playground/rekognition";

export const revalidate = 0;

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function decodeDataUrl(dataUrl: string): Uint8Array {
	const match = /^data:([^;]+);base64,(.+)$/i.exec(dataUrl.trim());
	if (!match?.[2]) {
		throw new Error("Expected a base64 data URL image");
	}
	const buffer = Buffer.from(match[2], "base64");
	if (!buffer.byteLength) {
		throw new Error("Empty image payload");
	}
	if (buffer.byteLength > MAX_IMAGE_BYTES) {
		throw new Error("Image exceeds 5MB limit");
	}
	return new Uint8Array(buffer);
}

/**
 * Compare two face images with AWS Rekognition (`CompareFaces`).
 * Body: `{ sourceDataUrl, targetDataUrl, similarityThreshold? }`
 */
export async function POST(request: Request) {
	const session = await auth.api
		.getSession({ headers: request.headers })
		.catch(() => null);
	if (!session?.user) {
		return new NextResponse("Unauthorized", { status: 401 });
	}

	if (!getRekognitionConfig()) {
		return new NextResponse(
			"Face matching is not configured (AWS_RECOGNITION_* credentials)",
			{ status: 503 },
		);
	}

	let body: {
		sourceDataUrl?: unknown;
		targetDataUrl?: unknown;
		similarityThreshold?: unknown;
	};
	try {
		body = (await request.json()) as typeof body;
	} catch {
		return new NextResponse("Invalid JSON body", { status: 400 });
	}

	const sourceDataUrl =
		typeof body.sourceDataUrl === "string" ? body.sourceDataUrl : "";
	const targetDataUrl =
		typeof body.targetDataUrl === "string" ? body.targetDataUrl : "";
	const similarityThreshold =
		typeof body.similarityThreshold === "number" &&
		Number.isFinite(body.similarityThreshold)
			? Math.min(100, Math.max(0, body.similarityThreshold))
			: 80;

	if (!sourceDataUrl || !targetDataUrl) {
		return new NextResponse(
			"sourceDataUrl and targetDataUrl are required",
			{
				status: 400,
			},
		);
	}

	try {
		const result = await compareFaces({
			sourceBytes: decodeDataUrl(sourceDataUrl),
			targetBytes: decodeDataUrl(targetDataUrl),
			similarityThreshold,
		});
		return NextResponse.json(result, {
			headers: { "Cache-Control": "no-store" },
		});
	} catch (error) {
		console.error("playground face-match failed", error);
		const message =
			error instanceof Error ? error.message : "Face match failed";
		const status = /no faces|InvalidParameter|InvalidImage/i.test(message)
			? 422
			: 500;
		return new NextResponse(message, { status });
	}
}
