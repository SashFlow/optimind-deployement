"use client";

import { Button } from "@repo/ui/button";
import { useProctoringContext } from "@/context/proctoring-provider";
import { PlaygroundCameraPreview } from "../PlaygroundCameraPreview";
import { PlaygroundCaptureOutput } from "../PlaygroundCaptureOutput";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

export function FaceCaptureSection() {
	const proctoring = useProctoringContext();
	const busy =
		Boolean(proctoring?.isIdCaptureActive) ||
		Boolean(proctoring?.isFaceCaptureActive) ||
		Boolean(proctoring?.isBodyCaptureActive);

	return (
		<PlaygroundSplitLayout
			capture={
				<>
					<p className="text-sm text-muted-foreground">
						Start a guided face capture. The overlay opens over the
						camera and submits automatically once framing is stable.
					</p>
					<PlaygroundCameraPreview />
					<Button
						type="button"
						disabled={!proctoring?.isCameraReady || busy}
						onClick={() => proctoring?.startFaceCapture()}
					>
						Start face capture
					</Button>
				</>
			}
			output={
				<PlaygroundCaptureOutput
					label="Face capture"
					dataUrl={proctoring?.faceCapture?.dataUrl ?? null}
					capturedAt={proctoring?.faceCapture?.timestamp ?? null}
					meta={{
						Status: proctoring?.faceCaptureStatus,
						Confidence: proctoring?.faceCapture
							? `${(proctoring.faceCapture.confidence * 100).toFixed(1)}%`
							: null,
						Error: proctoring?.faceCaptureError,
					}}
				/>
			}
		/>
	);
}
