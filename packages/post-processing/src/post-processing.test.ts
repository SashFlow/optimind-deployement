/**
 * Lightweight unit-style checks for section-based post-processing (no DB, no
 * network). Run with:
 *   npx tsx packages/post-processing/src/post-processing.test.ts [out.pdf]
 * When a path is given, the smoke-test PDF is written there for inspection.
 */
import { writeFileSync } from "node:fs";
import {
	type Block,
	createDefaultPostProcessingConfig,
	extractVariableNames,
	getFeatureOutputs,
	normalizeBlocks,
	POST_PROCESSING_PRESETS,
	type PostProcessingResult,
	replaceVariableTokens,
	resolvePostProcessingConfig,
	sectionsWithManagedProviders,
} from "@repo/utils";
import { LEGACY_DEFAULT_PROMPTS } from "@repo/utils/lib/post-processing/legacy";
import { buildAuditSummary } from "./audit-summary";
import { computeMultipleUsersFlag } from "./multiple-users-flag";
import { buildPostProcessingPdf } from "./report-pdf";
import { computeUserResponseTime } from "./user-response-time";

function assert(cond: unknown, msg: string) {
	if (!cond) {
		throw new Error(msg);
	}
}

/* Variables ---------------------------------------------------------------- */

assert(
	extractVariableNames(
		"a {{face_image}} b {{transcript}} {{face_image}} {x}",
	).join(",") === "face_image,transcript",
	"extractVariableNames returns unique names in order",
);
assert(
	replaceVariableTokens("{{a}} and {{b}}", (name) =>
		name === "a" ? "A" : null,
	) === "A and {{b}}",
	"unknown tokens are left untouched",
);
assert(
	getFeatureOutputs("proctoring").variables[0]?.name === "proctoring_events",
	"proctoring exposes proctoring_events",
);
assert(
	getFeatureOutputs("proactive_response").variables[0]?.name ===
		"proactive_interventions",
	"proactive response exposes proactive_interventions",
);
assert(
	getFeatureOutputs("location_tracking").variables[0]?.name === "location",
	"location tracking exposes location",
);
assert(
	getFeatureOutputs("face_verification").variables[0]?.name === "face_image",
	"face verification exposes face_image",
);
for (const preset of POST_PROCESSING_PRESETS) {
	const used = extractVariableNames(preset.instructions);
	assert(
		preset.inputs.every((name) => used.includes(name)),
		`preset ${preset.id} references all of its inputs`,
	);
}

/* Config ------------------------------------------------------------------- */

const legacy = resolvePostProcessingConfig({
	enabled: true,
	prompts: {
		...LEGACY_DEFAULT_PROMPTS,
		id_extraction: "My custom id prompt",
	},
});
assert(legacy.enabled, "legacy config stays enabled");
assert(
	legacy.sections.length === 3,
	"legacy config drops managed liveness/vitals sections",
);
assert(
	legacy.sections.every(
		(section) =>
			section.id !== "face_liveness" && section.id !== "body_assessment",
	),
	"managed sections are stripped from the editable list",
);
assert(
	legacy.liveness.enabled && legacy.vitals.enabled,
	"legacy face/body prompts promote into Identity toggles",
);
assert(
	legacy.sections[0]?.instructions ===
		"Inputs: {{id_card_image}} {{id_card_full_image}}\n\nMy custom id prompt",
	"customised legacy prompt is kept with its inputs",
);
assert(
	legacy.sections[1]?.id === "media_integrity",
	"untouched legacy prompt becomes the preset",
);

assert(
	resolvePostProcessingConfig({
		enabled: true,
		sections: [
			{
				id: "face_liveness",
				title: "Face liveness",
				instructions: "x",
				enabled: true,
			},
			{ id: "id_extraction", title: "ID", instructions: "y" },
		],
	})
		.sections.map((section) => section.id)
		.join(",") === "id_extraction",
	"saved face_liveness sections are stripped on resolve",
);

