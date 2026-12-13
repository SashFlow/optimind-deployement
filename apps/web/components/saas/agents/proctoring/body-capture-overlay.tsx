"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/utils";
import { Loader, XIcon } from "lucide-react";
import {
	BodyGuideMask,
	captureGuideTone,
} from "@/components/saas/agents/proctoring/capture-guide-mask";
import { ProctoringVideoPreview } from "@/components/saas/agents/proctoring/ProctoringVideoPreview";
import { useProctoringContext } from "@/context/proctoring-provider";
import {
	BODY_CAPTURE_HINTS,
	bodyGuideRect,
} from "@/lib/proctoring/bodyCapture";

/** Full-screen camera view with a body-silhouette guide. */
export function BodyCaptureOverlay() {
	const proctoring = useProctoringContext();

	if (!proctoring?.isBodyCaptureActive) {
		return null;
	}

	const {
		config,
		isCameraReady,
		previewTrack,
		previewWidth,
		previewHeight,
		enableCamera,
		bodyCaptureStatus,
		bodyCaptureError,
		bodyDetection,
		bodyCapture,
		bodyCaptureCountdown,
		startBodyCapture,
		cancelBodyCapture,
	} = proctoring;

	const width = previewWidth || 1280;
	const height = previewHeight || 720;
	const guide = bodyGuideRect(width, height, config.bodyCapture);

	const hint = bodyCaptureCountdown
		? `Hold steady… ${bodyCaptureCountdown}`
		: bodyDetection
			? BODY_CAPTURE_HINTS[bodyDetection.hint]
			: "Starting camera…";
	const showPreview = bodyCapture && bodyCaptureStatus !== "scanning";

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="body-capture-title"
			className="bg-background/90 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
		>
			<div className="bg-background border-input/50 relative flex w-full max-w-2xl flex-col gap-4 rounded-lg border p-4 drop-shadow-md/3">
				<Button
					type="button"
					variant="ghost"
					size="icon"
					className="absolute top-3 right-3 size-8"
					aria-label="Close"
					onClick={cancelBodyCapture}
				>
					<XIcon className="size-4" />
				</Button>
				<div className="pr-8">
					<h2
						id="body-capture-title"
						className="text-lg font-semibold"
					>
						Verify your body position
					</h2>
					<p className="text-muted-foreground text-sm">
						Stand so your full body lines up with the silhouette. We
						count down from 3, then capture and submit automatically
						once you hold still.
					</p>
				</div>

				<div
					className="relative mx-auto w-full max-h-[min(52dvh,420px)] overflow-hidden rounded-md bg-black sm:max-h-none"
					style={{ aspectRatio: `${width} / ${height}` }}
				>
					{showPreview ? (
						// biome-ignore lint/performance/noImgElement: data URL from canvas capture
						<img
							src={bodyCapture.dataUrl}
							alt="Captured body"
							className="absolute inset-0 size-full object-contain"
						/>
					) : isCameraReady && previewTrack ? (
						<>
							<ProctoringVideoPreview
								track={previewTrack}
								mirrored
								className="absolute inset-0 size-full object-contain"
							/>
							<BodyGuideMask
								guide={guide}
								tone={captureGuideTone({
									detected: bodyDetection?.detected,
									found: bodyDetection?.bodyFound,
								})}
							/>
							{bodyCaptureCountdown ? (
								<div
									key={bodyCaptureCountdown}
									aria-hidden
									className="pointer-events-none absolute inset-0 flex items-center justify-center"
								>
									<span className="animate-in zoom-in-50 fade-in text-7xl font-semibold text-white drop-shadow-lg duration-300 sm:text-8xl">
										{bodyCaptureCountdown}
									</span>
								</div>
							) : null}
						</>
					) : (
						<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
							<p className="text-sm">
								Turn on your camera to continue.
							</p>
							{enableCamera ? (
								<Button
									variant="secondary"
									onClick={() => void enableCamera()}
								>
									Turn on camera
								</Button>
							) : null}
						</div>
					)}
				</div>

				<div className="flex min-h-9 items-center justify-between gap-4">
					<p
						aria-live="polite"
						className={cn(
							"flex items-center gap-2 text-sm",
							bodyCaptureStatus === "failed" &&
								"text-destructive",
						)}
					>
						{(bodyCaptureStatus === "uploading" ||
							bodyCaptureStatus === "captured") && (
							<Loader className="size-4 animate-spin" />
						)}
						{bodyCaptureStatus === "uploading"
							? "Uploading your photo…"
							: bodyCaptureStatus === "captured"
								? "Photo captured. Continuing…"
								: bodyCaptureStatus === "failed"
									? bodyCaptureError
									: isCameraReady && hint}
					</p>

					{bodyCaptureStatus === "failed" ? (
						<Button className="shrink-0" onClick={startBodyCapture}>
							Try again
						</Button>
					) : null}
				</div>
			</div>
		</div>
	);
}
