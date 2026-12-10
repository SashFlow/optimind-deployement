import { auth } from "@repo/auth";
import { NextResponse } from "next/server";
import {
	compareFaces,
	getRekognitionConfig,
} from "@/lib/playground/rekognition";

export const revalidate = 0;

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/jpg", "image/png"]);

function decodeDataUrl(dataUrl: string): Buffer {
	const match = /^data:([^;]+);base64,(.+)$/i.exec(dataUrl.trim());
	if (!match?.[1] || !match[2]) {
		throw new Error("Expected a base64 data URL image");
	}
	const mime = match[1].trim().toLowerCase();
	if (!ALLOWED_MIME.has(mime)) {
		throw new Error(
			"Unsupported image format. Use JPEG or PNG (WebP is not supported by Rekognition).",
		);
	}
	const buffer = Buffer.from(match[2], "base64");
	if (!buffer.byteLength) {
		throw new Error("Empty image payload");
	}
	if (buffer.byteLength > MAX_IMAGE_BYTES) {
		throw new Error("Image exceeds 5MB limit");
	}
	// PNG signature or JPEG SOI — reject truncated / mislabeled payloads early
	const isPng =
		buffer[0] === 0x89 &&
		buffer[1] === 0x50 &&
		buffer[2] === 0x4e &&
		buffer[3] === 0x47;
	const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8;
	if (!isPng && !isJpeg) {
		throw new Error(
			"Image bytes are not valid JPEG or PNG. Re-export the photo and try again.",
		);
	}
	return buffer;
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
		const status =
			/no face|unsupported image|not valid jpeg|empty image|exceeds 5mb|expected a base64/i.test(
				message,
			)
				? 422
				: 500;
		return new NextResponse(message, { status });
	}
}
