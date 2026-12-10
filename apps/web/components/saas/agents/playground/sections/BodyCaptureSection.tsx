"use client";

import { Button } from "@repo/ui/button";
import { useProctoringContext } from "@/context/proctoring-provider";
import { PlaygroundCameraPreview } from "../PlaygroundCameraPreview";
import { PlaygroundCaptureOutput } from "../PlaygroundCaptureOutput";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

export function BodyCaptureSection() {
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
						Start a guided full-body capture. Step back until the
						body guide is satisfied and the frame is submitted.
					</p>
					<PlaygroundCameraPreview />
					<Button
						type="button"
						disabled={!proctoring?.isCameraReady || busy}
						onClick={() => proctoring?.startBodyCapture()}
					>
						Start body capture
					</Button>
				</>
			}
			output={
				<PlaygroundCaptureOutput
					label="Body capture"
					dataUrl={proctoring?.bodyCapture?.dataUrl ?? null}
					capturedAt={proctoring?.bodyCapture?.timestamp ?? null}
					meta={{
						Status: proctoring?.bodyCaptureStatus,
						Confidence: proctoring?.bodyCapture
							? `${(proctoring.bodyCapture.confidence * 100).toFixed(1)}%`
							: null,
						Error: proctoring?.bodyCaptureError,
					}}
				/>
			}
		/>
	);
}
