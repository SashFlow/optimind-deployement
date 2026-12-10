"use client";

import { Button } from "@repo/ui/button";
import { useProctoringContext } from "@/context/proctoring-provider";
import { PlaygroundCameraPreview } from "../PlaygroundCameraPreview";
import { PlaygroundCaptureOutput } from "../PlaygroundCaptureOutput";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

export function IdCaptureSection() {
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
						Start a guided ID card capture. Align the document in
						the frame guide until capture completes.
					</p>
					<PlaygroundCameraPreview />
					<Button
						type="button"
						disabled={!proctoring?.isCameraReady || busy}
						onClick={() => proctoring?.startIdCapture()}
					>
						Start ID capture
					</Button>
				</>
			}
			output={
				<PlaygroundCaptureOutput
					label="ID capture"
					dataUrl={proctoring?.idCapture?.dataUrl ?? null}
					capturedAt={proctoring?.idCapture?.timestamp ?? null}
					meta={{
						Status: proctoring?.idCaptureStatus,
						Confidence: proctoring?.idCapture
							? `${(proctoring.idCapture.confidence * 100).toFixed(1)}%`
							: null,
						Error: proctoring?.idCaptureError,
					}}
				/>
			}
		/>
	);
}
