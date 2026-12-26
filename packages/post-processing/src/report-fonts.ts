/**
 * Unicode fonts for post-processing PDFs.
 *
 * PDFKit's built-in Helvetica is WinAnsi-only, so Hindi / accented Latin /
 * Cyrillic silently corrupt. We embed Noto Sans (+ Devanagari) and patch
 * text measurement/drawing to switch fonts per script run.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Doc = PDFKit.PDFDocument;
type FontStyle = "regular" | "bold" | "italic";
type Script = "latn" | "deva";

type TextOptions = PDFKit.Mixins.TextOptions;

const FONT_FILES = {
	regular: "NotoSans-Regular.ttf",
	bold: "NotoSans-Bold.ttf",
	italic: "NotoSans-Italic.ttf",
	devaRegular: "NotoSansDevanagari-Regular.ttf",
	devaBold: "NotoSansDevanagari-Bold.ttf",
} as const;

const REGISTERED = {
	regular: "ReportSans",
	bold: "ReportSans-Bold",
	italic: "ReportSans-Italic",
	devaRegular: "ReportSansDeva",
	devaBold: "ReportSansDeva-Bold",
} as const;

function fontsDir(): string {
	const here = path.dirname(fileURLToPath(import.meta.url));
	const candidates = [
		path.join(here, "fonts"),
		path.join(process.cwd(), "packages/post-processing/src/fonts"),
		// The web server runs from apps/web, where `here` points into .next.
		path.join(process.cwd(), "../../packages/post-processing/src/fonts"),
		path.join(
			process.cwd(),
			"node_modules/@repo/post-processing/src/fonts",
		),
	];
	for (const dir of candidates) {
		if (existsSync(path.join(dir, FONT_FILES.regular))) {
			return dir;
		}
	}
	throw new Error(
		`Post-processing PDF fonts missing (looked for ${FONT_FILES.regular})`,
	);
}

let buffers: Record<keyof typeof FONT_FILES, Buffer> | null = null;

function fontBuffers() {
	if (buffers) {
		return buffers;
	}
	const dir = fontsDir();
	buffers = {
		regular: readFileSync(path.join(dir, FONT_FILES.regular)),
		bold: readFileSync(path.join(dir, FONT_FILES.bold)),
		italic: readFileSync(path.join(dir, FONT_FILES.italic)),
		devaRegular: readFileSync(path.join(dir, FONT_FILES.devaRegular)),
		devaBold: readFileSync(path.join(dir, FONT_FILES.devaBold)),
	};
	return buffers;
}

function charScript(code: number): Script | "common" {
	// Devanagari + Vedic extensions + Devanagari extended
	if (
		(code >= 0x0900 && code <= 0x097f) ||
		(code >= 0x1cd0 && code <= 0x1cff) ||
		(code >= 0xa8e0 && code <= 0xa8ff)
	) {
		return "deva";
	}
	// ASCII, Latin-1, general punctuation, digits — follow neighboring script
	if (
		code <= 0x024f ||
		(code >= 0x2000 && code <= 0x206f) ||
		(code >= 0x20a0 && code <= 0x20cf) ||
		(code >= 0x2e00 && code <= 0x2e7f)
	) {
		return "common";
	}
	return "latn";
}

function splitScriptRuns(
	text: string,
): Array<{ script: Script; text: string }> {
	if (!text) {
		return [{ script: "latn", text: "" }];
	}
	const runs: Array<{ script: Script; text: string }> = [];
	let current: Script = "latn";
	let buf = "";

	const flush = () => {
		if (buf.length === 0) {
			return;
		}
		runs.push({ script: current, text: buf });
		buf = "";
	};

	for (const char of text) {
		const script = charScript(char.codePointAt(0) ?? 0);
		if (script === "common") {
			buf += char;
			continue;
		}
		if (buf.length === 0) {
			current = script;
			buf = char;
			continue;
		}
		if (script !== current) {
			flush();
			current = script;
		}
		buf += char;
	}
	flush();
	return runs.length > 0 ? runs : [{ script: "latn", text }];
}

function resolveFont(style: FontStyle, script: Script): string {
	if (script === "deva") {
		return style === "bold" ? REGISTERED.devaBold : REGISTERED.devaRegular;
	}
	if (style === "bold") {
		return REGISTERED.bold;
	}
	if (style === "italic") {
		return REGISTERED.italic;
	}
	return REGISTERED.regular;
}

function styleFromFontName(name: string): FontStyle | null {
	if (
		name === REGISTERED.bold ||
		name === REGISTERED.devaBold ||
		name === "Helvetica-Bold" ||
		name === "Helvetica-BoldOblique"
	) {
		return "bold";
	}
	if (name === REGISTERED.italic || name === "Helvetica-Oblique") {
		return "italic";
	}
	if (
		name === REGISTERED.regular ||
		name === REGISTERED.devaRegular ||
		name === "Helvetica"
	) {
		return "regular";
	}
	return null;
}

/**
 * Register embedded Unicode fonts and make Helvetica* resolve to Noto Sans.
 * Also patches text / width / height helpers for Devanagari runs.
 */
