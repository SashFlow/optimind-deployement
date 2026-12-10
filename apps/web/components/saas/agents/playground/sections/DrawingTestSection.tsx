"use client";

import { Button } from "@repo/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { DrawingTestDialog } from "@/components/saas/agents/session/drawing-test-overlay";
import { DEFAULT_DRAWING_PROMPT } from "@/hooks/useDrawingTest";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

type DrawingResult = {
	prompt: string;
	dataUrl: string;
	at: number;
};

export function DrawingTestSection() {
	const [open, setOpen] = useState(false);
	const [clearToken, setClearToken] = useState(0);
	const [result, setResult] = useState<DrawingResult | null>(null);

	return (
		<>
			<PlaygroundSplitLayout
				capture={
					<>
						<p className="text-sm text-muted-foreground">
							Preview the clock-drawing canvas used in live
							sessions. The PNG stays in this browser tab only.
						</p>
						<Button
							type="button"
							onClick={() => {
								setClearToken((value) => value + 1);
								setOpen(true);
							}}
						>
							Start drawing test
						</Button>
					</>
				}
				output={
					result ? (
						<div className="space-y-3 text-sm">
							<p className="font-medium">Last drawing</p>
							<p className="text-xs text-muted-foreground">
								{result.prompt}
							</p>
							<p className="text-xs text-muted-foreground">
								{new Date(result.at).toLocaleString()}
							</p>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={result.dataUrl}
								alt="Submitted clock drawing"
								className="max-h-64 w-full rounded-md border bg-white object-contain"
							/>
						</div>
					) : (
						<p className="text-sm text-muted-foreground">
							Submit a drawing to preview the captured image here.
						</p>
					)
				}
			/>
			{open ? (
				<DrawingTestDialog
					prompt={DEFAULT_DRAWING_PROMPT}
					clearToken={clearToken}
					onClear={() => setClearToken((value) => value + 1)}
					onSubmit={(png) => {
						const reader = new FileReader();
						reader.onload = () => {
							const dataUrl =
								typeof reader.result === "string"
									? reader.result
									: "";
							setResult({
								prompt: DEFAULT_DRAWING_PROMPT,
								dataUrl,
								at: Date.now(),
							});
							setOpen(false);
							toast.success("Drawing captured");
						};
						reader.readAsDataURL(png);
					}}
				/>
			) : null}
		</>
	);
}
