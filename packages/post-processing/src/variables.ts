import type { getAgentSessionById } from "@repo/database";
import { logger } from "@repo/logs";
import {
	getOutputVariable,
	isMediaOutputKind,
	type OutputKind,
} from "@repo/utils";
import { classifySessionFiles } from "./classify-files";
import {
	downloadEndUserFile,
	downloadSessionMediaTracks,
	downloadSessionRecording,
	type SessionMediaTracks,
} from "./download";
import type {
	ReportEgressEntry,
	ReportTranscriptSegment,
	UserResponseEntry,
} from "./report-pdf";
import type { MediaPart, PostProcessingSectionResult } from "./types";

export type PostProcessingSession = NonNullable<
	Awaited<ReturnType<typeof getAgentSessionById>>
>;

export type ResolvedVariable = {
	name: string;
	label: string;
	kind: OutputKind;
	available: boolean;
	/** Inlined into the prompt for text / json variables. */
	text?: string;
	/** Attached to the request for image / video / audio variables. */
	media?: MediaPart;
	/** Session file id, for image variables backed by an uploaded file. */
	fileId?: string;
};

const MAX_TEXT_CHARS = 30_000;
const MAX_PREVIOUS_SECTIONS_CHARS = 12_000;

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function asString(value: unknown, fallback = ""): string {
	return typeof value === "string" ? value : fallback;
}

function truncateText(value: string, maxChars: number) {
	return value.length <= maxChars
		? value
		: `${value.slice(0, maxChars)}… (truncated)`;
}

/** JSON for a list, dropping trailing items until it fits the budget. */
function jsonListWithinBudget(items: unknown[], maxChars: number): string {
	let count = items.length;
	let json = JSON.stringify(items);
	while (json.length > maxChars && count > 1) {
		count = Math.max(1, Math.floor(count * 0.8));
		json = JSON.stringify(items.slice(0, count));
	}
	return count < items.length
		? `${json}\n(showing the first ${count} of ${items.length})`
		: json;
}

function formatClock(ms: number | null | undefined) {
	if (ms == null || !Number.isFinite(ms) || ms < 0) {
		return null;
	}
	const totalSec = Math.floor(ms / 1000);
	return `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}`;
}

const PROCTORING_EVENT_PREFIX = "proctoring.";
const PROCTORING_EVENT_TYPES = new Set([
	"multiple_people",
	"additional_device",
	"no_face",
	"gaze_away",
	"lip_sync_mismatch",
	"customer_away",
	"customer_back",
]);

function isProctoringEventType(eventType: string): boolean {
	if (eventType.startsWith(PROCTORING_EVENT_PREFIX)) {
		return true;
	}
	return PROCTORING_EVENT_TYPES.has(eventType);
}

function proctoringTypeFromEventType(eventType: string): string {
	return eventType.startsWith(PROCTORING_EVENT_PREFIX)
		? eventType.slice(PROCTORING_EVENT_PREFIX.length)
		: eventType;
}

function buildProctoringEventRows(
	session: PostProcessingSession,
	options?: { interventionsOnly?: boolean },
): unknown[] {
	const rows: unknown[] = [];
	for (const event of session.events ?? []) {
		const eventType = asString(event.eventType);
		if (!isProctoringEventType(eventType)) {
			continue;
		}
		const payload = asRecord(event.payload);
		const action = asString(payload.action, "silent");
		if (
			options?.interventionsOnly &&
			action !== "say" &&
			action !== "generate_reply"
		) {
			continue;
		}
		rows.push({
			type: proctoringTypeFromEventType(eventType),
			action,
			state: asString(payload.state) || null,
			occurredAt: event.occurredAt ?? null,
			details:
				payload.details &&
				typeof payload.details === "object" &&
				!Array.isArray(payload.details)
					? payload.details
					: {},
		});
	}
	return rows;
}

/* -------------------------------------------------------------------------- */
/*  Session → report data                                                     */
/* -------------------------------------------------------------------------- */

export function buildTranscriptSegments(session: {
	transcript?: {
		segments?: Array<{
			role?: string;
			text?: string;
			startMs?: number | null;
			endMs?: number | null;
			sequence?: number;
		}>;
	} | null;
}): ReportTranscriptSegment[] {
	return [...(session.transcript?.segments ?? [])]
		.map((segment) => ({
			role: asString(segment.role, "unknown"),
			text: asString(segment.text).trim(),
			startMs:
				typeof segment.startMs === "number" ? segment.startMs : null,
			endMs: typeof segment.endMs === "number" ? segment.endMs : null,
			sequence:
				typeof segment.sequence === "number"
					? segment.sequence
					: undefined,
		}))
		.filter((segment) => Boolean(segment.text))
		.sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0));
}

