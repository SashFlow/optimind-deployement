"use client";

import { cn } from "@repo/ui/utils";
import type { PostProcessingReportAudit } from "@repo/utils";
import { ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { formatClock, formatLength, formatRange, humanize } from "./format";
import {
	Pill,
	ReportSection,
	ReportTable,
	resultTone,
	SubSection,
	statusTone,
} from "./primitives";

type Timeline = PostProcessingReportAudit["timeline"];

const TRACK_COLORS: Record<Timeline["tracks"][number]["id"], string> = {
	phases: "bg-primary",
	review: "bg-destructive",
	extra_person: "bg-destructive",
	background_speech: "bg-amber-500",
	gaze: "bg-primary",
	lipsync_poor: "bg-foreground/70",
};

const HIGH_PRIORITY_SCORE = 5;
const MOMENTS_SHOWN = 5;

function SessionTimeline({ timeline }: { timeline: Timeline }) {
	const percent = (sec: number) =>
		Math.min(100, Math.max(0, (sec / timeline.durationSec) * 100));
	return (
		<div className="space-y-2">
			{timeline.tracks.map((track) => {
				const unchecked = track.label.endsWith("(not checked)");
				const total = track.intervals.reduce(
					(sum, item) => sum + item.endSec - item.startSec,
					0,
				);
				return (
					<div
						key={track.id}
						className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-sm sm:grid-cols-[10rem_1fr_5.5rem]"
					>
						<span className="font-medium">
							{track.label.replace(" (not checked)", "")}
						</span>
						<div className="relative order-last col-span-2 h-5 overflow-hidden rounded-[3px] bg-muted sm:order-none sm:col-span-1">
							{track.intervals.map((interval, index) => (
								<span
									key={index}
									title={`${formatRange(interval)} · ${interval.label}`}
									className={cn(
										"absolute inset-y-0 min-w-0.5",
										TRACK_COLORS[track.id],
									)}
									style={{
										left: `${percent(interval.startSec)}%`,
										width: `${percent(interval.endSec) - percent(interval.startSec)}%`,
									}}
								/>
							))}
						</div>
						<span className="text-right text-muted-foreground tabular-nums">
							{unchecked
								? "Not checked"
								: track.intervals.length === 0
									? "None"
									: formatLength(Math.max(1, total))}
						</span>
					</div>
				);
			})}
			<div className="grid gap-x-3 sm:grid-cols-[10rem_1fr_5.5rem]">
				<div className="flex justify-between text-xs text-muted-foreground tabular-nums sm:col-start-2">
					<span>{formatClock(0)}</span>
					<span>{formatClock(timeline.durationSec)}</span>
				</div>
			</div>
		</div>
	);
}

function ReviewMoments({
	moments,
}: {
	moments: PostProcessingReportAudit["reviewMoments"];
}) {
	const [showAll, setShowAll] = useState(false);
	const shown = showAll ? moments : moments.slice(0, MOMENTS_SHOWN);
	return (
		<SubSection title="Moments to review">
			<ol className="divide-y border-y">
				{shown.map((moment, index) => (
					<li
						key={index}
						className="grid gap-x-4 gap-y-1 py-3 text-sm sm:grid-cols-[10rem_1fr_auto]"
					>
						<div className="tabular-nums">
							<p className="font-medium">{formatRange(moment)}</p>
							<p className="text-muted-foreground">
								{moment.phase}
							</p>
						</div>
						<div className="space-y-1">
							<p className="font-medium">{moment.flags}</p>
							{moment.context ? (
								<p className="max-w-prose text-muted-foreground">
									{moment.context}
								</p>
							) : null}
						</div>
						<div>
							<Pill
								tone={
									moment.score >= HIGH_PRIORITY_SCORE
										? "bad"
										: "warn"
								}
							>
								{moment.score >= HIGH_PRIORITY_SCORE
									? "High"
									: "Check"}
							</Pill>
						</div>
					</li>
				))}
			</ol>
			{moments.length > MOMENTS_SHOWN ? (
				<button
					type="button"
					className="rounded text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring"
					onClick={() => setShowAll(!showAll)}
				>
					{showAll
						? "Show fewer"
						: `Show all ${moments.length} moments`}
				</button>
			) : null}
		</SubSection>
	);
}

export function AuditReport({ audit }: { audit: PostProcessingReportAudit }) {
	const { extraPerson, gaze, lipSync } = audit;
	return (
		<ReportSection
			title="Video audit"
			tag={
				<Pill tone={resultTone(audit.disposition)}>
					{audit.disposition}
				</Pill>
			}
		>
			{audit.kpis.length > 0 ? (
				<dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
					{audit.kpis.map((row) => (
						<div key={row.kpi} className="space-y-1">
							<dt className="flex items-center gap-2 text-muted-foreground">
								{row.kpi}
								{statusTone(row.status) === "good" ? null : (
									<Pill tone={statusTone(row.status)}>
										{row.status}
									</Pill>
								)}
							</dt>
							<dd className="font-medium">{row.result}</dd>
						</div>
					))}
				</dl>
			) : null}

			{audit.timeline.tracks.length > 0 &&
			audit.timeline.durationSec > 0 ? (
				<SubSection title="Session timeline">
					<SessionTimeline timeline={audit.timeline} />
				</SubSection>
			) : null}

			{audit.reviewMoments.length > 0 ? (
				<ReviewMoments moments={audit.reviewMoments} />
			) : null}

			<details className="group">
				<summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-semibold">
					<ChevronRightIcon className="size-4 transition-transform group-open:rotate-90" />
					Detailed measurements
				</summary>
				<div className="mt-4 space-y-6">
					{audit.phases.length > 0 ? (
						<SubSection title="Session phases">
							<ReportTable
								headers={["Phase", "Time", "Checks applied"]}
								rows={audit.phases.map((phase) => [
									phase.name,
									formatRange(phase),
									phase.checks,
								])}
							/>
						</SubSection>
					) : null}
					{gaze && gaze.episodes.length > 0 ? (
						<SubSection title="Looks away">
							<ReportTable
								headers={[
									"Time",
									"Duration",
									"Direction",
									"Speaking",
								]}
								rows={gaze.episodes.map((row) => [
									formatRange(row),
									formatLength(row.durationSec),
									humanize(row.direction),
									row.speaking ? humanize(row.speaking) : "—",
								])}
							/>
						</SubSection>
					) : null}
					{extraPerson && extraPerson.intervals.length > 0 ? (
						<SubSection title="Extra people">
							<ReportTable
								headers={["Time", "Duration", "Most people"]}
								rows={extraPerson.intervals.map((row) => [
									formatRange(row),
									formatLength(row.durationSec),
									row.people,
								])}
							/>
						</SubSection>
					) : null}
					{lipSync ? (
						<SubSection title="Lip sync">
							<ReportTable
								headers={["Turns", "Good", "Fair", "Poor"]}
								rows={[
									[
										lipSync.turns,
										lipSync.good,
										lipSync.fair,
										lipSync.poor,
									],
								]}
							/>
							{lipSync.poorTurnsSec.length > 0 ? (
								<p className="text-sm text-muted-foreground">
									Poor at{" "}
									{lipSync.poorTurnsSec
										.map(formatClock)
										.join(", ")}
								</p>
							) : null}
						</SubSection>
					) : null}
				</div>
			</details>
		</ReportSection>
	);
}
