import {
	hasOmencMagic,
	OMENC_HEADER_BYTES,
	OMENC_IV_BYTES,
	OMENC_MAGIC,
} from "./asset-protect";

function asBufferSource(bytes: Uint8Array): BufferSource {
	return bytes as BufferSource;
}

export function decodeDekBase64(value: string): Uint8Array {
	const binary = atob(value);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) {
		bytes[i] = binary.charCodeAt(i);
	}
	return bytes;
}

export async function importAssetDek(dekBase64: string): Promise<CryptoKey> {
	return crypto.subtle.importKey(
		"raw",
		asBufferSource(decodeDekBase64(dekBase64)),
		{ name: "AES-GCM" },
		false,
		["decrypt"],
	);
}

/**
 * Decrypt an OMENC1 envelope. Cleartext (JSON metadata) is returned as-is.
 */
export async function decryptOmencEnvelope(
	payload: ArrayBuffer,
	dek: CryptoKey,
): Promise<ArrayBuffer> {
	const bytes = new Uint8Array(payload);
	if (!hasOmencMagic(bytes)) {
		return payload;
	}
	const iv = bytes.subarray(OMENC_MAGIC.length + 1, OMENC_HEADER_BYTES);
	const data = bytes.subarray(OMENC_HEADER_BYTES);
	if (iv.length !== OMENC_IV_BYTES || data.length < 16) {
		throw new Error("Invalid OptiModel asset envelope");
	}
	return crypto.subtle.decrypt(
		{ name: "AES-GCM", iv: asBufferSource(iv) },
		dek,
		asBufferSource(data),
	);
}