function filenameFromPath(path: string | null | undefined) {
	if (!path) {
		return null;
	}
	const cleaned = path.split("?")[0]?.split("#")[0] ?? path;
	const parts = cleaned.split(/[\\/]/);
	return parts[parts.length - 1] || path;
}

export function buildEgressEntries(
	jobs: Array<{
		id?: string;
		type?: string | null;
		status?: string | null;
		fileUrl?: string | null;
		outputUrls?: string[] | null;
		durationMs?: number | null;
		sizeBytes?: number | null;
		destination?: unknown;
		metadata?: unknown;
	}>,
): ReportEgressEntry[] {
	return jobs.map((job) => {
		const destination = asRecord(job.destination);
		const metadata = asRecord(job.metadata);
		const filepath =
			asString(destination.filepath) ||
			asString(job.fileUrl) ||
			(Array.isArray(job.outputUrls) ? asString(job.outputUrls[0]) : "");
		const role = asString(metadata.role) || null;
		const httpUrl = [job.fileUrl, ...(job.outputUrls ?? [])].find(
			(url) => typeof url === "string" && /^https?:\/\//i.test(url),
		);
		return {
			id: job.id,
			type: job.type ?? null,
			status: job.status ?? null,
			role,
			filename: filenameFromPath(filepath),
			durationMs:
				typeof job.durationMs === "number" ? job.durationMs : null,
			sizeBytes: typeof job.sizeBytes === "number" ? job.sizeBytes : null,
			filepath: filepath || null,
			url: typeof httpUrl === "string" ? httpUrl : null,
		};
	});
}

function buildUserResponsesFromSession(session: {
	metadata?: unknown;
	configSnapshot?: unknown;
	transcript?: {
		segments?: Array<{ role: string; text: string; sequence?: number }>;
	} | null;
}): UserResponseEntry[] {
	const collected = asRecord(asRecord(session.metadata).collectedData);
	const fieldsRaw = asRecord(session.configSnapshot).data_collection_fields;
	const fields = Array.isArray(fieldsRaw) ? fieldsRaw : [];

	const fromFields: UserResponseEntry[] = [];
	const seenKeys = new Set<string>();

	for (const field of fields) {
		const record = asRecord(field);
		const key = asString(record.key) || asString(record.name);
		if (!key) {
			continue;
		}
		seenKeys.add(key);
		const label = asString(record.label) || key;
		const description = asString(record.description);
		fromFields.push({
			key,
			label,
			question: description || label,
			answer: key in collected ? collected[key] : null,
		});
	}

	for (const [key, value] of Object.entries(collected)) {
		if (seenKeys.has(key)) {
			continue;
		}
		fromFields.push({ key, label: key, question: key, answer: value });
	}

	if (fromFields.length > 0) {
		return fromFields;
	}

	// Fallback: pair each assistant turn with the next user reply.
	const segments = [...(session.transcript?.segments ?? [])].sort(
		(a, b) => (a.sequence ?? 0) - (b.sequence ?? 0),
	);
	const pairs: UserResponseEntry[] = [];
	let pendingQuestion: string | null = null;
	for (const segment of segments) {
		const text = segment.text?.trim();
		if (!text) {
			continue;
		}
		if (segment.role === "ASSISTANT") {
			pendingQuestion = text;
			continue;
		}
		if (segment.role === "USER" && pendingQuestion) {
			pairs.push({ question: pendingQuestion, answer: text });
			pendingQuestion = null;
		}
	}
	return pairs;
}

function parseUploadedUserResponses(bytes: Buffer): UserResponseEntry[] {
	try {
		const parsed: unknown = JSON.parse(bytes.toString("utf8"));
		const list = Array.isArray(parsed)
			? parsed
			: Array.isArray(asRecord(parsed).responses)
				? (asRecord(parsed).responses as unknown[])
				: [];

		const entries: UserResponseEntry[] = [];
		for (const item of list) {
			const record = asRecord(item);
			const question =
				asString(record.question) ||
				asString(record.label) ||
				asString(record.key);
			if (!question && record.answer == null) {
				continue;
			}
			entries.push({
				question: question || "Question",
				answer: record.answer ?? null,
				key: asString(record.key) || undefined,
				label: asString(record.label) || undefined,
			});
		}
		return entries;
	} catch {
		return [];
	}
}

/**
 * Question / answer pairs for the session: the worker-uploaded
 * User_response.json when present, otherwise collected data, otherwise
 * transcript turn pairs.
 */
