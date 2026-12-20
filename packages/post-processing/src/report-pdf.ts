import type { Block, LeafBlock, PostProcessingResult } from "@repo/utils";
import PDFDocument from "pdfkit";
import {
	listProctoringEvents,
	type ProctoringEventRow,
} from "./proctoring-events";
import { installReportFonts } from "./report-fonts";
import { REPORT_LOGO_PNG } from "./report-logo";

/* -------------------------------------------------------------------------- */
/*  Brand                                                                     */
/*  Optimind by Sashflow. Tweak the hex values here to match brand guidelines */
/* -------------------------------------------------------------------------- */

export const BRAND = {
	name: "Optimind",
	byline: "by Sashflow",
	company: "Sashflow Technologie Pvt Ltd",
	website: "sashflow.com",
	ink: "#0B1220",
	primary: "#4F46E5",
	primarySoft: "#EEF0FF",
	text: "#111827",
	muted: "#6B7280",
	border: "#E5E7EB",
	surface: "#F8FAFC",
	good: "#047857",
	goodSoft: "#D1FAE5",
	warn: "#B45309",
	warnSoft: "#FEF3C7",
	bad: "#B91C1C",
	badSoft: "#FEE2E2",
	neutral: "#374151",
	neutralSoft: "#F3F4F6",
} as const;

const PAGE_MARGIN = 40;
const HEADER_H = 52;
const TOP_MARGIN = 76;
const BOTTOM_MARGIN = 56;
const COL_GAP = 16;
const SECTION_GAP = 16;
const IMAGE_MAX_H = 150;
const IMAGE_CAPTION_H = 14;

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type ReportImage = {
	label: string;
	bytes: Buffer;
	mimeType?: string;
};

export type UserResponseEntry = {
	question: string;
	answer: unknown;
	key?: string;
	label?: string;
};

export type ReportTranscriptSegment = {
	role: string;
	text: string;
	startMs?: number | null;
	endMs?: number | null;
	sequence?: number;
};

export type ReportEgressEntry = {
	id?: string;
	type?: string | null;
	status?: string | null;
	role?: string | null;
	filename?: string | null;
	durationMs?: number | null;
	sizeBytes?: number | null;
	filepath?: string | null;
	url?: string | null;
};

type Tone = "good" | "warn" | "bad" | "neutral";

type Row = {
	label: string;
	value?: unknown;
	/** Render the value as a coloured pill. */
	tone?: Tone;
	/** Render the value as a list of chips. */
	chips?: string[];
	chipTone?: Tone;
};

type Doc = PDFKit.PDFDocument;

/* -------------------------------------------------------------------------- */
/*  Formatting helpers                                                        */
/* -------------------------------------------------------------------------- */

function asString(value: unknown) {
	if (value == null) {
		return "—";
	}
	if (typeof value === "string") {
		return value.trim() || "—";
	}
	if (typeof value === "boolean") {
		return value ? "Yes" : "No";
	}
	if (typeof value === "number") {
		return String(value);
	}
	return JSON.stringify(value);
}

