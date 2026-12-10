import { db, getAgentSessionById } from "@repo/database";
import { logger } from "@repo/logs";
import {
	BLOCKS_PROMPT_GUIDE,
	BLOCKS_RESPONSE_SCHEMA,
	extractVariableNames,
	isSectionedPostProcessingResult,
	normalizeBlocks,
	replaceVariableTokens,
	resolvePostProcessingConfig,
} from "@repo/utils";
import { uploadEndUserBytes } from "../end-user-files";
import { generateJsonFromMedia, hasGeminiApiKey } from "./gemini";
import { buildPostProcessingPdf, type ReportImage } from "./report-pdf";
import type {
	MediaPart,
	PostProcessingResult,
	PostProcessingSection,
	PostProcessingSectionResult,
} from "./types";
import {
	buildEgressEntries,
	buildTranscriptSegments,
	createVariableResolver,
	type ResolvedVariable,
	type VariableResolver,
} from "./variables";

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

/** Stored result of any vintage; only `status` is common to all of them. */
type StoredResult = { status?: string; startedAt?: string };

function readExistingResult(
	metadata: Record<string, unknown>,
): StoredResult | null {
	const raw = metadata.postProcessing;
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
		return null;
	}
	return raw as StoredResult;
}

async function persistResult(
	sessionId: string,
	metadata: Record<string, unknown>,
	result: PostProcessingResult,
) {
	await db.agentSession.update({
		where: { id: sessionId },
		data: {
			metadata: {
				...metadata,
				// Round-trip through JSON so optional `undefined` fields are dropped.
				postProcessing: JSON.parse(JSON.stringify(result)),
			},
		},
	});
}

/** Variables a finished run could not find, across all of its sections. */
function missingVariablesOf(existing: StoredResult): string[] {
	if (!isSectionedPostProcessingResult(existing)) {
		return [];
	}
	return Array.from(
		new Set(
			existing.sections.flatMap((section) => section.missingVariables),
		),
	);
}

function buildSectionPrompt(
	section: PostProcessingSection,
	resolved: Map<string, ResolvedVariable>,
) {
	const media: MediaPart[] = [];
	const attached: string[] = [];
	const embeddable: string[] = [];

	const instructions = replaceVariableTokens(section.instructions, (name) => {
		const variable = resolved.get(name);
		if (!variable) {
			// Not an output variable: leave the token untouched.
			return null;
		}
		if (!variable.available) {
			return `[${name}: not available]`;
		}
		if (variable.media) {
			if (!attached.includes(name)) {
				attached.push(name);
				media.push(variable.media);
				if (variable.kind === "image") {
					embeddable.push(name);
				}
			}
			return `[attached ${variable.kind}: ${name}]`;
		}
		return variable.text ?? "";
	});

	const prompt = [
		`You are writing the "${section.title || "Untitled"}" section of a post-session analysis report.`,
		"",
		"Instructions:",
		instructions,
		"",
		attached.length > 0
			? `Attached media, in order: ${attached.join(", ")}.`
			: "No media is attached.",
		`Images you may embed: ${embeddable.length > 0 ? embeddable.join(", ") : "none"}.`,
		"",
		BLOCKS_PROMPT_GUIDE,
	].join("\n");

	return { prompt, media };
}

function looksLikeSchemaRejection(error: unknown) {
	const message = error instanceof Error ? error.message : String(error);
	return /schema|INVALID_ARGUMENT|\b400\b/i.test(message);
}

