/**
 * UI block schema for post-processing section output. The model returns a
 * list of blocks; the same list drives the PDF report and the session page.
 */

export type BlockTone = "good" | "warn" | "bad" | "neutral";

export type KeyValuePair = { label: string; value: string; tone?: BlockTone };

export type StatItem = { label: string; value: string; tone?: BlockTone };

export type LeafBlock =
	| { type: "heading"; text: string; level?: 1 | 2 | 3 }
	| { type: "paragraph"; text: string }
	| { type: "callout"; text: string; tone?: BlockTone }
	| { type: "badge"; text: string; tone?: BlockTone }
	| { type: "key_value"; pairs: KeyValuePair[]; two_column?: boolean }
	| { type: "table"; headers: string[]; rows: string[][] }
	| { type: "list"; items: string[]; ordered?: boolean }
	| { type: "stats"; stats: StatItem[] }
	| {
			type: "image";
			/** Name of an image variable, e.g. "face_image". */
			ref: string;
			caption?: string;
			/** Session file id, filled in by the server. */
			fileId?: string;
	  }
	| { type: "divider" };

export type ColumnsBlock = { type: "columns"; columns: LeafBlock[][] };

export type Block = LeafBlock | ColumnsBlock;

export const BLOCK_LIMITS = {
	blocks: 40,
	text: 4000,
	shortText: 300,
	pairs: 60,
	tableColumns: 8,
	tableRows: 100,
	listItems: 60,
	stats: 6,
	layoutColumns: 3,
	blocksPerColumn: 12,
} as const;

const LEAF_TYPES = [
	"heading",
	"paragraph",
	"callout",
	"badge",
	"key_value",
	"table",
	"list",
	"stats",
	"image",
	"divider",
] as const;

function asRecord(value: unknown): Record<string, unknown> | null {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: null;
}

function toText(value: unknown, max: number): string {
	let text = "";
	if (typeof value === "string") {
		text = value;
	} else if (typeof value === "number" && Number.isFinite(value)) {
		text = String(value);
	} else if (typeof value === "boolean") {
		text = value ? "Yes" : "No";
	} else if (Array.isArray(value)) {
		text = value
			.map((item) => toText(item, max))
			.filter(Boolean)
			.join(", ");
	} else if (value && typeof value === "object") {
		text = JSON.stringify(value);
	}
	text = text.trim();
	return text.length > max ? `${text.slice(0, max)}…` : text;
}

function toTone(value: unknown): BlockTone | undefined {
	return value === "good" ||
		value === "warn" ||
		value === "bad" ||
		value === "neutral"
		? value
		: undefined;
}

function withTone<T extends object>(base: T, tone: BlockTone | undefined) {
	return tone ? { ...base, tone } : base;
}

function toLabelledItems(value: unknown, max: number) {
	if (!Array.isArray(value)) {
		return [];
	}
	const items: KeyValuePair[] = [];
	for (const raw of value) {
		const record = asRecord(raw);
		if (!record) {
			continue;
		}
		const label = toText(record.label, BLOCK_LIMITS.shortText);
		const itemValue = toText(record.value, BLOCK_LIMITS.text);
		if (!label && !itemValue) {
			continue;
		}
		// "neutral" on a value is the same as no tone; keeping it would render
		// every plain value as a grey pill.
		const tone = toTone(record.tone);
		items.push(
			withTone(
				{ label: label || "—", value: itemValue || "—" },
				tone === "neutral" ? undefined : tone,
			),
		);
		if (items.length >= max) {
			break;
		}
	}
	return items;
}

export type NormalizeBlocksOptions = {
	/**
	 * Image variables available to this section, mapped to their session file
	 * id. When provided, image blocks with any other `ref` are dropped and
	 * `fileId` is filled in.
	 */
	imageRefs?: ReadonlyMap<string, string | undefined>;
};

