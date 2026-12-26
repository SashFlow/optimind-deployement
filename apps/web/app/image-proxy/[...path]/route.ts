import { config } from "@repo/config";
import { getKnowledgeBucketName, getObject } from "@repo/storage";
import { storageObjectResponse } from "@/lib/dashboard-media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAllowedObjectKey(filePath: string) {
	if (
		!filePath ||
		filePath.includes("..") ||
		filePath.startsWith("/") ||
		filePath.startsWith("end-users/")
	) {
		return false;
	}

	// Avatars and org logos live at the bucket root (`{id}.png`).
	if (!filePath.includes("/")) {
		return true;
	}

	return filePath.startsWith("knowledge/") || filePath.startsWith("preview/");
}

export const GET = async (
	req: Request,
	{ params }: { params: Promise<{ path: string[] }> },
) => {
	const { path } = await params;

	const [bucket, ...keyParts] = path;
	const filePath = keyParts.join("/");

	if (!(bucket && filePath) || !isAllowedObjectKey(filePath)) {
		return new Response("Invalid path", { status: 400 });
	}

	const allowedBuckets = new Set(
		[
			config.storage.bucketNames.avatars,
			config.storage.bucketNames.notes,
			getKnowledgeBucketName(),
		].filter(Boolean) as string[],
	);

	if (!allowedBuckets.has(bucket)) {
		return new Response("Not found", {
			status: 404,
		});
	}

	try {
		const object = await getObject(filePath, {
			bucket,
			range: req.headers.get("range"),
		});
		return storageObjectResponse(object, {
			cacheControl: "private, max-age=3600",
		});
	} catch {
		return new Response("Not found", { status: 404 });
	}
};
