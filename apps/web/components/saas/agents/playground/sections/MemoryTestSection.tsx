"use client";

import { Button } from "@repo/ui/button";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { MemoryTestDialog } from "@/components/saas/agents/session/memory-test-overlay";
import {
	DEFAULT_MEMORY_DURATION_SECONDS,
	DEFAULT_MEMORY_TEST_TITLE,
	resolveMemoryStimulusImages,
	type MemoryStimulusImage,
} from "@/lib/cognition/memory-catalog";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

type MemoryResult = {
	images: MemoryStimulusImage[];
	durationSeconds: number;
	shownAt: number;
	completedAt: number;
};

export function MemoryTestSection() {
	const [open, setOpen] = useState(false);
	const [secondsLeft, setSecondsLeft] = useState(
		DEFAULT_MEMORY_DURATION_SECONDS,
	);
	const [images, setImages] = useState<MemoryStimulusImage[]>(() =>
		resolveMemoryStimulusImages({}),
	);
	const [result, setResult] = useState<MemoryResult | null>(null);
	const shownAtRef = useRef(0);
	const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const clearTimer = useCallback(() => {
		if (timerRef.current) {
			clearInterval(timerRef.current);
			timerRef.current = null;
		}
	}, []);

	const finish = useCallback(() => {
		clearTimer();
		const completedAt = Date.now();
		setResult({
			images,
			durationSeconds: DEFAULT_MEMORY_DURATION_SECONDS,
			shownAt: shownAtRef.current || completedAt,
			completedAt,
		});
		setOpen(false);
		toast.success("Memory encoding complete");
	}, [clearTimer, images]);

	const finishRef = useRef(finish);
	finishRef.current = finish;

	useEffect(() => {
		if (!open) {
			return;
		}
		clearTimer();
		timerRef.current = setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					clearTimer();
					finishRef.current();
					return 0;
				}
				return prev - 1;
			});
		}, 1000);
		return clearTimer;
	}, [clearTimer, open]);

	return (
		<>
			<PlaygroundSplitLayout
				capture={
					<>
						<p className="text-sm text-muted-foreground">
							Preview the timed image-encoding prompt used in
							live sessions. Nothing is uploaded or sent to an
							agent.
						</p>
						<Button
							type="button"
							onClick={() => {
								const next = resolveMemoryStimulusImages({});
								setImages(next);
								shownAtRef.current = Date.now();
								setSecondsLeft(DEFAULT_MEMORY_DURATION_SECONDS);
								setOpen(true);
							}}
						>
							Start memory encoding
						</Button>
					</>
				}
				output={
					result ? (
						<div className="space-y-3 text-sm">
							<p className="font-medium">
								Stimulus saved locally
							</p>
							<p className="text-xs text-muted-foreground">
								{new Date(result.completedAt).toLocaleString()}{" "}
								· {result.images.length} images ·{" "}
								{result.durationSeconds}s window
							</p>
							<ul className="flex flex-wrap gap-2">
								{result.images.map((image) => (
									<li
										key={image.id}
										className="bg-muted/40 rounded-md border px-2 py-1 text-xs"
									>
										{image.label}
									</li>
								))}
							</ul>
						</div>
					) : (
						<p className="text-sm text-muted-foreground">
							Complete the encoding preview to see the stimulus
							labels here.
						</p>
					)
				}
			/>
			{open ? (
				<MemoryTestDialog
					title={DEFAULT_MEMORY_TEST_TITLE}
					secondsLeft={secondsLeft}
					images={images}
					onReady={finish}
				/>
			) : null}
		</>
	);
}
