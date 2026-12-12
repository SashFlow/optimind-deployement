import { config } from "@repo/config";
import { createSessionFile } from "@repo/database";
import { uploadObject } from "@repo/storage";
import { nanoid } from "nanoid";

const bucket = () => config.storage.bucketNames.endUserFiles;

function safeFileName(name: string) {
	const cleaned = name
		.replace(/[/\\]/g, "_")
		.replace(/[^\w.\- ]+/g, "")
		.trim();
	return cleaned.slice(-120) || "file";
}

/** Store raw bytes in S3 and record a SessionFile for the session's end user. */
export async function uploadEndUserBytes(args: {
	session: { id: string; organizationId: string; endUserId: string };
	bytes: Uint8Array;
	name: string;
	contentType?: string;
}) {
	const name = safeFileName(args.name);
	const type = args.contentType || "application/octet-stream";
	const key = [
		"end-users",
		args.session.organizationId,
		args.session.endUserId,
		args.session.id,
		`${nanoid(10)}-${name}`,
	].join("/");

	await uploadObject(key, args.bytes, {
		bucket: bucket(),
		contentType: type,
	});

	return createSessionFile({
		organizationId: args.session.organizationId,
		sessionId: args.session.id,
		endUserId: args.session.endUserId,
		name,
		storageKey: key,
		type,
		size: args.bytes.byteLength,
	});
}
