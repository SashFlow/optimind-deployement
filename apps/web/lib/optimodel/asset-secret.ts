import "server-only";
import { createHash, hkdfSync } from "node:crypto";

const HKDF_SALT = "optimind-optimodel-assets-v1";
const DEFAULT_SECRET = "optimind-optimodel-asset-v1";

export function getOptiModelAssetSecret(): string {
	const explicit = process.env.OPTIMODEL_ASSET_SECRET?.trim();
	if (explicit) {
		return explicit;
	}
	const auth = process.env.BETTER_AUTH_SECRET?.trim();
	if (auth) {
		return auth;
	}
	return DEFAULT_SECRET;
}

/** AES-256 key used for at-rest envelopes and the client decrypt token. */
export function getOptiModelDek(): Buffer {
	return Buffer.from(
		hkdfSync(
			"sha256",
			getOptiModelAssetSecret(),
			HKDF_SALT,
			"aes-gcm-256",
			32,
		),
	);
}

export function getOptiModelKeyFingerprint(): string {
	return createHash("sha256")
		.update(getOptiModelAssetSecret())
		.digest("hex")
		.slice(0, 8);
}
