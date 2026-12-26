import type {
	Block,
	PostProcessingAuditSummary,
	PostProcessingResult,
	PostProcessingSectionResult,
} from "@repo/utils";

export type ReportIdentifier = {
	label: string;
	value: string;
};

export type ReportResultRow = {
	check: string;
	result: string;
	status: string;
};

export type UnavailableItem = {
	item: string;
	reason: string;
};

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function asString(value: unknown): string | null {
	if (typeof value === "string" && value.trim()) {
		return value.trim();
	}
	if (typeof value === "number" && Number.isFinite(value)) {
		return String(value);
	}
	return null;
}

function maskDocumentNumber(value: string) {
	const digits = value.replace(/\D/g, "");
	if (digits.length >= 4) {
		return `xxxx xxxx ${digits.slice(-4)}`;
	}
	return value;
}

function walkBlocks(blocks: Block[], visit: (block: Block) => void) {
	for (const block of blocks) {
		visit(block);
		if (block.type === "columns") {
			for (const column of block.columns) {
				walkBlocks(column, visit);
			}
		}
	}
}

function findBadge(blocks: Block[]): string | null {
	for (const block of blocks) {
		if (block.type === "badge" && block.text.trim()) {
			return block.text;
		}
		if (block.type === "columns") {
			for (const column of block.columns) {
				const nested = findBadge(column);
				if (nested) {
					return nested;
				}
			}
		}
	}
	return null;
}

export function sectionBadge(
	section?: PostProcessingSectionResult | null,
): string | null {
	if (!section || section.status !== "completed") {
		return null;
	}
	return findBadge(section.blocks);
}

export function sectionPairs(section?: PostProcessingSectionResult | null) {
	const pairs = new Map<string, string>();
	if (!section || section.status !== "completed") {
		return pairs;
	}
	walkBlocks(section.blocks, (block) => {
		if (block.type === "key_value") {
			for (const pair of block.pairs) {
				pairs.set(pair.label.trim().toLowerCase(), pair.value);
			}
		}
		if (block.type === "stats") {
			for (const stat of block.stats) {
				pairs.set(stat.label.trim().toLowerCase(), stat.value);
			}
		}
	});
	return pairs;
}

function findCallout(blocks: Block[]): string | null {
	for (const block of blocks) {
		if (
			(block.type === "callout" || block.type === "paragraph") &&
			block.text.trim()
		) {
			return block.text;
		}
		if (block.type === "columns") {
			for (const column of block.columns) {
				const nested = findCallout(column);
				if (nested) {
					return nested;
				}
			}
		}
	}
	return null;
}

export function sectionCallout(
	section?: PostProcessingSectionResult | null,
): string | null {
	if (!section || section.status !== "completed") {
		return null;
	}
	return findCallout(section.blocks);
}

function pairValue(pairs: Map<string, string>, ...labels: string[]) {
	for (const label of labels) {
		const value = pairs.get(label.toLowerCase());
		if (value && value !== "—") {
			return value;
		}
	}
	return null;
}

export function splitReportSections(sections: PostProcessingSectionResult[]) {
	return {
		liveness: sections.find((section) => section.id === "face_liveness"),
		vitals: sections.find((section) => section.id === "body_assessment"),
		custom: sections.filter(
			(section) =>
				section.id !== "face_liveness" &&
				section.id !== "body_assessment",
		),
		disposition: sections.find((section) => section.id === "disposition"),
		idExtraction: sections.find(
			(section) => section.id === "id_extraction",
		),
	};
}