export async function loadUserResponses(
	session: PostProcessingSession,
): Promise<UserResponseEntry[]> {
	const uploaded = (session.files ?? []).find(
		(file) =>
			(file.name.trim().toLowerCase().split(/[\\/]/).pop() ?? "") ===
			"user_response.json",
	);
	if (uploaded) {
		try {
			const entries = parseUploadedUserResponses(
				await downloadEndUserFile(uploaded.url),
			);
			if (entries.length > 0) {
				return entries;
			}
		} catch (error) {
			logger.warn("Failed to load uploaded User_response.json", {
				sessionId: session.id,
				error,
			});
		}
	}
	return buildUserResponsesFromSession(session);
}

/* -------------------------------------------------------------------------- */
/*  Variable resolution                                                       */
/* -------------------------------------------------------------------------- */

function stripImageBlocks(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value
			.filter((item) => asRecord(item).type !== "image")
			.map(stripImageBlocks);
	}
	if (value && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value).map(([key, item]) => [
				key,
				stripImageBlocks(item),
			]),
		);
	}
	return value;
}

function previousSectionsText(
	previous: PostProcessingSectionResult[],
): string | null {
	const completed = previous.filter(
		(section) =>
			section.status === "completed" && section.blocks.length > 0,
	);
	if (completed.length === 0) {
		return null;
	}
	return truncateText(
		JSON.stringify(
			completed.map((section) => ({
				section: section.title,
				blocks: stripImageBlocks(section.blocks),
			})),
		),
		MAX_PREVIOUS_SECTIONS_CHARS,
	);
}

/**
 * Resolves `{{variable}}` names to session data. Media is downloaded lazily
 * and at most once per run; unavailable results are not cached so a later
 * `refresh()` can pick up late uploads.
 */
