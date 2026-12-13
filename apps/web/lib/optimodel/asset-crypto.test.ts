/**
 * Run with: npx tsx apps/web/lib/optimodel/asset-crypto.test.ts
 */
import { createCipheriv, hkdfSync, randomBytes, webcrypto } from "node:crypto";
import { decryptOmencEnvelope, importAssetDek } from "./asset-crypto-web";
import {
	hasOmencMagic,
	OMENC_IV_BYTES,
	OMENC_MAGIC,
	OMENC_VERSION,
} from "./asset-protect";

if (!globalThis.crypto) {
	Object.defineProperty(globalThis, "crypto", { value: webcrypto });
}

function assert(cond: unknown, msg: string): void {
	if (!cond) {
		throw new Error(msg);
	}
}

function dek(): Buffer {
	return Buffer.from(
		hkdfSync(
			"sha256",
			"optimind-optimodel-asset-v1",
			"optimind-optimodel-assets-v1",
			"aes-gcm-256",
			32,
		),
	);
}

function encrypt(plain: Buffer): Buffer {
	const iv = randomBytes(OMENC_IV_BYTES);
	const cipher = createCipheriv("aes-256-gcm", dek(), iv);
	const ciphertext = Buffer.concat([cipher.update(plain), cipher.final()]);
	return Buffer.concat([
		Buffer.from(OMENC_MAGIC, "ascii"),
		Buffer.from([OMENC_VERSION]),
		iv,
		ciphertext,
		cipher.getAuthTag(),
	]);
}

async function roundtrip() {
	const plain = Buffer.from("ply\nformat binary_little_endian 1.0\n", "utf8");
	const envelope = encrypt(plain);
	assert(hasOmencMagic(envelope), "envelope magic");
	const key = await importAssetDek(dek().toString("base64"));
	const copy = envelope.buffer.slice(
		envelope.byteOffset,
		envelope.byteOffset + envelope.byteLength,
	);
	const out = Buffer.from(await decryptOmencEnvelope(copy, key));
	assert(out.equals(plain), "roundtrip bytes");
}

async function passthroughCleartext() {
	const json = Buffer.from('{"ok":true}', "utf8");
	const key = await importAssetDek(dek().toString("base64"));
	const copy = json.buffer.slice(
		json.byteOffset,
		json.byteOffset + json.byteLength,
	);
	const out = Buffer.from(await decryptOmencEnvelope(copy, key));
	assert(out.equals(json), "clear JSON unchanged");
}

async function main() {
	await roundtrip();
	await passthroughCleartext();
	console.log("asset-crypto.test.ts: ok");
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