export function buildIdentifiers(args: {
	sessionId: string;
	agentName?: string | null;
	endUserName?: string | null;
	endUserEmail?: string | null;
	endUserIdentity?: string | null;
	channel?: string | null;
	startedAt?: Date | string | null;
	endedAt?: Date | string | null;
	durationLabel: string;
	startedLabel: string;
	endedLabel: string;
	metadata?: unknown;
	idExtraction?: PostProcessingSectionResult | null;
}): ReportIdentifier[] {
	const metadata = asRecord(args.metadata);
	const ocr = asRecord(metadata.idCardOcr);
	const okyc = asRecord(metadata.aadhaarOkyc);
	const ekyc = asRecord(okyc.ekyc);
	const pairs = sectionPairs(args.idExtraction);
	const rows: ReportIdentifier[] = [
		{ label: "Session", value: args.sessionId },
		{ label: "Agent", value: args.agentName || "—" },
		{ label: "Applicant", value: args.endUserName || "—" },
		{
			label: "Account",
			value: args.endUserEmail || args.endUserIdentity || "—",
		},
		{ label: "Channel", value: args.channel || "—" },
		{ label: "Started", value: args.startedLabel },
		{ label: "Ended", value: args.endedLabel },
		{ label: "Duration", value: args.durationLabel },
	];

	const idName =
		pairValue(pairs, "full name", "name") ||
		asString(ocr.fullName) ||
		asString(ocr.name) ||
		asString(ekyc.name);
	const dob =
		pairValue(pairs, "date of birth", "dob") ||
		asString(ocr.dateOfBirth) ||
		asString(ocr.dob) ||
		asString(ekyc.dob) ||
		asString(ekyc.dateOfBirth);
	const gender =
		pairValue(pairs, "sex", "gender") ||
		asString(ocr.gender) ||
		asString(ocr.sex) ||
		asString(ekyc.gender);
	const documentNumber =
		pairValue(pairs, "document number", "aadhaar", "id number") ||
		asString(ocr.documentNumber) ||
		asString(okyc.aadhaarLast4);
	const documentType =
		pairValue(pairs, "document type") || asString(ocr.documentType);
	const ocrConfidence =
		pairValue(pairs, "ocr confidence") || asString(ocr.confidence);

	if (idName) {
		rows.push({ label: "ID name", value: idName });
	}
	if (dob) {
		rows.push({ label: "Date of birth", value: dob });
	}
	if (gender) {
		rows.push({ label: "Gender", value: gender });
	}
	if (documentType) {
		rows.push({ label: "Document type", value: documentType });
	}
	if (documentNumber) {
		rows.push({
			label: "Document number",
			value: maskDocumentNumber(documentNumber),
		});
	}
	if (ocrConfidence) {
		rows.push({ label: "OCR confidence", value: ocrConfidence });
	}
	if (okyc.verifiedAt || ekyc.name) {
		rows.push({
			label: "Aadhaar eKYC",
			value: [
				asString(ekyc.name),
				asString(ekyc.dob) || asString(ekyc.dateOfBirth),
				okyc.aadhaarLast4 ? `xxxx-xxxx-${okyc.aadhaarLast4}` : null,
				okyc.verifiedAt ? "verified" : null,
			]
				.filter(Boolean)
				.join(" · "),
		});
	}
	return rows;
}

export function buildResultRows(args: {
	result: PostProcessingResult;
	livenessOn: boolean;
	vitalsOn: boolean;
}): ReportResultRow[] {
	const split = splitReportSections(args.result.sections);
	const rows: ReportResultRow[] = [];
	const disposition = sectionBadge(split.disposition);
	if (disposition) {
		rows.push({
			check: "System disposition",
			result: disposition,
			status: /positive|pass|complete/i.test(disposition)
				? "Pass"
				: /drop|cancel|negative|fail/i.test(disposition)
					? "Review"
					: "Recorded",
		});
	}
	for (const section of split.custom) {
		if (section.id === "disposition" || section.status !== "completed") {
			continue;
		}
		rows.push({
			check: section.title,
			result:
				sectionBadge(section) || sectionCallout(section) || "Completed",
			status: "Complete",
		});
	}
	if (args.result.faceMatching?.status === "completed") {
		const face = args.result.faceMatching;
		rows.push({
			check: "Face match",
			result: `${face.matched ? "Match" : "No match"}${
				face.similarity != null
					? ` · ${face.similarity.toFixed(1)}%`
					: ""
			}`,
			status: face.matched ? "Pass" : "Review",
		});
	}
	if (args.livenessOn && split.liveness?.status === "completed") {
		const badge = sectionBadge(split.liveness);
		rows.push({
			check: "Liveness",
			result: badge || "Completed",
			status: /fail/i.test(badge ?? "") ? "Review" : "Pass",
		});
	}
	if (args.vitalsOn && split.vitals?.status === "completed") {
		const pairs = sectionPairs(split.vitals);
		const hr = pairValue(pairs, "heart rate", "heart rate (bpm)");
		const bmi = pairValue(pairs, "bmi");
		rows.push({
			check: "Vitals",
			result:
				[hr ? `Heart rate ${hr}` : null, bmi ? `BMI ${bmi}` : null]
					.filter(Boolean)
					.join(" · ") || "Completed",
			status: "Complete",
		});
	}
	if (args.result.userResponseTime?.status === "completed") {
		const rt = args.result.userResponseTime;
		rows.push({
			check: "User response time",
			result:
				rt.avgMs != null
					? `Average ${(rt.avgMs / 1000).toFixed(1)}s across ${rt.sampleCount ?? 0} replies`
					: "Completed",
			status: (rt.slowestMs ?? 0) >= 15_000 ? "Watch" : "Pass",
		});
	}
	if (args.result.sessionAudit?.status === "completed") {
		const summary = args.result.sessionAudit.summary;
		const disposition =
			summary?.disposition ??
			((summary?.highPriorityCount ?? 0) > 0
				? "Negative"
				: (summary?.moments.length ?? 0) > 0
					? "Review"
					: "Clear");
		rows.push({
			check: "Video audit",
			result: summary?.headline || "Completed",
			status: disposition === "Clear" ? "Pass" : "Review",
		});
	}
	return rows;
}