export function createVariableResolver(initial: PostProcessingSession) {
	let session = initial;
	const mediaCache = new Map<string, ResolvedVariable>();
	let tracks: SessionMediaTracks | null = null;
	let userResponses: UserResponseEntry[] | null = null;

	async function getTracks() {
		const loaded =
			tracks ??
			(await downloadSessionMediaTracks(session.egressJobs ?? []));
		if (loaded.userVideo || loaded.userAudio || loaded.agentAudio) {
			tracks = loaded;
		}
		return loaded;
	}

	async function getUserResponses() {
		userResponses ??= await loadUserResponses(session);
		return userResponses;
	}

	async function resolveMedia(
		name: string,
	): Promise<{ media: MediaPart | null; fileId?: string }> {
		const files = classifySessionFiles(session.files ?? []);
		const capture = {
			face_image: files.face,
			id_card_image: files.idCard,
			id_card_full_image: files.idCardFull,
			body_image: files.body,
			clock_drawing_image: files.clockDrawing,
		}[name];
		if (capture !== undefined) {
			if (!capture) {
				return { media: null };
			}
			const bytes = await downloadEndUserFile(capture.url);
			return {
				media: {
					mimeType:
						capture.type ||
						(name === "clock_drawing_image"
							? "image/png"
							: "image/jpeg"),
					bytes,
				},
				fileId: capture.id,
			};
		}
		switch (name) {
			case "recording":
				return {
					media: await downloadSessionRecording(
						session.egressJobs ?? [],
					),
				};
			case "user_video":
				return { media: (await getTracks()).userVideo };
			case "user_audio":
				return { media: (await getTracks()).userAudio };
			case "agent_audio":
				return { media: (await getTracks()).agentAudio };
			default:
				return { media: null };
		}
	}

	async function resolveText(
		name: string,
		previous: PostProcessingSectionResult[],
	): Promise<string | null> {
		const metadata = asRecord(session.metadata);
		switch (name) {
			case "transcript": {
				const segments = buildTranscriptSegments(session);
				if (segments.length === 0) {
					return null;
				}
				return truncateText(
					segments
						.map((segment) => {
							const clock = formatClock(segment.startMs);
							const role = segment.role.toUpperCase();
							return `${clock ? `[${clock}] ` : ""}${role}: ${segment.text}`;
						})
						.join("\n"),
					MAX_TEXT_CHARS,
				);
			}
			case "transcript_segments": {
				const segments = buildTranscriptSegments(session);
				if (segments.length === 0) {
					return null;
				}
				return jsonListWithinBudget(
					segments.map((segment, index) => ({
						sequence: segment.sequence ?? index,
						role: segment.role,
						text: segment.text,
						startMs: segment.startMs ?? null,
					})),
					MAX_TEXT_CHARS,
				);
			}
			case "user_responses": {
				const entries = await getUserResponses();
				return entries.length > 0
					? jsonListWithinBudget(entries, MAX_TEXT_CHARS)
					: null;
			}
			case "collected_data": {
				const collected = asRecord(metadata.collectedData);
				return Object.keys(collected).length > 0
					? truncateText(JSON.stringify(collected), MAX_TEXT_CHARS)
					: null;
			}
			case "tool_calls": {
				const seen = new Set<string>();
				const calls: unknown[] = [];
				for (const call of session.toolCalls ?? []) {
					const entry = {
						tool: call.toolName,
						arguments: call.arguments,
						result: call.result,
						status: call.status,
						...(call.error ? { error: call.error } : {}),
					};
					// The same call can be recorded live and again from the report.
					const key = JSON.stringify(entry);
					if (!seen.has(key)) {
						seen.add(key);
						calls.push(entry);
					}
				}
				return calls.length > 0
					? jsonListWithinBudget(calls, MAX_TEXT_CHARS)
					: null;
			}
			case "session_info":
				return JSON.stringify({
					sessionId: session.id,
					status: session.status,
					endReason: session.endReason ?? null,
					channel: session.channel,
					direction: session.direction ?? null,
					startedAt: session.startedAt ?? null,
					endedAt: session.endedAt ?? null,
					durationSeconds:
						typeof session.durationMs === "number"
							? Math.round(session.durationMs / 1000)
							: null,
					agent: session.agent?.name ?? null,
					endUser: session.endUser?.name ?? null,
					...(session.errorMessage
						? { error: session.errorMessage }
						: {}),
				});
			case "user_memory": {
				const memory = session.endUser?.memory ?? [];
				return memory.length > 0 ? JSON.stringify(memory) : null;
			}
			case "proctoring_events": {
				const rows = buildProctoringEventRows(session);
				return rows.length > 0
					? jsonListWithinBudget(rows, MAX_TEXT_CHARS)
					: null;
			}
			case "proactive_interventions": {
				const rows = buildProctoringEventRows(session, {
					interventionsOnly: true,
				});
				return rows.length > 0
					? jsonListWithinBudget(rows, MAX_TEXT_CHARS)
					: null;
			}
			case "location": {
				const location = asRecord(metadata.location);
				return typeof location.latitude === "number" &&
					typeof location.longitude === "number"
					? JSON.stringify({
							latitude: location.latitude,
							longitude: location.longitude,
							accuracy:
								typeof location.accuracy === "number"
									? location.accuracy
									: null,
							capturedAt:
								typeof location.capturedAt === "string"
									? location.capturedAt
									: null,
						})
					: null;
			}
			case "id_card_ocr": {
				const ocr = asRecord(metadata.idCardOcr);
				return Object.keys(ocr).length > 0 ? JSON.stringify(ocr) : null;
			}
			case "aadhaar_ekyc": {
				const okyc = asRecord(metadata.aadhaarOkyc);
				if (Object.keys(okyc).length === 0) {
					return null;
				}
				return JSON.stringify({
					verified: okyc.verifiedAt != null,
					aadhaarLast4: okyc.aadhaarLast4 ?? null,
					ekyc: okyc.ekyc ?? null,
				});
			}
			case "memory_test": {
				const uploaded = classifySessionFiles(
					session.files ?? [],
				).memoryTest;
				if (!uploaded) {
					return null;
				}
				try {
					const bytes = await downloadEndUserFile(uploaded.url);
					const text = new TextDecoder().decode(bytes).trim();
					return text ? truncateText(text, MAX_TEXT_CHARS) : null;
				} catch (error) {
					logger.warn("Failed to load uploaded memory-test.json", {
						error,
					});
					return null;
				}
			}
			case "previous_sections":
				return previousSectionsText(previous);
			default:
				return null;
		}
	}

	return {
		/** Swap in a freshly loaded session so late transcript / uploads are seen. */
		refresh(latest: PostProcessingSession | null) {
			if (latest) {
				session = latest;
				userResponses = null;
			}
		},
		get session() {
			return session;
		},
		getUserResponses,
		/** Returns null for names that are not registered output variables. */
		async resolve(
			name: string,
			previous: PostProcessingSectionResult[] = [],
		): Promise<ResolvedVariable | null> {
			const definition = getOutputVariable(name);
			if (!definition) {
				return null;
			}
			const base = {
				name,
				label: definition.label,
				kind: definition.kind,
			};
			if (!isMediaOutputKind(definition.kind)) {
				const text = await resolveText(name, previous);
				return text
					? { ...base, available: true, text }
					: { ...base, available: false };
			}
			const cached = mediaCache.get(name);
			if (cached) {
				return cached;
			}
			try {
				const { media, fileId } = await resolveMedia(name);
				if (media?.bytes.byteLength) {
					const resolved = {
						...base,
						available: true,
						media,
						fileId,
					};
					mediaCache.set(name, resolved);
					return resolved;
				}
			} catch (error) {
				logger.warn("Failed to load post-processing media variable", {
					sessionId: session.id,
					variable: name,
					error,
				});
			}
			return { ...base, available: false };
		},
	};
}

export type VariableResolver = ReturnType<typeof createVariableResolver>;