const custom = resolvePostProcessingConfig({
	enabled: true,
	model: " my-model ",
	sections: [
		{ id: "a", title: "A", instructions: "x" },
		{ id: "a", title: "B", instructions: "y", enabled: false },
		{ title: "No id" },
	],
	appendices: { transcript: false },
});
assert(custom.model === "my-model", "model is trimmed");
assert(
	custom.sections.map((section) => section.id).join(",") === "a,a_2,no_id",
	"section ids are made unique",
);
assert(custom.sections[1]?.enabled === false, "enabled flag is kept");
assert(
	custom.appendices.transcript === false && custom.appendices.recordings,
	"appendices default to on",
);
assert(custom.face_matching === false, "face matching defaults off");
assert(custom.liveness.enabled === false, "missing liveness stays off");
assert(custom.vitals.enabled === false, "missing vitals stays off");
assert(custom.user_response_time === false, "user response time defaults off");
assert(
	custom.multiple_users_flag === false,
	"multiple users flag defaults off",
);
assert(
	custom.background_assistance_flag === false,
	"background assistance defaults off",
);
assert(custom.audit.enabled === false, "audit defaults off");
assert(custom.audit.mode === "audio", "audit mode defaults to audio");
assert(
	custom.appendices.proctor_notes === false,
	"proctor notes appendix defaults off",
);
assert(
	resolvePostProcessingConfig({
		enabled: true,
		face_matching: true,
		sections: [],
	}).face_matching,
	"face matching can be enabled",
);
const signalsOn = resolvePostProcessingConfig({
	enabled: true,
	user_response_time: true,
	multiple_users_flag: true,
	background_assistance_flag: true,
	audit: { enabled: true, mode: "full" },
	appendices: { proctor_notes: true },
	sections: [],
});
assert(signalsOn.user_response_time, "user response time can be enabled");
assert(signalsOn.multiple_users_flag, "multiple users flag can be enabled");
assert(
	signalsOn.background_assistance_flag,
	"background assistance can be enabled",
);
assert(signalsOn.audit.enabled, "audit can be enabled");
assert(signalsOn.audit.mode === "full", "audit mode can be set to full");
assert(signalsOn.appendices.proctor_notes, "proctor notes can be enabled");

const audioSummary = buildAuditSummary(
	{
		video_duration_sec: 40,
		transcript: {
			turns: [
				{
					role: "agent",
					start_sec: 1,
					end_sec: 3,
					text: "Hello, can you hear me?",
				},
			],
		},
		attribution: {
			totals_sec: {
				agent: 12,
				applicant: 10,
				background_speech: 4,
				noise: 1,
			},
			segments: [
				{ start: 8, end: 12, class: "background_speech" },
			],
		},
	},
	"audio",
);
assert(audioSummary.mode === "audio", "audio summary keeps audio mode");
assert(
	audioSummary.moments.some((moment) =>
		moment.flags.includes("Background speech"),
	),
	"audio summary flags background speech",
);
assert(
	!audioSummary.glance.some((row) => row.label === "People in frame"),
	"audio summary omits video-only glance rows",
);

/* User response time ------------------------------------------------------- */

const responseTimes = computeUserResponseTime([
	{ role: "agent", text: "What is your name?", startMs: 0, sequence: 1 },
	{ role: "user", text: "Asha", startMs: 2500, sequence: 2 },
	{ role: "assistant", text: "And your city?", startMs: 4000, sequence: 3 },
	{ role: "user", text: "Pune", startMs: 9000, sequence: 4 },
]);
assert(responseTimes.status === "completed", "response time completes");
assert(responseTimes.sampleCount === 2, "two agent→user gaps");
assert(responseTimes.fastestMs === 2500, "fastest gap is 2.5s");
assert(responseTimes.slowestMs === 5000, "slowest gap is 5s");
assert(responseTimes.avgMs === 3750, "average gap is 3.75s");
assert(
	computeUserResponseTime([]).status === "skipped",
	"empty transcript skips response time",
);
assert(
	computeUserResponseTime([
		{ role: "user", text: "hello", startMs: 100, sequence: 1 },
	]).status === "skipped",
	"user-only transcript skips response time",
);

/* Multiple users flag ------------------------------------------------------ */

const clearUsers = computeMultipleUsersFlag({
	events: [
		{
			eventType: "proctoring.gaze_away",
			occurredAt: "2026-01-01T00:00:00.000Z",
			payload: { action: "silent", details: { message: "looking away" } },
		},
	],
});
assert(clearUsers.status === "completed", "multiple users evaluates");
assert(clearUsers.detected === false, "gaze_away alone stays clear");
assert(clearUsers.eventCount === 0, "no multiple_people events counted");

const flaggedUsers = computeMultipleUsersFlag({
	events: [
		{
			eventType: "multiple_people",
			occurredAt: "2026-01-01T00:00:10.000Z",
			payload: {
				action: "say",
				state: "active",
				details: { faceCount: 2 },
			},
		},
		{
			eventType: "proctoring.multiple_people",
			occurredAt: "2026-01-01T00:00:20.000Z",
			payload: {
				action: "silent",
				details: { message: "second person" },
			},
		},
	],
});
assert(flaggedUsers.detected === true, "multiple_people flags the session");
assert(flaggedUsers.eventCount === 2, "both event type forms count");
assert(
	flaggedUsers.events?.[1]?.detail === "second person",
	"event detail is preserved",
);
assert(
	resolvePostProcessingConfig({ enabled: true, sections: [] }).sections
		.length === 0,
	"an explicitly empty section list stays empty",
);

