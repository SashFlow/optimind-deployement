import "server-only";
import { createCipheriv, randomBytes } from "node:crypto";
import { OMENC_IV_BYTES, OMENC_MAGIC, OMENC_VERSION } from "./asset-protect";
import { getOptiModelDek } from "./asset-secret";

export function encryptOmencEnvelope(plain: Buffer): Buffer {
	const iv = randomBytes(OMENC_IV_BYTES);
	const cipher = createCipheriv("aes-256-gcm", getOptiModelDek(), iv);
	const ciphertext = Buffer.concat([cipher.update(plain), cipher.final()]);
	const tag = cipher.getAuthTag();
	const magic = Buffer.from(OMENC_MAGIC, "ascii");
	const version = Buffer.from([OMENC_VERSION]);
	return Buffer.concat([magic, version, iv, ciphertext, tag]);
}
