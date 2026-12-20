import { LEGACY_DEFAULT_PROMPTS } from "./legacy";
import {
	DEFAULT_POST_PROCESSING_PRESET_IDS,
	getPostProcessingPreset,
	POST_PROCESSING_PRESETS,
	type PostProcessingPreset,
	type PostProcessingPresetId,
} from "./presets";

export const DEFAULT_POST_PROCESSING_MODEL = "gemini-3.1-flash-lite";

export const MAX_POST_PROCESSING_SECTIONS = 20;

export type PostProcessingSection = {
	id: string;
	title: string;
	/** Free-text instructions; reference session outputs as `{{variable}}`. */
	instructions: string;
	enabled: boolean;
};

export type PostProcessingAppendices = {
	transcript: boolean;
	recordings: boolean;
	user_responses: boolean;
	/** Formatted proctoring warnings/events in the PDF appendix. */
	proctor_notes: boolean;
};

/** OptiLive providers for face liveness checks. */
export type LivenessProvider = "opti_live_v1" | "opti_live_v2";

/** OptiHealth / partner providers for vitals estimation. */
export type VitalsProvider =
	| "opti_health_v1"
	| "opti_health_v2"
	| "watch_your_health";

export type PostProcessingLivenessConfig = {
	enabled: boolean;
	/** Defaults to OptiLive V1 (prompt-based). */
	provider: LivenessProvider;
};

export type PostProcessingVitalsConfig = {
	enabled: boolean;
	/** Defaults to OptiHealth V1 (prompt-based). */
	provider: VitalsProvider;
};

/** Session audit mode chosen on the agent config screen. */
export type PostProcessingAuditMode = "audio" | "full";

export type PostProcessingAuditConfig = {
	enabled: boolean;
	/** Audio: transcript/diarization/attribution. Full: also headcount, lipsync, gaze. */
	mode: PostProcessingAuditMode;
};

export const DEFAULT_AUDIT_MODE: PostProcessingAuditMode = "audio";

export const LIVENESS_PROVIDERS: readonly {
	id: LivenessProvider;
	label: string;
	description: string;
	disabled?: boolean;
}[] = [
	{
		id: "opti_live_v1",
		label: "OptiLive V1",
		description: "Local (Cheap)",
	},
	{
		id: "opti_live_v2",
		label: "OptiLive V2",
		description: "Cloud (Expensive)",
	},
];

export const VITALS_PROVIDERS: readonly {
	id: VitalsProvider;
	label: string;
	description: string;
	disabled?: boolean;
}[] = [
	{
		id: "opti_health_v1",
		label: "OptiHealth V1",
		description: "Local (Cheap)",
	},
	{
		id: "opti_health_v2",
		label: "OptiHealth V2",
		description: "Beta",
		disabled: true,
	},
	{
		id: "watch_your_health",
		label: "WatchYourHealth",
		description: "Beta",
		disabled: true,
	},
];

export const DEFAULT_LIVENESS_PROVIDER: LivenessProvider = "opti_live_v1";
export const DEFAULT_VITALS_PROVIDER: VitalsProvider = "opti_health_v1";

export type PostProcessingConfig = {
	enabled: boolean;
	model: string;
	sections: PostProcessingSection[];
	/**
	 * Compare the ID card photo against the face capture with Rekognition and
	 * include the result in post-processing + the PDF report.
	 */
	face_matching: boolean;
	/** Face liveness check (OptiLive V1 prompt / V2 Rekognition). */
	liveness: PostProcessingLivenessConfig;
	/** Vitals estimation (OptiHealth V1 prompt / future providers). */
	vitals: PostProcessingVitalsConfig;
	/**
	 * Compute avg / fastest / slowest user response times from transcript
	 * agent→user turn gaps.
	 */
	user_response_time: boolean;
	/**
	 * Flag multiple users from live proctoring `multiple_people` warnings.
	 */
	multiple_users_flag: boolean;
	/**
	 * Gemini video analysis for off-camera / proxy coaching assistance.
	 */
	background_assistance_flag: boolean;
	/**
	 * Cloud Run session audit. Mode is chosen on the config screen only
	 * (`audio` or `full`); the worker does not infer it from the call.
	 */
	audit: PostProcessingAuditConfig;
	/** Fixed reference sections appended to the PDF report. */
	appendices: PostProcessingAppendices;
};

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function collapseWhitespace(text: string) {
	return text.replace(/\s+/g, " ").trim();
}

export function sectionFromPreset(
	preset: PostProcessingPreset,
): PostProcessingSection {
	return {
		id: preset.id,
		title: preset.title,
		instructions: preset.instructions,
		enabled: true,
	};
}

