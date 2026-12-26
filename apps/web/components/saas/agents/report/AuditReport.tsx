"use client";

import { cn } from "@repo/ui/utils";
import type { PostProcessingReportAudit } from "@repo/utils";
import { formatClock, formatRange, humanize } from "./format";
import {
	Pill,
	ReportCard,
	ReportTable,
	resultTone,
	SubSection,
} from "./primitives";

const TRACK_COLORS: Record<
	PostProcessingReportAudit["timeline"]["tracks"][number]["id"],
	string
> = {
	phases: "bg-primary",
	review: "bg-destructive",
	gaze: "bg-amber-500",
	extra_person: "bg-foreground/70",
};

function SessionTimeline({
	timeline,
}: {
	timeline: PostProcessingReportAudit["timeline"];
}) {
	const percent = (sec: number) =>
		Math.min(100, Math.max(0, (sec / timeline.durationSec) * 100));
	return (
		<div className="space-y-1.5">
			{timeline.tracks.map((track) => (
				<div key={track.id} className="flex items-center gap-3">
					<span className="w-28 shrink-0 text-xs text-muted-foreground">
						{track.label}
					</span>
					<div className="relative h-3 flex-1 overflow-hidden rounded-sm bg-muted">
						{track.intervals.map((interval, index) => (
							<span
								key={index}
								title={`${formatRange(interval)} · ${interval.label}`}
								className={cn(
									"absolute inset-y-0 min-w-0.5",
									TRACK_COLORS[track.id],
									// Alternate shades so adjacent phases stay distinct.
									track.id === "phases" &&
										index % 2 === 1 &&
										"opacity-60",
								)}
								style={{
									left: `${percent(interval.startSec)}%`,
									width: `${percent(interval.endSec) - percent(interval.startSec)}%`,
								}}
							/>
						))}
					</div>
				</div>
			))}
			<div className="flex justify-between pl-31 text-[11px] text-muted-foreground tabular-nums">
				<span>{formatClock(0)}</span>
				<span>{formatClock(timeline.durationSec)}</span>
			</div>
		</div>
	);
}

export function AuditReport({ audit }: { audit: PostProcessingReportAudit }) {
	const { extraPerson, gaze, lipSync } = audit;
	return (
		<ReportCard
			title="Audit report"
			tag={
				<Pill tone={resultTone(audit.disposition)}>
					{audit.disposition}
				</Pill>
			}
		>
			<p className="text-sm">{audit.insight ?? audit.headline}</p>

			{audit.kpis.length > 0 ? (
				<SubSection title="KPIs">
					<ReportTable
						headers={["KPI", "Result", "Status"]}
						rows={audit.kpis.map((row) => [
							row.kpi,
							row.result,
							row.status,
						])}
					/>
				</SubSection>
			) : null}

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

			{audit.timeline.tracks.length > 0 &&
			audit.timeline.durationSec > 0 ? (
				<SubSection title="Session timeline">
					<SessionTimeline timeline={audit.timeline} />
				</SubSection>
			) : null}

			{audit.reviewMoments.length > 0 ? (
				<SubSection title="Review moments">
					<ReportTable
						headers={[
							"Time",
							"Phase",
							"Score",
							"Flags",
							"What was happening",
						]}
						rows={audit.reviewMoments.map((moment) => [
							formatRange(moment),
							moment.phase ?? "—",
							moment.score,
							moment.flags,
							[
								moment.context,
								moment.speaking
									? `Speaking: ${moment.speaking}`
									: null,
							]
								.filter(Boolean)
								.join(" · ") || "—",
						])}
					/>
				</SubSection>
			) : null}

			{audit.callTimeline.length > 0 ? (
				<SubSection title="Chronological call timeline">
					<ReportTable
						headers={["Time", "Source", "Event"]}
						rows={audit.callTimeline.map((row) => [
							formatClock(row.atSec),
							row.source,
							row.event,
						])}
					/>
				</SubSection>
			) : null}

			{gaze ? (
				<SubSection title="Gaze report">
					{gaze.episodes.length > 0 ? (
						<ReportTable
							headers={[
								"Time",
								"Duration",
								"Direction",
								"Speaking",
							]}
							rows={gaze.episodes.map((row) => [
								formatRange(row),
								`${row.durationSec.toFixed(0)}s`,
								row.direction,
								row.speaking ? humanize(row.speaking) : "—",
							])}
						/>
					) : (
						<p className="text-sm">No sustained looks away.</p>
					)}
				</SubSection>
			) : null}

			{extraPerson ? (
				<SubSection title="Extra person report">
					<p className="text-sm">
						Most people on screen at once:{" "}
						<span
							className={cn(
								"font-semibold",
								extraPerson.maxOnScreen > extraPerson.allowed &&
									"text-destructive",
							)}
						>
							{extraPerson.maxOnScreen}
						</span>
						. Allowed: {extraPerson.allowed}.
					</p>
					{extraPerson.intervals.length > 0 ? (
						<ReportTable
							headers={["Time", "Duration", "People"]}
							rows={extraPerson.intervals.map((row) => [
								formatRange(row),
								`${row.durationSec.toFixed(0)}s`,
								row.people,
							])}
						/>
					) : null}
				</SubSection>
			) : null}

			{lipSync ? (
				<SubSection title="Lip sync report">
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
							Poor turns at{" "}
							{lipSync.poorTurnsSec.map(formatClock).join(", ")}.
						</p>
					) : null}
				</SubSection>
			) : null}
		</ReportCard>
	);
}
