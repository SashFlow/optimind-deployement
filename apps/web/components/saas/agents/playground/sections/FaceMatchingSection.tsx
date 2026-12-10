"use client";

import { Button } from "@repo/ui/button";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { cn } from "@repo/ui/utils";
import { Loader, Upload } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { useProctoringContext } from "@/context/proctoring-provider";
import type { FaceMatchResult } from "@/lib/playground/face-match";
import { PlaygroundCameraPreview } from "../PlaygroundCameraPreview";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

type FaceSlot = "source" | "target";

async function fileToJpegDataUrl(file: File): Promise<string> {
	// Rekognition only accepts JPEG/PNG. Normalize uploads (incl. WebP) via canvas.
	const objectUrl = URL.createObjectURL(file);
	try {
		const image = await new Promise<HTMLImageElement>((resolve, reject) => {
			const img = new Image();
			img.onload = () => resolve(img);
			img.onerror = () => reject(new Error("Could not read image"));
			img.src = objectUrl;
		});
		const canvas = document.createElement("canvas");
		canvas.width = image.naturalWidth || image.width;
		canvas.height = image.naturalHeight || image.height;
		if (!canvas.width || !canvas.height) {
			throw new Error("Could not read image dimensions");
		}
		const ctx = canvas.getContext("2d");
		if (!ctx) {
			throw new Error("Could not process image");
		}
		ctx.drawImage(image, 0, 0);
		return canvas.toDataURL("image/jpeg", 0.92);
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}

function FaceImageSlot({
	label,
	hint,
	dataUrl,
	onClear,
	onUpload,
	onUseFaceCapture,
	faceCaptureAvailable,
}: {
	label: string;
	hint: string;
	dataUrl: string | null;
	onClear: () => void;
	onUpload: (file: File) => void;
	onUseFaceCapture: () => void;
	faceCaptureAvailable: boolean;
}) {
	const inputRef = useRef<HTMLInputElement>(null);

	return (
		<div className="flex flex-col gap-2 rounded-lg border p-3">
			<div className="flex items-start justify-between gap-2">
				<div>
					<p className="text-sm font-medium">{label}</p>
					<p className="text-xs text-muted-foreground">{hint}</p>
				</div>
				{dataUrl ? (
					<Button
						type="button"
						variant="ghost"
						size="sm"
						onClick={onClear}
					>
						Clear
					</Button>
				) : null}
			</div>
			{dataUrl ? (
				/* biome-ignore lint/performance/noImgElement: local data URL preview */
				<img
					src={dataUrl}
					alt={label}
					className="max-h-40 w-auto rounded-md border object-contain"
				/>
			) : (
				<div className="flex h-32 items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
					No image
				</div>
			)}
			<div className="flex flex-wrap gap-2">
				<Button
					type="button"
					variant="outline"
					size="sm"
					className="w-full"
					onClick={() => inputRef.current?.click()}
				>
					<Upload className="size-3.5" />
					Upload
				</Button>
				<input
					ref={inputRef}
					type="file"
					accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
					className="hidden"
					onChange={(event) => {
						const file = event.target.files?.[0];
						event.target.value = "";
						if (file) {
							onUpload(file);
						}
					}}
				/>
			</div>
		</div>
	);
}

export function FaceMatchingSection() {
	const proctoring = useProctoringContext();
	const [sourceDataUrl, setSourceDataUrl] = useState<string | null>(null);
	const [targetDataUrl, setTargetDataUrl] = useState<string | null>(null);
	const [threshold, setThreshold] = useState(80);
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<FaceMatchResult | null>(null);
	const [error, setError] = useState<string | null>(null);

	const faceCaptureUrl = proctoring?.faceCapture?.dataUrl ?? null;
	const busy =
		Boolean(proctoring?.isIdCaptureActive) ||
		Boolean(proctoring?.isFaceCaptureActive) ||
		Boolean(proctoring?.isBodyCaptureActive);

	const assignUpload = useCallback(async (slot: FaceSlot, file: File) => {
		try {
			const dataUrl = await fileToJpegDataUrl(file);
			if (slot === "source") {
				setSourceDataUrl(dataUrl);
			} else {
				setTargetDataUrl(dataUrl);
			}
			setResult(null);
			setError(null);
		} catch (err) {
			toast.error(
				err instanceof Error ? err.message : "Failed to read image",
			);
		}
	}, []);

	const compare = useCallback(async () => {
		if (!sourceDataUrl || !targetDataUrl) {
			setError("Provide both a source and target face image");
			return;
		}
		setLoading(true);
		setError(null);
		try {
			const response = await fetch("/api/playground/face-match", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					sourceDataUrl,
					targetDataUrl,
					similarityThreshold: threshold,
				}),
			});
			if (!response.ok) {
				throw new Error(
					(await response.text()) || "Face match request failed",
				);
			}
			const data = (await response.json()) as FaceMatchResult;
			setResult(data);
		} catch (err) {
			setResult(null);
			setError(
				err instanceof Error
					? err.message
					: "Face match request failed",
			);
		} finally {
			setLoading(false);
		}
	}, [sourceDataUrl, targetDataUrl, threshold]);

	return (
		<PlaygroundSplitLayout
			capture={
				<>
					<div className="grid gap-3 sm:grid-cols-2">
						<FaceImageSlot
							label="Source"
							hint="Reference / ID photo"
							dataUrl={sourceDataUrl}
							onClear={() => {
								setSourceDataUrl(null);
								setResult(null);
							}}
							onUpload={(file) =>
								void assignUpload("source", file)
							}
							faceCaptureAvailable={Boolean(faceCaptureUrl)}
							onUseFaceCapture={() => {
								if (!faceCaptureUrl) {
									return;
								}
								setSourceDataUrl(faceCaptureUrl);
								setResult(null);
								setError(null);
							}}
						/>
						<FaceImageSlot
							label="Target"
							hint="Face to verify"
							dataUrl={targetDataUrl}
							onClear={() => {
								setTargetDataUrl(null);
								setResult(null);
							}}
							onUpload={(file) =>
								void assignUpload("target", file)
							}
							faceCaptureAvailable={Boolean(faceCaptureUrl)}
							onUseFaceCapture={() => {
								if (!faceCaptureUrl) {
									return;
								}
								setTargetDataUrl(faceCaptureUrl);
								setResult(null);
								setError(null);
							}}
						/>
					</div>
					<div className="flex items-end justify-between gap-3">
						<Button
							type="button"
							className="w-full"
							disabled={
								loading || !sourceDataUrl || !targetDataUrl
							}
							onClick={() => void compare()}
						>
							{loading ? (
								<>
									<Loader className="size-4 animate-spin" />
									Comparing…
								</>
							) : (
								"Compare faces"
							)}
						</Button>
					</div>
				</>
			}
			output={
				error ? (
					<p className="text-sm text-destructive">{error}</p>
				) : result ? (
					<div className="flex min-h-0 flex-1 flex-col gap-4">
						<div
							className={cn(
								"rounded-lg border px-4 py-3",
								result.matched
									? "border-emerald-500/40 bg-emerald-500/5"
									: "border-amber-500/40 bg-amber-500/5",
							)}
						>
							<p className="text-sm font-medium">
								{result.matched ? "Match" : "No match"}
							</p>
							<p className="mt-1 text-2xl font-semibold tracking-tight">
								{result.similarity != null
									? `${result.similarity.toFixed(1)}%`
									: "—"}
							</p>
							<p className="text-xs text-muted-foreground">
								Threshold {result.threshold}%
							</p>
						</div>
						<dl className="grid gap-2 text-sm">
							<div className="flex justify-between gap-3">
								<dt className="text-muted-foreground">
									Source face confidence
								</dt>
								<dd>
									{result.sourceFaceConfidence != null
										? `${result.sourceFaceConfidence.toFixed(1)}%`
										: "—"}
								</dd>
							</div>
							<div className="flex justify-between gap-3">
								<dt className="text-muted-foreground">
									Matches returned
								</dt>
								<dd>{result.matchCount}</dd>
							</div>
							<div className="flex justify-between gap-3">
								<dt className="text-muted-foreground">
									Unmatched faces
								</dt>
								<dd>{result.unmatchedCount}</dd>
							</div>
						</dl>
						{result.faces.length > 0 ? (
							<div className="space-y-2">
								<p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
									Face matches
								</p>
								<ul className="space-y-2 text-sm">
									{result.faces.map((face, index) => (
										<li
											key={`${face.similarity}-${index}`}
											className="rounded-md border px-3 py-2"
										>
											Similarity{" "}
											{face.similarity.toFixed(1)}%
											{face.confidence != null
												? ` · confidence ${face.confidence.toFixed(1)}%`
												: ""}
										</li>
									))}
								</ul>
							</div>
						) : null}
					</div>
				) : (
					<p className="text-sm text-muted-foreground">
						Upload or assign source and target faces, then compare
						to see Rekognition similarity here.
					</p>
				)
			}
		/>
	);
}
