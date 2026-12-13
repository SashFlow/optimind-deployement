type ResourceNode = {
	local: string;
	remote: string;
	type: string;
};

type ResourceHolder = {
	resource: ResourceNode;
	xrResource?: ResourceNode;
};

export type PackAvatarInput = {
	dir: string;
	version?: string;
	camera?: Record<string, unknown> | null;
	compressedGs?: string | null;
	hasMono?: boolean;
};

function file(dir: string, local: string, type: string): ResourceNode {
	return {
		local,
		remote: `/optimodel/${dir}/${local}`,
		type,
	};
}

function holder(
	dir: string,
	local: string,
	type: string,
	xr?: { local: string; type: string },
): ResourceHolder {
	return {
		resource: file(dir, local, type),
		...(xr ? { xrResource: file(dir, xr.local, xr.type) } : {}),
	};
}

/**
 * AvatarKit `/v2.1/avatar/{id}` payload from pack layout + `model_info.json`.
 * No per-avatar `character.json`.
 */
export function packAvatarAsset(
	input: PackAvatarInput,
): Record<string, unknown> {
	const { dir } = input;
	const animations: Record<string, unknown> = {
		frameIdle: holder(dir, "idle.pb", "frame"),
		customAnimations: [],
	};
	if (input.hasMono) {
		animations.frameFallback = holder(dir, "mono.pb", "frame");
	} else {
		animations.frameFallback = holder(dir, "idle.pb", "frame");
	}

	const gs = holder(
		dir,
		"point_cloud_low.ply",
		"ply",
		input.compressedGs
			? {
					local: input.compressedGs,
					type: input.compressedGs.endsWith(".gz") ? "gz" : "ply",
				}
			: undefined,
	);

	return {
		version: input.version ?? "2.1.0",
		compatibilityFlags: [],
		updatedAt: null,
		models: {
			shape: holder(dir, "shape.pb", "shape"),
			gs,
		},
		animations,
		camera: input.camera ?? null,
		transform: { scale: 1, x: 0, y: 0 },
		_localDir: dir,
	};
}

/**
 * Force remotes to path-absolute `/optimodel/...` so the browser always
 * resolves against the page origin (never Docker/`NEXT_PUBLIC_SITE_URL`
 * localhost, which becomes ERR_CONNECTION_REFUSED in production).
 */
export function relativizeRemotes(node: unknown): unknown {
	if (!node || typeof node !== "object") {
		return node;
	}
	if (Array.isArray(node)) {
		return node.map((n) => relativizeRemotes(n));
	}
	const out: Record<string, unknown> = {};
	for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
		if (k === "remote" && typeof v === "string") {
			out[k] = toPathAbsoluteRemote(v);
		} else {
			out[k] = relativizeRemotes(v);
		}
	}
	return out;
}

function toPathAbsoluteRemote(remote: string): string {
	if (remote.startsWith("/")) {
		return remote;
	}
	try {
		const parsed = new URL(remote);
		if (
			parsed.pathname.startsWith("/optimodel/") ||
			parsed.pathname.startsWith("/optimodel-api/")
		) {
			return `${parsed.pathname}${parsed.search}`;
		}
	} catch {
		/* keep original */
	}
	return remote;
}
