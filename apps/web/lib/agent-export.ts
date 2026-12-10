import type { AgentConfigDocument } from "@/lib/agent-config";
import { normalizeAgentConfig } from "@/lib/agent-config";

export const AGENT_EXPORT_KIND = "optimind-agent" as const;
export const AGENT_EXPORT_ENCRYPTED_KIND = "optimind-agent-encrypted" as const;
export const AGENT_EXPORT_VERSION = 1 as const;

const ENCRYPTION_ALG = "AES-GCM" as const;
const KDF_NAME = "PBKDF2" as const;
const PBKDF2_ITERATIONS = 210_000;
const SALT_BYTES = 16;
const IV_BYTES = 12;

/**
 * Product key used so encrypted agent files transfer across orgs without a
 * passphrase prompt. Override with NEXT_PUBLIC_AGENT_EXPORT_SECRET when set.
 */
const DEFAULT_EXPORT_SECRET = "optimind-agent-export-v1";

export type AgentExportTool = {
	id: string;
	name: string;
	description: string;
	tool_type: "http" | "python";
	config: Record<string, unknown>;
	parameters_schema: Record<string, unknown>;
};

export type AgentExportPayload = {
	version: typeof AGENT_EXPORT_VERSION;
	kind: typeof AGENT_EXPORT_KIND;
	exportedAt: string;
	name: string;
	description: string | null;
	config: AgentConfigDocument;
	tools: AgentExportTool[];
};