function humanize(key: string) {
	const spaced = key
		.replace(/([a-z0-9])([A-Z])/g, "$1 $2")
		.replace(/[_-]+/g, " ")
		.trim()
		.toLowerCase();
	return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function toDate(value?: Date | string | null) {
	if (!value) {
		return null;
	}
	const d = value instanceof Date ? value : new Date(value);
	return Number.isNaN(d.getTime()) ? null : d;
}

function formatDateTime(value?: Date | string | null) {
	const d = toDate(value);
	if (!d) {
		return value ? String(value) : "—";
	}
	try {
		return `${d.toLocaleString("en-IN", {
			timeZone: "Asia/Kolkata",
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false,
		})} IST`;
	} catch {
		return d.toISOString();
	}
}

function formatDuration(
	start?: Date | string | null,
	end?: Date | string | null,
) {
	const a = toDate(start);
	const b = toDate(end);
	if (!a || !b || b < a) {
		return "—";
	}
	const total = Math.round((b.getTime() - a.getTime()) / 1000);
	const m = Math.floor(total / 60);
	const s = total % 60;
	return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function formatMediaClock(ms: number | null | undefined) {
	if (ms == null || !Number.isFinite(ms) || ms < 0) {
		return null;
	}
	const totalSec = Math.floor(ms / 1000);
	const m = Math.floor(totalSec / 60);
	const s = totalSec % 60;
	return `${m}:${String(s).padStart(2, "0")}`;
}

function toneFromText(text: unknown): Tone {
	const t = String(text ?? "").toLowerCase();
	if (/(verified|pass|complete|success|clear|approved)/.test(t)) {
		return "good";
	}
	if (/(fail|reject|mismatch|error|denied|spoof)/.test(t)) {
		return "bad";
	}
	if (/(pending|partial|review|unknown|flag)/.test(t)) {
		return "warn";
	}
	return "neutral";
}

function toneColors(tone: Tone) {
	switch (tone) {
		case "good":
			return { fg: BRAND.good, bg: BRAND.goodSoft };
		case "warn":
			return { fg: BRAND.warn, bg: BRAND.warnSoft };
		case "bad":
			return { fg: BRAND.bad, bg: BRAND.badSoft };
		default:
			return { fg: BRAND.neutral, bg: BRAND.neutralSoft };
	}
}

function isEmbeddableImage(mimeType?: string) {
	if (!mimeType) {
		return true;
	}
	const normalized = mimeType.toLowerCase();
	return (
		normalized.includes("jpeg") ||
		normalized.includes("jpg") ||
		normalized.includes("png")
	);
}

/* -------------------------------------------------------------------------- */
/*  Layout primitives                                                         */
/* -------------------------------------------------------------------------- */

function contentWidth(doc: Doc) {
	return doc.page.width - doc.page.margins.left - doc.page.margins.right;
}

function ensureSpace(doc: Doc, needed: number) {
	const bottom = doc.page.height - doc.page.margins.bottom;
	if (doc.y + needed > bottom) {
		doc.addPage();
	}
}

function pill(doc: Doc, text: string, tone: Tone, x: number, y: number) {
	const { fg, bg } = toneColors(tone);
	doc.font("Helvetica-Bold").fontSize(8);
	const w = doc.widthOfString(text) + 16;
	doc.roundedRect(x, y, w, 16, 8).fill(bg);
	doc.fillColor(fg).text(text, x + 8, y + 4.5, {
		lineBreak: false,
	});
	doc.fillColor(BRAND.text);
	return w;
}

function layoutChips(doc: Doc, items: string[], width: number) {
	doc.font("Helvetica-Bold").fontSize(8);
	const out: Array<{ item: string; x: number; y: number; w: number }> = [];
	let cx = 0;
	let cy = 0;
	for (const item of items) {
		const w = Math.min(doc.widthOfString(item) + 14, width);
		if (cx > 0 && cx + w > width) {
			cx = 0;
			cy += 20;
		}
		out.push({ item, x: cx, y: cy, w });
		cx += w + 5;
	}
	return { out, height: cy + 16 };
}

function measureRow(doc: Doc, row: Row, valueW: number) {
	if (row.chips && row.chips.length > 0) {
		return layoutChips(doc, row.chips, valueW).height + 8;
	}
	if (row.tone) {
		return 16 + 8;
	}
	doc.font("Helvetica").fontSize(10);
	const h = doc.heightOfString(asString(row.value), { width: valueW });
	return Math.max(h, 12) + 8;
}

function measureRows(doc: Doc, rows: Row[], width: number, labelW: number) {
	return rows.reduce(
		(sum, row) => sum + measureRow(doc, row, width - labelW),
		0,
	);
}

function drawRows(
	doc: Doc,
	rows: Row[],
	x: number,
	y: number,
	width: number,
	labelW: number,
) {
	const valueW = width - labelW;
	let cy = y;
	rows.forEach((row, index) => {
		const h = measureRow(doc, row, valueW);
		doc.font("Helvetica").fontSize(8.5).fillColor(BRAND.muted);
		doc.text(row.label, x, cy + 6, {
			width: labelW - 8,
			lineBreak: false,
		});

		if (row.chips && row.chips.length > 0) {
			const layout = layoutChips(doc, row.chips, valueW);
			const { fg, bg } = toneColors(row.chipTone ?? "neutral");
			for (const chip of layout.out) {
				doc.roundedRect(
					x + labelW + chip.x,
					cy + 5 + chip.y,
					chip.w,
					16,
					8,
				).fill(bg);
				doc.font("Helvetica-Bold").fontSize(8).fillColor(fg);
				doc.text(
					chip.item,
					x + labelW + chip.x + 7,
					cy + 9.5 + chip.y,
					{
						width: chip.w - 14,
						lineBreak: false,
						ellipsis: true,
					},
				);
			}
		} else if (row.tone) {
			pill(doc, asString(row.value), row.tone, x + labelW, cy + 5);
		} else {
			doc.font("Helvetica").fontSize(10).fillColor(BRAND.text);
			doc.text(asString(row.value), x + labelW, cy + 5, {
				width: valueW,
			});
		}

		if (index < rows.length - 1) {
			doc.moveTo(x, cy + h)
				.lineTo(x + width, cy + h)
				.lineWidth(0.5)
				.strokeColor(BRAND.border)
				.stroke();
		}
		cy += h;
	});
	doc.fillColor(BRAND.text);
	return cy - y;
}

/* -------------------------------------------------------------------------- */
/*  Page chrome                                                               */
/* -------------------------------------------------------------------------- */

type ChromeContext = { logo?: Buffer; sessionId: string };

function drawHeader(doc: Doc, ctx: ChromeContext) {
	const { x, y } = doc;
	const w = doc.page.width;
	doc.save();
	doc.rect(0, 0, w, HEADER_H).fill("#FFFFFF");
	doc.rect(0, 0, w, 4).fill(BRAND.primary);
	doc.moveTo(0, HEADER_H)
		.lineTo(w, HEADER_H)
		.lineWidth(0.75)
		.strokeColor(BRAND.border)
		.stroke();

	let drewLogo = false;
	const logo = ctx.logo ?? REPORT_LOGO_PNG;
	if (logo) {
		try {
			doc.image(logo, PAGE_MARGIN, 15, { height: 26 });
			drewLogo = true;
		} catch {
			drewLogo = false;
		}
	}
	if (!drewLogo) {
		// Simple wordmark: ring mark + name.
		doc.circle(PAGE_MARGIN + 11, 28, 11).fill(BRAND.primary);
		doc.circle(PAGE_MARGIN + 11, 28, 5).fill("#FFFFFF");
		doc.font("Helvetica-Bold")
			.fontSize(15)
			.fillColor(BRAND.ink)
			.text(BRAND.name, PAGE_MARGIN + 30, 19, { lineBreak: false });
	}

	doc.font("Helvetica-Bold")
		.fontSize(8)
		.fillColor(BRAND.muted)
		.text("VERIFICATION REPORT", w - PAGE_MARGIN - 200, 25, {
			width: 200,
			align: "right",
			lineBreak: false,
			characterSpacing: 1,
		});
	doc.restore();
	doc.x = x;
	doc.y = y;
}

function drawFooters(doc: Doc) {
	const range = doc.bufferedPageRange();
	for (let i = 0; i < range.count; i++) {
		doc.switchToPage(range.start + i);
		const w = doc.page.width;
		const y = doc.page.height - 38;
		const savedBottom = doc.page.margins.bottom;
		doc.page.margins.bottom = 0;
		doc.moveTo(PAGE_MARGIN, y - 8)
			.lineTo(w - PAGE_MARGIN, y - 8)
			.lineWidth(0.5)
			.strokeColor(BRAND.border)
			.stroke();
		doc.font("Helvetica").fontSize(7.5).fillColor(BRAND.muted);
		doc.text(`${BRAND.company}  ·  ${BRAND.website}`, PAGE_MARGIN, y, {
			width: w - PAGE_MARGIN * 2 - 80,
			lineBreak: false,
		});
		doc.text(`Page ${i + 1} of ${range.count}`, w - PAGE_MARGIN - 80, y, {
			width: 80,
			align: "right",
			lineBreak: false,
		});
		doc.page.margins.bottom = savedBottom;
	}
}

/* -------------------------------------------------------------------------- */
/*  Sections                                                                  */
/* -------------------------------------------------------------------------- */

type ImagePlacement = {
	image: ReportImage;
	width: number;
	height: number;
	captionH: number;
};

function planImages(
	doc: Doc,
	images: ReportImage[],
	maxW: number,
	maxH: number,
): ImagePlacement[] {
	const plans: ImagePlacement[] = [];
	for (const image of images) {
		if (!isEmbeddableImage(image.mimeType)) {
			continue;
		}
		try {
			const opened = (
				doc as unknown as {
					openImage: (b: Buffer) => { width: number; height: number };
				}
			).openImage(image.bytes);
			const scale = Math.min(
				maxW / opened.width,
				maxH / opened.height,
				1,
			);
			plans.push({
				image,
				width: opened.width * scale,
				height: opened.height * scale,
				captionH: IMAGE_CAPTION_H,
			});
		} catch {
			// Unreadable image: skip, an inline note is drawn by the caller.
		}
	}
	return plans;
}

/** Caption + bordered image, centered in `areaW`. Returns total height used. */
function drawFramedImage(
	doc: Doc,
	plan: ImagePlacement,
	x: number,
	y: number,
	areaW: number,
) {
	doc.font("Helvetica")
		.fontSize(8)
		.fillColor(BRAND.muted)
		.text(plan.image.label, x, y, {
			width: areaW,
			align: "center",
			lineBreak: false,
			ellipsis: true,
		});
	const ix = x + (areaW - plan.width) / 2;
	const iy = y + plan.captionH;
	try {
		doc.roundedRect(ix, iy, plan.width, plan.height, 5).fill(BRAND.surface);
		doc.image(plan.image.bytes, ix, iy, {
			width: plan.width,
			height: plan.height,
		});
		doc.roundedRect(ix, iy, plan.width, plan.height, 5)
			.lineWidth(0.75)
			.strokeColor(BRAND.border)
			.stroke();
	} catch {
		doc.fontSize(8)
			.fillColor(BRAND.bad)
			.text(`(Could not embed image: ${plan.image.label})`, x, iy, {
				width: areaW,
				align: "center",
			});
	}
	return plan.captionH + plan.height;
}

/** One or more images in a single comparison row (side-by-side when 2+). */
function measureImageRow(
	doc: Doc,
	images: ReportImage[],
	width: number,
): { plans: ImagePlacement[]; cellW: number; height: number } {
	const count = Math.max(1, images.length);
	const cellW = (width - COL_GAP * (count - 1)) / count;
	const plans = planImages(doc, images, cellW, IMAGE_MAX_H);
	const height =
		plans.length === 0
			? 0
			: Math.max(...plans.map((p) => p.captionH + p.height));
	return { plans, cellW, height };
}

function drawImageRow(
	doc: Doc,
	plans: ImagePlacement[],
	cellW: number,
	x: number,
	y: number,
) {
	plans.forEach((plan, index) => {
		drawFramedImage(doc, plan, x + index * (cellW + COL_GAP), y, cellW);
	});
}

type SectionOptions = {
	title: string;
	rows: Row[];
	columns?: 1 | 2;
	images?: ReportImage[];
	summary?: string;
	tag?: { text: string; tone: Tone };
};

function section(doc: Doc, opts: SectionOptions) {
	const W = contentWidth(doc);
	const left = doc.page.margins.left;
	const columns = opts.columns ?? 1;
	const labelW = columns === 2 ? 76 : 110;
	const headH = 28;

	const hasRows = opts.rows.length > 0;
	let colA: Row[] = opts.rows;
	let colB: Row[] = [];
	let colW = W;
	let rowsH = 0;
	if (columns === 2 && hasRows) {
		const half = Math.ceil(opts.rows.length / 2);
		colA = opts.rows.slice(0, half);
		colB = opts.rows.slice(half);
		colW = (W - COL_GAP) / 2;
		rowsH = Math.max(
			measureRows(doc, colA, colW, labelW),
			measureRows(doc, colB, colW, labelW),
		);
	} else if (hasRows) {
		rowsH = measureRows(doc, colA, colW, labelW);
	}

	let summaryH = 0;
	if (opts.summary) {
		doc.font("Helvetica").fontSize(9.5);
		summaryH = doc.heightOfString(opts.summary, { width: W - 24 }) + 16;
	}

	const imageRow = opts.images?.length
		? measureImageRow(doc, opts.images, W)
		: { plans: [] as ImagePlacement[], cellW: W, height: 0 };

	const gapAfterRows = hasRows && (summaryH || imageRow.height) ? 8 : 0;
	const gapAfterSummary = summaryH && imageRow.height ? 10 : 0;

	// Keep heading + rows + summary together; images may wrap to the next page.
	const textBlockH = headH + rowsH + (summaryH ? gapAfterRows + summaryH : 0);
	ensureSpace(doc, textBlockH + 8);
	const top = doc.y;

	doc.roundedRect(left, top + 1, 3.5, 15, 1.75).fill(BRAND.primary);
	doc.font("Helvetica-Bold")
		.fontSize(13)
		.fillColor(BRAND.ink)
		.text(opts.title, left + 11, top + 2, {
			width: W - 11 - (opts.tag ? 100 : 0),
			lineBreak: false,
			ellipsis: true,
		});
	if (opts.tag) {
		doc.font("Helvetica-Bold").fontSize(8);
		const tw = doc.widthOfString(opts.tag.text) + 16;
		pill(doc, opts.tag.text, opts.tag.tone, left + W - tw, top + 1);
	}
	doc.moveTo(left, top + 23)
		.lineTo(left + W, top + 23)
		.lineWidth(0.5)
		.strokeColor(BRAND.border)
		.stroke();

	let cy = top + headH;
	if (columns === 2 && hasRows) {
		drawRows(doc, colA, left, cy, colW, labelW);
		drawRows(doc, colB, left + colW + COL_GAP, cy, colW, labelW);
		cy += rowsH;
	} else if (hasRows) {
		drawRows(doc, colA, left, cy, colW, labelW);
		cy += rowsH;
	}

	if (opts.summary) {
		cy += gapAfterRows;
		if (cy + summaryH > doc.page.height - doc.page.margins.bottom) {
			doc.addPage();
			cy = doc.y;
		}
		doc.roundedRect(left, cy, W, summaryH, 6).fill(BRAND.primarySoft);
		doc.rect(left, cy + 4, 3, summaryH - 8).fill(BRAND.primary);
		doc.font("Helvetica").fontSize(9.5).fillColor(BRAND.ink);
		doc.text(opts.summary, left + 14, cy + 8, { width: W - 24 });
		cy += summaryH;
	}

	if (imageRow.plans.length > 0) {
		cy += opts.summary ? gapAfterSummary : gapAfterRows;
		if (cy + imageRow.height > doc.page.height - doc.page.margins.bottom) {
			doc.addPage();
			cy = doc.y;
		}
		drawImageRow(doc, imageRow.plans, imageRow.cellW, left, cy);
		cy += imageRow.height;
	}

	doc.fillColor(BRAND.text);
	doc.x = left;
	doc.y = cy + SECTION_GAP;
}

function userResponsesSection(doc: Doc, entries: UserResponseEntry[]) {
	const W = contentWidth(doc);
	const left = doc.page.margins.left;

	ensureSpace(doc, 90);
	let top = doc.y;
	doc.roundedRect(left, top + 2, 3.5, 14, 1.75).fill(BRAND.primary);
	doc.font("Helvetica-Bold")
		.fontSize(12)
		.fillColor(BRAND.ink)
		.text("User responses", left + 11, top + 2, { lineBreak: false });
	doc.font("Helvetica").fontSize(9).fillColor(BRAND.muted);
	doc.text(
		entries.length > 0
			? `${entries.length} answer${entries.length === 1 ? "" : "s"} captured during the session · attached as User_response.json (PDF attachments panel)`
			: "No questions/answers were available for this session. An empty User_response.json is attached.",
		left,
		top + 22,
		{ width: W },
	);
	doc.y = top + 44;

	if (entries.length === 0) {
		doc.x = left;
		return;
	}

	const qW = W * 0.56;
	const aW = W - qW;
	const pad = 10;

	// Table header
	ensureSpace(doc, 60);
	top = doc.y;
	doc.roundedRect(left, top, W, 22, 5).fill(BRAND.ink);
	doc.font("Helvetica-Bold").fontSize(8).fillColor("#FFFFFF");
	doc.text("QUESTION", left + pad, top + 7, {
		lineBreak: false,
		characterSpacing: 0.8,
	});
	doc.text("ANSWER", left + qW + pad, top + 7, {
		lineBreak: false,
		characterSpacing: 0.8,
	});
	let y = top + 22;

	entries.forEach((entry, i) => {
		const title = entry.label || entry.key || entry.question;
		const showSub = Boolean(entry.label || entry.key);
		doc.font("Helvetica-Bold").fontSize(9.5);
		const qh = doc.heightOfString(title, { width: qW - pad * 2 });
		let subH = 0;
		if (showSub) {
			doc.font("Helvetica").fontSize(8.5);
			subH = doc.heightOfString(entry.question, { width: qW - pad * 2 });
		}
		doc.font("Helvetica").fontSize(10);
		const ah = doc.heightOfString(asString(entry.answer), {
			width: aW - pad * 2,
		});
		const rowH = Math.max(qh + subH, ah) + 16;

		doc.y = y;
		ensureSpace(doc, rowH);
		if (doc.y !== y) {
			y = doc.y;
		}

		doc.rect(left, y, W, rowH).fill(
			i % 2 === 0 ? "#FFFFFF" : BRAND.surface,
		);
		doc.moveTo(left, y + rowH)
			.lineTo(left + W, y + rowH)
			.lineWidth(0.5)
			.strokeColor(BRAND.border)
			.stroke();

		doc.font("Helvetica-Bold").fontSize(9.5).fillColor(BRAND.ink);
		doc.text(title, left + pad, y + 8, { width: qW - pad * 2 });
		if (showSub) {
			doc.font("Helvetica")
				.fontSize(8.5)
				.fillColor(BRAND.muted)
				.text(entry.question, left + pad, y + 8 + qh, {
					width: qW - pad * 2,
				});
		}
		doc.font("Helvetica").fontSize(10).fillColor(BRAND.text);
		doc.text(asString(entry.answer), left + qW + pad, y + 8, {
			width: aW - pad * 2,
		});
		y += rowH;
	});

	doc.fillColor(BRAND.text);
	doc.x = left;
	doc.y = y + 14;
}

function attachUserResponses(
	doc: Doc,
	entries: UserResponseEntry[],
	drawSection: boolean,
) {
	const payload = {
		generatedAt: new Date().toISOString(),
		count: entries.length,
		responses: entries.map((entry) => ({
			...(entry.key ? { key: entry.key } : {}),
			...(entry.label ? { label: entry.label } : {}),
			question: entry.question,
			answer: entry.answer ?? null,
		})),
	};
	const json = Buffer.from(`${JSON.stringify(payload, null, 2)}\n`, "utf8");

	doc.file(json, {
		name: "User_response.json",
		type: "application/json",
		description: "Session questions and answers",
	});

	if (drawSection) {
		userResponsesSection(doc, entries);
	}
}

function formatBytes(bytes: number | null | undefined) {
	if (bytes == null || bytes < 0) {
		return "—";
	}
	if (bytes < 1024) {
		return `${bytes} B`;
	}
	const units = ["KB", "MB", "GB", "TB"];
	let value = bytes / 1024;
	let unitIndex = 0;
	while (value >= 1024 && unitIndex < units.length - 1) {
		value /= 1024;
		unitIndex += 1;
	}
	return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unitIndex]}`;
}

function formatDurationMs(ms: number | null | undefined) {
	if (ms == null || !Number.isFinite(ms) || ms < 0) {
		return "—";
	}
	const total = Math.round(ms / 1000);
	const m = Math.floor(total / 60);
	const s = total % 60;
	return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function formatResponseTimeMs(ms: number | null | undefined) {
	if (ms == null || !Number.isFinite(ms) || ms < 0) {
		return "—";
	}
	if (ms < 1000) {
		return `${Math.round(ms)} ms`;
	}
	const seconds = ms / 1000;
	if (seconds < 60) {
		return `${seconds.toFixed(seconds >= 10 ? 0 : 1)} s`;
	}
	return formatDurationMs(ms);
}

function proctorEventDetail(event: ProctoringEventRow): string {
	const details = event.details;
	if (details && typeof details === "object" && !Array.isArray(details)) {
		const record = details as Record<string, unknown>;
		for (const key of ["message", "detail", "reason", "label", "summary"]) {
			const value = record[key];
			if (typeof value === "string" && value.trim()) {
				return value.trim();
			}
		}
	}
	return event.state || "—";
}

function proctorNotesSection(doc: Doc, events: ProctoringEventRow[]) {
	const W = contentWidth(doc);
	const left = doc.page.margins.left;

	ensureSpace(doc, 90);
	const top = doc.y;
	doc.roundedRect(left, top + 2, 3.5, 14, 1.75).fill(BRAND.primary);
	doc.font("Helvetica-Bold")
		.fontSize(12)
		.fillColor(BRAND.ink)
		.text("Proctor notes", left + 11, top + 2, { lineBreak: false });
	doc.font("Helvetica")
		.fontSize(9)
		.fillColor(BRAND.muted)
		.text(
			events.length > 0
				? `${events.length} event${events.length === 1 ? "" : "s"}`
				: "No proctoring events",
			left + W - 140,
			top + 4,
			{ width: 140, align: "right", lineBreak: false },
		);
	doc.y = top + 28;
	doc.x = left;

	if (events.length === 0) {
		doc.font("Helvetica")
			.fontSize(9.5)
			.fillColor(BRAND.muted)
			.text(
				"No proctoring events were recorded for this session.",
				left,
				doc.y,
				{ width: W },
			);
		doc.y += 14;
		return;
	}

	const colTime = 90;
	const colType = 120;
	const colAction = 90;
	const colDetail = W - colTime - colType - colAction;

	doc.font("Helvetica-Bold").fontSize(8).fillColor(BRAND.muted);
	const headerY = doc.y;
	doc.text("Time", left, headerY, { width: colTime, lineBreak: false });
	doc.text("Type", left + colTime, headerY, {
		width: colType,
		lineBreak: false,
	});
	doc.text("Action", left + colTime + colType, headerY, {
		width: colAction,
		lineBreak: false,
	});
	doc.text("Detail", left + colTime + colType + colAction, headerY, {
		width: colDetail,
		lineBreak: false,
	});
	doc.y = headerY + 14;
	doc.moveTo(left, doc.y)
		.lineTo(left + W, doc.y)
		.strokeColor(BRAND.border)
		.lineWidth(0.5)
		.stroke();
	doc.y += 6;

	for (const event of events) {
		const detail = proctorEventDetail(event);
		doc.font("Helvetica").fontSize(8.5);
		const detailH = Math.max(
			12,
			doc.heightOfString(detail, { width: colDetail - 4 }),
		);
		ensureSpace(doc, detailH + 10);
		const rowY = doc.y;
		doc.fillColor(BRAND.text).text(
			formatDateTime(event.occurredAt),
			left,
			rowY,
			{ width: colTime, lineBreak: false },
		);
		doc.text(humanize(event.type), left + colTime, rowY, {
			width: colType,
			lineBreak: false,
		});
		doc.text(event.action || "—", left + colTime + colType, rowY, {
			width: colAction,
			lineBreak: false,
		});
		doc.text(detail, left + colTime + colType + colAction, rowY, {
			width: colDetail - 4,
		});
		doc.y = Math.max(doc.y, rowY + detailH) + 6;
		doc.x = left;
	}
	doc.y += 8;
}

function roleLabel(role: string) {
	const normalized = role.trim().toLowerCase();
	if (normalized === "assistant" || normalized === "agent") {
		return "Agent";
	}
	if (normalized === "user") {
		return "User";
	}
	if (normalized === "system") {
		return "System";
	}
	return humanize(role);
}

function attachJsonFile(
	doc: Doc,
	name: string,
	description: string,
	payload: unknown,
) {
	const json = Buffer.from(`${JSON.stringify(payload, null, 2)}\n`, "utf8");
	doc.file(json, {
		name,
		type: "application/json",
		description,
	});
}

function transcriptSection(doc: Doc, segments: ReportTranscriptSegment[]) {
	const W = contentWidth(doc);
	const left = doc.page.margins.left;
	const sorted = [...segments].sort(
		(a, b) => (a.sequence ?? 0) - (b.sequence ?? 0),
	);

	ensureSpace(doc, 90);
	const top = doc.y;
	doc.roundedRect(left, top + 2, 3.5, 14, 1.75).fill(BRAND.primary);
	doc.font("Helvetica-Bold")
		.fontSize(12)
		.fillColor(BRAND.ink)
		.text("Session transcript", left + 11, top + 2, { lineBreak: false });
	doc.font("Helvetica")
		.fontSize(9)
		.fillColor(BRAND.muted)
		.text(
			sorted.length > 0
				? `${sorted.length} segment${sorted.length === 1 ? "" : "s"}`
				: "No transcript segments",
			left + W - 140,
			top + 4,
			{ width: 140, align: "right", lineBreak: false },
		);
	doc.y = top + 28;
	doc.x = left;

	if (sorted.length === 0) {
		doc.font("Helvetica")
			.fontSize(10)
			.fillColor(BRAND.muted)
			.text(
				"No transcript was available for this session.",
				left,
				doc.y,
				{
					width: W,
				},
			);
		doc.moveDown(1);
		return;
	}

	for (const segment of sorted) {
		const text = segment.text?.trim();
		if (!text) {
			continue;
		}
		const stamp = formatMediaClock(segment.startMs);
		const role = (segment.role || "unknown").trim().toLowerCase();
		const isUser = role === "user";
		const isAgent = role === "assistant" || role === "agent";
		const speaker = roleLabel(segment.role || "unknown");
		const heading = stamp ? `${speaker}  ·  ${stamp}` : speaker;
		const bubbleW = W * 0.92;
		const bubbleX = isUser ? left + (W - bubbleW) : left;
		const fill = isUser
			? BRAND.primarySoft
			: isAgent
				? BRAND.surface
				: BRAND.neutralSoft;
		const accent = isUser
			? BRAND.primary
			: isAgent
				? BRAND.ink
				: BRAND.muted;
		const labelColor = isUser ? BRAND.primary : BRAND.muted;
		doc.font("Helvetica").fontSize(9.5);
		const textH = doc.heightOfString(text, { width: bubbleW - 20 });
		const blockH = 18 + textH + 10;
		ensureSpace(doc, blockH + 6);
		const y = doc.y;
		doc.roundedRect(bubbleX, y, bubbleW, blockH, 6)
			.lineWidth(0.5)
			.fillAndStroke(fill, BRAND.border);
		doc.rect(bubbleX, y + 6, 3, blockH - 12).fill(accent);
		doc.font("Helvetica-Bold")
			.fontSize(8.5)
			.fillColor(labelColor)
			.text(heading, bubbleX + 12, y + 6, {
				width: bubbleW - 24,
				lineBreak: false,
			});
		doc.font("Helvetica")
			.fontSize(9.5)
			.fillColor(BRAND.text)
			.text(text, bubbleX + 12, y + 20, { width: bubbleW - 24 });
		doc.y = y + blockH + 6;
		doc.x = left;
	}
	doc.moveDown(0.3);
}

function egressSection(doc: Doc, entries: ReportEgressEntry[]) {
	if (entries.length === 0) {
		section(doc, {
			title: "Egress recordings",
			rows: [{ label: "Recordings", value: "None available" }],
			summary: "No egress recordings were found for this session.",
		});
		return;
	}

	for (const [index, entry] of entries.entries()) {
		const title =
			entries.length === 1
				? "Egress recording"
				: `Egress recording ${index + 1}`;
		const typeLabel = (entry.type ?? "Recording").replace(/_/g, " ");
		const role = entry.role ? humanize(entry.role) : null;
		section(doc, {
			title,
			tag: {
				text: String(entry.status ?? "unknown").toUpperCase(),
				tone:
					String(entry.status ?? "").toUpperCase() === "COMPLETE"
						? "good"
						: /fail|abort/i.test(String(entry.status ?? ""))
							? "bad"
							: "warn",
			},
			rows: [
				{ label: "Type", value: typeLabel },
				{ label: "Role", value: role ?? "—" },
				{ label: "File", value: entry.filename ?? "—" },
				{
					label: "Duration",
					value: formatDurationMs(entry.durationMs),
				},
				{ label: "Size", value: formatBytes(entry.sizeBytes) },
				{ label: "Path", value: entry.filepath ?? "—" },
				{ label: "URL", value: entry.url ?? "—" },
			],
		});
	}
}

/* -------------------------------------------------------------------------- */
/*  Block renderer                                                            */
/*  Draws the UI blocks returned by post-processing sections. Every block     */
/*  draws at doc.y inside [ctx.x, ctx.x + ctx.width] and advances doc.y.      */
/* -------------------------------------------------------------------------- */

type RenderContext = {
	images: ReadonlyMap<string, ReportImage>;
	x: number;
	width: number;
	/** False inside columns (space is reserved up front) and when measuring. */
	allowBreak: boolean;
};

const BLOCK_GAP = 10;
const TABLE_PAD = 6;

function reserve(doc: Doc, ctx: RenderContext, needed: number) {
	if (ctx.allowBreak) {
		ensureSpace(doc, needed);
	}
}

function calloutColors(tone: Tone | undefined) {
	return tone && tone !== "neutral"
		? toneColors(tone)
		: { fg: BRAND.primary, bg: BRAND.primarySoft };
}

function drawHeadingBlock(
	doc: Doc,
	text: string,
	level: 1 | 2 | 3,
	ctx: RenderContext,
) {
	const size = level === 1 ? 12 : level === 2 ? 11 : 9.5;
	const inset = level === 1 ? 11 : 0;
	const textW = ctx.width - inset;
	doc.font("Helvetica-Bold").fontSize(size);
	const h = doc.heightOfString(text, { width: textW });
	// Keep a heading together with the start of what follows it.
	reserve(doc, ctx, h + 40);
	const y = doc.y;
	if (level === 1) {
		doc.roundedRect(ctx.x, y, 3.5, Math.max(14, h), 1.75).fill(
			BRAND.primary,
		);
	}
	doc.font("Helvetica-Bold")
		.fontSize(size)
		.fillColor(level === 3 ? BRAND.muted : BRAND.ink)
		.text(text, ctx.x + inset, y + (level === 1 ? 1 : 0), { width: textW });
	doc.y = y + h + 4;
}

function drawParagraphBlock(doc: Doc, text: string, ctx: RenderContext) {
	doc.font("Helvetica").fontSize(10);
	const h = doc.heightOfString(text, { width: ctx.width });
	// Long paragraphs flow onto the next page; just avoid a lone first line.
	reserve(doc, ctx, Math.min(h, 48));
	doc.font("Helvetica")
		.fontSize(10)
		.fillColor(BRAND.text)
		.text(text, ctx.x, doc.y, { width: ctx.width });
}

function drawCalloutBlock(
	doc: Doc,
	text: string,
	tone: Tone | undefined,
	ctx: RenderContext,
) {
	const { fg, bg } = calloutColors(tone);
	doc.font("Helvetica").fontSize(9.5);
	const h = doc.heightOfString(text, { width: ctx.width - 24 }) + 18;
	reserve(doc, ctx, h);
	const y = doc.y;
	doc.roundedRect(ctx.x, y, ctx.width, h, 6).fill(bg);
	doc.rect(ctx.x, y + 4, 3, h - 8).fill(fg);
	doc.font("Helvetica")
		.fontSize(9.5)
		.fillColor(BRAND.ink)
		.text(text, ctx.x + 14, y + 9, { width: ctx.width - 24 });
	doc.y = y + h;
}

type Pair = { label: string; value: string; tone?: Tone };

function pairLayout(doc: Doc, pair: Pair, width: number) {
	const labelW = Math.min(150, Math.max(70, width * 0.34));
	const valueW = width - labelW;
	// Long values read badly as a pill; fall back to plain text.
	const asPill = Boolean(pair.tone) && pair.value.length <= 36;
	doc.font("Helvetica").fontSize(8.5);
	const labelH = doc.heightOfString(pair.label, { width: labelW - 8 });
	doc.font("Helvetica").fontSize(10);
	const valueH = asPill
		? 16
		: doc.heightOfString(pair.value, { width: valueW });
	return {
		labelW,
		valueW,
		asPill,
		height: Math.max(labelH, valueH, 12) + 10,
	};
}

function drawPairs(doc: Doc, pairs: Pair[], ctx: RenderContext) {
	pairs.forEach((pair, index) => {
		const layout = pairLayout(doc, pair, ctx.width);
		reserve(doc, ctx, layout.height);
		const y = doc.y;
		doc.font("Helvetica")
			.fontSize(8.5)
			.fillColor(BRAND.muted)
			.text(pair.label, ctx.x, y + 6, { width: layout.labelW - 8 });
		if (layout.asPill && pair.tone) {
			pill(doc, pair.value, pair.tone, ctx.x + layout.labelW, y + 4);
		} else {
			doc.font("Helvetica")
				.fontSize(10)
				.fillColor(BRAND.text)
				.text(pair.value, ctx.x + layout.labelW, y + 5, {
					width: layout.valueW,
				});
		}
		if (index < pairs.length - 1) {
			doc.moveTo(ctx.x, y + layout.height)
				.lineTo(ctx.x + ctx.width, y + layout.height)
				.lineWidth(0.5)
				.strokeColor(BRAND.border)
				.stroke();
		}
		doc.y = y + layout.height;
	});
	doc.fillColor(BRAND.text);
}

function drawTableBlock(
	doc: Doc,
	block: Extract<LeafBlock, { type: "table" }>,
	ctx: RenderContext,
) {
	const columnCount = block.headers.length;
	if (columnCount === 0) {
		return;
	}
	// Share width by content length so short columns stay narrow.
	const weights = block.headers.map((header, column) => {
		const longest = Math.max(
			header.length,
			...block.rows.map((row) => (row[column] ?? "").length),
		);
		return Math.min(40, Math.max(6, longest));
	});
	const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
	const widths = weights.map((weight) => (ctx.width * weight) / totalWeight);
	const offsets = widths.map((_, column) =>
		widths.slice(0, column).reduce((sum, w) => sum + w, 0),
	);
	const hasHeader = block.headers.some(Boolean);

	const rowHeight = (row: string[]) => {
		doc.font("Helvetica").fontSize(9);
		return (
			Math.max(
				...widths.map((w, column) =>
					doc.heightOfString(row[column] || "—", {
						width: w - TABLE_PAD * 2,
					}),
				),
			) + 10
		);
	};

	const drawHeaderRow = () => {
		const y = doc.y;
		doc.roundedRect(ctx.x, y, ctx.width, 20, 4).fill(BRAND.ink);
		doc.font("Helvetica-Bold").fontSize(8).fillColor("#FFFFFF");
		block.headers.forEach((header, column) => {
			doc.text(
				header.toUpperCase(),
				ctx.x + (offsets[column] ?? 0) + TABLE_PAD,
				y + 6.5,
				{
					width: (widths[column] ?? 0) - TABLE_PAD * 2,
					lineBreak: false,
					ellipsis: true,
				},
			);
		});
		doc.y = y + 20;
	};

	const firstRow = block.rows[0];
	if (hasHeader) {
		reserve(doc, ctx, 20 + (firstRow ? rowHeight(firstRow) : 24));
		drawHeaderRow();
	}

	if (block.rows.length === 0) {
		doc.font("Helvetica-Oblique")
			.fontSize(9)
			.fillColor(BRAND.muted)
			.text("No rows", ctx.x + TABLE_PAD, doc.y + 6, {
				width: ctx.width - TABLE_PAD * 2,
			});
		doc.y += 6;
		return;
	}

	block.rows.forEach((row, index) => {
		const h = rowHeight(row);
		if (
			ctx.allowBreak &&
			doc.y + h > doc.page.height - doc.page.margins.bottom
		) {
			doc.addPage();
			if (hasHeader) {
				drawHeaderRow();
			}
		}
		const y = doc.y;
		doc.rect(ctx.x, y, ctx.width, h).fill(
			index % 2 === 0 ? "#FFFFFF" : BRAND.surface,
		);
		doc.moveTo(ctx.x, y + h)
			.lineTo(ctx.x + ctx.width, y + h)
			.lineWidth(0.5)
			.strokeColor(BRAND.border)
			.stroke();
		doc.font("Helvetica").fontSize(9).fillColor(BRAND.text);
		row.forEach((cell, column) => {
			doc.text(
				cell || "—",
				ctx.x + (offsets[column] ?? 0) + TABLE_PAD,
				y + 5,
				{ width: (widths[column] ?? 0) - TABLE_PAD * 2 },
			);
		});
		doc.y = y + h;
	});
}

function drawListBlock(
	doc: Doc,
	items: string[],
	ordered: boolean,
	ctx: RenderContext,
) {
	const indent = ordered ? 20 : 12;
	items.forEach((item, index) => {
		doc.font("Helvetica").fontSize(10);
		const h = doc.heightOfString(item, { width: ctx.width - indent }) + 4;
		reserve(doc, ctx, h);
		const y = doc.y;
		doc.font("Helvetica")
			.fontSize(10)
			.fillColor(BRAND.muted)
			.text(ordered ? `${index + 1}.` : "•", ctx.x, y, {
				lineBreak: false,
			});
		doc.font("Helvetica")
			.fontSize(10)
			.fillColor(BRAND.text)
			.text(item, ctx.x + indent, y, { width: ctx.width - indent });
		doc.y = y + h;
	});
}

function drawStatsBlock(doc: Doc, stats: Pair[], ctx: RenderContext) {
	const gap = 10;
	const tileH = 56;
	const minTileW = 96;
	const perRow = Math.max(
		1,
		Math.min(
			stats.length,
			Math.floor((ctx.width + gap) / (minTileW + gap)),
		),
	);
	for (let start = 0; start < stats.length; start += perRow) {
		const rowTiles = stats.slice(start, start + perRow);
		// Span the full content width across whatever tiles are in this row.
		const w = (ctx.width - gap * (rowTiles.length - 1)) / rowTiles.length;
		reserve(doc, ctx, tileH);
		const top = doc.y;
		rowTiles.forEach((tile, i) => {
			const x = ctx.x + i * (w + gap);
			const { fg } = toneColors(tile.tone ?? "neutral");
			doc.roundedRect(x, top, w, tileH, 8)
				.lineWidth(0.75)
				.fillAndStroke(BRAND.surface, BRAND.border);
			doc.roundedRect(x + 12, top + 12, 18, 3, 1.5).fill(fg);
			doc.font("Helvetica-Bold")
				.fontSize(7.5)
				.fillColor(BRAND.muted)
				.text(tile.label.toUpperCase(), x + 12, top + 20, {
					width: w - 24,
					lineBreak: false,
					ellipsis: true,
					characterSpacing: 0.6,
				});
			doc.font("Helvetica-Bold")
				.fontSize(14)
				.fillColor(fg)
				.text(tile.value, x + 12, top + 32, {
					width: w - 24,
					lineBreak: false,
					ellipsis: true,
				});
		});
		doc.y = top + tileH + (start + perRow < stats.length ? gap : 0);
	}
	doc.fillColor(BRAND.text);
}

function drawNote(doc: Doc, text: string, ctx: RenderContext) {
	doc.font("Helvetica-Oblique").fontSize(8.5);
	const h = doc.heightOfString(text, { width: ctx.width });
	reserve(doc, ctx, h);
	const y = doc.y;
	doc.font("Helvetica-Oblique")
		.fontSize(8.5)
		.fillColor(BRAND.muted)
		.text(text, ctx.x, y, { width: ctx.width });
	doc.y = y + h;
}

function drawImageBlock(
	doc: Doc,
	block: Extract<LeafBlock, { type: "image" }>,
	ctx: RenderContext,
) {
	const image = ctx.images.get(block.ref);
	const labeled = image
		? {
				...image,
				label: block.caption || image.label,
			}
		: null;
	const [plan] = labeled
		? planImages(
				doc,
				[labeled],
				ctx.width,
				ctx.allowBreak ? IMAGE_MAX_H + 40 : IMAGE_MAX_H,
			)
		: [];
	if (!labeled || !plan) {
		drawNote(doc, `(Image not available: ${block.ref})`, ctx);
		return;
	}
	const h = plan.captionH + plan.height;
	reserve(doc, ctx, h);
	const y = doc.y;
	drawFramedImage(doc, plan, ctx.x, y, ctx.width);
	doc.y = y + h;
}

function drawDividerBlock(doc: Doc, ctx: RenderContext) {
	reserve(doc, ctx, 9);
	const y = doc.y + 4;
	doc.moveTo(ctx.x, y)
		.lineTo(ctx.x + ctx.width, y)
		.lineWidth(0.5)
		.strokeColor(BRAND.border)
		.stroke();
	doc.y = y + 5;
}

/**
 * Height of a run of blocks at a given width, found by drawing them into a
 * throwaway document with one very tall page. Reusing the draw code keeps
 * measurement and rendering from drifting apart.
 */
function measureBlocks(
	blocks: Block[],
	width: number,
	images: ReadonlyMap<string, ReportImage>,
) {
	const scratch = new PDFDocument({
		size: [Math.max(width, 10), 14_000],
		margin: 0,
	});
	installReportFonts(scratch);
	scratch.on("data", () => {});
	scratch.y = 0;
	drawBlocks(scratch, blocks, { images, x: 0, width, allowBreak: false });
	const height = scratch.y;
	scratch.end();
	return height;
}

function drawColumnsBlock(doc: Doc, columns: Block[][], ctx: RenderContext) {
	const count = columns.length;
	const colW = (ctx.width - COL_GAP * (count - 1)) / count;
	// Nested or very narrow layouts read better stacked.
	if (!ctx.allowBreak || colW < 110) {
		columns.forEach((column, index) => {
			drawBlocks(doc, column, ctx);
			if (index < count - 1) {
				doc.y += BLOCK_GAP;
			}
		});
		return;
	}
	const maxH = Math.max(
		...columns.map((column) => measureBlocks(column, colW, ctx.images)),
	);
	const pageH =
		doc.page.height - doc.page.margins.top - doc.page.margins.bottom;
	if (maxH > pageH) {
		// Cannot fit side by side on one page: stack so content can paginate.
		columns.forEach((column, index) => {
			drawBlocks(doc, column, ctx);
			if (index < count - 1) {
				doc.y += BLOCK_GAP;
			}
		});
		return;
	}
	ensureSpace(doc, maxH);
	const top = doc.y;
	columns.forEach((column, index) => {
		doc.y = top;
		drawBlocks(doc, column, {
			...ctx,
			x: ctx.x + index * (colW + COL_GAP),
			width: colW,
			allowBreak: false,
		});
	});
	doc.y = top + maxH;
}

function drawBlock(doc: Doc, block: Block, ctx: RenderContext) {
	switch (block.type) {
		case "heading":
			drawHeadingBlock(doc, block.text, block.level ?? 2, ctx);
			break;
		case "paragraph":
			drawParagraphBlock(doc, block.text, ctx);
			break;
		case "callout":
			drawCalloutBlock(doc, block.text, block.tone, ctx);
			break;
		case "badge":
			reserve(doc, ctx, 16);
			pill(doc, block.text, block.tone ?? "neutral", ctx.x, doc.y);
			doc.y += 16;
			break;
		case "key_value":
			if (block.two_column && block.pairs.length > 1) {
				const half = Math.ceil(block.pairs.length / 2);
				drawColumnsBlock(
					doc,
					[
						[
							{
								type: "key_value",
								pairs: block.pairs.slice(0, half),
							},
						],
						[{ type: "key_value", pairs: block.pairs.slice(half) }],
					],
					ctx,
				);
			} else {
				drawPairs(doc, block.pairs, ctx);
			}
			break;
		case "table":
			drawTableBlock(doc, block, ctx);
			break;
		case "list":
			drawListBlock(doc, block.items, block.ordered === true, ctx);
			break;
		case "stats":
			drawStatsBlock(doc, block.stats, ctx);
			break;
		case "image":
			drawImageBlock(doc, block, ctx);
			break;
		case "divider":
			drawDividerBlock(doc, ctx);
			break;
		case "columns":
			drawColumnsBlock(doc, block.columns, ctx);
			break;
	}
}

function drawBlocks(doc: Doc, blocks: Block[], ctx: RenderContext) {
	blocks.forEach((block, index) => {
		drawBlock(doc, block, ctx);
		if (index < blocks.length - 1) {
			doc.y += BLOCK_GAP;
		}
	});
	doc.x = ctx.x;
}

function drawSectionTitle(
	doc: Doc,
	title: string,
	tag?: { text: string; tone: Tone },
) {
	const W = contentWidth(doc);
	const left = doc.page.margins.left;
	ensureSpace(doc, 80);
	const y = doc.y;
	doc.roundedRect(left, y + 1, 3.5, 15, 1.75).fill(BRAND.primary);
	doc.font("Helvetica-Bold")
		.fontSize(13)
		.fillColor(BRAND.ink)
		.text(title, left + 11, y + 2, {
			width: W - 11 - (tag ? 90 : 0),
			lineBreak: false,
			ellipsis: true,
		});
	if (tag) {
		doc.font("Helvetica-Bold").fontSize(8);
		const tagW = doc.widthOfString(tag.text) + 16;
		pill(doc, tag.text, tag.tone, left + W - tagW, y + 1);
	}
	doc.moveTo(left, y + 23)
		.lineTo(left + W, y + 23)
		.lineWidth(0.5)
		.strokeColor(BRAND.border)
		.stroke();
	doc.x = left;
	doc.y = y + 32;
}

/* -------------------------------------------------------------------------- */
/*  Public API                                                                */
/* -------------------------------------------------------------------------- */

export async function buildPostProcessingPdf(args: {
	sessionId: string;
	agentName?: string | null;
	endUserName?: string | null;
	startedAt?: Date | string | null;
	endedAt?: Date | string | null;
	result: PostProcessingResult;
	/** Image variables by name (e.g. "face_image"), for image blocks. */
	images?: ReadonlyMap<string, ReportImage>;
	/** Reference sections appended after the analysis. All on by default. */
	appendices?: {
		transcript: boolean;
		recordings: boolean;
		user_responses: boolean;
		proctor_notes?: boolean;
	};
	userResponses?: UserResponseEntry[];
	transcriptSegments?: ReportTranscriptSegment[];
	egressEntries?: ReportEgressEntry[];
	/** Session events used when `appendices.proctor_notes` is on. */
	proctoringEvents?: Array<{
		eventType?: string | null;
		occurredAt?: Date | string | null;
		payload?: unknown;
	}>;
	/** Optional PNG/JPEG logo override. Defaults to Optimind icon + wordmark. */
	logo?: Buffer;
}): Promise<Buffer> {
	const doc = new PDFDocument({
		size: "LETTER",
		bufferPages: true,
		margins: {
			top: TOP_MARGIN,
			bottom: BOTTOM_MARGIN,
			left: PAGE_MARGIN,
			right: PAGE_MARGIN,
		},
	});
	installReportFonts(doc);
	const chunks: Buffer[] = [];

	const done = new Promise<Buffer>((resolve, reject) => {
		doc.on("data", (chunk: Buffer) => chunks.push(chunk));
		doc.on("end", () => resolve(Buffer.concat(chunks)));
		doc.on("error", reject);
	});

	const chrome: ChromeContext = {
		logo: args.logo,
		sessionId: args.sessionId,
	};
	doc.on("pageAdded", () => drawHeader(doc, chrome));
	drawHeader(doc, chrome);

	const images = args.images ?? new Map<string, ReportImage>();
	const appendices = {
		transcript: true,
		recordings: true,
		user_responses: true,
		proctor_notes: false,
		...args.appendices,
	};
	const proctoringEvents = listProctoringEvents({
		events: args.proctoringEvents ?? [],
	});
	const userResponses = args.userResponses ?? [];
	const transcriptSegments = args.transcriptSegments ?? [];
	const egressEntries = args.egressEntries ?? [];

	const left = PAGE_MARGIN;
	const W = contentWidth(doc);

	/* Title block ----------------------------------------------------------- */
	let y = TOP_MARGIN - 4;
	doc.font("Helvetica-Bold")
		.fontSize(22)
		.fillColor(BRAND.ink)
		.text("Post Processing Report", left, y, { lineBreak: false });
	const statusTone = toneFromText(args.result.status);
	doc.font("Helvetica-Bold").fontSize(8);
	const statusText = String(args.result.status ?? "—").toUpperCase();
	const statusW = doc.widthOfString(statusText) + 16;
	pill(doc, statusText, statusTone, left + W - statusW, y + 6);
	y += 28;
	doc.font("Helvetica")
		.fontSize(9)
		.fillColor(BRAND.muted)
		.text(`Session ${args.sessionId}`, left, y, { lineBreak: false });
	y += 16;

	// Notice bar
	doc.roundedRect(left, y, W, 24, 6).fill(BRAND.warnSoft);
	doc.rect(left, y + 4, 3, 16).fill(BRAND.warn);
	doc.font("Helvetica-Bold")
		.fontSize(8.5)
		.fillColor(BRAND.warn)
		.text(
			"AI-generated analysis. Estimates are not measurements; review before relying on them.",
			left + 14,
			y + 8,
			{ width: W - 24, lineBreak: false },
		);
	doc.y = y + 24 + 12;
	doc.x = left;

	/* Session --------------------------------------------------------------- */
	section(doc, {
		title: "Session",
		columns: 2,
		rows: [
			{ label: "End user", value: args.endUserName },
			{ label: "Started", value: formatDateTime(args.startedAt) },
			{ label: "Ended", value: formatDateTime(args.endedAt) },
			{
				label: "Duration",
				value: formatDuration(args.startedAt, args.endedAt),
			},
		],
	});

	/* Face matching --------------------------------------------------------- */
	const faceMatching = args.result.faceMatching;
	if (faceMatching) {
		const matchTone: Tone =
			faceMatching.status !== "completed"
				? faceMatching.status === "failed"
					? "bad"
					: "warn"
				: faceMatching.matched
					? "good"
					: "bad";
		const matchLabel =
			faceMatching.status !== "completed"
				? faceMatching.status === "failed"
					? "FAILED"
					: "SKIPPED"
				: faceMatching.matched
					? "MATCH"
					: "NO MATCH";
		const faceImages: ReportImage[] = [];
		const idImage =
			images.get("id_card_image") ?? images.get("id_card_full_image");
		const faceImage = images.get("face_image");
		if (idImage) {
			faceImages.push({ ...idImage, label: "ID photo" });
		}
		if (faceImage) {
			faceImages.push({ ...faceImage, label: "Face capture" });
		}
		section(doc, {
			title: "Face matching",
			tag: { text: matchLabel, tone: matchTone },
			columns: 2,
			images: faceImages.length > 0 ? faceImages : undefined,
			rows:
				faceMatching.status === "completed"
					? [
							{
								label: "Result",
								value: faceMatching.matched
									? "Match"
									: "No match",
								tone: matchTone,
							},
							{
								label: "Similarity",
								value:
									faceMatching.similarity != null
										? `${faceMatching.similarity.toFixed(1)}%`
										: "—",
							},
							{
								label: "Threshold",
								value:
									faceMatching.threshold != null
										? `${faceMatching.threshold}%`
										: "—",
							},
							{
								label: "Source confidence",
								value:
									faceMatching.sourceFaceConfidence != null
										? `${faceMatching.sourceFaceConfidence.toFixed(1)}%`
										: "—",
							},
							{
								label: "Matches returned",
								value: faceMatching.matchCount ?? "—",
							},
							{
								label: "Unmatched faces",
								value: faceMatching.unmatchedCount ?? "—",
							},
						]
					: [],
			summary:
				faceMatching.status === "completed"
					? "AWS Rekognition comparison of the ID card photo (source) against the live face capture (target)."
					: faceMatching.error ||
						(faceMatching.status === "failed"
							? "Face matching could not be completed."
							: "Face matching was skipped."),
		});
	}

	/* User response time ---------------------------------------------------- */
	const userResponseTime = args.result.userResponseTime;
	if (userResponseTime) {
		const tone: Tone =
			userResponseTime.status !== "completed"
				? userResponseTime.status === "failed"
					? "bad"
					: "warn"
				: "good";
		section(doc, {
			title: "User response time",
			tag: {
				text:
					userResponseTime.status === "completed"
						? "OK"
						: userResponseTime.status === "failed"
							? "FAILED"
							: "SKIPPED",
				tone,
			},
			columns: 2,
			rows:
				userResponseTime.status === "completed"
					? [
							{
								label: "Average",
								value: formatResponseTimeMs(
									userResponseTime.avgMs,
								),
							},
							{
								label: "Fastest",
								value: formatResponseTimeMs(
									userResponseTime.fastestMs,
								),
							},
							{
								label: "Slowest",
								value: formatResponseTimeMs(
									userResponseTime.slowestMs,
								),
							},
							{
								label: "Samples",
								value: userResponseTime.sampleCount ?? 0,
							},
						]
					: [],
			summary:
				userResponseTime.status === "completed"
					? "Gaps from each agent turn start to the next user turn start in the transcript."
					: userResponseTime.error ||
						"User response time could not be computed.",
		});
	}

	/* Multiple users flag --------------------------------------------------- */
	const multipleUsersFlag = args.result.multipleUsersFlag;
	if (multipleUsersFlag) {
		const flagged =
			multipleUsersFlag.status === "completed" &&
			multipleUsersFlag.detected === true;
		const tone: Tone =
			multipleUsersFlag.status !== "completed"
				? multipleUsersFlag.status === "failed"
					? "bad"
					: "warn"
				: flagged
					? "bad"
					: "good";
		section(doc, {
			title: "Multiple users flag",
			tag: {
				text:
					multipleUsersFlag.status !== "completed"
						? multipleUsersFlag.status === "failed"
							? "FAILED"
							: "SKIPPED"
						: flagged
							? "FLAGGED"
							: "CLEAR",
				tone,
			},
			columns: 2,
			rows:
				multipleUsersFlag.status === "completed"
					? [
							{
								label: "Detected",
								value: flagged ? "Yes" : "No",
								tone,
							},
							{
								label: "Events",
								value: multipleUsersFlag.eventCount ?? 0,
							},
						]
					: [],
			summary:
				multipleUsersFlag.status === "completed"
					? flagged
						? `Based on ${multipleUsersFlag.eventCount ?? 0} proctoring multiple_people warning${(multipleUsersFlag.eventCount ?? 0) === 1 ? "" : "s"}.`
						: "No multiple_people proctoring warnings were recorded for this session."
					: multipleUsersFlag.error ||
						"Multiple users flag could not be evaluated.",
		});
	}

	/* Background assistance ------------------------------------------------- */
	const backgroundAssistance = args.result.backgroundAssistance;
	if (backgroundAssistance) {
		const suspected =
			backgroundAssistance.status === "completed" &&
			backgroundAssistance.detected === true;
		const tone: Tone =
			backgroundAssistance.status !== "completed"
				? backgroundAssistance.status === "failed"
					? "bad"
					: "warn"
				: suspected
					? "bad"
					: "good";
		const evidenceLines =
			backgroundAssistance.status === "completed" &&
			backgroundAssistance.evidence &&
			backgroundAssistance.evidence.length > 0
				? backgroundAssistance.evidence
						.map(
							(item) =>
								`${formatMediaClock(item.startMs)} · ${item.detail}`,
						)
						.join("\n")
				: "";
		section(doc, {
			title: "Background assistance",
			tag: {
				text:
					backgroundAssistance.status !== "completed"
						? backgroundAssistance.status === "failed"
							? "FAILED"
							: "SKIPPED"
						: suspected
							? "ASSISTANCE SUSPECTED"
							: "CLEAR",
				tone,
			},
			columns: 2,
			rows:
				backgroundAssistance.status === "completed"
					? [
							{
								label: "Detected",
								value: suspected ? "Yes" : "No",
								tone,
							},
							{
								label: "Confidence",
								value:
									backgroundAssistance.confidence != null
										? `${Math.round(backgroundAssistance.confidence * 100)}%`
										: "—",
							},
						]
					: [],
			summary:
				backgroundAssistance.status === "completed"
					? [
							backgroundAssistance.summary,
							evidenceLines
								? `Evidence:\n${evidenceLines}`
								: null,
						]
							.filter(Boolean)
							.join("\n\n")
					: backgroundAssistance.error ||
						"Background assistance analysis was skipped.",
		});
	}

	const sessionAudit = args.result.sessionAudit;
	if (sessionAudit) {
		const summary = sessionAudit.summary;
		const auditTone: Tone =
			sessionAudit.status !== "completed"
				? sessionAudit.status === "failed"
					? "bad"
					: "warn"
				: summary && summary.highPriorityCount > 0
					? "warn"
					: "good";
		section(doc, {
			title: "Session audit",
			tag: {
				text:
					sessionAudit.status !== "completed"
						? sessionAudit.status === "failed"
							? "FAILED"
							: "SKIPPED"
						: summary && summary.highPriorityCount > 0
							? "REVIEW"
							: "OK",
				tone: auditTone,
			},
			rows:
				sessionAudit.status === "completed" && summary
					? [
							{
								label: "Mode",
								value:
									summary.mode === "full" ? "Full" : "Audio",
							},
							{ label: "Summary", value: summary.headline },
							...summary.glance.map((row) => ({
								label: row.label,
								value: row.value,
							})),
						]
					: [],
			summary:
				sessionAudit.status === "completed"
					? summary?.moments
							.slice(0, 8)
							.map(
								(moment) =>
									`${Math.floor(moment.startSec / 60)}:${String(Math.floor(moment.startSec % 60)).padStart(2, "0")} · ${moment.flags}`,
							)
							.join("\n") || summary?.headline
					: sessionAudit.error || "Session audit was skipped.",
		});
	}

	/* Analysis sections ----------------------------------------------------- */
	const ctx: RenderContext = { images, x: left, width: W, allowBreak: true };
	for (const item of args.result.sections) {
		doc.y += 4;
		drawSectionTitle(
			doc,
			item.title,
			item.status === "failed"
				? { text: "FAILED", tone: "bad" }
				: item.status === "skipped"
					? { text: "SKIPPED", tone: "warn" }
					: undefined,
		);
		if (item.status === "completed") {
			drawBlocks(doc, item.blocks, ctx);
			if (item.missingVariables.length > 0) {
				doc.y += BLOCK_GAP;
				drawNote(
					doc,
					`Not available for this session: ${item.missingVariables.join(", ")}`,
					ctx,
				);
			}
		} else {
			drawCalloutBlock(
				doc,
				item.error ||
					(item.status === "failed"
						? "This section could not be generated."
						: "This section was skipped."),
				item.status === "failed" ? "bad" : "warn",
				ctx,
			);
		}
		doc.x = left;
		doc.y += SECTION_GAP;
	}
	attachUserResponses(doc, userResponses, appendices.user_responses);

	/* Appendices ------------------------------------------------------------ */
	// if (appendices.recordings) {
	// 	egressSection(doc, egressEntries);
	// }
	attachJsonFile(doc, "session-egress.json", "Egress recording catalog", {
		generatedAt: new Date().toISOString(),
		sessionId: args.sessionId,
		count: egressEntries.length,
		recordings: egressEntries,
	});

	if (appendices.transcript) {
		transcriptSection(doc, transcriptSegments);
	}
	attachJsonFile(
		doc,
		"session-transcript.json",
		"Full session transcript segments",
		{
			generatedAt: new Date().toISOString(),
			sessionId: args.sessionId,
			count: transcriptSegments.length,
			segments: transcriptSegments,
		},
	);

	if (appendices.proctor_notes) {
		proctorNotesSection(doc, proctoringEvents);
		attachJsonFile(doc, "proctoring_events.json", "Proctoring event log", {
			generatedAt: new Date().toISOString(),
			sessionId: args.sessionId,
			count: proctoringEvents.length,
			events: proctoringEvents,
		});
	}

	/* Errors ---------------------------------------------------------------- */
	if (args.result.error) {
		section(doc, {
			title: "Errors",
			tag: { text: "ATTENTION", tone: "bad" },
			rows: [],
			summary: args.result.error,
		});
	}

	drawFooters(doc);
	doc.end();
	return done;
}
