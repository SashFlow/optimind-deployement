"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/utils";
import { Loader, Video, VideoOff } from "lucide-react";
import { useState } from "react";
import { ProctoringVideoPreview } from "@/components/saas/agents/proctoring/ProctoringVideoPreview";
import { useProctoringContext } from "@/context/proctoring-provider";

export function PlaygroundCameraPreview({ className }: { className?: string }) {
	const proctoring = useProctoringContext();
	const track = proctoring?.previewTrack ?? null;
	const ready = Boolean(proctoring?.isCameraReady && track);
	const [starting, setStarting] = useState(false);

	async function onEnableCamera() {
		if (!proctoring?.enableCamera || starting) {
			return;
		}
		setStarting(true);
		try {
			await proctoring.enableCamera();
		} catch {
			// LocalProctoringProvider already toasts the error.
		} finally {
			setStarting(false);
		}
	}

	return (
		<div className={cn("flex flex-col gap-3", className)}>
			<div className="flex flex-wrap items-center gap-2 text-xs">
				<span
					className={cn(
						"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
						ready
							? "border-emerald-500/40 text-emerald-700 dark:text-emerald-400"
							: "border-muted-foreground/30 text-muted-foreground",
					)}
				>
					{starting ? (
						<Loader className="size-3.5 animate-spin" />
					) : ready ? (
						<Video className="size-3.5" />
					) : (
						<VideoOff className="size-3.5" />
					)}
					{starting
						? "Starting…"
						: ready
							? "Camera ready"
							: "Camera off"}
				</span>
			</div>

			<div
				className="relative w-full overflow-hidden rounded-lg border bg-black"
				style={{ aspectRatio: "16 / 9" }}
			>
				{ready && track ? (
					<ProctoringVideoPreview
						track={track}
						className="absolute inset-0 size-full object-contain"
					/>
				) : (
					<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center text-sm text-white/80">
						{starting ? (
							<Loader className="size-5 animate-spin opacity-70" />
						) : (
							<VideoOff className="size-5 opacity-70" />
						)}
						<span>
							{starting ? "Starting camera…" : "Camera is off"}
						</span>
					</div>
				)}
			</div>

			{!ready ? (
				<Button
					type="button"
					variant="outline"
					size="sm"
					className="w-fit"
					disabled={starting || !proctoring?.enableCamera}
					onClick={() => void onEnableCamera()}
				>
					{starting ? "Starting…" : "Enable camera"}
				</Button>
			) : null}
		</div>
	);
}
