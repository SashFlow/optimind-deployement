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

async function fileToDataUrl(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") {
				resolve(reader.result);
				return;
			}
			reject(new Error("Could not read image"));
		};
		reader.onerror = () => reject(new Error("Could not read image"));
		reader.readAsDataURL(file);
	});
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
					onClick={() => inputRef.current?.click()}
				>
					<Upload className="size-3.5" />
					Upload
				</Button>
				<Button
					type="button"
					variant="outline"
					size="sm"
					disabled={!faceCaptureAvailable}
					onClick={onUseFaceCapture}
				>
					Use face capture
				</Button>
				<input
					ref={inputRef}
					type="file"
					accept="image/jpeg,image/png,image/webp"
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
			const dataUrl = await fileToDataUrl(file);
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
					<p className="text-sm text-muted-foreground">
						Compare a reference face (source) against a live or
						uploaded face (target) with AWS Rekognition.
					</p>
					<PlaygroundCameraPreview />
					<Button
						type="button"
						variant="outline"
						disabled={!proctoring?.isCameraReady || busy}
						onClick={() => proctoring?.startFaceCapture()}
					>
						Capture face from camera
					</Button>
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
					<div className="flex flex-wrap items-end gap-3">
						<div className="space-y-1.5">
							<Label htmlFor="face-match-threshold">
								Similarity threshold
							</Label>
							<Input
								id="face-match-threshold"
								type="number"
								min={0}
								max={100}
								step={1}
								value={threshold}
								onChange={(event) =>
									setThreshold(
										Math.min(
											100,
											Math.max(
												0,
												Number(event.target.value) || 0,
											),
										),
									)
								}
								className="w-28"
							/>
						</div>
						<Button
							type="button"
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
						<p className="text-xs text-muted-foreground">
							Tip: run Face Capture first, then use that frame as
							source or target.
						</p>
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