export function buildSummaryInsight(args: {
	result: PostProcessingResult;
	results: ReportResultRow[];
	applicant?: string | null;
}): string {
	const split = splitReportSections(args.result.sections);
	const disposition = sectionBadge(split.disposition);
	const audit = args.result.sessionAudit?.summary;
	const parts: string[] = [];
	if (args.applicant) {
		parts.push(
			`This report covers the verification session for ${args.applicant}.`,
		);
	}
	if (disposition) {
		parts.push(`The system disposition is ${disposition}.`);
	}
	const auditDisposition =
		audit?.disposition ??
		((audit?.highPriorityCount ?? 0) > 0
			? "Negative"
			: (audit?.moments.length ?? 0) > 0
				? "Review"
				: audit
					? "Clear"
					: null);
	if (auditDisposition && auditDisposition !== "Clear") {
		parts.push(
			`The video audit disposition is ${auditDisposition}. ${audit?.insight ?? audit?.headline ?? ""}`.trim(),
		);
	} else if (auditDisposition === "Clear") {
		parts.push("The video audit found no material review moments.");
	}
	const reviews = args.results.filter(
		(row) => row.status === "Review" || row.status === "Watch",
	);
	if (reviews.length > 0) {
		parts.push(
			`Checks that need attention: ${reviews.map((row) => row.check).join(", ")}.`,
		);
	} else if (args.results.length > 0) {
		parts.push(
			"The remaining completed checks did not raise a review flag.",
		);
	}
	return parts.join(" ");
}

export function collectUnavailable(args: {
	result: PostProcessingResult;
	livenessOn: boolean;
	vitalsOn: boolean;
	transcriptCount: number;
	responseCount: number;
	proctorCount: number;
	/** Which optional sections the agent asked for. All on by default. */
	include?: {
		transcript: boolean;
		user_responses: boolean;
		proctor_notes: boolean;
	};
}): UnavailableItem[] {
	const items: UnavailableItem[] = [];
	const split = splitReportSections(args.result.sections);
	for (const section of args.result.sections) {
		if (section.status === "skipped") {
			items.push({
				item: section.title,
				reason:
					section.error ||
					(section.missingVariables.length > 0
						? `Missing ${section.missingVariables.join(", ")}.`
						: "Required session data was not available."),
			});
		} else if (section.status === "failed") {
			items.push({
				item: section.title,
				reason: section.error || "This section could not be completed.",
			});
		} else if (section.missingVariables.length > 0) {
			items.push({
				item: section.title,
				reason: `Some inputs were missing: ${section.missingVariables.join(", ")}.`,
			});
		}
	}
	if (
		args.result.faceMatching &&
		args.result.faceMatching.status !== "completed"
	) {
		items.push({
			item: "Face match",
			reason:
				args.result.faceMatching.error ||
				"Face match could not be completed.",
		});
	}
	if (args.livenessOn && split.liveness?.status !== "completed") {
		items.push({
			item: "Liveness",
			reason:
				split.liveness?.error ||
				"Liveness was enabled but no result was produced.",
		});
	}
	if (args.vitalsOn && split.vitals?.status !== "completed") {
		items.push({
			item: "Vitals",
			reason:
				split.vitals?.error ||
				"Vitals were enabled but no result was produced.",
		});
	}
	if (
		args.result.userResponseTime &&
		args.result.userResponseTime.status !== "completed"
	) {
		items.push({
			item: "User response time",
			reason:
				args.result.userResponseTime.error ||
				"Response times could not be computed.",
		});
	}
	if (
		args.result.sessionAudit &&
		args.result.sessionAudit.status !== "completed"
	) {
		items.push({
			item: "Audit report",
			reason:
				args.result.sessionAudit.error ||
				"The session audit could not be completed.",
		});
	}
	if (args.include?.transcript !== false && args.transcriptCount === 0) {
		items.push({
			item: "Full transcript",
			reason: "No transcript was stored for this session.",
		});
	}
	if (args.include?.user_responses !== false && args.responseCount === 0) {
		items.push({
			item: "User responses",
			reason: "No questionnaire answers were stored for this session.",
		});
	}
	if (args.include?.proctor_notes !== false && args.proctorCount === 0) {
		items.push({
			item: "Proctoring notes",
			reason: "No proctoring events were recorded for this session.",
		});
	}
	if (args.result.error) {
		items.push({
			item: "Report run",
			reason: args.result.error,
		});
	}
	const seen = new Set<string>();
	return items.filter((item) => {
		const key = `${item.item.toLowerCase()}|${item.reason}`;
		if (seen.has(key)) {
			return false;
		}
		seen.add(key);
		return true;
	});
}

export function rebuildAuditSummary(
	summary: PostProcessingAuditSummary | undefined,
	stages: {
		transcript?: unknown;
		attribution?: unknown;
		humanCount?: unknown;
		lipsync?: unknown;
		gaze?: unknown;
		durationSec?: number | null;
	} | null,
	mode: "audio" | "full",
	build: (
		audit: unknown,
		mode: "audio" | "full",
	) => PostProcessingAuditSummary,
): PostProcessingAuditSummary | undefined {
	if (
		stages &&
		(stages.transcript || stages.attribution || stages.humanCount)
	) {
		return build(
			{
				video_duration_sec: stages.durationSec ?? summary?.durationSec,
				transcript: stages.transcript,
				attribution: stages.attribution,
				human_count: stages.humanCount,
				lipsync: stages.lipsync,
				gaze: stages.gaze,
			},
			mode,
		);
	}
	return summary;
}
