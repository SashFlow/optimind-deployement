"use client";

import type { Block, PostProcessingReport } from "@repo/utils";
import type { ReactNode } from "react";
import { PostProcessingBlocks } from "../PostProcessingBlocks";
import { formatDate, formatLength, formatResponseMs, humanize } from "./format";
import {
	Facts,
	Pill,
	ReportCard,
	ReportTable,
	resultTone,
	SubSection,
} from "./primitives";

/** Render a session file by id, or return null when it is not available. */
export type RenderFile = (fileId: string) => ReactNode;

export function KeyResults({
	kpis,
	renderFile,
}: {
	kpis: PostProcessingReport["kpis"];
	renderFile: RenderFile;
}) {
	const times = kpis.userResponseTime;
	return (
		<ReportCard
			title="Key results"
			tag={<Pill tone={resultTone(kpis.result)}>{kpis.result}</Pill>}
		>
			<Facts
				items={[
					{ label: "Name", value: kpis.name ?? "—" },
					{ label: "Date", value: formatDate(kpis.date) },
					{ label: "Length", value: formatLength(kpis.lengthSec) },
					{ label: "Result", value: kpis.result },
					...(kpis.disposition
						? [{ label: "Disposition", value: kpis.disposition }]
						: []),
					...(times
						? [
								{
									label: "User response time",
									value: `Average ${formatResponseMs(times.avgMs)} · Fastest ${formatResponseMs(times.fastestMs)} · Slowest ${formatResponseMs(times.slowestMs)} · ${times.sampleCount} replies`,
								},
							]
						: []),
					...(kpis.liveness
						? [
								{
									label: "Liveness",
									value: (
										<Pill tone={kpis.liveness.tone}>
											{kpis.liveness.verdict}
										</Pill>
									),
								},
							]
						: []),
				]}
			/>
			{kpis.liveness && kpis.liveness.blocks.length > 0 ? (
				<PostProcessingBlocks
					blocks={kpis.liveness.blocks}
					renderImage={renderFile}
				/>
			) : null}
		</ReportCard>
	);
}

export function SummaryReport({
	summary,
}: {
	summary: PostProcessingReport["summary"];
}) {
	return (
		<ReportCard title="Summary description report">
			<p className="text-sm">{summary.insight}</p>
			{summary.checks.length > 0 ? (
				<SubSection title="Checks">
					<ReportTable
						headers={["Check", "Result", "Status"]}
						rows={summary.checks.map((row) => [
							row.check,
							row.result,
							row.status,
						])}
					/>
				</SubSection>
			) : null}
			<SubSection title="Identifiers">
				<Facts items={summary.identifiers} />
			</SubSection>
		</ReportCard>
	);
}

export function ProctoringNotes({
	notes,
}: {
	notes: NonNullable<PostProcessingReport["proctoringNotes"]>;
}) {
	return (
		<ReportCard title="Proctoring notes">
			<ReportTable
				headers={["Time", "Type", "Action", "Detail"]}
				rows={notes.events.map((event) => [
					formatDate(event.occurredAt),
					humanize(event.type),
					event.action,
					event.detail ?? "—",
				])}
			/>
		</ReportCard>
	);
}

export function Responses({
	responses,
}: {
	responses: NonNullable<PostProcessingReport["responses"]>;
}) {
	return (
		<ReportCard title="User responses">
			<ReportTable
				headers={["Question", "Answer"]}
				rows={responses.rows.map((row) => [row.question, row.answer])}
			/>
		</ReportCard>
	);
}

export function FaceMatch({
	face,
	renderFile,
}: {
	face: NonNullable<PostProcessingReport["faceMatch"]>;
	renderFile: RenderFile;
}) {
	const percent = (value: number | null) =>
		value == null ? "—" : `${value.toFixed(1)}%`;
	const images = [
		{ label: "ID photo", fileId: face.sourceFileId },
		{ label: "Face capture", fileId: face.targetFileId },
	].filter((image) => image.fileId);
	return (
		<ReportCard
			title="Face match"
			tag={
				<Pill tone={face.matched ? "good" : "bad"}>
					{face.matched ? "Match" : "No match"}
				</Pill>
			}
		>
			<Facts
				items={[
					{ label: "Similarity", value: percent(face.similarity) },
					{ label: "Threshold", value: percent(face.threshold) },
					{
						label: "Source confidence",
						value: percent(face.sourceFaceConfidence),
					},
				]}
			/>
			{images.length > 0 ? (
				<div className="grid gap-3 sm:grid-cols-2">
					{images.map((image) => (
						<SubSection key={image.label} title={image.label}>
							{renderFile(image.fileId as string)}
						</SubSection>
					))}
				</div>
			) : null}
		</ReportCard>
	);
}

export function BlocksSection({
	title,
	blocks,
	renderFile,
	footnote,
}: {
	title: string;
	blocks: Block[];
	renderFile: RenderFile;
	footnote?: string;
}) {
	return (
		<ReportCard title={title}>
			<PostProcessingBlocks blocks={blocks} renderImage={renderFile} />
			{footnote ? (
				<p className="text-xs text-muted-foreground">{footnote}</p>
			) : null}
		</ReportCard>
	);
}

export function AdditionalNotes({
	notes,
}: {
	notes: PostProcessingReport["notes"];
}) {
	return (
		<ReportCard title="Additional notes">
			<ReportTable
				headers={["Item", "Note"]}
				rows={notes.map((note) => [note.item, note.reason])}
			/>
		</ReportCard>
	);
}