export function installReportFonts(doc: Doc): void {
	const fonts = fontBuffers();

	doc.registerFont(REGISTERED.regular, fonts.regular);
	doc.registerFont(REGISTERED.bold, fonts.bold);
	doc.registerFont(REGISTERED.italic, fonts.italic);
	doc.registerFont(REGISTERED.devaRegular, fonts.devaRegular);
	doc.registerFont(REGISTERED.devaBold, fonts.devaBold);

	// Existing call sites use Helvetica*; remap to Unicode-capable faces.
	doc.registerFont("Helvetica", fonts.regular);
	doc.registerFont("Helvetica-Bold", fonts.bold);
	doc.registerFont("Helvetica-Oblique", fonts.italic);
	doc.registerFont("Helvetica-BoldOblique", fonts.bold);

	let style: FontStyle = "regular";

	const originalFont = doc.font.bind(doc);
	doc.font = ((src: string, size?: number) => {
		const next = styleFromFontName(src);
		if (next) {
			style = next;
		}
		return size === undefined ? originalFont(src) : originalFont(src, size);
	}) as typeof doc.font;

	const originalWidthOfString = doc.widthOfString.bind(doc);
	doc.widthOfString = ((text: string, options?: TextOptions) => {
		const runs = splitScriptRuns(String(text ?? ""));
		if (runs.length <= 1) {
			const script = runs[0]?.script ?? "latn";
			originalFont(resolveFont(style, script));
			return originalWidthOfString(text, options);
		}
		let width = 0;
		for (const run of runs) {
			originalFont(resolveFont(style, run.script));
			width += originalWidthOfString(run.text, options);
		}
		return width;
	}) as typeof doc.widthOfString;

	const originalHeightOfString = doc.heightOfString.bind(doc);
	doc.heightOfString = ((text: string, options?: TextOptions) => {
		const value = String(text ?? "");
		const runs = splitScriptRuns(value);
		const script = runs.some((run) => run.script === "deva")
			? "deva"
			: "latn";
		originalFont(resolveFont(style, script));
		return originalHeightOfString(value, options);
	}) as typeof doc.heightOfString;

	const originalText = doc.text.bind(doc) as (
		text: string,
		x?: number | TextOptions,
		y?: number | TextOptions,
		options?: TextOptions,
	) => Doc;

	doc.text = ((
		text: string,
		x?: number | TextOptions,
		y?: number | TextOptions,
		options?: TextOptions,
	) => {
		let posX: number | undefined;
		let posY: number | undefined;
		let opts: TextOptions | undefined;

		if (typeof x === "object") {
			opts = x;
		} else {
			posX = x;
			if (typeof y === "object") {
				opts = y;
			} else {
				posY = y;
				opts = options;
			}
		}

		const value = String(text ?? "");
		const runs = splitScriptRuns(value);

		const write = (
			content: string,
			runOpts: TextOptions | undefined,
			withPosition: boolean,
		) => {
			if (!withPosition || posX === undefined) {
				return originalText(content, runOpts);
			}
			if (posY === undefined) {
				return originalText(content, posX, runOpts);
			}
			return originalText(content, posX, posY, runOpts);
		};

		if (runs.length <= 1) {
			const script = runs[0]?.script ?? "latn";
			originalFont(resolveFont(style, script));
			return write(value, opts, true);
		}

		for (let i = 0; i < runs.length; i++) {
			const run = runs[i];
			const isLast = i === runs.length - 1;
			originalFont(resolveFont(style, run.script));
			const runOpts: TextOptions = {
				...opts,
				continued: isLast ? opts?.continued : true,
			};
			write(run.text, runOpts, i === 0);
		}
		return doc;
	}) as typeof doc.text;

	// Default body font
	originalFont(REGISTERED.regular);
}
