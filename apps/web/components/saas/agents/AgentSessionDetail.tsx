"use client";

import { Button } from "@repo/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@repo/ui/dialog";
import { cn } from "@repo/ui/utils";
import {
	isSectionedPostProcessingResult,
	type PostProcessingAuditSummary,
} from "@repo/utils";
import type { ColumnDef } from "@tanstack/react-table";
import {
	BracesIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	ClockIcon,
	DownloadIcon,
	ExternalLinkIcon,
	FileAudioIcon,
	FileIcon,
	FileTextIcon,
	FileVideoIcon,
	LoaderCircleIcon,
	MessageSquareTextIcon,
	RadioIcon,
	RefreshCwIcon,
	VideoIcon,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { MetricKpiCard } from "@/components/saas/app/dashboard/MetricKpiCard";
import { PAGE_SIZE } from "@/components/saas/shared/Pagination";
import {
	DataTable,
	DataTableTypeBadge,
} from "@/components/saas/shared/StandardDataTable";
import type { SessionDetail } from "./lib/hooks";
import {
	useAgentSessionsQuery,
	useRerunPostProcessingMutation,
} from "./lib/hooks";
import { PostProcessingBlocks } from "./PostProcessingBlocks";
import { AssistantTranscriptThread } from "./transcript/AssistantTranscriptThread";
import { sessionSegmentsToThreadMessages } from "./transcript/mapTranscriptMessages";

function formatDateTime(value: string | Date | null | undefined) {
	if (!value) {
		return "—";
	}
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) {
		return String(value);
	}
	return new Intl.DateTimeFormat(undefined, {
		dateStyle: "medium",
		timeStyle: "medium",
	}).format(date);
}