const defaults = createDefaultPostProcessingConfig();
assert(
	defaults.sections.every(
		(section) =>
			section.id !== "face_liveness" && section.id !== "body_assessment",
	),
	"default sections exclude liveness and vitals presets",
);
assert(
	defaults.liveness.enabled && defaults.liveness.provider === "opti_live_v1",
	"default liveness is OptiLive V1",
);
assert(
	defaults.vitals.enabled && defaults.vitals.provider === "opti_health_v1",
	"default vitals is OptiHealth V1",
);
assert(
	!defaults.user_response_time &&
		!defaults.multiple_users_flag &&
		!defaults.background_assistance_flag &&
		!defaults.audit.enabled &&
		defaults.audit.mode === "audio" &&
		!defaults.appendices.proctor_notes,
	"session signal toggles default off",
);
assert(
	sectionsWithManagedProviders(defaults)
		.map((section) => section.id)
		.slice(0, 2)
		.join(",") === "face_liveness,body_assessment",
	"managed V1 providers prepend face_liveness and body_assessment",
);
assert(
	resolvePostProcessingConfig({
		enabled: true,
		sections: [],
		liveness: { enabled: true, provider: "opti_live_v2" },
		vitals: { enabled: true, provider: "opti_health_v2" },
	}).vitals.provider === "opti_health_v1",
	"disabled vitals providers fall back to OptiHealth V1",
);

/* Blocks ------------------------------------------------------------------- */

const normalized = normalizeBlocks(
	{
		blocks: [
			{ type: "heading", text: "Hello", level: 9 },
			{ type: "unknown", text: "dropped" },
			{ type: "paragraph", text: "" },
			{
				type: "key_value",
				pairs: [{ label: "A", value: 0.5, tone: "x" }],
			},
			{
				type: "table",
				headers: ["H1", "H2"],
				rows: [["only one"], "bad"],
			},
			{ type: "image", ref: "face_image" },
			{ type: "image", ref: "not_attached" },
			{
				type: "columns",
				columns: [[{ type: "badge", text: "OK", tone: "good" }]],
			},
		],
	},
	{ imageRefs: new Map([["face_image", "file_1"]]) },
);
assert(
	normalized.map((block) => block.type).join(",") ===
		"heading,key_value,table,image,badge",
	`unexpected normalized blocks: ${normalized.map((block) => block.type).join(",")}`,
);
const table = normalized[2];
assert(
	table?.type === "table" && table.rows[0]?.length === 2,
	"table rows are padded to the header width",
);
const image = normalized[3];
assert(
	image?.type === "image" && image.fileId === "file_1",
	"image blocks get their file id",
);
assert(normalizeBlocks("nonsense").length === 0, "garbage yields no blocks");
assert(
	normalizeBlocks(Array.from({ length: 200 }, () => ({ type: "divider" })))
		.length === 40,
	"block count is capped",
);

/* PDF smoke test ----------------------------------------------------------- */

// 1x1 PNG
const PIXEL = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
	"base64",
);

const everyBlock: Block[] = [
	{ type: "badge", text: "PASS", tone: "good" },
	{
		type: "stats",
		stats: [
			{ label: "Height", value: "172 cm" },
			{ label: "Weight", value: "70 kg", tone: "good" },
			{ label: "BMI", value: "23.7", tone: "warn" },
		],
	},
	{ type: "heading", text: "Level one heading", level: 1 },
	{ type: "heading", text: "Level two heading", level: 2 },
	{ type: "heading", text: "Level three heading", level: 3 },
	{ type: "paragraph", text: "A paragraph of text. ".repeat(40) },
	{
		type: "paragraph",
		text: "Unicode: café Zoë — Español — Français — हिंदी नमस्ते — Привет",
	},
	{ type: "callout", text: "A neutral callout." },
	{ type: "callout", text: "A warning callout.", tone: "warn" },
	{
		type: "key_value",
		two_column: true,
		pairs: [
			{ label: "Full name", value: "आशा राव / Asha Rao" },
			{
				label: "Underwriter review recommended",
				value: "Yes",
				tone: "bad",
			},
			{ label: "Address", value: "12 Long Street, ".repeat(8) },
			{ label: "Sex", value: "F" },
			{ label: "Nationality", value: "Indian" },
		],
	},
	{ type: "divider" },
	{ type: "list", items: ["First", "Second ".repeat(40), "Third"] },
	{ type: "list", ordered: true, items: ["One", "Two", "Three"] },
	{ type: "image", ref: "face_image", caption: "Face capture" },
	{ type: "image", ref: "missing_image" },
	{
		type: "columns",
		columns: [
			[
				{ type: "heading", text: "Left", level: 3 },
				{ type: "paragraph", text: "Left column text. ".repeat(10) },
			],
			[
				{ type: "heading", text: "Right", level: 3 },
				{ type: "list", items: ["a", "b", "c"] },
				{ type: "image", ref: "face_image" },
			],
		],
	},
	{
		type: "table",
		headers: ["Time", "Type", "Severity", "Detail"],
		rows: Array.from({ length: 90 }, (_, index) => [
			`${Math.floor(index / 6)}:${String((index * 10) % 60).padStart(2, "0")}`,
			index % 2 === 0 ? "audio" : "video",
			index % 5 === 0 ? "high" : "info",
			`Finding number ${index} `.repeat((index % 4) + 1),
		]),
	},
];

