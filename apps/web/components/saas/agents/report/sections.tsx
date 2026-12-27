"use client";

import type { Block, PostProcessingReport } from "@repo/utils";
import type { ReactNode } from "react";
import { PostProcessingBlocks } from "../PostProcessingBlocks";
import { formatDate, formatLength, formatResponseMs, humanize } from "./format";
import {
	Facts,
	Pill,
	ReportSection,
	ReportTable,
	resultTone,
	SubSection,
	statusTone,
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
		<section className="space-y-5 px-5 py-6 md:px-8">
			<div className="space-y-1">
				<div className="flex flex-wrap items-center gap-3">
					<h2 className="text-2xl font-bold break-all">
						{kpis.name ?? "Unnamed user"}
					</h2>
					<Pill tone={resultTone(kpis.result)}>{kpis.result}</Pill>
				</div>
				{kpis.identifier && kpis.identifier !== kpis.name ? (
					<p className="text-sm break-all text-muted-foreground">
						{kpis.identifier}
					</p>
				) : null}
			</div>
			<Facts
				items={[
					{ label: "Date", value: formatDate(kpis.date) },
					{ label: "Length", value: formatLength(kpis.lengthSec) },
					...(kpis.disposition
						? [{ label: "Disposition", value: kpis.disposition }]
						: []),
					...(times
						? [
								{
									label: "Average response time",
									value: `${formatResponseMs(times.avgMs)} (${formatResponseMs(times.fastestMs)} to ${formatResponseMs(times.slowestMs)}, ${times.sampleCount} replies)`,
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
		</section>
	);
}

export function SummaryReport({
	summary,
}: {
	summary: PostProcessingReport["summary"];
}) {
	return (
		<ReportSection title="Summary">
			{summary.insight ? (
				<p className="text-sm leading-relaxed whitespace-pre-line">
					{summary.insight}
				</p>
			) : null}
			{summary.attention && summary.attention.length > 0 ? (
				<SubSection title="What to check">
					<ul className="max-w-prose list-disc space-y-1 pl-5 text-sm">
						{summary.attention.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</SubSection>
			) : null}
			{summary.checks.length > 0 ? (
				<ReportTable
					headers={["Check", "Result", "Status"]}
					rows={summary.checks.map((row) => [
						row.check,
						row.result,
						<Pill key={row.check} tone={statusTone(row.status)}>
							{row.status}
						</Pill>,
					])}
				/>
			) : null}
		</ReportSection>
	);
}

export function Identifiers({
	identifiers,
}: {
	identifiers: PostProcessingReport["summary"]["identifiers"];
}) {
	return (
		<ReportSection title="Identifiers">
			<Facts items={identifiers} />
		</ReportSection>
	);
}

export function ProctoringNotes({
	notes,
}: {
	notes: NonNullable<PostProcessingReport["proctoringNotes"]>;
}) {
	return (
		<ReportSection title="Proctoring notes">
			<ReportTable
				headers={["Time", "Type", "Action", "Detail"]}
				rows={notes.events.map((event) => [
					formatDate(event.occurredAt),
					humanize(event.type),
					event.action,
					event.detail ?? "—",
				])}
			/>
		</ReportSection>
	);
}

export function Responses({
	responses,
}: {
	responses: NonNullable<PostProcessingReport["responses"]>;
}) {
	return (
		<ReportSection title="User responses">
			<ReportTable
				headers={["Question", "Answer"]}
				rows={responses.rows.map((row) => [row.question, row.answer])}
			/>
		</ReportSection>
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
		<ReportSection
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
		</ReportSection>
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
		<ReportSection title={title}>
			<PostProcessingBlocks blocks={blocks} renderImage={renderFile} />
			{footnote ? (
				<p className="text-xs text-muted-foreground">{footnote}</p>
			) : null}
		</ReportSection>
	);
}

export function AdditionalNotes({
	notes,
}: {
	notes: PostProcessingReport["notes"];
}) {
	return (
		<ReportSection title="Not available">
			<ReportTable
				headers={["Item", "Note"]}
				rows={notes.map((note) => [note.item, note.reason])}
			/>
		</ReportSection>
	);
}
