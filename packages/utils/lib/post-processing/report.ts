/**
 * The post-processing report: one versioned document per session that the
 * session page, the PDF and the service API all read.
 *
 * Keys are declared in display order. A section that is turned off for the
 * agent is omitted; one that is on but has no data is omitted and explained in
 * `notes`. Times are numbers (seconds or milliseconds, per field name) and
 * dates are ISO strings; formatting belongs to whoever renders the report.
 */
import { z } from "zod";
import type { Block } from "./blocks";

export const REPORT_SCHEMA_VERSION = 1;

export const reportResultSchema = z.enum(["Clear", "Review", "Negative"]);

const toneSchema = z.enum(["good", "warn", "bad", "neutral"]);

/** UI blocks; see `blocks.ts` for the full block shapes. */
const blocksSchema = z.array(z.looseObject({ type: z.string() }));

const intervalSchema = z.object({
	startSec: z.number(),
	endSec: z.number(),
	label: z.string(),
});

const kpisSchema = z.object({
	name: z.string().nullable(),
	/** Email for an organization member, else the end user's identifier. */
	identifier: z.string().nullable().optional(),
	date: z.string().nullable(),
	lengthSec: z.number().nullable(),
	result: reportResultSchema,
	/** Verdict of the agent's own "disposition" section, when configured. */
	disposition: z.string().optional(),
	userResponseTime: z
		.object({
			avgMs: z.number(),
			fastestMs: z.number(),
			slowestMs: z.number(),
			sampleCount: z.number(),
		})
		.optional(),
	liveness: z
		.object({
			verdict: z.string(),
			tone: toneSchema,
			blocks: blocksSchema,
		})
		.optional(),
});

const summarySchema = z.object({
	insight: z.string(),
	/** Short points the reviewer should verify. */
	attention: z.array(z.string()).optional(),
	checks: z.array(
		z.object({
			check: z.string(),
			result: z.string(),
			status: z.string(),
		}),
	),
	identifiers: z.array(z.object({ label: z.string(), value: z.string() })),
});

const auditSchema = z.object({
	mode: z.enum(["audio", "full"]),
	disposition: reportResultSchema,
	headline: z.string(),
	insight: z.string().optional(),
	durationSec: z.number().nullable(),
	kpis: z.array(
		z.object({ kpi: z.string(), result: z.string(), status: z.string() }),
	),
	phases: z.array(
		z.object({
			name: z.string(),
			startSec: z.number(),
			endSec: z.number(),
			checks: z.string(),
		}),
	),
	/** Time-positioned tracks for drawing the session as a bar. */
	timeline: z.object({
		durationSec: z.number(),
		tracks: z.array(
			z.object({
				// "phases" and "review" only appear in reports stored earlier.
				id: z.enum([
					"phases",
					"review",
					"extra_person",
					"background_speech",
					"gaze",
					"lipsync_poor",
				]),
				label: z.string(),
				intervals: z.array(intervalSchema),
			}),
		),
	}),
	reviewMoments: z.array(
		z.object({
			startSec: z.number(),
			endSec: z.number(),
			phase: z.string().optional(),
			score: z.number(),
			flags: z.string(),
			speaking: z.string().optional(),
			context: z.string().optional(),
		}),
	),
	callTimeline: z.array(
		z.object({
			atSec: z.number(),
			source: z.enum(["Audit", "Call"]),
			event: z.string(),
		}),
	),
	gaze: z
		.object({
			episodes: z.array(
				z.object({
					startSec: z.number(),
					endSec: z.number(),
					durationSec: z.number(),
					direction: z.string(),
					speaking: z.string().optional(),
				}),
			),
		})
		.optional(),
	extraPerson: z
		.object({
			allowed: z.number(),
			maxOnScreen: z.number(),
			intervals: z.array(
				z.object({
					startSec: z.number(),
					endSec: z.number(),
					durationSec: z.number(),
					people: z.number(),
				}),
			),
		})
		.optional(),
	lipSync: z
		.object({
			turns: z.number(),
			good: z.number(),
			fair: z.number(),
			poor: z.number(),
			poorTurnsSec: z.array(z.number()),
		})
		.optional(),
});

const transcriptTurnSchema = z.object({
	role: z.string(),
	text: z.string(),
	startMs: z.number().nullable(),
	endMs: z.number().nullable(),
});

export const postProcessingReportSchema = z.object({
	schemaVersion: z.literal(REPORT_SCHEMA_VERSION),
	sessionId: z.string(),
	generatedAt: z.string(),
	kpis: kpisSchema,
	summary: summarySchema,
	audit: auditSchema.optional(),
	proctoringNotes: z
		.object({
			events: z.array(
				z.object({
					type: z.string(),
					action: z.string(),
					detail: z.string().nullable(),
					occurredAt: z.string().nullable(),
				}),
			),
		})
		.optional(),
	transcript: z.object({ turns: z.array(transcriptTurnSchema) }).optional(),
	translatedTranscript: z
		.object({
			language: z.literal("en"),
			turns: z.array(transcriptTurnSchema),
		})
		.optional(),
	responses: z
		.object({
			rows: z.array(
				z.object({ question: z.string(), answer: z.string() }),
			),
		})
		.optional(),
	faceMatch: z
		.object({
			matched: z.boolean(),
			similarity: z.number().nullable(),
			threshold: z.number().nullable(),
			sourceFaceConfidence: z.number().nullable(),
			/** Session file ids of the ID photo and the live face capture. */
			sourceFileId: z.string().nullable(),
			targetFileId: z.string().nullable(),
		})
		.optional(),
	vitals: z
		.object({
			metrics: z.array(
				z.object({ label: z.string(), value: z.string() }),
			),
			blocks: blocksSchema,
		})
		.optional(),
	customSections: z
		.array(
			z.object({
				id: z.string(),
				title: z.string(),
				blocks: blocksSchema,
			}),
		)
		.optional(),
	notes: z.array(z.object({ item: z.string(), reason: z.string() })),
});

type ParsedReport = z.infer<typeof postProcessingReportSchema>;

type WithBlocks<T> = Omit<T, "blocks"> & { blocks: Block[] };

export type ReportResult = z.infer<typeof reportResultSchema>;
export type PostProcessingReport = Omit<
	ParsedReport,
	"kpis" | "vitals" | "customSections"
> & {
	kpis: Omit<ParsedReport["kpis"], "liveness"> & {
		liveness?: WithBlocks<NonNullable<ParsedReport["kpis"]["liveness"]>>;
	};
	vitals?: WithBlocks<NonNullable<ParsedReport["vitals"]>>;
	customSections?: WithBlocks<
		NonNullable<ParsedReport["customSections"]>[number]
	>[];
};
export type PostProcessingReportAudit = NonNullable<
	PostProcessingReport["audit"]
>;

/** Read a stored report; null when missing or from an unknown version. */
export function parsePostProcessingReport(
	value: unknown,
): PostProcessingReport | null {
	const parsed = postProcessingReportSchema.safeParse(value);
	return parsed.success
		? (parsed.data as unknown as PostProcessingReport)
		: null;
}
