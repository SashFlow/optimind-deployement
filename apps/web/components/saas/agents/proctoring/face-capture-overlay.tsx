"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/utils";
import { Loader, XIcon } from "lucide-react";
import {
	captureGuideTone,
	FaceGuideMask,
} from "@/components/saas/agents/proctoring/capture-guide-mask";
import { ProctoringVideoPreview } from "@/components/saas/agents/proctoring/ProctoringVideoPreview";
import { useProctoringContext } from "@/context/proctoring-provider";
import {
	FACE_CAPTURE_HINTS,
	faceGuideRect,
} from "@/lib/proctoring/faceCapture";

/** Full-screen camera view with a face-shaped oval guide. */
export function FaceCaptureOverlay() {
	const proctoring = useProctoringContext();

	if (!proctoring?.isFaceCaptureActive) {
		return null;
	}

	const {
		config,
		isCameraReady,
		previewTrack,
		previewWidth,
		previewHeight,
		enableCamera,
		faceCaptureStatus,
		faceCaptureError,
		faceDetection,
		faceCapture,
		startFaceCapture,
		cancelFaceCapture,
	} = proctoring;

	const width = previewWidth || 1280;
	const height = previewHeight || 720;
	const guide = faceGuideRect(width, height, config.faceCapture);

	const hint = faceDetection
		? faceDetection.directionMessage ||
			FACE_CAPTURE_HINTS[faceDetection.hint]
		: "Starting camera…";
	const showPreview = faceCapture && faceCaptureStatus !== "scanning";

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="face-capture-title"
			className="bg-background/90 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
		>
			<div className="bg-background border-input/50 relative flex w-full max-w-2xl flex-col gap-4 rounded-lg border p-4 drop-shadow-md/3">
				<Button
					type="button"
					variant="ghost"
					size="icon"
					className="absolute top-3 right-3 size-8"
					aria-label="Close"
					onClick={cancelFaceCapture}
				>
					<XIcon className="size-4" />
				</Button>
				<div className="pr-8">
					<h2
						id="face-capture-title"
						className="text-lg font-semibold"
					>
						Verify your face
					</h2>
					<p className="text-muted-foreground text-sm">
						Center your face in the oval. Remove glasses and
						earphones. We capture and submit automatically once you
						hold still.
					</p>
				</div>

				<div
					className="relative mx-auto w-full max-h-[min(52dvh,420px)] overflow-hidden rounded-md bg-black sm:max-h-none"
					style={{ aspectRatio: `${width} / ${height}` }}
				>
					{showPreview ? (
						// biome-ignore lint/performance/noImgElement: data URL from canvas capture
						<img
							src={faceCapture.dataUrl}
							alt="Captured face"
							className="absolute inset-0 size-full object-contain"
						/>
					) : isCameraReady && previewTrack ? (
						<>
							<ProctoringVideoPreview
								track={previewTrack}
								mirrored
								className="absolute inset-0 size-full object-contain"
							/>
							<FaceGuideMask
								guide={guide}
								tone={captureGuideTone({
									detected: faceDetection?.detected,
									found: faceDetection?.faceFound,
								})}
							/>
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
							faceCaptureStatus === "failed" &&
								"text-destructive",
						)}
					>
						{(faceCaptureStatus === "uploading" ||
							faceCaptureStatus === "captured") && (
							<Loader className="size-4 animate-spin" />
						)}
						{faceCaptureStatus === "uploading"
							? "Uploading your photo…"
							: faceCaptureStatus === "captured"
								? "Photo captured. Continuing…"
								: faceCaptureStatus === "failed"
									? faceCaptureError
									: isCameraReady && hint}
					</p>

					{faceCaptureStatus === "failed" ? (
						<Button className="shrink-0" onClick={startFaceCapture}>
							Try again
						</Button>
					) : null}
				</div>
			</div>
		</div>
	);
}