const result: PostProcessingResult = {
	version: 2,
	status: "completed",
	model: "test-model",
	faceMatching: {
		status: "completed",
		matched: true,
		similarity: 94.2,
		threshold: 80,
		sourceFaceConfidence: 99.1,
		matchCount: 1,
		unmatchedCount: 0,
	},
	sessionAudit: {
		status: "completed",
		mode: "audio",
		auditId: "audit_test",
		summary: {
			mode: "audio",
			durationSec: 40,
			headline: "1 review moment",
			glance: [
				{ label: "Review moments", value: "1 (0 high-priority)" },
				{ label: "Transcript", value: "1 turns" },
			],
			moments: [
				{
					startSec: 8,
					endSec: 12,
					score: 3,
					flags: "Background speech",
				},
			],
			highPriorityCount: 0,
		},
	},
	sections: [
		{
			id: "all",
			title: "Every block type",
			status: "completed",
			blocks: everyBlock,
			missingVariables: ["body_image"],
		},
		{
			id: "skipped",
			title: "Skipped section",
			status: "skipped",
			error: "Not available for this session: recording.",
			blocks: [],
			missingVariables: ["recording"],
		},
		{
			id: "failed",
			title: "Failed section",
			status: "failed",
			error: "Model error",
			blocks: [],
			missingVariables: [],
		},
	],
};

async function pdfSmokeTest() {
	const pdf = await buildPostProcessingPdf({
		sessionId: "session_test",
		agentName: "Test agent",
		endUserName: "Asha Rao",
		startedAt: new Date("2026-01-01T10:00:00Z"),
		endedAt: new Date("2026-01-01T10:05:30Z"),
		result,
		images: new Map([
			["face_image", { label: "Face image", bytes: PIXEL }],
		]),
		userResponses: [
			{ question: "Is this you?", answer: "Yes" },
			{
				question: "आपका नाम क्या है?",
				answer: "मेरा नाम आशा राव है",
			},
		],
		transcriptSegments: [
			{ role: "ASSISTANT", text: "Hello", startMs: 0, sequence: 0 },
			{ role: "USER", text: "Hi", startMs: 2000, sequence: 1 },
			{
				role: "ASSISTANT",
				text: "कृपया अपना नाम बताएं",
				startMs: 4000,
				sequence: 2,
			},
			{
				role: "USER",
				text: "मेरा नाम आशा है",
				startMs: 6000,
				sequence: 3,
			},
		],
		egressEntries: [],
	});
	assert(pdf.subarray(0, 5).toString() === "%PDF-", "output is a PDF");
	const pageCount = (pdf.toString("latin1").match(/\/Type \/Page\b/g) ?? [])
		.length;
	assert(
		pageCount >= 3,
		`long table should paginate (got ${pageCount} pages)`,
	);

	const noAppendices = await buildPostProcessingPdf({
		sessionId: "session_test",
		result: { ...result, sections: result.sections.slice(1) },
		appendices: {
			transcript: false,
			recordings: false,
			user_responses: false,
			proctor_notes: false,
		},
	});
	assert(
		noAppendices.byteLength < pdf.byteLength,
		"report without appendices is smaller",
	);

	const outPath = process.argv[2];
	if (outPath) {
		writeFileSync(outPath, pdf);
		console.log(`wrote ${outPath} (${pageCount} pages)`);
	}
}

pdfSmokeTest()
	.then(() => {
		console.log("post-processing.test.ts: all checks passed");
	})
	.catch((error) => {
		console.error(error);
		process.exit(1);
	});