export function createDefaultPostProcessingSections(): PostProcessingSection[] {
	return DEFAULT_POST_PROCESSING_PRESET_IDS.map((id) => {
		const preset = getPostProcessingPreset(id);
		if (!preset) {
			throw new Error(`Missing post-processing preset: ${id}`);
		}
		return sectionFromPreset(preset);
	});
}

export function createDefaultPostProcessingConfig(): PostProcessingConfig {
	return {
		enabled: false,
		model: DEFAULT_POST_PROCESSING_MODEL,
		sections: createDefaultPostProcessingSections(),
		face_matching: false,
		liveness: {
			enabled: true,
			provider: DEFAULT_LIVENESS_PROVIDER,
		},
		vitals: {
			enabled: true,
			provider: DEFAULT_VITALS_PROVIDER,
		},
		user_response_time: false,
		multiple_users_flag: false,
		background_assistance_flag: false,
		audit: {
			enabled: false,
			mode: DEFAULT_AUDIT_MODE,
		},
		appendices: {
			transcript: true,
			recordings: true,
			user_responses: true,
			proctor_notes: false,
		},
	};
}

/** Make an id that does not collide with `taken` (and record it). */
export function uniqueSectionId(base: string, taken: Set<string>): string {
	const cleaned =
		base
			.toLowerCase()
			.replace(/[^a-z0-9_]+/g, "_")
			.replace(/^_+|_+$/g, "") || "section";
	let candidate = cleaned;
	let suffix = 2;
	while (taken.has(candidate)) {
		candidate = `${cleaned}_${suffix}`;
		suffix += 1;
	}
	taken.add(candidate);
	return candidate;
}

function normalizeSections(raw: unknown[]): PostProcessingSection[] {
	const taken = new Set<string>();
	const sections: PostProcessingSection[] = [];
	for (const item of raw) {
		if (sections.length >= MAX_POST_PROCESSING_SECTIONS) {
			break;
		}
		const record = asRecord(item);
		const title = typeof record.title === "string" ? record.title : "";
		const instructions =
			typeof record.instructions === "string" ? record.instructions : "";
		const rawId =
			typeof record.id === "string" && record.id.trim()
				? record.id.trim()
				: title || "section";
		sections.push({
			id: uniqueSectionId(rawId, taken),
			title,
			instructions,
			enabled: record.enabled !== false,
		});
	}
	return sections;
}

/**
 * Configs saved before user-defined sections only had `prompts` keyed by the
 * five built-ins. Map them onto the presets. A prompt the user customised is
 * kept as the section's instructions, prefixed with the preset's inputs so the
 * right captures are still attached.
 */
function sectionsFromLegacyPrompts(
	promptsRaw: unknown,
): PostProcessingSection[] {
	const prompts = asRecord(promptsRaw);
	// Only the original five builtins map from legacy `prompts`; newer presets
	// are available via the editor / createDefaultPostProcessingConfig.
	return POST_PROCESSING_PRESETS.filter(
		(preset) => preset.id in LEGACY_DEFAULT_PROMPTS,
	).map((preset) => {
		const section = sectionFromPreset(preset);
		const legacyDefault =
			LEGACY_DEFAULT_PROMPTS[
				preset.id as keyof typeof LEGACY_DEFAULT_PROMPTS
			];
		const legacy = prompts[preset.id];
		if (
			typeof legacy === "string" &&
			legacy.trim() &&
			collapseWhitespace(legacy) !== collapseWhitespace(legacyDefault)
		) {
			const inputs = preset.inputs.map((name) => `{{${name}}}`).join(" ");
			section.instructions = `Inputs: ${inputs}\n\n${legacy.trim()}`;
		}
		return section;
	});
}

function normalizeLivenessProvider(raw: unknown): LivenessProvider {
	return raw === "opti_live_v2" ? "opti_live_v2" : DEFAULT_LIVENESS_PROVIDER;
}

function normalizeVitalsProvider(raw: unknown): VitalsProvider {
	if (raw === "opti_health_v1") {
		return "opti_health_v1";
	}
	// Beta providers are not selectable yet; fall back to the default.
	return DEFAULT_VITALS_PROVIDER;
}

function normalizeLivenessConfig(raw: unknown): PostProcessingLivenessConfig {
	const source = asRecord(raw);
	return {
		enabled: source.enabled === true,
		provider: normalizeLivenessProvider(source.provider),
	};
}

function normalizeVitalsConfig(raw: unknown): PostProcessingVitalsConfig {
	const source = asRecord(raw);
	return {
		enabled: source.enabled === true,
		provider: normalizeVitalsProvider(source.provider),
	};
}

