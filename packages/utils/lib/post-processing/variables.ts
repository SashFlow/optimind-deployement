/**
 * Registry of session outputs that post-processing sections can reference
 * with `{{variable}}` tokens. Single source of truth for the API (resolution)
 * and the web app (labels on feature toggles, token menu).
 */

export type OutputKind = "text" | "json" | "image" | "video" | "audio";

export type OutputFeatureKey =
	| "session"
	| "recording"
	| "memory"
	| "proctoring"
	| "proactive_response"
	| "id_verification"
	| "face_verification"
	| "body_verification"
	| "otp_input"
	| "confirmation_input"
	| "memory_test"
	| "drawing_test"
	| "location_tracking"
	| "post_processing";

export const OUTPUT_FEATURE_LABELS: Record<OutputFeatureKey, string> = {
	session: "Every session",
	recording: "Session recording",
	memory: "Memory",
	proctoring: "Proctoring",
	proactive_response: "Proactive response",
	id_verification: "ID verification",
	face_verification: "Face verification",
	body_verification: "Body verification",
	otp_input: "OTP input",
	confirmation_input: "Confirmation input",
	memory_test: "Memory test",
	drawing_test: "Drawing test",
	location_tracking: "Location tracking",
	post_processing: "Post processing",
};

export type OutputVariable = {
	name: string;
	label: string;
	kind: OutputKind;
	description: string;
	feature: OutputFeatureKey;
};

export const OUTPUT_VARIABLES: readonly OutputVariable[] = [
	{
		name: "transcript",
		label: "Transcript",
		kind: "text",
		description:
			"Conversation as text, one line per turn with speaker and start offset.",
		feature: "session",
	},
	{
		name: "transcript_segments",
		label: "Transcript segments",
		kind: "json",
		description:
			"Turns as JSON (role, text, startMs). startMs is when the turn was logged; there are no end times or word-level timestamps.",
		feature: "session",
	},
	{
		name: "user_responses",
		label: "User responses",
		kind: "json",
		description:
			"Question / answer pairs from User_response.json, collected data, or transcript turns.",
		feature: "session",
	},
	{
		name: "collected_data",
		label: "Collected data",
		kind: "json",
		description: "Values of the agent's data collection fields.",
		feature: "session",
	},
	{
		name: "tool_calls",
		label: "Tool calls",
		kind: "json",
		description:
			"Tools the agent called, with arguments, results and status.",
		feature: "session",
	},
	{
		name: "session_info",
		label: "Session info",
		kind: "json",
		description:
			"Status, end reason, start and end time, duration, channel, agent and end user.",
		feature: "session",
	},
	{
		name: "recording",
		label: "Session recording",
		kind: "video",
		description:
			"Best available session video: merged recording, room composite, or the user's camera track.",
		feature: "recording",
	},
	{
		name: "user_video",
		label: "User video",
		kind: "video",
		description: "The user's camera track.",
		feature: "recording",
	},
	{
		name: "user_audio",
		label: "User audio",
		kind: "audio",
		description: "The user's microphone track.",
		feature: "recording",
	},
	{
		name: "agent_audio",
		label: "Agent audio",
		kind: "audio",
		description: "The agent's voice track.",
		feature: "recording",
	},
	{
		name: "user_memory",
		label: "User memory",
		kind: "json",
		description: "Facts remembered about the end user across sessions.",
		feature: "memory",
	},
	{
		name: "proctoring_events",
		label: "Proctoring events",
		kind: "json",
		description:
			"Camera proctoring violations and related signals from the session (type, action, time, details).",
		feature: "proctoring",
	},
	{
		name: "proactive_interventions",
		label: "Proactive interventions",
		kind: "json",
		description:
			"Proctoring events that triggered an agent reply (action say or generate_reply).",
		feature: "proactive_response",
	},
	{
		name: "location",
		label: "Session location",
		kind: "json",
		description:
			"Browser geolocation captured once in the prejoin lobby (latitude, longitude, accuracy, capturedAt).",
		feature: "location_tracking",
	},
	{
		name: "id_card_image",
		label: "ID card image",
		kind: "image",
		description: "Cropped ID card capture (id-card.jpg).",
		feature: "id_verification",
	},
	{
		name: "id_card_full_image",
		label: "ID card full frame",
		kind: "image",
		description: "Full camera frame of the ID capture (id-card-full.jpg).",
		feature: "id_verification",
	},
	{
		name: "id_card_ocr",
		label: "ID card OCR",
		kind: "json",
		description: "Fields read from the ID card during the session.",
		feature: "id_verification",
	},
	{
		name: "face_image",
		label: "Face image",
		kind: "image",
		description: "Face capture (face-full.jpg).",
		feature: "face_verification",
	},
	{
		name: "body_image",
		label: "Body image",
		kind: "image",
		description: "Full-body capture (body-full.jpg).",
		feature: "body_verification",
	},
	{
		name: "aadhaar_ekyc",
		label: "Aadhaar eKYC",
		kind: "json",
		description:
			"Aadhaar verification result. Only present when the Aadhaar OTP flow ran.",
		feature: "otp_input",
	},
	{
		name: "memory_test",
		label: "Memory test stimulus",
		kind: "json",
		description:
			"Images shown during the memory encoding step (memory-test.json).",
		feature: "memory_test",
	},
	{
		name: "clock_drawing_image",
		label: "Clock drawing",
		kind: "image",
		description: "Candidate clock drawing (clock-drawing.png).",
		feature: "drawing_test",
	},
	{
		name: "previous_sections",
		label: "Previous sections",
		kind: "json",
		description:
			"Outputs of the sections above this one in the same report.",
		feature: "post_processing",
	},
];