async function runSection(
	section: PostProcessingSection,
	model: string,
	resolver: VariableResolver,
	previous: PostProcessingSectionResult[],
	sessionId: string,
): Promise<{
	result: PostProcessingSectionResult;
	resolved: Map<string, ResolvedVariable>;
}> {
	const resolved = new Map<string, ResolvedVariable>();
	for (const name of extractVariableNames(section.instructions)) {
		const variable = await resolver.resolve(name, previous);
		if (variable) {
			resolved.set(name, variable);
		}
	}
	const missingVariables = [...resolved.values()]
		.filter((variable) => !variable.available)
		.map((variable) => variable.name);

	const base = {
		id: section.id,
		title: section.title || "Untitled section",
		blocks: [],
		missingVariables,
	};

	if (resolved.size > 0 && missingVariables.length === resolved.size) {
		return {
			resolved,
			result: {
				...base,
				status: "skipped",
				error: `Not available for this session: ${missingVariables.join(", ")}.`,
			},
		};
	}

	const { prompt, media } = buildSectionPrompt(section, resolved);
	const imageRefs = new Map(
		[...resolved.values()]
			.filter(
				(variable) => variable.kind === "image" && variable.available,
			)
			.map((variable) => [variable.name, variable.fileId] as const),
	);

	try {
		let raw: unknown;
		try {
			raw = await generateJsonFromMedia({
				model,
				prompt,
				media,
				responseJsonSchema: BLOCKS_RESPONSE_SCHEMA,
			});
		} catch (error) {
			if (!looksLikeSchemaRejection(error)) {
				throw error;
			}
			// The prompt already describes the format; retry without the schema.
			logger.warn(
				"Post-processing schema rejected; retrying without it",
				{
					sessionId,
					sectionId: section.id,
					error,
				},
			);
			raw = await generateJsonFromMedia({ model, prompt, media });
		}
		const blocks = normalizeBlocks(raw, { imageRefs });
		if (blocks.length === 0) {
			return {
				resolved,
				result: {
					...base,
					status: "failed",
					error: "The model returned no usable content for this section.",
				},
			};
		}
		return { resolved, result: { ...base, status: "completed", blocks } };
	} catch (error) {
		logger.warn("Post-processing section failed", {
			sessionId,
			sectionId: section.id,
			error,
		});
		return {
			resolved,
			result: {
				...base,
				status: "failed",
				error:
					error instanceof Error ? error.message : "Section failed",
			},
		};
	}
}

/**
 * Run post-processing for a completed session: one model call per configured
 * section, each returning UI blocks, then a PDF report.
 *
 * Idempotent: a finished run is only repeated when `force` is set, or when an
 * output it was missing (late transcript, recording that finished uploading)
 * has since become available.
 */