function normalizeAuditMode(raw: unknown): PostProcessingAuditMode {
	return raw === "full" ? "full" : DEFAULT_AUDIT_MODE;
}

function normalizeAuditConfig(raw: unknown): PostProcessingAuditConfig {
	const source = asRecord(raw);
	return {
		enabled: source.enabled === true,
		mode: normalizeAuditMode(source.mode),
	};
}

/** Section ids owned by Identity check toggles, not the editable list. */
export const MANAGED_POST_PROCESSING_SECTION_IDS = [
	"face_liveness",
	"body_assessment",
] as const;

export type ManagedPostProcessingSectionId =
	(typeof MANAGED_POST_PROCESSING_SECTION_IDS)[number];

export function isManagedPostProcessingSectionId(
	id: string,
): id is ManagedPostProcessingSectionId {
	return (MANAGED_POST_PROCESSING_SECTION_IDS as readonly string[]).includes(
		id,
	);
}

/**
 * Drop Face liveness / Body assessment from the editable list. Those analyses
 * are owned by the Liveness / Vitals toggles.
 */
export function stripManagedPostProcessingSections(
	sections: PostProcessingSection[],
): PostProcessingSection[] {
	return sections.filter(
		(section) => !isManagedPostProcessingSectionId(section.id),
	);
}

/**
 * When OptiLive / OptiHealth V1 is enabled, ensure the matching prompt section
 * runs even though those analyses are no longer seeded as editable defaults.
 */
export function sectionsWithManagedProviders(
	config: PostProcessingConfig,
): PostProcessingSection[] {
	const sections = stripManagedPostProcessingSections(config.sections);
	const present = new Set(sections.map((section) => section.id));

	function prependPreset(id: PostProcessingPresetId) {
		if (present.has(id)) {
			return;
		}
		const preset = getPostProcessingPreset(id);
		if (!preset) {
			return;
		}
		sections.unshift(sectionFromPreset(preset));
		present.add(id);
	}

	// Prepend in reverse so the final order is face_liveness, then body_assessment.
	if (config.vitals.enabled && config.vitals.provider === "opti_health_v1") {
		prependPreset("body_assessment");
	}
	if (
		config.liveness.enabled &&
		config.liveness.provider === "opti_live_v1"
	) {
		prependPreset("face_liveness");
	}

	return sections;
}

/**
 * Normalise `session_modalities.post_processing` from an agent config, an
 * agent export file, or a session's config snapshot (any vintage).
 */
export function resolvePostProcessingConfig(
	raw: unknown,
): PostProcessingConfig {
	const source = asRecord(raw);
	const appendicesRaw = asRecord(source.appendices);
	const hasLivenessField = "liveness" in source;
	const hasVitalsField = "vitals" in source;

	const sections = Array.isArray(source.sections)
		? normalizeSections(source.sections)
		: sectionsFromLegacyPrompts(source.prompts);

	const faceLivenessSection = sections.find(
		(section) => section.id === "face_liveness",
	);
	const bodyAssessmentSection = sections.find(
		(section) => section.id === "body_assessment",
	);

	// Legacy agents stored these as editable sections. Promote an enabled
	// leftover into the matching Identity toggle, then always strip them so
	// they no longer appear in the editor.
	const liveness: PostProcessingLivenessConfig = hasLivenessField
		? normalizeLivenessConfig(source.liveness)
		: {
				enabled: faceLivenessSection?.enabled === true,
				provider: DEFAULT_LIVENESS_PROVIDER,
			};
	const vitals: PostProcessingVitalsConfig = hasVitalsField
		? normalizeVitalsConfig(source.vitals)
		: {
				enabled: bodyAssessmentSection?.enabled === true,
				provider: DEFAULT_VITALS_PROVIDER,
			};

	return {
		enabled: source.enabled === true,
		model:
			typeof source.model === "string" && source.model.trim()
				? source.model.trim()
				: DEFAULT_POST_PROCESSING_MODEL,
		sections: stripManagedPostProcessingSections(sections),
		face_matching: source.face_matching === true,
		liveness,
		vitals,
		user_response_time: source.user_response_time === true,
		multiple_users_flag: source.multiple_users_flag === true,
		background_assistance_flag: source.background_assistance_flag === true,
		audit: normalizeAuditConfig(source.audit),
		appendices: {
			transcript: appendicesRaw.transcript !== false,
			recordings: appendicesRaw.recordings !== false,
			user_responses: appendicesRaw.user_responses !== false,
			proctor_notes: appendicesRaw.proctor_notes === true,
		},
	};
}
