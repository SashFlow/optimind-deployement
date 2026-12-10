"use client";

import { Button } from "@repo/ui/button";
import { Loader } from "lucide-react";
import type { MemoryStimulusImage } from "@/lib/cognition/memory-catalog";
import { useSessionInteractionContext } from "@/context/session-interaction-provider";

export interface MemoryTestDialogProps {
	title: string;
	secondsLeft: number;
	images: MemoryStimulusImage[];
	submitting?: boolean;
	onReady: () => void;
}

/** Presentational memory-encoding dialog (session RPC or local demo). */
export function MemoryTestDialog({
	title,
	secondsLeft,
	images,
	submitting = false,
	onReady,
}: MemoryTestDialogProps) {
	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="memory-test-title"
			className="bg-background/80 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
		>
			<div className="bg-background border-input/50 flex max-h-[min(90dvh,44rem)] w-full max-w-2xl flex-col overflow-hidden rounded-lg border drop-shadow-md/3">
				<div className="flex shrink-0 items-start justify-between gap-3 border-b border-input/40 px-5 pt-5 pb-3">
					<div className="min-w-0">
						<h2
							id="memory-test-title"
							className="text-lg font-semibold"
						>
							{title}
						</h2>
						<p className="text-muted-foreground mt-1 text-sm">
							Study these images. You will be asked to recall them
							later.
						</p>
					</div>
					<div
						className="bg-muted text-foreground shrink-0 rounded-md px-3 py-1.5 text-sm font-medium tabular-nums"
						aria-live="polite"
					>
						{secondsLeft}s
					</div>
				</div>

				<div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
					<ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
						{images.map((image) => (
							<li
								key={image.id}
								className="bg-muted/30 border-input/40 flex flex-col items-center gap-2 rounded-md border p-3"
							>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={image.url}
									alt={image.label}
									className="size-20 object-contain"
								/>
								<span className="text-sm font-medium">
									{image.label}
								</span>
							</li>
						))}
					</ul>
				</div>

				<div className="bg-background flex shrink-0 items-center justify-end gap-2 border-t border-input/40 px-5 pt-3 pb-5">
					<Button
						type="button"
						disabled={submitting}
						onClick={onReady}
					>
						{submitting && (
							<Loader className="mr-2 size-4 animate-spin" />
						)}
						I&apos;m ready
					</Button>
				</div>
			</div>
		</div>
	);
}

/** Memory encoding overlay opened via the agent `start_memory_test` RPC. */
export function MemoryTestOverlay() {
	const ctx = useSessionInteractionContext();
	const memoryTest = ctx?.memoryTest;
	if (!memoryTest?.open) {
		return null;
	}

	const { options, secondsLeft, submitting, complete } = memoryTest;

	return (
		<MemoryTestDialog
			title={options.title}
			secondsLeft={secondsLeft}
			images={options.images}
			submitting={submitting}
			onReady={() => void complete()}
		/>
	);
}