export type AgentEncryptedExportFile = {
	version: typeof AGENT_EXPORT_VERSION;
	kind: typeof AGENT_EXPORT_ENCRYPTED_KIND;
	alg: typeof ENCRYPTION_ALG;
	kdf: typeof KDF_NAME;
	iterations: number;
	salt: string;
	iv: string;
	ciphertext: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function bytesToBase64(bytes: Uint8Array): string {
	let binary = "";
	for (const byte of bytes) {
		binary += String.fromCharCode(byte);
	}
	return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array<ArrayBuffer> {
	const binary = atob(value);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i++) {
		bytes[i] = binary.charCodeAt(i);
	}
	return bytes;
}

/** Web Crypto BufferSource rejects SharedArrayBuffer-backed views in TS DOM libs. */
function asBufferSource(bytes: Uint8Array): BufferSource {
	return bytes as BufferSource;
}

function getExportSecret(): string {
	const fromEnv = process.env.NEXT_PUBLIC_AGENT_EXPORT_SECRET?.trim();
	return fromEnv || DEFAULT_EXPORT_SECRET;
}

async function deriveAesKey(
	secret: string,
	salt: Uint8Array,
	iterations: number,
): Promise<CryptoKey> {
	const enc = new TextEncoder();
	const baseKey = await crypto.subtle.importKey(
		"raw",
		enc.encode(secret),
		KDF_NAME,
		false,
		["deriveKey"],
	);

	return crypto.subtle.deriveKey(
		{
			name: KDF_NAME,
			salt: asBufferSource(salt),
			iterations,
			hash: "SHA-256",
		},
		baseKey,
		{ name: ENCRYPTION_ALG, length: 256 },
		false,
		["encrypt", "decrypt"],
	);
}

export async function encryptAgentExportPayload(
	payload: AgentExportPayload,
): Promise<AgentEncryptedExportFile> {
	const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
	const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
	const key = await deriveAesKey(getExportSecret(), salt, PBKDF2_ITERATIONS);
	const plaintext = new TextEncoder().encode(JSON.stringify(payload));
	const ciphertext = await crypto.subtle.encrypt(
		{ name: ENCRYPTION_ALG, iv: asBufferSource(iv) },
		key,
		asBufferSource(plaintext),
	);

	return {
		version: AGENT_EXPORT_VERSION,
		kind: AGENT_EXPORT_ENCRYPTED_KIND,
		alg: ENCRYPTION_ALG,
		kdf: KDF_NAME,
		iterations: PBKDF2_ITERATIONS,
		salt: bytesToBase64(salt),
		iv: bytesToBase64(iv),
		ciphertext: bytesToBase64(new Uint8Array(ciphertext)),
	};
}

export async function decryptAgentExportFile(
	file: AgentEncryptedExportFile,
): Promise<AgentExportPayload> {
	const salt = base64ToBytes(file.salt);
	const iv = base64ToBytes(file.iv);
	const ciphertext = base64ToBytes(file.ciphertext);
	const key = await deriveAesKey(
		getExportSecret(),
		salt,
		file.iterations || PBKDF2_ITERATIONS,
	);

	let decrypted: ArrayBuffer;
	try {
		decrypted = await crypto.subtle.decrypt(
			{ name: ENCRYPTION_ALG, iv: asBufferSource(iv) },
			key,
			asBufferSource(ciphertext),
		);
	} catch {
		throw new Error(
			"Could not decrypt agent file. It may be corrupt or from a different app secret.",
		);
	}

	const text = new TextDecoder().decode(decrypted);
	let parsed: unknown;
	try {
		parsed = JSON.parse(text) as unknown;
	} catch {
		throw new Error("Decrypted agent file was not valid JSON");
	}
	return parseAgentExportPayload(parsed);
}

function parseEncryptedExportFile(raw: unknown): AgentEncryptedExportFile {
	if (!isRecord(raw)) {
		throw new Error("Invalid agent file: expected an encrypted envelope");
	}

	if (raw.kind !== AGENT_EXPORT_ENCRYPTED_KIND) {
		throw new Error(
			'Invalid agent file: expected kind "optimind-agent-encrypted"',
		);
	}

	if (raw.version !== AGENT_EXPORT_VERSION) {
		throw new Error(
			`Unsupported agent file version: ${String(raw.version)}`,
		);
	}

	if (
		typeof raw.salt !== "string" ||
		typeof raw.iv !== "string" ||
		typeof raw.ciphertext !== "string"
	) {
		throw new Error("Invalid encrypted agent file: missing ciphertext");
	}

	return {
		version: AGENT_EXPORT_VERSION,
		kind: AGENT_EXPORT_ENCRYPTED_KIND,
		alg: ENCRYPTION_ALG,
		kdf: KDF_NAME,
		iterations:
			typeof raw.iterations === "number" && raw.iterations > 0
				? raw.iterations
				: PBKDF2_ITERATIONS,
		salt: raw.salt,
		iv: raw.iv,
		ciphertext: raw.ciphertext,
	};
}

function remapToolIdList(
	ids: unknown,
	idMap: Map<string, string>,
): string[] | null {
	if (!Array.isArray(ids)) {
		return null;
	}
	return ids.map((id) => {
		if (typeof id !== "string") {
			return String(id);
		}
		return idMap.get(id) ?? id;
	});
}

/** Remap custom tool IDs inside an imported agent config. */
export function remapAgentExportToolIds(
	config: AgentConfigDocument,
	idMap: Map<string, string>,
): AgentConfigDocument {
	if (idMap.size === 0) {
		return config;
	}

	const next: AgentConfigDocument = { ...config };
	const tools = remapToolIdList(config.tools, idMap);
	if (tools) {
		next.tools = tools;
	}

	const byPhase = config.tools_by_phase;
	next.tools_by_phase = {
		...byPhase,
		pre_call: remapToolIdList(byPhase.pre_call, idMap) ?? byPhase.pre_call,
		on_call: remapToolIdList(byPhase.on_call, idMap) ?? byPhase.on_call,
		post_call:
			remapToolIdList(byPhase.post_call, idMap) ?? byPhase.post_call,
	};

	return next;
}

/**
 * Strip org-scoped references that cannot be recreated in another organization.
 * Knowledge bases and org avatars must be re-linked manually after import.
 */
export function sanitizeAgentConfigForImport(
	config: AgentConfigDocument,
): AgentConfigDocument {
	return {
		...config,
		knowledge_base_ids: [],
		avatar: config.avatar
			? {
					...config.avatar,
					org_avatar_id: null,
				}
			: null,
	};
}

export function buildAgentExportPayload(input: {
	name: string;
	description?: string | null;
	config: unknown;
	tools?: Array<{
		id: string;
		name: string;
		description: string;
		tool_type: "http" | "python";
		config: Record<string, unknown>;
		parameters_schema: Record<string, unknown>;
	}>;
}): AgentExportPayload {
	return {
		version: AGENT_EXPORT_VERSION,
		kind: AGENT_EXPORT_KIND,
		exportedAt: new Date().toISOString(),
		name: input.name,
		description: input.description ?? null,
		config: normalizeAgentConfig(
			isRecord(input.config) ? input.config : undefined,
		),
		tools: (input.tools ?? []).map((tool) => ({
			id: tool.id,
			name: tool.name,
			description: tool.description,
			tool_type: tool.tool_type,
			config: tool.config ?? {},
			parameters_schema: tool.parameters_schema ?? {},
		})),
	};
}

export function parseAgentExportPayload(raw: unknown): AgentExportPayload {
	if (!isRecord(raw)) {
		throw new Error("Invalid agent file: expected a JSON object");
	}

	if (raw.kind !== AGENT_EXPORT_KIND) {
		throw new Error('Invalid agent file: missing kind "optimind-agent"');
	}

	if (raw.version !== AGENT_EXPORT_VERSION) {
		throw new Error(
			`Unsupported agent file version: ${String(raw.version)}`,
		);
	}

	const name = typeof raw.name === "string" ? raw.name.trim() : "";
	if (!name) {
		throw new Error("Invalid agent file: name is required");
	}

	const description =
		typeof raw.description === "string"
			? raw.description
			: raw.description == null
				? null
				: String(raw.description);

	const tools: AgentExportTool[] = [];
	if (Array.isArray(raw.tools)) {
		for (const item of raw.tools) {
			if (!isRecord(item)) {
				continue;
			}
			if (
				typeof item.id !== "string" ||
				typeof item.name !== "string" ||
				(item.tool_type !== "http" && item.tool_type !== "python")
			) {
				continue;
			}
			tools.push({
				id: item.id,
				name: item.name,
				description:
					typeof item.description === "string"
						? item.description
						: "",
				tool_type: item.tool_type,
				config: isRecord(item.config) ? item.config : {},
				parameters_schema: isRecord(item.parameters_schema)
					? item.parameters_schema
					: {},
			});
		}
	}

	return {
		version: AGENT_EXPORT_VERSION,
		kind: AGENT_EXPORT_KIND,
		exportedAt:
			typeof raw.exportedAt === "string"
				? raw.exportedAt
				: new Date().toISOString(),
		name,
		description,
		config: normalizeAgentConfig(
			isRecord(raw.config) ? raw.config : undefined,
		),
		tools,
	};
}

export async function readAgentExportFile(
	file: File,
): Promise<AgentExportPayload> {
	const text = await file.text();
	let parsed: unknown;
	try {
		parsed = JSON.parse(text) as unknown;
	} catch {
		throw new Error("Invalid agent file: could not parse envelope");
	}

	if (isRecord(parsed) && parsed.kind === AGENT_EXPORT_KIND) {
		throw new Error(
			"This looks like an unencrypted agent JSON. Download a new encrypted .optimind-agent file.",
		);
	}

	const encrypted = parseEncryptedExportFile(parsed);
	return decryptAgentExportFile(encrypted);
}

export async function downloadAgentExportFile(
	filename: string,
	payload: AgentExportPayload,
) {
	const encrypted = await encryptAgentExportPayload(payload);
	const blob = new Blob([JSON.stringify(encrypted)], {
		type: "application/octet-stream",
	});
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = filename;
	anchor.click();
	URL.revokeObjectURL(url);
}

export function agentExportFilename(name: string) {
	const slug = name
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 60);
	return `${slug || "agent"}.optimind-agent`;
}
