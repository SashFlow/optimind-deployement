"use client";

import { Button } from "@repo/ui/button";
import { DownloadIcon, LoaderCircleIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/** The PDF is built on the first download, so this can take a few seconds. */
export function ReportDownloadButton({ sessionId }: { sessionId: string }) {
	const [downloading, setDownloading] = useState(false);

	async function download() {
		setDownloading(true);
		try {
			const response = await fetch(
				`/api/sessions/${encodeURIComponent(sessionId)}/report.pdf`,
			);
			if (!response.ok) {
				throw new Error(`Download failed (${response.status})`);
			}
			const url = URL.createObjectURL(await response.blob());
			const link = document.createElement("a");
			link.href = url;
			link.download = `post-processing-report-${sessionId}.pdf`;
			link.click();
			URL.revokeObjectURL(url);
		} catch {
			toast.error("Could not download the report");
		} finally {
			setDownloading(false);
		}
	}

	return (
		<Button
			type="button"
			variant="outline"
			size="sm"
			disabled={downloading}
			onClick={download}
		>
			{downloading ? (
				<LoaderCircleIcon className="size-3 animate-spin" />
			) : (
				<DownloadIcon className="size-3" />
			)}
			Download PDF
		</Button>
	);
}
