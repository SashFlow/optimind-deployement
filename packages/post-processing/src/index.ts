import { db, getAgentById, getAgentSessionById } from "@repo/database";
import { logger } from "@repo/logs";
import {
	BLOCKS_PROMPT_GUIDE,
	BLOCKS_RESPONSE_SCHEMA,
	extractVariableNames,
	isSectionedPostProcessingResult,
	normalizeBlocks,
	replaceVariableTokens,
	resolvePostProcessingConfig,
	sectionsWithManagedProviders,
	type PostProcessingConfig,
} from "@repo/utils";
import { runBackgroundAssistance } from "./background-assistance";
import { runSessionAudit } from "./session-audit";
import { uploadEndUserBytes } from "./end-user-upload";
import { runFaceMatching } from "./face-matching";
import { generateJsonFromMedia, hasGeminiApiKey } from "./gemini";
import { computeMultipleUsersFlag } from "./multiple-users-flag";
import { buildPostProcessingPdf, type ReportImage } from "./report-pdf";
import type {
	MediaPart,
	PostProcessingResult,
	PostProcessingSection,
	PostProcessingSectionResult,
} from "./types";
import { computeUserResponseTime } from "./user-response-time";
import {
	buildEgressEntries,
	buildTranscriptSegments,
	createVariableResolver,
	type ResolvedVariable,
	type VariableResolver,
} from "./variables";

function analysisRan(
	status: PostProcessingSectionResult["status"] | undefined,
) {
	return status === "completed" || status === "failed";
}

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function postProcessingFromConfigSnapshot(
	configSnapshot: unknown,
): PostProcessingConfig {
	return resolvePostProcessingConfig(
		asRecord(asRecord(configSnapshot).session_modalities).post_processing,
	);
}

/**
 * Forced regenerates should follow the agent's current draft (what the
 * configure UI edits), falling back to published, then the session snapshot.
 */