function normalizeLeaf(
	raw: unknown,
	options: NormalizeBlocksOptions,
): LeafBlock | null {
	const record = asRecord(raw);
	if (!record) {
		return null;
	}
	switch (record.type) {
		case "heading": {
			const text = toText(record.text, BLOCK_LIMITS.shortText);
			if (!text) {
				return null;
			}
			const level =
				record.level === 1 || record.level === 2 || record.level === 3
					? record.level
					: undefined;
			return level
				? { type: "heading", text, level }
				: { type: "heading", text };
		}
		case "paragraph": {
			const text = toText(record.text, BLOCK_LIMITS.text);
			return text ? { type: "paragraph", text } : null;
		}
		case "callout": {
			const text = toText(record.text, BLOCK_LIMITS.text);
			return text
				? withTone(
						{ type: "callout" as const, text },
						toTone(record.tone),
					)
				: null;
		}
		case "badge": {
			const text = toText(record.text, 80);
			return text
				? withTone(
						{ type: "badge" as const, text },
						toTone(record.tone),
					)
				: null;
		}
		case "key_value": {
			const pairs = toLabelledItems(record.pairs, BLOCK_LIMITS.pairs);
			if (pairs.length === 0) {
				return null;
			}
			return record.two_column === true
				? { type: "key_value", pairs, two_column: true }
				: { type: "key_value", pairs };
		}
		case "table": {
			const headers = Array.isArray(record.headers)
				? record.headers
						.slice(0, BLOCK_LIMITS.tableColumns)
						.map((header) => toText(header, BLOCK_LIMITS.shortText))
				: [];
			const rawRows = Array.isArray(record.rows) ? record.rows : [];
			const width =
				headers.length ||
				Math.min(
					BLOCK_LIMITS.tableColumns,
					Math.max(
						0,
						...rawRows.map((row) =>
							Array.isArray(row) ? row.length : 0,
						),
					),
				);
			if (width === 0) {
				return null;
			}
			const rows: string[][] = [];
			for (const rawRow of rawRows) {
				if (!Array.isArray(rawRow)) {
					continue;
				}
				const row = Array.from({ length: width }, (_, index) =>
					toText(rawRow[index], BLOCK_LIMITS.text),
				);
				if (row.some(Boolean)) {
					rows.push(row);
				}
				if (rows.length >= BLOCK_LIMITS.tableRows) {
					break;
				}
			}
			if (rows.length === 0 && headers.length === 0) {
				return null;
			}
			return {
				type: "table",
				headers:
					headers.length > 0
						? headers
						: Array.from({ length: width }, () => ""),
				rows,
			};
		}
		case "list": {
			const items = Array.isArray(record.items)
				? record.items
						.map((item) => toText(item, BLOCK_LIMITS.text))
						.filter(Boolean)
						.slice(0, BLOCK_LIMITS.listItems)
				: [];
			if (items.length === 0) {
				return null;
			}
			return record.ordered === true
				? { type: "list", items, ordered: true }
				: { type: "list", items };
		}
		case "stats": {
			const stats = toLabelledItems(record.stats, BLOCK_LIMITS.stats);
			return stats.length > 0 ? { type: "stats", stats } : null;
		}
		case "image": {
			const ref = toText(record.ref, 80).replace(/^\{\{|\}\}$/g, "");
			if (!ref) {
				return null;
			}
			const caption = toText(record.caption, BLOCK_LIMITS.shortText);
			const block: Extract<LeafBlock, { type: "image" }> = {
				type: "image",
				ref,
			};
			if (caption) {
				block.caption = caption;
			}
			if (options.imageRefs) {
				if (!options.imageRefs.has(ref)) {
					return null;
				}
				const fileId = options.imageRefs.get(ref);
				if (fileId) {
					block.fileId = fileId;
				}
			} else if (typeof record.fileId === "string" && record.fileId) {
				block.fileId = record.fileId;
			}
			return block;
		}
		case "divider":
			return { type: "divider" };
		default:
			return null;
	}
}

/**
 * Defensive parser for model output (or stored results). Accepts
 * `{ blocks: [...] }` or a bare array. Unknown and malformed blocks are
 * dropped; sizes are clamped to BLOCK_LIMITS.
 */
export function normalizeBlocks(
	raw: unknown,
	options: NormalizeBlocksOptions = {},
): Block[] {
	const list = Array.isArray(raw)
		? raw
		: Array.isArray(asRecord(raw)?.blocks)
			? (asRecord(raw)?.blocks as unknown[])
			: [];
	const blocks: Block[] = [];
	for (const item of list) {
		if (blocks.length >= BLOCK_LIMITS.blocks) {
			break;
		}
		const record = asRecord(item);
		if (record?.type === "columns") {
			const rawColumns = Array.isArray(record.columns)
				? record.columns
				: [];
			const columns: LeafBlock[][] = [];
			for (const rawColumn of rawColumns) {
				if (!Array.isArray(rawColumn)) {
					continue;
				}
				const column = rawColumn
					.map((child) => normalizeLeaf(child, options))
					.filter((child): child is LeafBlock => child !== null)
					.slice(0, BLOCK_LIMITS.blocksPerColumn);
				if (column.length > 0) {
					columns.push(column);
				}
				if (columns.length >= BLOCK_LIMITS.layoutColumns) {
					break;
				}
			}
			if (columns.length === 1 && columns[0]) {
				// A single column is just a sequence of blocks.
				blocks.push(...columns[0]);
			} else if (columns.length > 1) {
				blocks.push({ type: "columns", columns });
			}
			continue;
		}
		const leaf = normalizeLeaf(item, options);
		if (leaf) {
			blocks.push(leaf);
		}
	}
	return blocks.slice(0, BLOCK_LIMITS.blocks);
}

