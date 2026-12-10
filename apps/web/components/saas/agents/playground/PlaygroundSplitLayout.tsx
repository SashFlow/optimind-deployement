import type { ReactNode } from "react";

export function PlaygroundSplitLayout({
	capture,
	output,
}: {
	capture: ReactNode;
	output: ReactNode;
}) {
	return (
		<div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-2 lg:gap-6">
			<section className="flex min-h-0 flex-col gap-3 rounded-xl border bg-background/60 p-4">
				<header className="shrink-0">
					<p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
						Capture
					</p>
				</header>
				<div className="flex min-h-0 flex-1 flex-col gap-3">
					{capture}
				</div>
			</section>
			<section className="flex min-h-0 flex-col gap-3 rounded-xl border bg-background/60 p-4">
				<header className="shrink-0">
					<p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
						Output
					</p>
				</header>
				<div className="flex min-h-0 flex-1 flex-col gap-3">
					{output}
				</div>
			</section>
		</div>
	);
}