function formatDuration(ms: number | null | undefined) {
	if (ms == null || ms < 0) {
		return "—";
	}
	const totalSeconds = Math.round(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;
	if (hours > 0) {
		return `${hours}h ${minutes}m ${seconds}s`;
	}
	if (minutes > 0) {
		return `${minutes}m ${seconds}s`;
	}
	return `${seconds}s`;
}

function isHttpUrl(url: string) {
	return /^https?:\/\//i.test(url);
}

function isAudioUrl(url: string) {
	return /\.(mp3|wav|m4a|aac|ogg|flac)(\?|#|$)/i.test(url);
}

function isAudioRecording(job: {
	audioOnly?: boolean | null;
	playableContentType?: string | null;
	fileUrl?: string | null;
	outputUrls?: string[] | null;
	playableUrl?: string | null;
}) {
	if (job.audioOnly === true) {
		return true;
	}
	if (job.playableContentType?.startsWith("audio/")) {
		return true;
	}
	const candidates = [
		job.playableUrl,
		job.fileUrl,
		...(job.outputUrls ?? []),
	].filter((url): url is string => Boolean(url));
	return candidates.some(isAudioUrl);
}

function isCompositeEgressJob(job: { type?: string | null }) {
	return (job.type ?? "").toUpperCase() === "ROOM_COMPOSITE";
}

function isTrackEgressJob(job: { type?: string | null }) {
	const type = (job.type ?? "").toUpperCase();
	return type === "TRACK" || type === "PARTICIPANT";
}

function isOpenEgressStatus(status: string | undefined | null) {
	const value = (status ?? "").toUpperCase();
	return value === "STARTING" || value === "ACTIVE" || value === "ENDING";
}

function egressStatusLabel(status: string) {
	switch (status.toUpperCase()) {
		case "STARTING":
			return "in queue";
		case "ACTIVE":
		case "ENDING":
			return "processing";
		case "COMPLETE":
			return "complete";
		case "FAILED":
			return "failed";
		case "ABORTED":
			return "aborted";
		default:
			return status.toLowerCase();
	}
}

function egressProgressCopy(status: string) {
	const value = status.toUpperCase();
	if (value === "STARTING") {
		return {
			title: "In queue",
			description:
				"Composite recording is queued and will appear here when ready.",
		};
	}
	return {
		title: "Processing",
		description:
			"Composite recording is being prepared. Playback will appear when it finishes.",
	};
}

function isS3Url(url: string) {
	return /^s3:\/\//i.test(url);
}

function pickPlayableUrl(job: {
	playableUrl?: string | null;
	fileUrl?: string | null;
	outputUrls?: string[] | null;
}) {
	if (job.playableUrl && isHttpUrl(job.playableUrl)) {
		return job.playableUrl;
	}
	const candidates = [job.fileUrl, ...(job.outputUrls ?? [])].filter(
		(url): url is string => Boolean(url),
	);
	return candidates.find(isHttpUrl) ?? null;
}

function formatBytes(bytes: number | null | undefined) {
	if (bytes == null || bytes < 0) {
		return null;
	}
	if (bytes < 1024) {
		return `${bytes} B`;
	}
	const units = ["KB", "MB", "GB", "TB"];
	let value = bytes / 1024;
	let unitIndex = 0;
	while (value >= 1024 && unitIndex < units.length - 1) {
		value /= 1024;
		unitIndex += 1;
	}
	return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unitIndex]}`;
}

function filenameFromUrl(url: string) {
	try {
		const withoutQuery = url.split("?")[0]?.split("#")[0] ?? url;
		const parts = withoutQuery.split("/");
		return parts[parts.length - 1] || "recording";
	} catch {
		return "recording";
	}
}

function filenameFromJob(job: {
	fileUrl?: string | null;
	outputUrls?: string[] | null;
	destination?: { filepath?: string } | null;
	externalEgressId?: string | null;
	id: string;
}) {
	const filepath = job.destination?.filepath;
	if (filepath) {
		const parts = filepath.split("/");
		return parts[parts.length - 1] || filepath;
	}
	const candidate = job.fileUrl ?? job.outputUrls?.[0];
	if (candidate) {
		return filenameFromUrl(candidate);
	}
	return `${job.externalEgressId ?? job.id}.mp4`;
}

function transcriptStatusLabel(status: string | undefined) {
	switch (status?.toUpperCase()) {
		case "ACTIVE":
		case "QUEUED":
			return "Listening";
		case "FAILED":
			return "Failed";
		case "CANCELLED":
			return "Cancelled";
		default:
			return "Completed";
	}
}

function isLiveTranscriptStatus(status: string | undefined) {
	const value = status?.toUpperCase();
	return value === "ACTIVE" || value === "QUEUED";
}

function formatPayloadPreview(payload: unknown) {
	if (payload == null) {
		return "—";
	}
	if (typeof payload === "string") {
		return payload || "—";
	}
	try {
		const text = JSON.stringify(payload);
		if (!text || text === "{}" || text === "[]") {
			return "—";
		}
		return text.length > 120 ? `${text.slice(0, 117)}…` : text;
	} catch {
		return "—";
	}
}

function formatPayloadJson(payload: unknown): string {
	if (payload == null) {
		return "null";
	}
	if (typeof payload === "string") {
		const trimmed = payload.trim();
		if (!trimmed) {
			return '""';
		}
		try {
			return JSON.stringify(JSON.parse(trimmed), null, 2);
		} catch {
			return payload;
		}
	}
	try {
		return JSON.stringify(payload, null, 2);
	} catch {
		return String(payload);
	}
}

export type SessionEventRow = {
	id: string;
	sequence?: number;
	eventType?: string;
	type?: string;
	actor?: string;
	occurredAt?: string | Date | null;
	createdAt?: string | Date | null;
	payload?: unknown;
};

export type TranscriptSegmentRow = {
	id: string;
	sequence?: number;
	role?: string;
	speakerIdentity?: string | null;
	text?: string;
	startMs?: number | null;
	endMs?: number | null;
};

export type EgressJobRow = {
	id: string;
	status?: string;
	type?: string;
	fileUrl?: string | null;
	outputUrls?: string[] | null;
	playableUrl?: string | null;
	playableContentType?: string | null;
	audioOnly?: boolean | null;
	externalEgressId?: string | null;
	startedAt?: string | Date | null;
	endedAt?: string | Date | null;
	durationMs?: number | null;
	sizeBytes?: number | null;
	errorMessage?: string | null;
	destination?: {
		bucket?: string;
		filepath?: string;
		endpoint?: string | null;
		region?: string;
	} | null;
	metadata?: {
		audioOnly?: boolean;
		role?: string;
		trackId?: string;
	} | null;
};

function TranscriptStatusBadge({ status }: { status?: string }) {
	const live = isLiveTranscriptStatus(status);

	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
				live
					? "bg-primary/10 text-primary"
					: "bg-muted text-muted-foreground",
			)}
		>
			<span
				className={cn(
					"size-1.5 rounded-full",
					live
						? "bg-primary animate-pulse"
						: "bg-muted-foreground/60",
				)}
			/>
			{transcriptStatusLabel(status)}
		</span>
	);
}

function TranscriptPanel({
	segments,
	fullText,
}: {
	segments: TranscriptSegmentRow[];
	fullText: string | null;
}) {
	const messages = useMemo(
		() => sessionSegmentsToThreadMessages(segments, fullText),
		[segments, fullText],
	);

	return (
		<AssistantTranscriptThread
			messages={messages}
			className="max-h-[32rem] min-h-[22rem]"
			emptyFallback={
				<div className="flex min-h-[22rem] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border/70 bg-muted/20 px-4 text-center">
					<MessageSquareTextIcon className="size-8 text-muted-foreground/40" />
					<p className="text-sm text-muted-foreground">
						No transcript available yet.
					</p>
				</div>
			}
		/>
	);
}

function EgressMediaPlayer({
	url,
	audioOnly,
	contentType,
}: {
	url: string;
	audioOnly?: boolean;
	contentType?: string | null;
}) {
	const useAudio =
		audioOnly || contentType?.startsWith("audio/") || isAudioUrl(url);

	if (useAudio) {
		return (
			<audio
				controls
				preload="metadata"
				className="w-full rounded-xl border border-border/60 bg-muted/30 px-2 py-1.5"
			>
				<source src={url} type={contentType ?? "audio/mp4"} />
				<track kind="captions" />
			</audio>
		);
	}

	return (
		<video
			controls
			preload="metadata"
			className="mx-auto block h-auto max-h-[min(22rem,calc(100vh-18rem))] w-full rounded-xl bg-black object-contain ring-1 ring-black/10"
		>
			<source src={url} type={contentType ?? "video/mp4"} />
			<track kind="captions" />
		</video>
	);
}

function EgressStatusBadge({
	status,
	ready,
}: {
	status: string;
	ready?: boolean;
}) {
	const isComplete = status === "COMPLETE" || Boolean(ready);
	const isFailed = status === "FAILED" || status === "ABORTED";
	const inProgress = !ready && isOpenEgressStatus(status);

	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize",
				isComplete &&
					"bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
				isFailed && "bg-destructive/10 text-destructive",
				inProgress && "bg-primary/10 text-primary",
				!isComplete &&
					!isFailed &&
					!inProgress &&
					"bg-muted text-muted-foreground",
			)}
		>
			{inProgress ? (
				<span className="relative flex size-1.5">
					<span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
					<span className="relative inline-flex size-1.5 rounded-full bg-primary" />
				</span>
			) : (
				<span
					className={cn(
						"size-1.5 rounded-full",
						isComplete && "bg-emerald-500",
						isFailed && "bg-destructive",
						!isComplete && !isFailed && "bg-muted-foreground/60",
					)}
				/>
			)}
			{ready && status !== "COMPLETE"
				? "ready"
				: egressStatusLabel(status)}
		</span>
	);
}

function EgressPendingState({
	title,
	description,
}: {
	title: string;
	description: string;
}) {
	return (
		<div className="flex min-h-[22rem] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-primary/25 bg-primary/5 px-4 text-center">
			<span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
				<LoaderCircleIcon className="size-5 animate-spin" />
			</span>
			<div className="space-y-1">
				<p className="text-sm font-medium text-foreground">{title}</p>
				<p className="max-w-sm text-xs text-muted-foreground">
					{description}
				</p>
			</div>
		</div>
	);
}

function EgressPanel({
	jobs,
	pendingFallback,
}: {
	jobs: EgressJobRow[];
	pendingFallback?: { title: string; description: string } | null;
}) {
	if (jobs.length === 0) {
		if (pendingFallback) {
			return (
				<EgressPendingState
					title={pendingFallback.title}
					description={pendingFallback.description}
				/>
			);
		}
		return (
			<div className="flex min-h-[22rem] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border/70 bg-muted/20 px-4 text-center">
				<VideoIcon className="size-8 text-muted-foreground/40" />
				<p className="text-sm text-muted-foreground">No recordings.</p>
			</div>
		);
	}

	return (
		<div className="space-y-3">
			{jobs.map((job) => {
				const playableUrl = pickPlayableUrl(job);
				const status = (job.status ?? "unknown").toUpperCase();
				const filename = filenameFromJob(job);
				const sizeLabel = formatBytes(job.sizeBytes);
				const storedPath =
					job.destination?.filepath ||
					(job.fileUrl && isS3Url(job.fileUrl) ? job.fileUrl : null);
				const audioOnly = isAudioRecording(job);
				const inProgress = isOpenEgressStatus(status);
				const progressCopy = egressProgressCopy(status);
				const durationLabel = formatDuration(job.durationMs);
				const startedLabel = formatDateTime(job.startedAt);
				const FileIcon = audioOnly ? FileAudioIcon : FileVideoIcon;

				return (
					<div
						key={job.id}
						className="overflow-hidden rounded-2xl border border-border/70 bg-linear-to-b from-background to-muted/20 shadow-sm"
					>
						<div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/50 px-4 py-3">
							<div className="min-w-0 space-y-1.5">
								<div className="flex flex-wrap items-center gap-2">
									<p className="text-sm font-semibold tracking-tight">
										{(job.type ?? "Recording").replace(
											/_/g,
											" ",
										)}
									</p>
									{durationLabel !== "—" ? (
										<span className="inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
											<ClockIcon className="size-3" />
											{durationLabel}
										</span>
									) : null}
								</div>
								{startedLabel !== "—" ? (
									<p className="text-xs text-muted-foreground">
										Started {startedLabel}
									</p>
								) : null}
							</div>
							<div className="flex flex-col items-end gap-1.5">
								<EgressStatusBadge
									status={status}
									ready={Boolean(playableUrl) && !inProgress}
								/>
								{playableUrl && !inProgress ? (
									<div className="flex items-center gap-3 mr-3">
										<Button
											asChild
											variant="ghost"
											size="icon"
											className="size-4 rounded-lg"
										>
											<a
												href={playableUrl}
												download={filename}
												aria-label={`Download ${filename}`}
											>
												<DownloadIcon className="size-3" />
											</a>
										</Button>
										<Button
											asChild
											variant="ghost"
											size="icon"
											className="size-4 rounded-lg"
										>
											<a
												href={playableUrl}
												target="_blank"
												rel="noreferrer"
												aria-label={`Open ${filename}`}
											>
												<ExternalLinkIcon className="size-3" />
											</a>
										</Button>
									</div>
								) : null}
							</div>
						</div>

						<div className="space-y-3 p-4">
							{playableUrl && !inProgress ? (
								<EgressMediaPlayer
									url={playableUrl}
									audioOnly={audioOnly}
									contentType={job.playableContentType}
								/>
							) : inProgress ? (
								<div className="flex items-center gap-3 rounded-xl border border-primary/15 bg-primary/5 px-3.5 py-3">
									<span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
										<LoaderCircleIcon className="size-4 animate-spin" />
									</span>
									<div className="min-w-0">
										<p className="text-sm font-medium text-foreground">
											{progressCopy.title}
										</p>
										<p className="text-xs text-muted-foreground">
											{progressCopy.description}
										</p>
									</div>
								</div>
							) : job.errorMessage ? (
								<div className="rounded-xl border border-destructive/20 bg-destructive/5 px-3.5 py-3 text-sm text-destructive">
									{job.errorMessage}
								</div>
							) : storedPath ? (
								<div className="space-y-1 rounded-xl border border-border/60 bg-muted/30 px-3.5 py-3">
									<p className="text-sm text-muted-foreground">
										Recording stored; playback unavailable.
									</p>
									<p className="truncate font-mono text-xs text-muted-foreground/80">
										{storedPath}
									</p>
								</div>
							) : (
								<p className="text-sm text-muted-foreground">
									No recording available.
								</p>
							)}

							{(playableUrl || storedPath) && !inProgress ? (
								<div className="space-y-2">
									<div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card px-3 py-2.5 shadow-sm">
										<div className="min-w-0 flex-1">
											<p className="truncate text-sm font-medium text-center">
												Session Recording
											</p>
											{/* <p className="text-xs text-muted-foreground">
												{[
													sizeLabel,
													durationLabel !== "—"
														? durationLabel
														: null,
												]
													.filter(Boolean)
													.join(" · ") || "Recording"}
											</p> */}
										</div>
									</div>
								</div>
							) : null}
						</div>
					</div>
				);
			})}
		</div>
	);
}

export function SessionEventsPanel({ events }: { events: SessionEventRow[] }) {
	const [selectedEvent, setSelectedEvent] = useState<SessionEventRow | null>(
		null,
	);

	const sortedEvents = useMemo(
		() =>
			[...events].sort((a, b) => {
				const aSeq = a.sequence ?? Number.MAX_SAFE_INTEGER;
				const bSeq = b.sequence ?? Number.MAX_SAFE_INTEGER;
				if (aSeq !== bSeq) {
					return aSeq - bSeq;
				}
				const aTime = new Date(
					a.occurredAt ?? a.createdAt ?? 0,
				).getTime();
				const bTime = new Date(
					b.occurredAt ?? b.createdAt ?? 0,
				).getTime();
				return aTime - bTime;
			}),
		[events],
	);

	const columns = useMemo<ColumnDef<SessionEventRow>[]>(
		() => [
			{
				id: "sequence",
				header: "#",
				size: 56,
				cell: ({ row }) => (
					<span className="tabular-nums text-muted-foreground">
						{row.original.sequence ?? "—"}
					</span>
				),
			},
			{
				id: "type",
				header: "Type",
				cell: ({ row }) => {
					const type =
						row.original.eventType ?? row.original.type ?? "event";
					return (
						<DataTableTypeBadge>
							<span className="max-w-[220px] truncate">
								{type}
							</span>
						</DataTableTypeBadge>
					);
				},
			},
			{
				id: "actor",
				header: "Actor",
				cell: ({ row }) => (
					<span className="capitalize text-muted-foreground">
						{row.original.actor?.toLowerCase() ?? "—"}
					</span>
				),
			},
			{
				id: "occurred",
				header: "Occurred",
				cell: ({ row }) => (
					<span className="whitespace-nowrap text-muted-foreground">
						{formatDateTime(
							row.original.occurredAt ?? row.original.createdAt,
						)}
					</span>
				),
			},
			{
				id: "details",
				header: "Details",
				cell: ({ row }) => (
					<span className="block max-w-[320px] truncate font-mono text-xs text-muted-foreground">
						{formatPayloadPreview(row.original.payload)}
					</span>
				),
			},
			{
				id: "actions",
				header: "",
				size: 48,
				enableSorting: false,
				cell: ({ row }) => (
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className="size-8"
						aria-label="View event payload"
						onClick={() => setSelectedEvent(row.original)}
					>
						<BracesIcon className="size-4 text-muted-foreground" />
					</Button>
				),
			},
		],
		[],
	);

	const selectedType =
		selectedEvent?.eventType ?? selectedEvent?.type ?? "event";

	return (
		<>
			<DataTable
				columns={columns}
				data={sortedEvents}
				framed={false}
				pageSize={PAGE_SIZE}
				getRowId={(row) => row.id}
				emptyMessage="No events."
			/>
			<Dialog
				open={selectedEvent != null}
				onOpenChange={(open) => {
					if (!open) {
						setSelectedEvent(null);
					}
				}}
			>
				<DialogContent className="max-w-2xl">
					<DialogHeader>
						<DialogTitle className="truncate">
							{selectedType}
						</DialogTitle>
					</DialogHeader>
					<pre className="max-h-[60vh] overflow-auto whitespace-pre-wrap break-words rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-relaxed text-foreground">
						{formatPayloadJson(selectedEvent?.payload)}
					</pre>
				</DialogContent>
			</Dialog>
		</>
	);
}

export function SessionMemoriesPanel({ session }: { session: SessionDetail }) {
	const memories = session.endUser?.memory ?? [];

	if (!session.endUser) {
		return (
			<div className="flex min-h-0 flex-1 items-center justify-center p-6">
				<p className="text-sm text-muted-foreground">
					No end user linked to this session.
				</p>
			</div>
		);
	}

	return (
		<div className="min-h-0 flex-1 overflow-y-auto p-3 md:p-6">
			<Card className="shadow-xs">
				<CardHeader>
					<CardTitle className="text-base font-bold leading-none">
						Memories
					</CardTitle>
				</CardHeader>
				<CardContent className="text-sm">
					{memories.length > 0 ? (
						<ul className="list-disc space-y-2 pl-5">
							{memories.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					) : (
						<p className="text-muted-foreground">
							No memories yet.
						</p>
					)}
				</CardContent>
			</Card>
		</div>
	);
}

function isImageFile(type: string, name: string) {
	if (type.startsWith("image/")) {
		return true;
	}
	return /\.(png|jpe?g|webp|gif|bmp|avif)(\?|#|$)/i.test(name);
}

function isVideoFile(type: string, name: string) {
	if (type.startsWith("video/")) {
		return true;
	}
	return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(name);
}

function isAudioFile(type: string, name: string) {
	if (type.startsWith("audio/")) {
		return true;
	}
	return /\.(mp3|wav|m4a|aac|ogg|flac)(\?|#|$)/i.test(name);
}

function isPdfFile(type: string, name: string) {
	return type === "application/pdf" || /\.pdf(\?|#|$)/i.test(name);
}

function fileTypeIcon(type: string, name: string) {
	if (isVideoFile(type, name)) {
		return FileVideoIcon;
	}
	if (isAudioFile(type, name)) {
		return FileAudioIcon;
	}
	if (isPdfFile(type, name)) {
		return FileTextIcon;
	}
	return FileIcon;
}

function SessionFilePreview({
	file,
}: {
	file: NonNullable<SessionDetail["files"]>[number];
}) {
	const url = file.downloadUrl ?? undefined;
	const sizeLabel = formatBytes(file.size);
	const image = isImageFile(file.type, file.name);
	const TypeIcon = fileTypeIcon(file.type, file.name);

	return (
		<div className="overflow-hidden rounded-2xl border border-border/70 bg-linear-to-b from-background to-muted/20 shadow-sm">
			<div className="relative flex min-h-48 items-center justify-center bg-muted/40">
				{url && image ? (
					// Signed object URL from session storage; next/image is not suitable.
					// eslint-disable-next-line @next/next/no-img-element
					// biome-ignore lint/performance/noImgElement: signed S3 URL
					<img
						src={url}
						alt={file.name}
						className="max-h-72 w-full object-contain"
					/>
				) : (
					<span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
						<TypeIcon className="size-6" />
					</span>
				)}
			</div>
			<div className="flex items-center gap-3 border-t border-border/50 px-3 py-2.5">
				<div className="min-w-0 flex-1">
					<p className="truncate text-sm font-medium">{file.name}</p>
					<p className="text-xs text-muted-foreground">
						{[file.type || "file", sizeLabel]
							.filter(Boolean)
							.join(" · ")}
					</p>
				</div>
				{url ? (
					<a
						href={url}
						download={file.name}
						target="_blank"
						rel="noreferrer"
						className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
						aria-label={`Download ${file.name}`}
					>
						<DownloadIcon className="size-3.5" />
					</a>
				) : null}
			</div>
		</div>
	);
}

export function SessionFilesPanel({ session }: { session: SessionDetail }) {
	const files = session.files ?? [];

	return (
		<div className="min-h-0 flex-1 overflow-y-auto p-3 md:p-6">
			{files.length > 0 ? (
				<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					{files.map((file) => (
						<SessionFilePreview key={file.id} file={file} />
					))}
				</div>
			) : (
				<Card className="shadow-xs">
					<CardContent className="py-10 text-center text-sm text-muted-foreground">
						No files from this session.
					</CardContent>
				</Card>
			)}
		</div>
	);
}

function PostProcessingStatusBadge({ status }: { status: string | undefined }) {
	const label = status ?? "not started";
	const tone =
		status === "completed"
			? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
			: status === "failed"
				? "bg-destructive/15 text-destructive"
				: status === "running" || status === "pending"
					? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
					: "bg-muted text-muted-foreground";
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize",
				tone,
			)}
		>
			{(status === "running" || status === "pending") && (
				<LoaderCircleIcon className="mr-1 size-3 animate-spin" />
			)}
			{label}
		</span>
	);
}

function dispositionDisplayLabel(
	disposition: "positive" | "negative" | "call_drop" | "call_cancel",
) {
	switch (disposition) {
		case "positive":
			return "Positive";
		case "negative":
			return "Negative";
		case "call_drop":
			return "Call Drop";
		case "call_cancel":
			return "Call Cancel";
		default:
			return disposition;
	}
}

function DispositionBadge({
	disposition,
}: {
	disposition: "positive" | "negative" | "call_drop" | "call_cancel";
}) {
	const tone =
		disposition === "positive"
			? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
			: disposition === "call_drop"
				? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
				: "bg-destructive/15 text-destructive";
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
				tone,
			)}
		>
			{dispositionDisplayLabel(disposition)}
		</span>
	);
}

function formatMediaClock(ms: number | null | undefined) {
	if (ms == null || !Number.isFinite(ms) || ms < 0) {
		return null;
	}
	const totalSec = Math.floor(ms / 1000);
	const m = Math.floor(totalSec / 60);
	const s = totalSec % 60;
	return `${m}:${String(s).padStart(2, "0")}`;
}

function formatTimedMediaFinding(finding: {
	label: string;
	detail: string;
	startMs: number | null;
	endMs: number | null;
}) {
	const start = formatMediaClock(finding.startMs);
	const end = formatMediaClock(finding.endMs);
	const stamp =
		start && end && start !== end
			? `[${start}–${end}] `
			: start
				? `[${start}] `
				: "";
	const body = finding.detail
		? `${finding.label}: ${finding.detail}`
		: finding.label;
	return `${stamp}${body}`;
}

function DetailGrid({ entries }: { entries: Array<[string, unknown]> }) {
	return (
		<div className="grid gap-2 sm:grid-cols-2">
			{entries.map(([key, value]) => (
				<div
					key={key}
					className="rounded-xl border border-border/70 px-3 py-2 text-sm shadow-xs"
				>
					<div className="text-xs text-muted-foreground">{key}</div>
					<div className="font-medium break-words whitespace-pre-wrap">
						{value == null || value === ""
							? "—"
							: Array.isArray(value)
								? value.length > 0
									? value.join("; ")
									: "—"
								: String(value)}
					</div>
				</div>
			))}
		</div>
	);
}

function isCaptureFileName(name: string) {
	const base = name.trim().toLowerCase().split(/[\\/]/).pop() ?? "";
	return (
		base.startsWith("face-full.") ||
		base.startsWith("id-card.") ||
		base.startsWith("id-card-full.") ||
		base.startsWith("body-full.")
	);
}

function captureLabel(name: string) {
	const base = name.trim().toLowerCase().split(/[\\/]/).pop() ?? "";
	if (base.startsWith("face-full.")) {
		return "Face capture";
	}
	if (base.startsWith("id-card-full.")) {
		return "ID card (full frame)";
	}
	if (base.startsWith("id-card.")) {
		return "ID card";
	}
	if (base.startsWith("body-full.")) {
		return "Body capture";
	}
	return name;
}

export function SessionPostProcessingPanel({
	session,
}: {
	session: SessionDetail;
}) {
	const stored = session.metadata?.postProcessing;
	// Runs made with user-defined sections; older runs keep the typed layout.
	const sectioned = isSectionedPostProcessingResult(stored) ? stored : null;
	const result = isSectionedPostProcessingResult(stored) ? undefined : stored;
	const rerunMutation = useRerunPostProcessingMutation();
	const isRunning =
		stored?.status === "running" ||
		stored?.status === "pending" ||
		rerunMutation.isPending;
	const reportFile = stored?.reportFileId
		? session.files?.find((file) => file.id === stored.reportFileId)
		: session.files?.find(
				(file) => file.name === "post-processing-report.pdf",
			);
	const captureFiles = (session.files ?? []).filter((file) =>
		isCaptureFileName(file.name),
	);
	const egressJobs = session.egressJobs ?? [];
	const transcriptSegments = session.transcript?.segments ?? [];
	const transcriptText =
		session.transcript?.fullText ?? session.transcript?.text ?? null;

	const regenerateButton = (
		<Button
			type="button"
			variant="outline"
			size="sm"
			disabled={isRunning}
			onClick={() => rerunMutation.mutate({ id: session.id })}
		>
			{isRunning ? (
				<LoaderCircleIcon className="size-3 animate-spin" />
			) : (
				<RefreshCwIcon className="size-3" />
			)}
		</Button>
	);

	const sessionArtifacts = (
		<>
			{captureFiles.length > 0 ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							Session captures
						</CardTitle>
						<p className="mt-1 text-xs text-muted-foreground">
							Face, ID, and body captures included in the final
							report.
						</p>
					</CardHeader>
					<CardContent>
						<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
							{captureFiles.map((file) => (
								<div key={file.id} className="space-y-2">
									<p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
										{captureLabel(file.name)}
									</p>
									<SessionFilePreview file={file} />
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			) : null}

			<Card className="shadow-xs">
				<CardHeader>
					<CardTitle className="text-base font-bold leading-none">
						Transcript
					</CardTitle>
					<p className="mt-1 text-xs text-muted-foreground">
						Full session conversation included in the PDF report
						attachment.
					</p>
				</CardHeader>
				<CardContent>
					<TranscriptPanel
						segments={transcriptSegments}
						fullText={transcriptText}
					/>
				</CardContent>
			</Card>

			<Card className="shadow-xs">
				<CardHeader>
					<CardTitle className="text-base font-bold leading-none">
						Egress recordings
					</CardTitle>
					<p className="mt-1 text-xs text-muted-foreground">
						Session recording files catalogued in the final report.
					</p>
				</CardHeader>
				<CardContent>
					<EgressPanel jobs={egressJobs} />
				</CardContent>
			</Card>
		</>
	);

	const reportButton = reportFile?.downloadUrl ? (
		<Button type="button" variant="outline" size="sm" asChild>
			<a
				href={reportFile.downloadUrl}
				download={reportFile.name}
				target="_blank"
				rel="noreferrer"
			>
				<DownloadIcon className="size-3" />
			</a>
		</Button>
	) : null;

	if (sectioned) {
		const faceMatchSourceFile = sectioned.faceMatching?.sourceFileId
			? session.files?.find(
					(file) => file.id === sectioned.faceMatching?.sourceFileId,
				)
			: undefined;
		const faceMatchTargetFile = sectioned.faceMatching?.targetFileId
			? session.files?.find(
					(file) => file.id === sectioned.faceMatching?.targetFileId,
				)
			: undefined;

		return (
			<div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3 md:p-6">
				<Card className="shadow-xs">
					<CardHeader className="flex-row items-center justify-between space-y-0">
						<div>
							<CardTitle className="text-base font-bold leading-none">
								Post Processing
							</CardTitle>
							<PostProcessingStatusBadge
								status={sectioned.status}
							/>
						</div>
						<div className="flex items-center gap-2">
							{regenerateButton}
							{reportButton}
						</div>
					</CardHeader>
					{sectioned.error ? (
						<CardContent
							className={cn(
								"text-sm",
								sectioned.status === "failed"
									? "text-destructive"
									: "text-muted-foreground",
							)}
						>
							{sectioned.error}
						</CardContent>
					) : null}
				</Card>

				{sectioned.faceMatching ? (
					<Card className="shadow-xs">
						<CardHeader className="flex-row items-center justify-between space-y-0">
							<div>
								<CardTitle className="text-base font-bold leading-none">
									Face matching
								</CardTitle>
								<p className="mt-1 text-xs text-muted-foreground">
									ID photo vs face capture
								</p>
							</div>
							{sectioned.faceMatching.status === "completed" ? (
								<span
									className={cn(
										"rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
										sectioned.faceMatching.matched
											? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
											: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
									)}
								>
									{sectioned.faceMatching.matched
										? "Match"
										: "No match"}
								</span>
							) : (
								<PostProcessingStatusBadge
									status={sectioned.faceMatching.status}
								/>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{sectioned.faceMatching.status === "completed" ? (
								<>
									<dl className="grid gap-2 text-sm sm:grid-cols-2">
										<div className="flex justify-between gap-3 sm:block sm:space-y-1">
											<dt className="text-muted-foreground">
												Similarity
											</dt>
											<dd className="font-medium tabular-nums">
												{sectioned.faceMatching
													.similarity != null
													? `${sectioned.faceMatching.similarity.toFixed(1)}%`
													: "—"}
											</dd>
										</div>
										<div className="flex justify-between gap-3 sm:block sm:space-y-1">
											<dt className="text-muted-foreground">
												Threshold
											</dt>
											<dd className="font-medium tabular-nums">
												{sectioned.faceMatching
													.threshold != null
													? `${sectioned.faceMatching.threshold}%`
													: "—"}
											</dd>
										</div>
										<div className="flex justify-between gap-3 sm:block sm:space-y-1">
											<dt className="text-muted-foreground">
												Source face confidence
											</dt>
											<dd className="font-medium tabular-nums">
												{sectioned.faceMatching
													.sourceFaceConfidence !=
												null
													? `${sectioned.faceMatching.sourceFaceConfidence.toFixed(1)}%`
													: "—"}
											</dd>
										</div>
										<div className="flex justify-between gap-3 sm:block sm:space-y-1">
											<dt className="text-muted-foreground">
												Matches / unmatched
											</dt>
											<dd className="font-medium tabular-nums">
												{sectioned.faceMatching
													.matchCount ?? 0}{" "}
												/{" "}
												{sectioned.faceMatching
													.unmatchedCount ?? 0}
											</dd>
										</div>
									</dl>
									{(faceMatchSourceFile ||
										faceMatchTargetFile) && (
										<div className="grid gap-3 sm:grid-cols-2">
											{faceMatchSourceFile ? (
												<div className="space-y-2">
													<p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
														ID photo
													</p>
													<SessionFilePreview
														file={
															faceMatchSourceFile
														}
													/>
												</div>
											) : null}
											{faceMatchTargetFile ? (
												<div className="space-y-2">
													<p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
														Face capture
													</p>
													<SessionFilePreview
														file={
															faceMatchTargetFile
														}
													/>
												</div>
											) : null}
										</div>
									)}
								</>
							) : (
								<p
									className={cn(
										"text-sm",
										sectioned.faceMatching.status ===
											"failed"
											? "text-destructive"
											: "text-muted-foreground",
									)}
								>
									{sectioned.faceMatching.error ??
										(sectioned.faceMatching.status ===
										"failed"
											? "Face matching could not be completed."
											: "Face matching was skipped.")}
								</p>
							)}
						</CardContent>
					</Card>
				) : null}

				{sectioned.userResponseTime ? (
					<Card className="shadow-xs">
						<CardHeader className="flex-row items-center justify-between space-y-0">
							<div>
								<CardTitle className="text-base font-bold leading-none">
									User response time
								</CardTitle>
								<p className="mt-1 text-xs text-muted-foreground">
									Agent → user turn gaps
								</p>
							</div>
							{sectioned.userResponseTime.status ===
							"completed" ? (
								<span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase text-emerald-700 dark:text-emerald-400">
									OK
								</span>
							) : (
								<PostProcessingStatusBadge
									status={sectioned.userResponseTime.status}
								/>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{sectioned.userResponseTime.status ===
							"completed" ? (
								<dl className="grid gap-2 text-sm sm:grid-cols-3">
									<div className="flex justify-between gap-3 sm:block sm:space-y-1">
										<dt className="text-muted-foreground">
											Average
										</dt>
										<dd className="font-medium tabular-nums">
											{formatDuration(
												sectioned.userResponseTime
													.avgMs,
											)}
										</dd>
									</div>
									<div className="flex justify-between gap-3 sm:block sm:space-y-1">
										<dt className="text-muted-foreground">
											Fastest
										</dt>
										<dd className="font-medium tabular-nums">
											{formatDuration(
												sectioned.userResponseTime
													.fastestMs,
											)}
										</dd>
									</div>
									<div className="flex justify-between gap-3 sm:block sm:space-y-1">
										<dt className="text-muted-foreground">
											Slowest
										</dt>
										<dd className="font-medium tabular-nums">
											{formatDuration(
												sectioned.userResponseTime
													.slowestMs,
											)}
										</dd>
									</div>
								</dl>
							) : (
								<p
									className={cn(
										"text-sm",
										sectioned.userResponseTime.status ===
											"failed"
											? "text-destructive"
											: "text-muted-foreground",
									)}
								>
									{sectioned.userResponseTime.error ??
										"User response time was skipped."}
								</p>
							)}
						</CardContent>
					</Card>
				) : null}

				{sectioned.multipleUsersFlag ? (
					<Card className="shadow-xs">
						<CardHeader className="flex-row items-center justify-between space-y-0">
							<div>
								<CardTitle className="text-base font-bold leading-none">
									Multiple users flag
								</CardTitle>
								<p className="mt-1 text-xs text-muted-foreground">
									From proctoring multiple_people warnings
								</p>
							</div>
							{sectioned.multipleUsersFlag.status ===
							"completed" ? (
								<span
									className={cn(
										"rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
										sectioned.multipleUsersFlag.detected
											? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
											: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
									)}
								>
									{sectioned.multipleUsersFlag.detected
										? "Flagged"
										: "Clear"}
								</span>
							) : (
								<PostProcessingStatusBadge
									status={sectioned.multipleUsersFlag.status}
								/>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{sectioned.multipleUsersFlag.status ===
							"completed" ? (
								<>
									<p className="text-sm text-muted-foreground">
										{sectioned.multipleUsersFlag.detected
											? `${sectioned.multipleUsersFlag.eventCount ?? 0} warning${(sectioned.multipleUsersFlag.eventCount ?? 0) === 1 ? "" : "s"} recorded.`
											: "No multiple_people warnings were recorded."}
									</p>
									{sectioned.multipleUsersFlag.events &&
									sectioned.multipleUsersFlag.events.length >
										0 ? (
										<ul className="space-y-1 text-sm">
											{sectioned.multipleUsersFlag.events.map(
												(event, index) => (
													<li
														key={`${event.occurredAt ?? "event"}-${index}`}
														className="text-muted-foreground"
													>
														{event.occurredAt
															? new Date(
																	event.occurredAt,
																).toLocaleString()
															: "—"}
														{event.detail
															? ` · ${event.detail}`
															: ""}
													</li>
												),
											)}
										</ul>
									) : null}
								</>
							) : (
								<p
									className={cn(
										"text-sm",
										sectioned.multipleUsersFlag.status ===
											"failed"
											? "text-destructive"
											: "text-muted-foreground",
									)}
								>
									{sectioned.multipleUsersFlag.error ??
										"Multiple users flag was skipped."}
								</p>
							)}
						</CardContent>
					</Card>
				) : null}

				{sectioned.backgroundAssistance ? (
					<Card className="shadow-xs">
						<CardHeader className="flex-row items-center justify-between space-y-0">
							<div>
								<CardTitle className="text-base font-bold leading-none">
									Background assistance
								</CardTitle>
								<p className="mt-1 text-xs text-muted-foreground">
									Video analysis for coaching / proxy help
								</p>
							</div>
							{sectioned.backgroundAssistance.status ===
							"completed" ? (
								<span
									className={cn(
										"rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
										sectioned.backgroundAssistance.detected
											? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
											: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
									)}
								>
									{sectioned.backgroundAssistance.detected
										? "Suspected"
										: "Clear"}
								</span>
							) : (
								<PostProcessingStatusBadge
									status={
										sectioned.backgroundAssistance.status
									}
								/>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{sectioned.backgroundAssistance.status ===
							"completed" ? (
								<>
									{sectioned.backgroundAssistance.summary ? (
										<p className="text-sm">
											{
												sectioned.backgroundAssistance
													.summary
											}
										</p>
									) : null}
									{sectioned.backgroundAssistance
										.confidence != null ? (
										<p className="text-xs text-muted-foreground">
											Confidence:{" "}
											{Math.round(
												sectioned.backgroundAssistance
													.confidence * 100,
											)}
											%
										</p>
									) : null}
									{sectioned.backgroundAssistance.evidence &&
									sectioned.backgroundAssistance.evidence
										.length > 0 ? (
										<ul className="space-y-1 text-sm text-muted-foreground">
											{sectioned.backgroundAssistance.evidence.map(
												(item, index) => (
													<li
														key={`${item.startMs ?? "e"}-${index}`}
													>
														{item.startMs != null
															? `${Math.floor(item.startMs / 60000)}:${String(Math.floor((item.startMs % 60000) / 1000)).padStart(2, "0")} · `
															: ""}
														{item.detail}
													</li>
												),
											)}
										</ul>
									) : null}
								</>
							) : (
								<p
									className={cn(
										"text-sm",
										sectioned.backgroundAssistance
											.status === "failed"
											? "text-destructive"
											: "text-muted-foreground",
									)}
								>
									{sectioned.backgroundAssistance.error ??
										"Background assistance analysis was skipped."}
								</p>
							)}
						</CardContent>
					</Card>
				) : null}

				{sectioned.sessionAudit || session.sessionAudit ? (
					<Card className="shadow-xs">
						<CardHeader className="flex-row items-center justify-between space-y-0">
							<div>
								<CardTitle className="text-base font-bold leading-none">
									Session audit
								</CardTitle>
								<p className="mt-1 text-xs text-muted-foreground">
									{(sectioned.sessionAudit?.mode ??
										session.sessionAudit?.mode) ===
										"full" ||
									session.sessionAudit?.mode === "FULL"
										? "Full audio and video audit"
										: "Audio audit"}
								</p>
							</div>
							{(sectioned.sessionAudit?.status ??
								session.sessionAudit?.status) === "completed" ||
							session.sessionAudit?.status === "COMPLETED" ? (
								<span
									className={cn(
										"rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
										(sectioned.sessionAudit?.summary
											?.highPriorityCount ??
											(
												session.sessionAudit?.summary as
													| PostProcessingAuditSummary
													| undefined
											)?.highPriorityCount ??
											0) > 0
											? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
											: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
									)}
								>
									{(sectioned.sessionAudit?.summary
										?.highPriorityCount ??
										(
											session.sessionAudit?.summary as
												| PostProcessingAuditSummary
												| undefined
										)?.highPriorityCount ??
										0) > 0
										? "Review"
										: "Clear"}
								</span>
							) : (
								<PostProcessingStatusBadge
									status={
										sectioned.sessionAudit?.status ??
										"skipped"
									}
								/>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{(() => {
								const summary =
									sectioned.sessionAudit?.summary ??
									(session.sessionAudit?.summary as
										| PostProcessingAuditSummary
										| undefined);
								const error =
									sectioned.sessionAudit?.error ??
									session.sessionAudit?.error;
								if (!summary) {
									return (
										<p className="text-sm text-muted-foreground">
											{error ??
												"Session audit was skipped."}
										</p>
									);
								}
								return (
									<>
										<p className="text-sm">
											{summary.headline}
										</p>
										<ul className="space-y-1 text-sm text-muted-foreground">
											{summary.glance.map((row) => (
												<li key={row.label}>
													{row.label}: {row.value}
												</li>
											))}
										</ul>
										{summary.moments.length > 0 ? (
											<ul className="space-y-1 text-sm text-muted-foreground">
												{summary.moments
													.slice(0, 8)
													.map((moment, index) => (
														<li
															key={`${moment.startSec}-${index}`}
														>
															{Math.floor(
																moment.startSec /
																	60,
															)}
															:
															{String(
																Math.floor(
																	moment.startSec %
																		60,
																),
															).padStart(
																2,
																"0",
															)}{" "}
															· {moment.flags}
														</li>
													))}
											</ul>
										) : null}
									</>
								);
							})()}
						</CardContent>
					</Card>
				) : null}

				{sectioned.sections.map((section) => (
					<Card key={section.id} className="shadow-xs">
						<CardHeader className="flex-row items-center justify-between space-y-0">
							<CardTitle className="text-base font-bold leading-none">
								{section.title}
							</CardTitle>
							{section.status === "completed" ? null : (
								<PostProcessingStatusBadge
									status={section.status}
								/>
							)}
						</CardHeader>
						<CardContent className="space-y-3">
							{section.status === "completed" ? (
								<PostProcessingBlocks
									blocks={section.blocks}
									renderImage={(fileId) => {
										const file = session.files?.find(
											(item) => item.id === fileId,
										);
										return file ? (
											<SessionFilePreview file={file} />
										) : null;
									}}
								/>
							) : (
								<p
									className={cn(
										"text-sm",
										section.status === "failed"
											? "text-destructive"
											: "text-muted-foreground",
									)}
								>
									{section.error ??
										(section.status === "failed"
											? "This section could not be generated."
											: "This section was skipped.")}
								</p>
							)}
							{section.status === "completed" &&
							section.missingVariables.length > 0 ? (
								<p className="text-xs text-muted-foreground">
									Not available for this session:{" "}
									{section.missingVariables.join(", ")}
								</p>
							) : null}
						</CardContent>
					</Card>
				))}

				{sessionArtifacts}
			</div>
		);
	}

	if (!result) {
		return (
			<div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3 md:p-6">
				<Card className="shadow-xs">
					<CardHeader className="flex-row items-center justify-between space-y-0">
						<div>
							<CardTitle className="text-base font-bold leading-none">
								Post Processing
							</CardTitle>
							<p className="mt-1 text-xs text-muted-foreground">
								No results yet. Regenerate once the session has
								ended.
							</p>
						</div>
						{regenerateButton}
					</CardHeader>
					<CardContent className="text-sm text-muted-foreground">
						Enable Post Processing in agent settings and add
						sections to analyse this agent's sessions after the
						call.
					</CardContent>
				</Card>
				{sessionArtifacts}
			</div>
		);
	}

	return (
		<div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3 md:p-6">
			<Card className="shadow-xs">
				<CardHeader className="flex-row items-center justify-between space-y-0">
					<div className="flex-col gap-4">
						<CardTitle className="text-base font-bold leading-none">
							Post Processing
						</CardTitle>
						<PostProcessingStatusBadge status={result.status} />
					</div>
					<div className="flex items-center gap-2">
						{regenerateButton}
						{reportButton}
					</div>
				</CardHeader>
				{result.error ? (
					<CardContent className="text-sm text-destructive">
						{result.error}
					</CardContent>
				) : null}
			</Card>

			{result.disposition ? (
				<Card className="shadow-xs">
					<CardHeader className="flex-row items-center justify-between space-y-0">
						<div>
							<CardTitle className="text-base font-bold leading-none">
								Disposition
							</CardTitle>
							<p className="mt-1 text-xs text-muted-foreground">
								AI classification from transcript, responses,
								and integrity signals — not a final underwriting
								decision.
							</p>
						</div>
						<DispositionBadge
							disposition={result.disposition.disposition}
						/>
					</CardHeader>
					<CardContent className="space-y-3">
						<DetailGrid
							entries={[
								[
									"Category",
									result.disposition.category ?? "—",
								],
								[
									"Subcategory",
									result.disposition.subcategory ?? "—",
								],
								[
									"Confidence",
									`${Math.round(result.disposition.confidence * 100)}%`,
								],
								["Summary", result.disposition.summary],
								["Reasons", result.disposition.reasons],
								...(result.disposition.disposition ===
								"negative"
									? ([
											[
												"Mismatch fields",
												result.disposition
													.mismatchFields,
											],
										] as Array<[string, unknown]>)
									: []),
							]}
						/>
					</CardContent>
				</Card>
			) : null}

			{sessionArtifacts}

			{result.face ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							Face liveness
						</CardTitle>
					</CardHeader>
					<CardContent>
						<DetailGrid
							entries={[
								[
									"Pass",
									result.face.livenessPass ? "Yes" : "No",
								],
								[
									"Confidence",
									`${Math.round(result.face.confidence * 100)}%`,
								],
								["Signals", result.face.signals],
								["Summary", result.face.summary],
							]}
						/>
					</CardContent>
				</Card>
			) : null}

			{result.idCard ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							ID card extraction
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3">
						<DetailGrid
							entries={[
								[
									"Confidence",
									`${Math.round(result.idCard.confidence * 100)}%`,
								],
								["Summary", result.idCard.summary],
							]}
						/>
						<DetailGrid
							entries={Object.entries(result.idCard.extracted)}
						/>
					</CardContent>
				</Card>
			) : null}

			{result.body ? (
				<>
					<Card className="shadow-xs">
						<CardHeader>
							<CardTitle className="text-base font-bold leading-none">
								Body — vitals (estimate)
							</CardTitle>
						</CardHeader>
						<CardContent>
							<DetailGrid
								entries={[
									[
										"Height (cm)",
										result.body.vitals.heightCm,
									],
									[
										"Weight (kg)",
										result.body.vitals.weightKg,
									],
									["BMI", result.body.vitals.bmi],
									[
										"Heart rate (bpm)",
										result.body.vitals.heartRateBpm,
									],
									[
										"Respiratory rate",
										result.body.vitals.respiratoryRate,
									],
									[
										"Fitness assessment",
										result.body.vitals.fitnessAssessment,
									],
									[
										"Video used",
										result.body.videoUnavailable
											? "No"
											: "Yes",
									],
								]}
							/>
						</CardContent>
					</Card>
					<Card className="shadow-xs">
						<CardHeader>
							<CardTitle className="text-base font-bold leading-none">
								Body — physical condition
							</CardTitle>
						</CardHeader>
						<CardContent>
							<DetailGrid
								entries={[
									[
										"Impairments",
										result.body.physicalCondition
											.impairments,
									],
									[
										"Mobility limitations",
										result.body.physicalCondition
											.mobilityLimitations,
									],
									[
										"Posture notes",
										result.body.physicalCondition
											.postureNotes,
									],
									[
										"Assistive devices",
										result.body.physicalCondition
											.assistiveDevices,
									],
									[
										"Other findings",
										result.body.physicalCondition
											.otherFindings,
									],
								]}
							/>
						</CardContent>
					</Card>
					<Card className="shadow-xs">
						<CardHeader>
							<CardTitle className="text-base font-bold leading-none">
								Body — underwriting
							</CardTitle>
						</CardHeader>
						<CardContent>
							<DetailGrid
								entries={[
									[
										"Identity status",
										result.body.underwriting.identityStatus,
									],
									[
										"Liveness status",
										result.body.underwriting.livenessStatus,
									],
									[
										"Risk indicators",
										result.body.underwriting.riskIndicators,
									],
									[
										"Exception flags",
										result.body.underwriting.exceptionFlags,
									],
									[
										"Underwriter review recommended",
										result.body.underwriting
											.underwriterReviewRecommended
											? "Yes"
											: "No",
									],
									[
										"Summary",
										result.body.underwriting.summary,
									],
								]}
							/>
						</CardContent>
					</Card>
				</>
			) : null}

			{result.mediaIntegrity ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							Media integrity
						</CardTitle>
						<p className="mt-1 text-xs text-muted-foreground">
							Gemini review of session audio/video with timestamps
							when available.
						</p>
					</CardHeader>
					<CardContent>
						<DetailGrid
							entries={[
								[
									"Media used",
									[
										result.mediaIntegrity.mediaAvailable
											.userVideo
											? "user video"
											: null,
										result.mediaIntegrity.mediaAvailable
											.userAudio
											? "user audio"
											: null,
										result.mediaIntegrity.mediaAvailable
											.agentAudio
											? "agent audio"
											: null,
									]
										.filter(Boolean)
										.join(", ") || "None",
								],
								[
									"Audio issues",
									result.mediaIntegrity.audioIssues.map(
										formatTimedMediaFinding,
									),
								],
								[
									"Video issues",
									result.mediaIntegrity.videoIssues.map(
										formatTimedMediaFinding,
									),
								],
								[
									"Multiple voices",
									result.mediaIntegrity.multipleVoices
										.detected
										? [
												`Yes${
													result.mediaIntegrity
														.multipleVoices.count !=
													null
														? ` (${result.mediaIntegrity.multipleVoices.count})`
														: ""
												}`,
												...result.mediaIntegrity.multipleVoices.events.map(
													formatTimedMediaFinding,
												),
											].join("\n")
										: "No",
								],
								[
									"Multiple users",
									result.mediaIntegrity.multipleUsers.detected
										? [
												`Yes${
													result.mediaIntegrity
														.multipleUsers.count !=
													null
														? ` (${result.mediaIntegrity.multipleUsers.count})`
														: ""
												}`,
												...result.mediaIntegrity.multipleUsers.events.map(
													formatTimedMediaFinding,
												),
											].join("\n")
										: "No",
								],
								[
									"Devices detected",
									result.mediaIntegrity.deviceDetection
										.devices,
								],
								[
									"Device events",
									result.mediaIntegrity.deviceDetection.events.map(
										formatTimedMediaFinding,
									),
								],
								[
									"Device notes",
									result.mediaIntegrity.deviceDetection
										.summary,
								],
								[
									"Underwriter review recommended",
									result.mediaIntegrity
										.underwriterReviewRecommended
										? "Yes"
										: "No",
								],
								["Summary", result.mediaIntegrity.summary],
							]}
						/>
					</CardContent>
				</Card>
			) : null}
		</div>
	);
}

function SessionNavigator({ session }: { session: SessionDetail }) {
	const params = useParams<{ agentId: string }>();
	const agentId = params.agentId;
	const sessionsQuery = useAgentSessionsQuery(agentId);

	const { previousId, nextId } = useMemo(() => {
		const sessions = [...(sessionsQuery.data ?? [])].sort((a, b) => {
			const aTime = new Date(a.startedAt ?? a.createdAt).getTime();
			const bTime = new Date(b.startedAt ?? b.createdAt).getTime();
			return aTime - bTime;
		});
		const endUserId = session.endUser?.id;
		const scoped = endUserId
			? sessions.filter((item) => item.endUser?.id === endUserId)
			: sessions;
		const index = scoped.findIndex((item) => item.id === session.id);
		if (index < 0) {
			return { previousId: null, nextId: null };
		}
		return {
			previousId: scoped[index - 1]?.id ?? null,
			nextId: scoped[index + 1]?.id ?? null,
		};
	}, [session.endUser?.id, session.id, sessionsQuery.data]);

	const displayName = session.endUser?.name ?? "Unknown user";

	return (
		<div className="flex items-center gap-3">
			{previousId ? (
				<Button
					type="button"
					variant="outline"
					size="icon"
					className="shrink-0"
					asChild
					aria-label="Previous session"
				>
					<Link href={`/app/agents/${agentId}/session/${previousId}`}>
						<ChevronLeftIcon className="size-4" />
					</Link>
				</Button>
			) : (
				<Button
					type="button"
					variant="outline"
					size="icon"
					className="shrink-0"
					disabled
					aria-label="Previous session"
				>
					<ChevronLeftIcon className="size-4" />
				</Button>
			)}

			<div className="min-w-0 flex-1 text-center">
				<div className="truncate font-medium text-sm">
					{displayName}
				</div>
			</div>

			{nextId ? (
				<Button
					type="button"
					variant="outline"
					size="icon"
					className="shrink-0"
					asChild
					aria-label="Next session"
				>
					<Link href={`/app/agents/${agentId}/session/${nextId}`}>
						<ChevronRightIcon className="size-4" />
					</Link>
				</Button>
			) : (
				<Button
					type="button"
					variant="outline"
					size="icon"
					className="shrink-0"
					disabled
					aria-label="Next session"
				>
					<ChevronRightIcon className="size-4" />
				</Button>
			)}
		</div>
	);
}

export function AgentSessionDetail({ session }: { session: SessionDetail }) {
	const egressJobs = session.egressJobs ?? [];
	const compositeJobs = useMemo(
		() => egressJobs.filter(isCompositeEgressJob),
		[egressJobs],
	);
	const recordingPendingFallback = useMemo(() => {
		if (compositeJobs.length > 0) {
			return null;
		}
		const trackJobs = egressJobs.filter(isTrackEgressJob);
		if (trackJobs.length === 0) {
			return null;
		}
		if (trackJobs.some((job) => isOpenEgressStatus(job.status))) {
			return egressProgressCopy("ACTIVE");
		}
		if (
			trackJobs.some(
				(job) => (job.status ?? "").toUpperCase() === "COMPLETE",
			)
		) {
			return egressProgressCopy("STARTING");
		}
		return null;
	}, [compositeJobs.length, egressJobs]);
	const collectedFields = Object.entries(
		session.metadata?.collectedData ?? {},
	);
	const transcriptSegments = session.transcript?.segments ?? [];
	const transcriptText =
		session.transcript?.fullText ?? session.transcript?.text ?? null;

	return (
		<div className="mt-4 space-y-4">
			<SessionNavigator session={session} />

			<div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
				<MetricKpiCard
					compact
					title="Channel"
					value={session.channel ?? "WEB"}
					icon={RadioIcon}
					valueClassName="text-base"
				/>
				<MetricKpiCard
					compact
					title="Started"
					value={formatDateTime(session.startedAt)}
					icon={ClockIcon}
					valueClassName="text-base"
				/>
				<MetricKpiCard
					compact
					title="Ended"
					value={formatDateTime(session.endedAt)}
					icon={ClockIcon}
					valueClassName="text-base"
				/>
				<MetricKpiCard
					compact
					title="Duration"
					value={formatDuration(session.durationMs)}
					icon={ClockIcon}
					valueClassName="text-base"
				/>
			</div>

			<div className="grid gap-4 lg:grid-cols-2">
				<Card className="flex min-h-0 flex-col overflow-hidden shadow-xs">
					<CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border/60 pb-3">
						<div className="flex items-center gap-2">
							<span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
								<MessageSquareTextIcon className="size-4" />
							</span>
							<CardTitle className="text-base font-bold leading-none">
								Transcript
							</CardTitle>
						</div>
						<div className="flex items-center gap-2">
							{transcriptSegments.length > 0 ? (
								<span className="text-xs text-muted-foreground">
									{transcriptSegments.length}{" "}
									{transcriptSegments.length === 1
										? "turn"
										: "turns"}
								</span>
							) : null}
							<TranscriptStatusBadge status={session.status} />
						</div>
					</CardHeader>
					<CardContent className="p-4">
						<TranscriptPanel
							segments={transcriptSegments}
							fullText={transcriptText}
						/>
					</CardContent>
				</Card>

				<Card className="flex min-h-0 flex-col overflow-hidden shadow-xs">
					<CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border/60 pb-3">
						<div className="flex items-center gap-2">
							<span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
								<VideoIcon className="size-4" />
							</span>
							<CardTitle className="text-base font-bold leading-none">
								Recording
							</CardTitle>
						</div>
						{compositeJobs.length > 0 ? (
							<span className="text-xs text-muted-foreground">
								{compositeJobs.length}{" "}
								{compositeJobs.length === 1 ? "job" : "jobs"}
							</span>
						) : recordingPendingFallback ? (
							<span className="text-xs text-muted-foreground capitalize">
								{recordingPendingFallback.title}
							</span>
						) : null}
					</CardHeader>
					<CardContent className="p-4">
						<EgressPanel
							jobs={compositeJobs}
							pendingFallback={recordingPendingFallback}
						/>
					</CardContent>
				</Card>
			</div>

			{collectedFields.length > 0 ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							Collected fields
						</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-2 sm:grid-cols-2">
						{collectedFields.map(([key, value]) => (
							<div
								key={key}
								className="rounded-xl border border-border/70 px-3 py-2 text-sm shadow-xs"
							>
								<div className="text-xs text-muted-foreground">
									{key}
								</div>
								<div className="font-medium">
									{String(value ?? "—")}
								</div>
							</div>
						))}
					</CardContent>
				</Card>
			) : null}

			{session.campaignSession ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							Campaign outcome
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-1 text-sm">
						<div>
							Status: {session.campaignSession.status ?? "—"}
						</div>
						<div>
							Outcome: {session.campaignSession.outcome ?? "—"}
						</div>
						{session.campaignSession.summary ? (
							<p className="text-muted-foreground">
								{session.campaignSession.summary}
							</p>
						) : null}
					</CardContent>
				</Card>
			) : null}

			{(session.callbackSchedules?.length ?? 0) > 0 ? (
				<Card className="shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none">
							Callbacks
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-2 text-sm">
						{(session.callbackSchedules ?? []).map((cb) => (
							<div
								key={cb.id}
								className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 px-3 py-2"
							>
								<span>
									{cb.phoneE164} · {cb.source}
								</span>
								<span className="text-muted-foreground">
									{formatDateTime(cb.scheduledAt)} ·{" "}
									{cb.status}
								</span>
							</div>
						))}
					</CardContent>
				</Card>
			) : null}

			{session.errorMessage ? (
				<Card className="border-destructive/40 shadow-xs">
					<CardHeader>
						<CardTitle className="text-base font-bold leading-none text-destructive">
							Error
						</CardTitle>
					</CardHeader>
					<CardContent className="text-sm">
						{session.errorMessage}
					</CardContent>
				</Card>
			) : null}
		</div>
	);
}