const TONE_SCHEMA = {
	type: "string",
	enum: ["good", "warn", "bad", "neutral"],
} as const;

const LABELLED_ITEMS_SCHEMA = {
	type: "array",
	items: {
		type: "object",
		properties: {
			label: { type: "string" },
			value: { type: "string" },
			tone: TONE_SCHEMA,
		},
		required: ["label", "value"],
	},
} as const;

const LEAF_PROPERTIES = {
	text: { type: "string" },
	level: { type: "integer" },
	tone: TONE_SCHEMA,
	pairs: LABELLED_ITEMS_SCHEMA,
	two_column: { type: "boolean" },
	headers: { type: "array", items: { type: "string" } },
	rows: {
		type: "array",
		items: { type: "array", items: { type: "string" } },
	},
	items: { type: "array", items: { type: "string" } },
	ordered: { type: "boolean" },
	stats: LABELLED_ITEMS_SCHEMA,
	ref: { type: "string" },
	caption: { type: "string" },
} as const;

const LEAF_SCHEMA = {
	type: "object",
	properties: {
		type: { type: "string", enum: [...LEAF_TYPES] },
		...LEAF_PROPERTIES,
	},
	required: ["type"],
} as const;

/**
 * JSON Schema for the model response. Deliberately flat (one object shape with
 * a `type` discriminator and optional fields) and non-recursive so it stays
 * within what structured-output modes accept.
 */
export const BLOCKS_RESPONSE_SCHEMA = {
	type: "object",
	properties: {
		blocks: {
			type: "array",
			items: {
				type: "object",
				properties: {
					type: {
						type: "string",
						enum: [...LEAF_TYPES, "columns"],
					},
					...LEAF_PROPERTIES,
					columns: {
						type: "array",
						items: { type: "array", items: LEAF_SCHEMA },
					},
				},
				required: ["type"],
			},
		},
	},
	required: ["blocks"],
} as const;

export type BlockTypeDoc = { type: Block["type"]; summary: string };

/** Short reference shown in the configure UI. */
export const BLOCK_TYPE_DOCS: readonly BlockTypeDoc[] = [
	{ type: "heading", summary: "Sub-heading inside the section" },
	{ type: "paragraph", summary: "Free text" },
	{ type: "callout", summary: "Highlighted summary or warning" },
	{ type: "badge", summary: "Status pill such as PASS / FAIL" },
	{ type: "key_value", summary: "Label / value rows" },
	{ type: "table", summary: "Table with column headers" },
	{ type: "list", summary: "Bulleted or numbered list" },
	{ type: "stats", summary: "Row of headline figures" },
	{ type: "image", summary: "Embed an image variable" },
	{ type: "columns", summary: "Blocks side by side" },
	{ type: "divider", summary: "Horizontal rule" },
];

/** Output-format instructions appended to every section prompt. */
export const BLOCKS_PROMPT_GUIDE = `Output format (this overrides any other output format mentioned above):
Return JSON only, shaped as {"blocks": Block[]}. The blocks are rendered in order into a PDF report and a web page. Available blocks:
- {"type":"heading","text":string,"level":1|2|3} — sub-heading. Do not repeat the section title.
- {"type":"paragraph","text":string} — free text.
- {"type":"callout","text":string,"tone":Tone} — highlighted summary or warning.
- {"type":"badge","text":string,"tone":Tone} — short status pill, e.g. "PASS".
- {"type":"key_value","pairs":[{"label":string,"value":string,"tone":Tone?}],"two_column":boolean?} — label/value rows.
- {"type":"table","headers":string[],"rows":string[][]} — every row has one cell per header.
- {"type":"list","items":string[],"ordered":boolean?} — bullet or numbered list.
- {"type":"stats","stats":[{"label":string,"value":string,"tone":Tone?}]} — up to 6 headline figures.
- {"type":"image","ref":string,"caption":string?} — embed an attached image; "ref" must be one of the image variable names listed under "Images you may embed".
- {"type":"columns","columns":Block[][]} — 2 or 3 columns of the blocks above, side by side (no nested columns).
- {"type":"divider"}
Tone is one of "good" | "warn" | "bad" | "neutral".
Rules:
- All values are plain strings (format numbers, percentages and dates as text). No markdown, no HTML.
- Use only the block types above and only the fields shown.
- Prefer key_value and table for structured facts, and keep paragraphs short.
- Write for an underwriter: name the observed facts, times and identifiers. Do not mention models, vendors or that the analysis was generated.
- If an input is marked "not available", do not invent findings from it. Keep the section focused on the evidence that is present.`;
