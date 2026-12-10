import { LEGACY_DEFAULT_PROMPTS } from "./legacy";
import { POST_PROCESSING_PRESETS, type PostProcessingPreset } from "./presets";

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
};

export type PostProcessingConfig = {
	enabled: boolean;
	model: string;
	sections: PostProcessingSection[];
	/**
	 * Compare the ID card photo against the face capture with Rekognition and
	 * include the result in post-processing + the PDF report.
	 */
	face_matching: boolean;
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
	return POST_PROCESSING_PRESETS.map(sectionFromPreset);
}

export function createDefaultPostProcessingConfig(): PostProcessingConfig {
	return {
		enabled: false,
		model: DEFAULT_POST_PROCESSING_MODEL,
		sections: createDefaultPostProcessingSections(),
		face_matching: false,
		appendices: {
			transcript: true,
			recordings: true,
			user_responses: true,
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

/**
 * Normalise `session_modalities.post_processing` from an agent config, an
 * agent export file, or a session's config snapshot (any vintage).
 */
export function resolvePostProcessingConfig(
	raw: unknown,
): PostProcessingConfig {
	const source = asRecord(raw);
	const appendicesRaw = asRecord(source.appendices);
	return {
		enabled: source.enabled === true,
		model:
			typeof source.model === "string" && source.model.trim()
				? source.model.trim()
				: DEFAULT_POST_PROCESSING_MODEL,
		sections: Array.isArray(source.sections)
			? normalizeSections(source.sections)
			: sectionsFromLegacyPrompts(source.prompts),
		face_matching: source.face_matching === true,
		appendices: {
			transcript: appendicesRaw.transcript !== false,
			recordings: appendicesRaw.recordings !== false,
			user_responses: appendicesRaw.user_responses !== false,
		},
	};
}
