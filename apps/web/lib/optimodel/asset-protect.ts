/** Pack files served as clear JSON (needed by AvatarKit metadata). */
const CLEARTEXT_BASENAMES = new Set(["index.json", "model_info.json"]);

export const OMENC_MAGIC = "OMENC1";
export const OMENC_VERSION = 1;
export const OMENC_IV_BYTES = 12;
export const OMENC_HEADER_BYTES = OMENC_MAGIC.length + 1 + OMENC_IV_BYTES;

export const OPTIMODEL_ASSETS_DIR = "optimodel-assets";
export const SESSION_TTL_SEC = 10 * 60;

export function assetBasename(relPath: string): string {
	const parts = relPath.replace(/\\/g, "/").split("/");
	return parts[parts.length - 1] ?? "";
}

export function isCleartextAsset(relPath: string): boolean {
	return CLEARTEXT_BASENAMES.has(assetBasename(relPath));
}

export function isProtectedAsset(relPath: string): boolean {
	return !isCleartextAsset(relPath);
}

export function hasOmencMagic(bytes: Uint8Array): boolean {
	if (bytes.length < OMENC_HEADER_BYTES) {
		return false;
	}
	for (let i = 0; i < OMENC_MAGIC.length; i++) {
		if (bytes[i] !== OMENC_MAGIC.charCodeAt(i)) {
			return false;
		}
	}
	return bytes[OMENC_MAGIC.length] === OMENC_VERSION;
}

/** Reject `..` / absolute paths and return a posix-relative pack path. */
export function normalizeAssetRelPath(raw: string): string | null {
	const trimmed = raw.replace(/\\/g, "/").replace(/^\/+/, "");
	if (!trimmed || trimmed.includes("\0")) {
		return null;
	}
	const parts: string[] = [];
	for (const part of trimmed.split("/")) {
		if (!part || part === ".") {
			continue;
		}
		if (part === "..") {
			return null;
		}
		parts.push(part);
	}
	if (parts.length === 0) {
		return null;
	}
	return parts.join("/");
}
