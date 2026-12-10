"use client";

type PlaygroundCaptureOutputProps = {
	label: string;
	dataUrl: string | null;
	capturedAt: number | null;
	emptyMessage?: string;
	meta?: Record<string, string | number | null | undefined>;
};

export function PlaygroundCaptureOutput({
	label,
	dataUrl,
	capturedAt,
	emptyMessage = "No capture yet. Run a capture on the left to see the result here.",
	meta,
}: PlaygroundCaptureOutputProps) {
	if (!dataUrl) {
		return (
			<p className="text-sm text-muted-foreground">{emptyMessage}</p>
		);
	}

	return (
		<div className="flex min-h-0 flex-1 flex-col gap-3">
			<div className="space-y-1">
				<p className="text-sm font-medium">{label}</p>
				{capturedAt ? (
					<p className="text-xs text-muted-foreground">
						{new Date(capturedAt).toLocaleString()}
					</p>
				) : null}
			</div>
			{/* biome-ignore lint/performance/noImgElement: local data URL preview */}
			<img
				src={dataUrl}
				alt={label}
				className="max-h-80 w-auto rounded-md border object-contain"
			/>
			{meta ? (
				<dl className="grid gap-1 text-xs text-muted-foreground">
					{Object.entries(meta).map(([key, value]) =>
						value == null || value === "" ? null : (
							<div key={key} className="flex gap-2">
								<dt className="font-medium text-foreground/80">
									{key}
								</dt>
								<dd>{String(value)}</dd>
							</div>
						),
					)}
				</dl>
			) : null}
		</div>
	);
}
