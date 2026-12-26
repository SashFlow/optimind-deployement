import {
	GetObjectCommand,
	PutObjectCommand,
	S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl as getS3SignedUrl } from "@aws-sdk/s3-request-presigner";
import { logger } from "@repo/logs";
import { getObjectStorageConfig } from "../../env";
import type {
	GetObjectHandler,
	GetSignedUploadUrlHandler,
	GetSignedUrlHander,
	UploadObjectHandler,
} from "../../types";

let s3Client: S3Client | null = null;

export const getS3Client = () => {
	if (s3Client) {
		return s3Client;
	}

	const config = getObjectStorageConfig();
	if (!config) {
		throw new Error(
			"Missing object storage config (set GCP_ACCESS_KEY / GCP_SECRET_KEY / GCP_STORAGE_URL, or legacy S3_* vars)",
		);
	}

	s3Client = new S3Client({
		region: config.region,
		endpoint: config.endpoint,
		forcePathStyle: true,
		credentials: {
			accessKeyId: config.accessKeyId,
			secretAccessKey: config.secretAccessKey,
		},
		// GCS HMAC is incompatible with AWS SDK default flexible checksums.
		requestChecksumCalculation: "WHEN_REQUIRED",
		responseChecksumValidation: "WHEN_REQUIRED",
	});

	return s3Client;
};

export const getSignedUploadUrl: GetSignedUploadUrlHandler = async (
	path,
	{ bucket },
) => {
	const client = getS3Client();
	try {
		return await getS3SignedUrl(
			// pnpm may resolve client-s3 / s3-request-presigner with distinct @smithy copies.
			client as never,
			new PutObjectCommand({
				Bucket: bucket,
				Key: path,
				ContentType: "image/jpeg",
			}),
			{
				expiresIn: 60,
			},
		);
	} catch (e) {
		logger.error(e);

		throw new Error("Could not get signed upload url");
	}
};

export const getSignedUrl: GetSignedUrlHander = async (
	path,
	{ bucket, expiresIn },
) => {
	const client = getS3Client();
	try {
		return getS3SignedUrl(
			// pnpm may resolve client-s3 / s3-request-presigner with distinct @smithy copies.
			client as never,
			new GetObjectCommand({ Bucket: bucket, Key: path }),
			{ expiresIn },
		);
	} catch (e) {
		logger.error(e);
		throw new Error("Could not get signed url");
	}
};

function toWebStream(body: unknown): ReadableStream<Uint8Array> | null {
	if (!body) {
		return null;
	}
	if (body instanceof ReadableStream) {
		return body;
	}
	const maybe = body as {
		transformToWebStream?: () => ReadableStream<Uint8Array>;
	};
	if (typeof maybe.transformToWebStream === "function") {
		return maybe.transformToWebStream();
	}
	return null;
}

export const getObject: GetObjectHandler = async (path, { bucket, range }) => {
	const client = getS3Client();
	try {
		const result = await client.send(
			new GetObjectCommand({
				Bucket: bucket,
				Key: path,
				...(range ? { Range: range } : {}),
			}),
		);
		return {
			body: toWebStream(result.Body),
			contentType: result.ContentType,
			contentLength: result.ContentLength,
			contentRange: result.ContentRange,
			acceptRanges: result.AcceptRanges ?? "bytes",
			etag: result.ETag,
			status: result.ContentRange ? 206 : 200,
		};
	} catch (e) {
		logger.error(e);
		throw e;
	}
};

export const uploadObject: UploadObjectHandler = async (
	path,
	body,
	{ bucket, contentType },
) => {
	const client = getS3Client();
	try {
		await client.send(
			new PutObjectCommand({
				Bucket: bucket,
				Key: path,
				Body: body,
				ContentType: contentType || "application/octet-stream",
			}),
		);
	} catch (e) {
		logger.error(e);
		throw new Error("Could not upload object");
	}
};
