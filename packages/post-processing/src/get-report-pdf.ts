/**
 * The report PDF, rendered on first download and cached at one fixed key per
 * session until the report changes.
 */
import { config } from "@repo/config";
import {
	getAgentSessionById,
	getPostProcessingReportRow,
	setPostProcessingReportPdf,
} from "@repo/database";
import { logger } from "@repo/logs";
import { uploadObject } from "@repo/storage";
import type { Block, PostProcessingReport } from "@repo/utils";
import { downloadEndUserFile } from "./download";
import { buildPostProcessingPdf, type ReportImage } from "./report-pdf";
import { getSessionReport } from "./report-store";

export const REPORT_PDF_NAME = "post-processing-report.pdf";

export function reportPdfKey(session: {
	id: string;
	organizationId: string;
	endUserId: string | null;
}) {
	return [
		"end-users",
		session.organizationId,
		session.endUserId ?? "unknown",
		session.id,
		REPORT_PDF_NAME,
	].join("/");
}

/** Image blocks in the report, as block ref → session file id. */
function imageBlockRefs(report: PostProcessingReport) {
	const refs = new Map<string, string>();
	const visit = (blocks: Block[]) => {
		for (const block of blocks) {
			if (block.type === "columns") {
				block.columns.forEach(visit);
			} else if (block.type === "image" && block.fileId) {
				refs.set(block.ref, block.fileId);
			}
		}
	};
	visit(report.kpis.liveness?.blocks ?? []);
	visit(report.vitals?.blocks ?? []);
	for (const section of report.customSections ?? []) {
		visit(section.blocks);
	}
	return refs;
}

async function loadReportImages(report: PostProcessingReport) {
	const images = new Map<string, ReportImage>();
	const refs = imageBlockRefs(report);
	const faceIds = [
		report.faceMatch?.sourceFileId,
		report.faceMatch?.targetFileId,
	].filter((id): id is string => Boolean(id));
	if (refs.size === 0 && faceIds.length === 0) {
		return images;
	}
	const session = await getAgentSessionById(report.sessionId);
	const load = async (key: string, fileId: string) => {
		const file = session?.files.find((item) => item.id === fileId);
		if (!file) {
			return;
		}
		try {
			images.set(key, {
				label: file.name,
				bytes: await downloadEndUserFile(file.url),
				mimeType: file.type,
			});
		} catch (error) {
			logger.warn("Report image could not be loaded", {
				sessionId: report.sessionId,
				fileId,
				error,
			});
		}
	};
	await Promise.all([
		...[...refs].map(([ref, fileId]) => load(ref, fileId)),
		...faceIds.map((fileId) => load(fileId, fileId)),
	]);
	return images;
}

export async function renderReportPdf(report: PostProcessingReport) {
	return buildPostProcessingPdf({
		report,
		images: await loadReportImages(report),
	});
}

/** Null when the session has no report. */
export async function getReportPdf(sessionId: string): Promise<Buffer | null> {
	const record = await getSessionReport(sessionId);
	if (!record) {
		return null;
	}
	const { report, stored } = record;
	if (stored?.pdfStorageKey && stored.pdfRevision === stored.revision) {
		try {
			return await downloadEndUserFile(stored.pdfStorageKey);
		} catch (error) {
			logger.warn("Cached report PDF could not be read; rebuilding", {
				sessionId,
				error,
			});
		}
	}

	const pdf = await renderReportPdf(report);
	if (!stored) {
		return pdf;
	}
	try {
		const session = await getAgentSessionById(sessionId);
		const current = await getPostProcessingReportRow(sessionId);
		// Skip the cache when a newer run replaced the report mid-render.
		if (session && current?.revision === stored.revision) {
			const storageKey = reportPdfKey(session);
			await uploadObject(storageKey, pdf, {
				bucket: config.storage.bucketNames.endUserFiles,
				contentType: "application/pdf",
			});
			await setPostProcessingReportPdf({
				sessionId,
				revision: stored.revision,
				storageKey,
			});
		}
	} catch (error) {
		// The download still works; the next one renders again.
		logger.warn("Report PDF could not be cached", { sessionId, error });
	}
	return pdf;
}
