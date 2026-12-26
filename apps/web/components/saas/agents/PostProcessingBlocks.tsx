"use client";

import { cn } from "@repo/ui/utils";
import type { Block, BlockTone, LeafBlock } from "@repo/utils";
import type { ReactNode } from "react";

/**
 * Web renderer for post-processing section output. Mirrors the PDF block
 * renderer in packages/post-processing (report-pdf.ts); both draw the same block schema.
 */

const TONE_PILL: Record<BlockTone, string> = {
	good: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
	warn: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
	bad: "bg-destructive/15 text-destructive",
	neutral: "bg-muted text-muted-foreground",
};

const TONE_CALLOUT: Record<BlockTone, string> = {
	good: "border-emerald-500/60 bg-emerald-500/10",
	warn: "border-amber-500/60 bg-amber-500/10",
	bad: "border-destructive/60 bg-destructive/10",
	neutral: "border-primary/60 bg-primary/5",
};

const TONE_TEXT: Record<BlockTone, string> = {
	good: "text-emerald-700 dark:text-emerald-300",
	warn: "text-amber-700 dark:text-amber-300",
	bad: "text-destructive",
	neutral: "text-foreground",
};

function TonePill({ text, tone }: { text: string; tone: BlockTone }) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
				TONE_PILL[tone],
			)}
		>
			{text}
		</span>
	);
}

type RenderImage = (fileId: string) => ReactNode;

function LeafBlockView({
	block,
	renderImage,
}: {
	block: LeafBlock;
	renderImage: RenderImage;
}) {
	switch (block.type) {
		case "heading":
			return block.level === 1 ? (
				<h4 className="text-sm font-bold">{block.text}</h4>
			) : block.level === 3 ? (
				<h6 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
					{block.text}
				</h6>
			) : (
				<h5 className="text-sm font-semibold">{block.text}</h5>
			);
		case "paragraph":
			return (
				<p className="text-sm break-words whitespace-pre-wrap">
					{block.text}
				</p>
			);
		case "callout":
			return (
				<div
					className={cn(
						"rounded-lg border-l-2 px-3 py-2 text-sm break-words whitespace-pre-wrap",
						TONE_CALLOUT[block.tone ?? "neutral"],
					)}
				>
					{block.text}
				</div>
			);
		case "badge":
			return (
				<div>
					<TonePill
						text={block.text}
						tone={block.tone ?? "neutral"}
					/>
				</div>
			);
		case "key_value":
			return (
				<div
					className={cn(
						"grid gap-2",
						block.two_column && "sm:grid-cols-2",
					)}
				>
					{block.pairs.map((pair, index) => (
						<div
							key={index}
							className="rounded-xl border border-border/70 px-3 py-2 text-sm shadow-xs"
						>
							<div className="text-xs text-muted-foreground">
								{pair.label}
							</div>
							{pair.tone && pair.value.length <= 36 ? (
								<div className="mt-0.5">
									<TonePill
										text={pair.value}
										tone={pair.tone}
									/>
								</div>
							) : (
								<div className="font-medium break-words whitespace-pre-wrap">
									{pair.value}
								</div>
							)}
						</div>
					))}
				</div>
			);
		case "table":
			return (
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full text-left text-sm">
						{block.headers.some(Boolean) ? (
							<thead className="bg-muted/50 text-xs uppercase tracking-[0.06em] text-muted-foreground">
								<tr>
									{block.headers.map((header, index) => (
										<th
											key={index}
											className="px-3 py-2 font-medium"
										>
											{header}
										</th>
									))}
								</tr>
							</thead>
						) : null}
						<tbody className="divide-y">
							{block.rows.length === 0 ? (
								<tr>
									<td
										colSpan={block.headers.length}
										className="px-3 py-2 text-muted-foreground"
									>
										No rows
									</td>
								</tr>
							) : (
								block.rows.map((row, rowIndex) => (
									<tr key={rowIndex}>
										{row.map((cell, cellIndex) => (
											<td
												key={cellIndex}
												className="px-3 py-2 align-top break-words whitespace-pre-wrap"
											>
												{cell || "—"}
											</td>
										))}
									</tr>
								))
							)}
						</tbody>
					</table>
				</div>
			);
		case "list": {
			const ListTag = block.ordered ? "ol" : "ul";
			return (
				<ListTag
					className={cn(
						"space-y-1 pl-5 text-sm",
						block.ordered ? "list-decimal" : "list-disc",
					)}
				>
					{block.items.map((item, index) => (
						<li key={index} className="break-words">
							{item}
						</li>
					))}
				</ListTag>
			);
		}
		case "stats":
			return (
				<div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
					{block.stats.map((stat, index) => (
						<div
							key={index}
							className="rounded-xl border border-border/70 bg-muted/30 px-3 py-2 shadow-xs"
						>
							<div className="truncate text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
								{stat.label}
							</div>
							<div
								className={cn(
									"truncate text-base font-bold",
									TONE_TEXT[stat.tone ?? "neutral"],
								)}
							>
								{stat.value}
							</div>
						</div>
					))}
				</div>
			);
		case "image": {
			const image = block.fileId ? renderImage(block.fileId) : null;
			return (
				<div className="max-w-sm space-y-1.5">
					{block.caption ? (
						<p className="text-xs text-muted-foreground">
							{block.caption}
						</p>
					) : null}
					{image ?? (
						<p className="text-xs text-muted-foreground italic">
							Image not available ({block.ref})
						</p>
					)}
				</div>
			);
		}
		case "divider":
			return <hr className="border-border/70" />;
	}
}

export function PostProcessingBlocks({
	blocks,
	renderImage,
}: {
	blocks: Block[];
	/** Render a session file by id, or return null when it is not available. */
	renderImage: RenderImage;
}) {
	return (
		<div className="space-y-3">
			{blocks.map((block, index) =>
				block.type === "columns" ? (
					<div
						key={index}
						className={cn(
							"grid gap-4",
							block.columns.length >= 3
								? "md:grid-cols-3"
								: "md:grid-cols-2",
						)}
					>
						{block.columns.map((column, columnIndex) => (
							<div
								key={columnIndex}
								className="min-w-0 space-y-3"
							>
								{column.map((child, childIndex) => (
									<LeafBlockView
										key={childIndex}
										block={child}
										renderImage={renderImage}
									/>
								))}
							</div>
						))}
					</div>
				) : (
					<LeafBlockView
						key={index}
						block={block}
						renderImage={renderImage}
					/>
				),
			)}
		</div>
	);
}
