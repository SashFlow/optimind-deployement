import type { LegacyPromptKey } from "./legacy";

export type PostProcessingPresetId =
	| LegacyPromptKey
	| "memory_recall"
	| "clock_drawing";

export type PostProcessingPreset = {
	/** Stable section id; legacy keys still map old configs onto presets. */
	id: PostProcessingPresetId;
	title: string;
	/** Variables the preset reads; used to wrap customised legacy prompts. */
	inputs: string[];
	instructions: string;
};

/**
 * Presets available when starting a section. Liveness / vitals analyses are
 * configured via dedicated post-processing toggles (OptiLive / OptiHealth)
 * rather than as default editable sections.
 */
export const POST_PROCESSING_PRESETS: readonly PostProcessingPreset[] = [
	{
		id: "face_liveness",
		title: "Face liveness",
		inputs: ["face_image", "recording"],
		instructions: `Evaluate liveness (anti-spoofing) for identity verification using the face capture {{face_image}} and the session video {{recording}}.
Prefer a fail when evidence is weak or the face looks like a photo, a screen or a mask. Use motion in the video when available to distinguish a live person from a still.

Produce:
- a badge: "PASS" (tone good) or "FAIL" (tone bad)
- a key_value with "Confidence" as a percentage
- a list of short signals you observed (e.g. "natural skin texture", "possible screen glare", "flat print-like appearance", "no motion in video")
- a callout with one short sentence for an underwriter
- an image block with ref "face_image"`,
	},
	{
		id: "id_extraction",
		title: "ID card extraction",
		inputs: ["id_card_image", "id_card_full_image"],
		instructions: `Extract identity document fields from the ID card. Use the cropped card {{id_card_image}} when it is available, otherwise the full frame {{id_card_full_image}}.

Produce:
- a key_value (two_column) with: Full name, Document number, Date of birth, Expiry date, Nationality, Document type, Address, Sex. Use "—" for fields you cannot read.
- a key_value with "OCR confidence" as a percentage
- a callout with one short sentence about document readability and type
- an image block for the card image you used`,
	},
	{
		id: "body_assessment",
		title: "Body assessment",
		inputs: ["body_image", "recording"],
		instructions: `Estimate vitals for insurance underwriting triage from the full-body capture {{body_image}} and the session video {{recording}}.
These values are approximate AI guesses only — NOT clinical measurements, NOT a diagnosis, and NOT medical advice.
Always give a single best number for every required field, even when uncertain.

Required outputs:
- Heart rate (bpm): estimate from about 5 seconds of {{recording}} as if sampled at 24 fps. Prefer visible face or chest motion in that window (typical resting 55–100). Only if the attached recording is missing or unusable, still give a best estimate and note that video was unavailable — never invent a "video unavailable" finding when session video is attached.
- BMI: estimate from the full-body image {{body_image}}. Infer height (cm) and weight (kg) from body proportions against the surroundings when needed, then compute BMI = weight / (height in metres)^2, rounded to 1 decimal.

Produce:
- a badge "ESTIMATE" (tone warn)
- a stats block with Heart rate and BMI (include Height and Weight as supporting values used for BMI)
- a callout with one short underwriter-facing sentence
- an image block with ref "body_image"`,
	},
	{
		id: "media_integrity",
		title: "Media integrity",
		inputs: ["recording"],
		instructions: `Review the session media for underwriting integrity and quality using the session recording {{recording}}.
The recording may be a merged room composite or the best available camera/audio track — analyse whatever is attached. Do not invent separate "user video / user audio / agent audio unavailable" findings when only a single session recording is provided.

Look for:
- Audio issues: noise, clipping, dropouts, echo, muted stretches, overlapping speech, telephony artifacts.
- Video issues: freezes, black frames, extreme blur, covered camera, low light, bad framing, screen-replay cues.
- Multiple voices: more than one distinct human speaking on the user side (ignore the agent's voice).
- Multiple people: more than one person visible or clearly participating.
- Devices: phones, tablets, laptops, headphones, earbuds, second screens, printed photos, virtual backgrounds.

Produce:
- a badge: "REVIEW" (tone warn or bad) when integrity risk is material, otherwise "OK" (tone good)
- a key_value with: Multiple voices (Yes/No and count), Multiple people (Yes/No and count), Devices detected
- a table of timed findings with headers Time, Type, Severity, Detail. Time is mm:ss from the start of the media (or "—" when unknown); Severity is info, warn or high. Omit the table when there is nothing notable.
- a callout with a short overall summary`,
	},
	{
		id: "disposition",
		title: "Disposition",
		inputs: [
			"session_info",
			"user_responses",
			"transcript",
			"previous_sections",
		],
		instructions: `Classify the outcome of this insurance video verification / awareness journey.

Session: {{session_info}}

User responses: {{user_responses}}

Transcript:
{{transcript}}

Earlier analysis in this report: {{previous_sections}}

There is NO external proposal database — infer mismatches only from what the customer said versus what the agent stated or what the responses imply.

Dispositions:
- Positive: the customer completes the verification and awareness journey with no material mismatch or cancel/fraud signals.
- Negative: the journey completed, but customer responses conflict with details stated in the conversation (premium, policy term, PPT, annuity start/portion, benefits).
- Call Drop: the journey was NOT completed due to customer, connectivity, technical, authentication or interaction interruptions.
- Call Cancel: fraud, misconduct or unauthorised assistance.

Category allow-list (pick one that matches the disposition):
- Positive: "Verification Completed"
- Negative: "Premium Amount Mismatch" | "Policy Term Mismatch" | "Premium Payment Term (PPT) Mismatch" | "Annuity Start Date Mismatch" | "Annuity Portion / Allocation Mismatch" | "Benefit Mismatch" | "Other Mismatch"
- Call Drop: "Connectivity & Technical Issues" | "Customer Unavailable / Inactive" | "Verification & Authentication Issues" | "Customer Decision / Intent" | "Language-Related Issues"
- Call Cancel: "Third-Party Interference" | "Customer Impersonation" | "Fraudulent Activity" | "Lip-Sync / Proxy Verification" | "Market Conduct Violation" | "Unauthorized Assistance"

Priority:
1. Prefer Call Cancel when fraud, proxy, third-party, impersonation or unauthorised-assistance signals dominate (including strong multi-person or device cues from earlier analysis).
2. Prefer Call Drop when the journey is incomplete or the end reason suggests a drop, timeout, departure or error, and there is no clear cancel case.
3. Prefer Negative when the customer completed verification but stated values conflict with what they were told.
4. Prefer Positive only when verification completes without material mismatch or cancel/drop signals.

Produce:
- a badge with the disposition (tone good for Positive, bad for Negative and Call Cancel, warn for Call Drop)
- a key_value with Category, Subcategory, Confidence (percentage) and, for Negative only, Mismatch fields
- a list of short, concrete reasons drawn from the transcript, responses and earlier analysis
- a callout with one short underwriter-facing sentence`,
	},
	{
		id: "memory_recall",
		title: "Memory recall assessment",
		inputs: ["memory_test", "transcript"],
		instructions: `Assess delayed verbal recall after a memory encoding test.

Stimulus shown to the candidate (labels/ids): {{memory_test}}

Transcript:
{{transcript}}

Compare what the candidate said after the encoding step against the stimulus image labels. Be generous with synonyms and paraphrases (e.g. "apple" / "a red apple"). Ignore agent speech when scoring recall.

Produce:
- a badge: "PASS" (tone good) when most items were recalled, "PARTIAL" (tone warn) when some were recalled, or "FAIL" (tone bad) when few/none were recalled
- a key_value with: Items shown, Items recalled, Recall rate (percentage)
- a list of recalled items and a list of missed items
- a callout with one short clinician-facing sentence`,
	},
	{
		id: "clock_drawing",
		title: "Clock drawing assessment",
		inputs: ["clock_drawing_image"],
		instructions: `Score the clock-drawing cognitive test from {{clock_drawing_image}}.
The expected prompt is typically to draw a wall clock showing 11:10 (ten past eleven).

Evaluate:
- Contour: a roughly circular clock face
- Numbers: presence and roughly correct placement of 1–12
- Hands: two hands; hour hand toward 11, minute hand toward 2 (for 11:10)

Produce:
- a badge: "PASS" (tone good), "PARTIAL" (tone warn), or "FAIL" (tone bad)
- a key_value with Contour (0–1), Numbers (0–1), Hands (0–1), and overall Confidence (percentage)
- a list of short observations (e.g. "circle closed", "numbers crowded on one side", "hands reversed")
- a callout with one short clinician-facing sentence
- an image block with ref "clock_drawing_image"`,
	},
];

/** Section presets seeded on new agents (liveness / vitals are toggles). */
export const DEFAULT_POST_PROCESSING_PRESET_IDS: readonly PostProcessingPresetId[] =
	[
		"id_extraction",
		"media_integrity",
		"disposition",
		"memory_recall",
		"clock_drawing",
	];

export function getPostProcessingPreset(
	id: PostProcessingPresetId,
): PostProcessingPreset | undefined {
	return POST_PROCESSING_PRESETS.find((preset) => preset.id === id);
}
