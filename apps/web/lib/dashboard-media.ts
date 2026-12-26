import { auth } from "@repo/auth";
import { getOrganizationMembership, getUserById } from "@repo/database";
import type { StorageObjectStream } from "@repo/storage";

export async function getDashboardUser(req: Request) {
	const session = await auth.api.getSession({
		headers: req.headers,
	});
	return session?.user ?? null;
}

export async function canAccessOrganization(
	userId: string,
	organizationId: string,
) {
	const membership = await getOrganizationMembership(organizationId, userId);
	if (membership) {
		return true;
	}

	const user = await getUserById(userId);
	return user?.role === "admin";
}

function safeFilename(name: string) {
	return name.replace(/["\\\r\n]/g, "_").slice(-180) || "file";
}

export function storageObjectResponse(
	object: StorageObjectStream,
	opts?: {
		contentType?: string;
		filename?: string;
		cacheControl?: string;
	},
) {
	const headers = new Headers();
	headers.set(
		"Content-Type",
		opts?.contentType || object.contentType || "application/octet-stream",
	);
	if (object.contentLength != null) {
		headers.set("Content-Length", String(object.contentLength));
	}
	if (object.contentRange) {
		headers.set("Content-Range", object.contentRange);
	}
	headers.set("Accept-Ranges", object.acceptRanges ?? "bytes");
	if (object.etag) {
		headers.set("ETag", object.etag);
	}
	if (opts?.filename) {
		headers.set(
			"Content-Disposition",
			`inline; filename="${safeFilename(opts.filename)}"`,
		);
	}
	headers.set("Cache-Control", opts?.cacheControl ?? "private, max-age=60");
	headers.set("Cross-Origin-Resource-Policy", "same-origin");
	headers.set("X-Content-Type-Options", "nosniff");

	return new Response(object.body, {
		status: object.status,
		headers,
	});
}

export function copyUpstreamMediaHeaders(
	upstream: Response,
	opts?: {
		contentType?: string;
		filename?: string;
	},
) {
	const headers = new Headers();
	const contentType =
		opts?.contentType ||
		upstream.headers.get("content-type") ||
		"application/octet-stream";
	headers.set("Content-Type", contentType);
	for (const key of [
		"content-length",
		"content-range",
		"accept-ranges",
		"etag",
		"last-modified",
	]) {
		const value = upstream.headers.get(key);
		if (value) {
			headers.set(key, value);
		}
	}
	if (!headers.has("Accept-Ranges")) {
		headers.set("Accept-Ranges", "bytes");
	}
	if (opts?.filename) {
		headers.set(
			"Content-Disposition",
			`inline; filename="${safeFilename(opts.filename)}"`,
		);
	}
	headers.set("Cache-Control", "private, max-age=60");
	headers.set("Cross-Origin-Resource-Policy", "same-origin");
	headers.set("X-Content-Type-Options", "nosniff");
	return headers;
}
