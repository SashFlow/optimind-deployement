import "server-only";
import { access, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { encryptOmencEnvelope } from "./asset-crypto-node";
import {
	isProtectedAsset,
	normalizeAssetRelPath,
	OPTIMODEL_ASSETS_DIR,
} from "./asset-protect";
import { getOptiModelKeyFingerprint } from "./asset-secret";

export function assetsRoot(): string {
	return resolve(process.cwd(), OPTIMODEL_ASSETS_DIR);
}

export function resolveAssetPath(relPath: string): string | null {
	const normalized = normalizeAssetRelPath(relPath);
	if (!normalized) {
		return null;
	}
	const root = assetsRoot();
	const abs = resolve(root, ...normalized.split("/"));
	const rel = relative(root, abs);
	if (!rel || rel.startsWith(`..${sep}`) || rel.startsWith("..")) {
		return null;
	}
	return abs;
}

export async function readClearAsset(relPath: string): Promise<Buffer> {
	const abs = resolveAssetPath(relPath);
	if (!abs) {
		throw new Error("Invalid asset path");
	}
	return readFile(abs);
}

export async function assetExists(relPath: string): Promise<boolean> {
	const abs = resolveAssetPath(relPath);
	if (!abs) {
		return false;
	}
	try {
		await access(abs);
		return true;
	} catch {
		return false;
	}
}

/**
 * Return ciphertext for protected files (lazy AES-GCM at rest).
 * Cleartext JSON is returned as-is.
 */
export async function readServedAsset(relPath: string): Promise<{
	bytes: Buffer;
	encrypted: boolean;
	contentType: string;
}> {
	const abs = resolveAssetPath(relPath);
	if (!abs) {
		throw new Error("Invalid asset path");
	}
	if (!isProtectedAsset(relPath)) {
		return {
			bytes: await readFile(abs),
			encrypted: false,
			contentType: contentTypeFor(relPath),
		};
	}

	const encPath = join(
		assetsRoot(),
		".enc",
		getOptiModelKeyFingerprint(),
		`${relPath}.omenc`,
	);
	try {
		const [srcStat, encStat] = await Promise.all([
			stat(abs),
			stat(encPath),
		]);
		if (encStat.mtimeMs >= srcStat.mtimeMs) {
			return {
				bytes: await readFile(encPath),
				encrypted: true,
				contentType: "application/octet-stream",
			};
		}
	} catch {
		/* encrypt below */
	}

	const plain = await readFile(abs);
	const envelope = encryptOmencEnvelope(plain);
	try {
		await mkdir(dirname(encPath), { recursive: true });
		await writeFile(encPath, envelope);
	} catch {
		/* read-only FS — still serve ciphertext */
	}
	return {
		bytes: envelope,
		encrypted: true,
		contentType: "application/octet-stream",
	};
}

export function contentTypeFor(relPath: string): string {
	if (relPath.endsWith(".json")) {
		return "application/json";
	}
	if (relPath.endsWith(".wav")) {
		return "audio/wav";
	}
	if (relPath.endsWith(".gz")) {
		return "application/gzip";
	}
	return "application/octet-stream";
}