export async function runPostProcessing(
	sessionId: string,
	opts?: { force?: boolean },
) {
	if (!hasGeminiApiKey()) {
		logger.warn(
			"Skipping post-processing: GOOGLE_GENERATIVE_AI_API_KEY missing",
			{ sessionId },
		);
		return;
	}

	const session = await getAgentSessionById(sessionId);
	if (!session) {
		return;
	}

	const metadata = asRecord(session.metadata);
	const existing = readExistingResult(metadata);
	if (existing?.status === "running") {
		return;
	}

	const config = resolvePostProcessingConfig(
		asRecord(asRecord(session.configSnapshot).session_modalities)
			.post_processing,
	);
	if (!config.enabled) {
		return;
	}

	const resolver = createVariableResolver(session);

	const finished =
		existing?.status === "completed" || existing?.status === "skipped";
	if (!opts?.force && existing && finished) {
		const missing = missingVariablesOf(existing);
		let nowAvailable = false;
		for (const name of missing) {
			if ((await resolver.resolve(name))?.available) {
				nowAvailable = true;
				break;
			}
		}
		if (!nowAvailable) {
			return;
		}
	}

	const base = {
		version: 2 as const,
		model: config.model,
		startedAt: new Date().toISOString(),
	};

	if (!session.endUserId) {
		await persistResult(sessionId, metadata, {
			...base,
			status: "skipped",
			completedAt: new Date().toISOString(),
			error: "Session has no end user; cannot store report file.",
			sections: [],
		});
		return;
	}

	const sections = config.sections.filter(
		(section) => section.enabled && section.instructions.trim(),
	);
	if (sections.length === 0) {
		await persistResult(sessionId, metadata, {
			...base,
			status: "skipped",
			completedAt: new Date().toISOString(),
			error: "No post-processing sections are configured for this agent.",
			sections: [],
		});
		return;
	}

	// Keep the previous sections visible while the new run is in progress.
	const result: PostProcessingResult = {
		...base,
		status: "running",
		sections: isSectionedPostProcessingResult(existing)
			? existing.sections
			: [],
	};
	await persistResult(sessionId, metadata, result);

	try {
		const sectionResults: PostProcessingSectionResult[] = [];
		const reportImages = new Map<string, ReportImage>();

		for (const section of sections) {
			// Re-fetch so a late transcript, collected data or upload is included.
			resolver.refresh(await getAgentSessionById(sessionId));
			const { result: sectionResult, resolved } = await runSection(
				section,
				config.model,
				resolver,
				sectionResults,
				sessionId,
			);
			sectionResults.push(sectionResult);
			for (const variable of resolved.values()) {
				if (variable.kind === "image" && variable.media) {
					reportImages.set(variable.name, {
						label: variable.label,
						bytes: variable.media.bytes,
						mimeType: variable.media.mimeType,
					});
				}
			}
		}

		result.sections = sectionResults;
		result.completedAt = new Date().toISOString();

		const ran = sectionResults.filter(
			(section) => section.status !== "skipped",
		);
		if (ran.length === 0) {
			result.status = "skipped";
			result.error =
				"None of the outputs referenced by the sections were available for this session.";
		} else if (ran.every((section) => section.status === "failed")) {
			result.status = "failed";
			result.error = ran[0]?.error ?? "All sections failed.";
		} else {
			result.status = "completed";
		}

		const latest = (await getAgentSessionById(sessionId)) ?? session;
		resolver.refresh(latest);

		if (result.status === "completed") {
			const pdf = await buildPostProcessingPdf({
				sessionId: session.id,
				agentName: session.agent?.name,
				endUserName: session.endUser?.name,
				startedAt: session.startedAt,
				endedAt: latest.endedAt ?? session.endedAt,
				result,
				images: reportImages,
				appendices: config.appendices,
				userResponses: await resolver.getUserResponses(),
				transcriptSegments: buildTranscriptSegments(latest),
				egressEntries: buildEgressEntries(latest.egressJobs ?? []),
			});
			const reportFile = await uploadEndUserBytes({
				session: {
					id: session.id,
					organizationId: session.organizationId,
					endUserId: session.endUserId,
				},
				bytes: pdf,
				name: "post-processing-report.pdf",
				contentType: "application/pdf",
			});
			result.reportFileId = reportFile.id;
		}

		const afterReport = await getAgentSessionById(sessionId);
		await persistResult(
			sessionId,
			asRecord((afterReport ?? latest).metadata),
			result,
		);
	} catch (error) {
		const message =
			error instanceof Error ? error.message : "Post-processing failed";
		logger.error("Post-processing failed", { sessionId, error });
		const latest = await getAgentSessionById(sessionId);
		await persistResult(sessionId, asRecord(latest?.metadata), {
			...result,
			status: "failed",
			completedAt: new Date().toISOString(),
			error: message,
		});
	}
}

/** Fire from session-end hooks; never throws. */
export async function runPostProcessingSafe(
	sessionId: string,
	opts?: { force?: boolean },
) {
	try {
		await runPostProcessing(sessionId, opts);
	} catch (error) {
		logger.error("Failed to run post-processing", { sessionId, error });
	}
}

/**
 * Called when an egress recording finishes. Re-runs analysis only if a prior
 * run was missing an output that is now available (see runPostProcessing).
 */
export async function maybeRetryPostProcessingForVideo(sessionId: string) {
	try {
		const session = await getAgentSessionById(sessionId);
		const status = session
			? readExistingResult(asRecord(session.metadata))?.status
			: undefined;
		if (status !== "completed" && status !== "skipped") {
			return;
		}
		await runPostProcessing(sessionId);
	} catch (error) {
		logger.error("Failed to retry post-processing", { sessionId, error });
	}
}
