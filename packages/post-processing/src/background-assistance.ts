import { logger } from "@repo/logs";
import type { PostProcessingBackgroundAssistanceResult } from "@repo/utils";
import { generateJsonFromMedia, hasGeminiApiKey } from "./gemini";
import type { MediaPart } from "./types";
import type { ResolvedVariable, VariableResolver } from "./variables";

const RESPONSE_SCHEMA = {
	type: "object",
	properties: {
		detected: { type: "boolean" },
		confidence: { type: "number" },
		summary: { type: "string" },
		evidence: {
			type: "array",
			items: {
				type: "object",
				properties: {
					startMs: { type: ["number", "null"] },
					detail: { type: "string" },
				},
				required: ["detail"],
			},
		},
	},
	required: ["detected", "confidence", "summary", "evidence"],
} as const;

const PROMPT = `You are reviewing session media for background / unauthorized assistance during an insurance video verification.

Focus ONLY on signs that someone else is helping the candidate answer or speak:
- Off-camera coaching or whispering answers
- A second person prompting responses
- Lip-sync / proxy speaker cues (mouth motion does not match speech)
- Someone feeding answers from notes or a device while the candidate repeats them

Do NOT flag ordinary multi-person camera crowding alone, generic video quality issues, or devices that are not used for coaching. Those belong elsewhere.

Return JSON:
{
  "detected": boolean,
  "confidence": number (0-1),
  "summary": string (one short underwriter-facing sentence),
  "evidence": [{ "startMs": number|null, "detail": string }]
}

Omit evidence entries when none. Prefer detected=false when evidence is weak.`;

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function clampConfidence(value: unknown): number | null {
	if (typeof value !== "number" || !Number.isFinite(value)) {
		return null;
	}
	if (value < 0) {
		return 0;
	}
	if (value > 1) {
		return value > 100 ? Math.min(1, value / 100) : 1;
	}
	return value;
}

function parseEvidence(
	raw: unknown,
): PostProcessingBackgroundAssistanceResult["evidence"] {
	if (!Array.isArray(raw)) {
		return [];
	}
	const evidence: NonNullable<
		PostProcessingBackgroundAssistanceResult["evidence"]
	> = [];
	for (const item of raw) {
		const record = asRecord(item);
		const detail =
			typeof record.detail === "string" ? record.detail.trim() : "";
		if (!detail) {
			continue;
		}
		evidence.push({
			detail,
			startMs:
				typeof record.startMs === "number" &&
				Number.isFinite(record.startMs)
					? record.startMs
					: null,
		});
	}
	return evidence;
}

async function resolveMedia(
	resolver: VariableResolver,
	names: string[],
): Promise<{ media: MediaPart[]; missing: string[] }> {
	const media: MediaPart[] = [];
	const missing: string[] = [];
	for (const name of names) {
		const variable: ResolvedVariable | null = await resolver.resolve(name);
		if (variable?.available && variable.media) {
			media.push(variable.media);
		} else {
			missing.push(name);
		}
	}
	return { media, missing };
}

/**
 * Gemini video analysis for background / proxy assistance.
 */
export async function runBackgroundAssistance(args: {
	sessionId: string;
	model: string;
	resolver: VariableResolver;
}): Promise<PostProcessingBackgroundAssistanceResult> {
	if (!hasGeminiApiKey()) {
		return {
			status: "failed",
			error: "GOOGLE_GENERATIVE_AI_API_KEY is not configured.",
		};
	}

	// Prefer full session recording; fall back to user video + user audio.
	let media: MediaPart[] = [];
	const recording = await args.resolver.resolve("recording");
	if (recording?.available && recording.media) {
		media = [recording.media];
		const userAudio = await args.resolver.resolve("user_audio");
		if (userAudio?.available && userAudio.media) {
			media.push(userAudio.media);
		}
	} else {
		const fallback = await resolveMedia(args.resolver, [
			"user_video",
			"user_audio",
		]);
		media = fallback.media;
		if (media.length === 0) {
			return {
				status: "skipped",
				error: "Not available for this session: recording.",
			};
		}
	}

	try {
		const raw = await generateJsonFromMedia({
			model: args.model,
			prompt: PROMPT,
			media,
			responseJsonSchema: RESPONSE_SCHEMA,
			temperature: 0.1,
		});
		const record = asRecord(raw);
		const detected = record.detected === true;
		const confidence = clampConfidence(record.confidence);
		const summary =
			typeof record.summary === "string" ? record.summary.trim() : "";
		return {
			status: "completed",
			detected,
			confidence,
			evidence: parseEvidence(record.evidence),
			summary:
				summary ||
				(detected
					? "Background assistance signals were detected in the session media."
					: "No material background assistance signals were detected."),
		};
	} catch (error) {
		logger.warn("Post-processing background assistance failed", {
			sessionId: args.sessionId,
			error,
		});
		return {
			status: "failed",
			error:
				error instanceof Error
					? error.message
					: "Background assistance analysis failed",
		};
	}
}