const VARIABLES_BY_NAME = new Map(
	OUTPUT_VARIABLES.map((variable) => [variable.name, variable]),
);

export function getOutputVariable(name: string): OutputVariable | undefined {
	return VARIABLES_BY_NAME.get(name);
}

export function isMediaOutputKind(kind: OutputKind): boolean {
	return kind === "image" || kind === "video" || kind === "audio";
}

export const OUTPUT_KIND_LABELS: Record<OutputKind, string> = {
	text: "text",
	json: "JSON",
	image: "image file",
	video: "video file",
	audio: "audio file",
};

export type FeatureOutputs = {
	feature: OutputFeatureKey;
	variables: OutputVariable[];
	/** Extra context shown next to the output label. */
	note?: string;
};

const FEATURE_NOTES: Partial<Record<OutputFeatureKey, string>> = {
	proctoring:
		"Violations are toasted live and saved as session events for post-processing.",
	proactive_response:
		"When enabled, violations can trigger agent replies; those interventions are saved with the events.",
	otp_input:
		"The entered code is not saved. Aadhaar eKYC is saved only when the Aadhaar OTP flow is used.",
	confirmation_input:
		"The accept / decline result is not saved on its own. Answers the agent records appear in user_responses.",
	memory_test:
		"Uploads memory-test.json with the images shown during encoding. Verbal recall is scored from the transcript in post-processing.",
	drawing_test: "Uploads clock-drawing.png when the candidate submits.",
	location_tracking:
		"Coordinates are saved once on the session when the candidate grants location in the lobby.",
	recording: "Requires session recording to be enabled.",
};

/** Outputs a feature generates. An empty `variables` list means "No output". */
export function getFeatureOutputs(feature: OutputFeatureKey): FeatureOutputs {
	return {
		feature,
		variables: OUTPUT_VARIABLES.filter(
			(variable) => variable.feature === feature,
		),
		note: FEATURE_NOTES[feature],
	};
}

type FeatureConfigLike = {
	recording_enabled?: unknown;
	session_modalities?: unknown;
};

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

/** Whether a feature is switched on in an agent config (or config snapshot). */
export function isOutputFeatureEnabled(
	feature: OutputFeatureKey,
	config: FeatureConfigLike,
): boolean {
	const modalities = asRecord(config.session_modalities);
	const proctoring = asRecord(modalities.proctoring);
	switch (feature) {
		case "session":
		case "post_processing":
			return true;
		case "recording":
			return config.recording_enabled === true;
		case "memory":
			return modalities.memory !== false;
		case "proctoring":
			return proctoring.enabled === true;
		case "proactive_response":
			return (
				proctoring.enabled === true &&
				proctoring.proactive_response === true
			);
		case "id_verification":
			return proctoring.id_verification === true;
		case "face_verification":
			return proctoring.face_verification === true;
		case "body_verification":
			return proctoring.body_verification === true;
		case "otp_input":
			return asRecord(modalities.otp_input).enabled === true;
		case "confirmation_input":
			return asRecord(modalities.confirmation_input).enabled === true;
		case "memory_test":
			return asRecord(modalities.memory_test).enabled === true;
		case "drawing_test":
			return asRecord(modalities.drawing_test).enabled === true;
		case "location_tracking":
			return modalities.location_tracking === "mandatory";
	}
}

const VARIABLE_TOKEN_PATTERN = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;

/** Unique `{{name}}` tokens in order of first appearance. */
export function extractVariableNames(text: string): string[] {
	const names: string[] = [];
	const seen = new Set<string>();
	for (const match of text.matchAll(VARIABLE_TOKEN_PATTERN)) {
		const name = match[1];
		if (name && !seen.has(name)) {
			seen.add(name);
			names.push(name);
		}
	}
	return names;
}

/** Replace `{{name}}` tokens; unknown tokens (replacer returns null) are left as-is. */
export function replaceVariableTokens(
	text: string,
	replacer: (name: string) => string | null,
): string {
	return text.replace(VARIABLE_TOKEN_PATTERN, (token, name: string) => {
		const replacement = replacer(name);
		return replacement == null ? token : replacement;
	});
}
