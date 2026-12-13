/**
 * Transit encryption for auth passwords (RSA-OAEP SHA-256).
 *
 * Client encrypts with NEXT_PUBLIC_AUTH_PASSWORD_PUBLIC_KEY.
 * Server decrypts with AUTH_PASSWORD_PRIVATE_KEY before hashing/verify.
 *
 * Envelope: enc:v1:<base64-ciphertext>
 */

export const PASSWORD_ENC_PREFIX = "enc:v1:" as const;

export const AUTH_PASSWORD_FIELDS = [
	"password",
	"newPassword",
	"currentPassword",
] as const;

export type AuthPasswordField = (typeof AUTH_PASSWORD_FIELDS)[number];

export function normalizePemKey(value: string): string {
	return value.includes("\\n") ? value.replace(/\\n/g, "\n") : value;
}

export function getAuthPasswordPublicKey(): string | undefined {
	const raw = process.env.NEXT_PUBLIC_AUTH_PASSWORD_PUBLIC_KEY?.trim();
	return raw ? normalizePemKey(raw) : undefined;
}

export function getAuthPasswordPrivateKey(): string | undefined {
	const raw = process.env.AUTH_PASSWORD_PRIVATE_KEY?.trim();
	return raw ? normalizePemKey(raw) : undefined;
}

export function isPasswordEncryptionConfigured(): boolean {
	return Boolean(getAuthPasswordPublicKey());
}

export function isEncryptedPassword(value: string): boolean {
	return value.startsWith(PASSWORD_ENC_PREFIX);
}

function pemToBinary(pem: string): Uint8Array<ArrayBuffer> {
	const b64 = pem
		.replace(/-----BEGIN [^-]+-----/g, "")
		.replace(/-----END [^-]+-----/g, "")
		.replace(/\s+/g, "");
	const binary =
		typeof atob === "function"
			? atob(b64)
			: Buffer.from(b64, "base64").toString("binary");
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) {
		bytes[i] = binary.charCodeAt(i);
	}
	return bytes;
}

function bytesToBase64(bytes: Uint8Array): string {
	if (typeof btoa === "function") {
		let binary = "";
		for (let i = 0; i < bytes.length; i++) {
			binary += String.fromCharCode(bytes[i]!);
		}
		return btoa(binary);
	}
	return Buffer.from(bytes).toString("base64");
}

function base64ToBytes(value: string): Uint8Array<ArrayBuffer> {
	if (typeof atob === "function") {
		const binary = atob(value);
		const bytes = new Uint8Array(binary.length);
		for (let i = 0; i < binary.length; i++) {
			bytes[i] = binary.charCodeAt(i);
		}
		return bytes;
	}
	const buf = Buffer.from(value, "base64");
	const bytes = new Uint8Array(buf.length);
	bytes.set(buf);
	return bytes;
}

/** Web Crypto BufferSource rejects SharedArrayBuffer-backed views in TS DOM libs. */
function asBufferSource(bytes: Uint8Array): BufferSource {
	return bytes as BufferSource;
}

async function importPublicKey(pem: string): Promise<CryptoKey> {
	return crypto.subtle.importKey(
		"spki",
		asBufferSource(pemToBinary(pem)),
		{ name: "RSA-OAEP", hash: "SHA-256" },
		false,
		["encrypt"],
	);
}

async function importPrivateKey(pem: string): Promise<CryptoKey> {
	return crypto.subtle.importKey(
		"pkcs8",
		asBufferSource(pemToBinary(pem)),
		{ name: "RSA-OAEP", hash: "SHA-256" },
		false,
		["decrypt"],
	);
}

/**
 * Encrypt a plaintext password for transit. No-ops when the public key is unset.
 */
export async function encryptPassword(plaintext: string): Promise<string> {
	const publicKeyPem = getAuthPasswordPublicKey();
	if (!publicKeyPem) {
		return plaintext;
	}
	if (!plaintext || isEncryptedPassword(plaintext)) {
		return plaintext;
	}

	const key = await importPublicKey(publicKeyPem);
	const ciphertext = await crypto.subtle.encrypt(
		{ name: "RSA-OAEP" },
		key,
		new TextEncoder().encode(plaintext),
	);

	return `${PASSWORD_ENC_PREFIX}${bytesToBase64(new Uint8Array(ciphertext))}`;
}

/**
 * Decrypt a transit-encrypted password. When the private key is configured,
 * plaintext (non-envelope) values are rejected.
 */
export async function decryptPassword(value: string): Promise<string> {
	const privateKeyPem = getAuthPasswordPrivateKey();

	if (!isEncryptedPassword(value)) {
		if (privateKeyPem) {
			throw new Error("Password must be encrypted");
		}
		return value;
	}

	if (!privateKeyPem) {
		throw new Error("AUTH_PASSWORD_PRIVATE_KEY is not configured");
	}

	const payload = value.slice(PASSWORD_ENC_PREFIX.length);
	const key = await importPrivateKey(privateKeyPem);
	const plaintext = await crypto.subtle.decrypt(
		{ name: "RSA-OAEP" },
		key,
		asBufferSource(base64ToBytes(payload)),
	);

	return new TextDecoder().decode(plaintext);
}

/**
 * Encrypt known password fields on an auth request body (client-side).
 */
export async function encryptAuthPasswords<T extends Record<string, unknown>>(
	body: T,
): Promise<T> {
	if (!isPasswordEncryptionConfigured()) {
		return body;
	}

	let changed = false;
	const next = { ...body };

	for (const field of AUTH_PASSWORD_FIELDS) {
		const value = next[field];
		if (typeof value === "string" && value.length > 0) {
			const encrypted = await encryptPassword(value);
			if (encrypted !== value) {
				(next as Record<string, unknown>)[field] = encrypted;
				changed = true;
			}
		}
	}

	return changed ? next : body;
}

/**
 * Decrypt known password fields on an auth request body (server-side).
 * Returns a new object when any field was decrypted.
 */
export async function decryptAuthPasswords<T extends Record<string, unknown>>(
	body: T,
): Promise<T> {
	let changed = false;
	const next = { ...body };

	for (const field of AUTH_PASSWORD_FIELDS) {
		const value = next[field];
		if (typeof value === "string" && value.length > 0) {
			const decrypted = await decryptPassword(value);
			if (decrypted !== value) {
				(next as Record<string, unknown>)[field] = decrypted;
				changed = true;
			}
		}
	}

	return changed ? next : body;
}
