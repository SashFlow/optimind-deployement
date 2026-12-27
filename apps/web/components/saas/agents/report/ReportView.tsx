"use client";

import type { PostProcessingReport } from "@repo/utils";
import type { ReactNode } from "react";
import { AuditReport } from "./AuditReport";
import { ReportSection } from "./primitives";
import {
	AdditionalNotes,
	BlocksSection,
	FaceMatch,
	Identifiers,
	KeyResults,
	ProctoringNotes,
	type RenderFile,
	Responses,
	SummaryReport,
} from "./sections";

type Turns = NonNullable<PostProcessingReport["transcript"]>["turns"];

/** The report in its fixed order; the PDF draws the same sections. */
export function ReportView({
	report,
	renderFile,
	renderTranscript,
}: {
	report: PostProcessingReport;
	renderFile: RenderFile;
	renderTranscript: (turns: Turns) => ReactNode;
}) {
	return (
		<div className="divide-y rounded-xl border bg-card shadow-xs">
			<KeyResults kpis={report.kpis} renderFile={renderFile} />
			<SummaryReport summary={report.summary} />
			{report.audit ? <AuditReport audit={report.audit} /> : null}
			{report.proctoringNotes ? (
				<ProctoringNotes notes={report.proctoringNotes} />
			) : null}
			{report.transcript ? (
				<ReportSection title="Transcript">
					{renderTranscript(report.transcript.turns)}
				</ReportSection>
			) : null}
			{report.translatedTranscript ? (
				<ReportSection title="Translated transcript (English)">
					{renderTranscript(report.translatedTranscript.turns)}
				</ReportSection>
			) : null}
			{report.responses ? (
				<Responses responses={report.responses} />
			) : null}
			<Identifiers identifiers={report.summary.identifiers} />
			{report.faceMatch ? (
				<FaceMatch face={report.faceMatch} renderFile={renderFile} />
			) : null}
			{report.vitals ? (
				<BlocksSection
					title="Vitals"
					blocks={report.vitals.blocks}
					renderFile={renderFile}
					footnote="These figures are visual estimates for triage. They are not clinical measurements."
				/>
			) : null}
			{report.customSections?.map((section) => (
				<BlocksSection
					key={section.id}
					title={section.title}
					blocks={section.blocks}
					renderFile={renderFile}
				/>
			))}
			{report.notes.length > 0 ? (
				<AdditionalNotes notes={report.notes} />
			) : null}
		</div>
	);
}