async function resolvePostProcessingConfigForRun(
	session: {
		agentId: string;
		configSnapshot: unknown;
	},
	opts?: { force?: boolean },
): Promise<PostProcessingConfig> {
	const snapshotConfig = postProcessingFromConfigSnapshot(
		session.configSnapshot,
	);
	if (!opts?.force) {
		return snapshotConfig;
	}

	try {
		const agent = await getAgentById(session.agentId);
		const liveConfig =
			agent?.draftVersion?.config ?? agent?.publishedVersion?.config;
		if (liveConfig) {
			return resolvePostProcessingConfig(
				asRecord(asRecord(liveConfig).session_modalities)
					.post_processing,
			);
		}
	} catch (error) {
		logger.warn(
			"Failed to load live agent post-processing config; using session snapshot",
			{ agentId: session.agentId, error },
		);
	}

	return snapshotConfig;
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

/** Track roles covered by the best-effort {{recording}} when separate files are absent. */
const RECORDING_COVERED_TRACKS = new Set([
	"user_video",
	"user_audio",
	"agent_audio",
]);

function buildSectionPrompt(
	section: PostProcessingSection,
	resolved: Map<string, ResolvedVariable>,
) {
	const media: MediaPart[] = [];
	const attached: string[] = [];
	const embeddable: string[] = [];
	const recordingAvailable = resolved.get("recording")?.available === true;

	const instructions = replaceVariableTokens(section.instructions, (name) => {
		const variable = resolved.get(name);
		if (!variable) {
			// Not an output variable: leave the token untouched.
			return null;
		}
		if (!variable.available) {
			// Avoid "user video/audio not available" noise when the merged
			// session recording is already attached and covers those tracks.
			if (recordingAvailable && RECORDING_COVERED_TRACKS.has(name)) {
				return `[included in session recording]`;
			}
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
	const session = await getAgentSessionById(sessionId);
	if (!session) {
		return;
	}

	const metadata = asRecord(session.metadata);
	const existing = readExistingResult(metadata);
	if (existing?.status === "running") {
		return;
	}

	const config = await resolvePostProcessingConfigForRun(session, opts);
	if (!config.enabled) {
		return;
	}

	const sections = sectionsWithManagedProviders(config).filter(
		(section) => section.enabled && section.instructions.trim(),
	);
	const hasSections = sections.length > 0;
	const hasFaceMatching = config.face_matching;
	const hasUserResponseTime = config.user_response_time;
	const hasMultipleUsersFlag = config.multiple_users_flag;
	const hasBackgroundAssistance = config.background_assistance_flag;
	const hasAudit = config.audit.enabled;
	const hasDedicatedAnalysis =
		hasFaceMatching ||
		hasUserResponseTime ||
		hasMultipleUsersFlag ||
		hasBackgroundAssistance ||
		hasAudit;

	if (!hasSections && !hasDedicatedAnalysis) {
		await persistResult(sessionId, metadata, {
			version: 2,
			model: config.model,
			startedAt: new Date().toISOString(),
			status: "skipped",
			completedAt: new Date().toISOString(),
			error: "No post-processing sections are configured for this agent.",
			sections: [],
		});
		return;
	}

	const canRunSections = hasSections && hasGeminiApiKey();
	if (hasSections && !canRunSections) {
		logger.warn(
			"Post-processing sections skipped: GOOGLE_GENERATIVE_AI_API_KEY missing",
			{ sessionId },
		);
		if (!hasDedicatedAnalysis) {
			return;
		}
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
		let faceNeedsRetry = false;
		if (
			hasFaceMatching &&
			isSectionedPostProcessingResult(existing) &&
			existing.faceMatching?.status === "skipped"
		) {
			const idReady = Boolean(
				(await resolver.resolve("id_card_image"))?.available ||
					(await resolver.resolve("id_card_full_image"))?.available,
			);
			const faceReady = Boolean(
				(await resolver.resolve("face_image"))?.available,
			);
			faceNeedsRetry = idReady && faceReady;
		}
		let backgroundNeedsRetry = false;
		if (
			hasBackgroundAssistance &&
			isSectionedPostProcessingResult(existing) &&
			existing.backgroundAssistance?.status === "skipped"
		) {
			backgroundNeedsRetry = Boolean(
				(await resolver.resolve("recording"))?.available ||
					(await resolver.resolve("user_video"))?.available,
			);
		}
		let responseTimeNeedsRetry = false;
		if (
			hasUserResponseTime &&
			isSectionedPostProcessingResult(existing) &&
			existing.userResponseTime?.status === "skipped"
		) {
			const segments = session.transcript?.segments ?? [];
			responseTimeNeedsRetry = segments.some(
				(segment) =>
					typeof segment.startMs === "number" &&
					Number.isFinite(segment.startMs),
			);
		}
		let auditNeedsRetry = false;
		if (
			hasAudit &&
			isSectionedPostProcessingResult(existing) &&
			existing.sessionAudit?.status === "skipped"
		) {
			const chat = session.reportChatHistory;
			const chatReady = Array.isArray(chat)
				? chat.length > 0
				: Boolean(
						chat &&
							typeof chat === "object" &&
							Array.isArray(
								(chat as { items?: unknown }).items,
							) &&
							((chat as { items: unknown[] }).items.length ?? 0) >
								0,
					);
			auditNeedsRetry =
				chatReady &&
				Boolean(
					(await resolver.resolve("recording"))?.available ||
						(await resolver.resolve("user_audio"))?.available ||
						(await resolver.resolve("user_video"))?.available,
				);
		}
		if (
			!nowAvailable &&
			!faceNeedsRetry &&
			!backgroundNeedsRetry &&
			!responseTimeNeedsRetry &&
			!auditNeedsRetry
		) {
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

	// Keep the previous sections visible while the new run is in progress.
	const result: PostProcessingResult = {
		...base,
		status: "running",
		sections: isSectionedPostProcessingResult(existing)
			? existing.sections
			: [],
		faceMatching: isSectionedPostProcessingResult(existing)
			? existing.faceMatching
			: undefined,
		userResponseTime: isSectionedPostProcessingResult(existing)
			? existing.userResponseTime
			: undefined,
		multipleUsersFlag: isSectionedPostProcessingResult(existing)
			? existing.multipleUsersFlag
			: undefined,
		backgroundAssistance: isSectionedPostProcessingResult(existing)
			? existing.backgroundAssistance
			: undefined,
		sessionAudit: isSectionedPostProcessingResult(existing)
			? existing.sessionAudit
			: undefined,
	};
	await persistResult(sessionId, metadata, result);

	try {
		const sectionResults: PostProcessingSectionResult[] = [];
		const reportImages = new Map<string, ReportImage>();

		if (canRunSections) {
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
		} else if (hasSections) {
			for (const section of sections) {
				sectionResults.push({
					id: section.id,
					title: section.title || "Untitled section",
					status: "failed",
					error: "GOOGLE_GENERATIVE_AI_API_KEY is not configured.",
					blocks: [],
					missingVariables: [],
				});
			}
		}

		const latest = (await getAgentSessionById(sessionId)) ?? session;
		resolver.refresh(latest);

		if (hasFaceMatching) {
			result.faceMatching = await runFaceMatching(latest);
			// Ensure ID / face images are available for the PDF even if no
			// AI section referenced them.
			for (const name of [
				"id_card_image",
				"id_card_full_image",
				"face_image",
			] as const) {
				if (reportImages.has(name)) {
					continue;
				}
				const variable = await resolver.resolve(name);
				if (variable?.kind === "image" && variable.media) {
					reportImages.set(name, {
						label: variable.label,
						bytes: variable.media.bytes,
						mimeType: variable.media.mimeType,
					});
				}
			}
		} else {
			result.faceMatching = undefined;
		}

		if (hasUserResponseTime) {
			result.userResponseTime = computeUserResponseTime(
				latest.transcript?.segments,
			);
		} else {
			result.userResponseTime = undefined;
		}

		if (hasMultipleUsersFlag) {
			result.multipleUsersFlag = computeMultipleUsersFlag(latest);
		} else {
			result.multipleUsersFlag = undefined;
		}

		if (hasBackgroundAssistance) {
			result.backgroundAssistance = await runBackgroundAssistance({
				sessionId,
				model: config.model,
				resolver,
			});
		} else {
			result.backgroundAssistance = undefined;
		}

		if (hasAudit) {
			result.sessionAudit = await runSessionAudit({
				session: latest,
				mode: config.audit.mode,
				force: opts?.force,
			});
		} else {
			result.sessionAudit = undefined;
		}

		result.sections = sectionResults;
		result.completedAt = new Date().toISOString();

		const ranSections = sectionResults.filter(
			(section) => section.status !== "skipped",
		);
		const dedicatedStatuses = [
			result.faceMatching?.status,
			result.userResponseTime?.status,
			result.multipleUsersFlag?.status,
			result.backgroundAssistance?.status,
			result.sessionAudit?.status,
		];
		const dedicatedRan = dedicatedStatuses.some(analysisRan);
		const dedicatedFailed =
			dedicatedRan &&
			dedicatedStatuses
				.filter((status) => status != null)
				.every(
					(status) => status === "failed" || status === "skipped",
				) &&
			dedicatedStatuses.some((status) => status === "failed");
		const anyDedicatedCompleted = dedicatedStatuses.some(
			(status) => status === "completed",
		);

		if (ranSections.length === 0 && !dedicatedRan) {
			result.status = "skipped";
			result.error =
				result.faceMatching?.error ??
				result.userResponseTime?.error ??
				result.multipleUsersFlag?.error ??
				result.backgroundAssistance?.error ??
				result.sessionAudit?.error ??
				"None of the outputs referenced by the sections were available for this session.";
		} else if (
			ranSections.length > 0 &&
			ranSections.every((section) => section.status === "failed") &&
			!anyDedicatedCompleted &&
			(dedicatedFailed || !dedicatedRan)
		) {
			result.status = "failed";
			result.error =
				ranSections[0]?.error ??
				result.faceMatching?.error ??
				result.backgroundAssistance?.error ??
				result.sessionAudit?.error ??
				"All sections failed.";
		} else if (
			ranSections.length === 0 &&
			dedicatedFailed &&
			!anyDedicatedCompleted &&
			!hasSections
		) {
			result.status = "failed";
			result.error =
				result.faceMatching?.error ??
				result.backgroundAssistance?.error ??
				result.sessionAudit?.error ??
				"Dedicated post-processing analysis failed.";
		} else {
			result.status = "completed";
		}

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
				proctoringEvents: latest.events ?? [],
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
