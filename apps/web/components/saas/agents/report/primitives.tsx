"use client";

import { cn } from "@repo/ui/utils";
import type { BlockTone, ReportResult } from "@repo/utils";
import type { ReactNode } from "react";

const TONE_PILL: Record<BlockTone, string> = {
	good: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
	warn: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
	bad: "bg-destructive/10 text-destructive",
	neutral: "bg-muted text-muted-foreground",
};

export function resultTone(result: ReportResult): BlockTone {
	return result === "Clear" ? "good" : result === "Negative" ? "bad" : "warn";
}

export function statusTone(status: string): BlockTone {
	if (/pass|complete|clear/i.test(status)) {
		return "good";
	}
	return /review|fail|negative/i.test(status)
		? "bad"
		: /watch/i.test(status)
			? "warn"
			: "neutral";
}

export function Pill({
	tone,
	children,
}: {
	tone: BlockTone;
	children: string;
}) {
	return (
		<span
			className={cn(
				"inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
				TONE_PILL[tone],
			)}
		>
			{children}
		</span>
	);
}

/** One section of the report sheet. */
export function ReportSection({
	title,
	tag,
	children,
}: {
	title: string;
	tag?: ReactNode;
	children: ReactNode;
}) {
	return (
		<section className="space-y-4 px-5 py-6 md:px-8">
			<div className="flex items-center justify-between gap-3">
				<h3 className="text-base font-bold">{title}</h3>
				{tag}
			</div>
			{children}
		</section>
	);
}

export function SubSection({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="space-y-2">
			<h4 className="text-sm font-semibold">{title}</h4>
			{children}
		</div>
	);
}

export function Facts({
	items,
}: {
	items: Array<{ label: string; value: ReactNode }>;
}) {
	return (
		<dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
			{items.map((item) => (
				<div key={item.label} className="space-y-0.5">
					<dt className="text-muted-foreground">{item.label}</dt>
					<dd className="font-medium break-words">{item.value}</dd>
				</div>
			))}
		</dl>
	);
}

export function ReportTable({
	headers,
	rows,
}: {
	headers: string[];
	rows: ReactNode[][];
}) {
	return (
		<div className="overflow-x-auto">
			<table className="w-full text-sm">
				<thead className="text-left text-muted-foreground">
					<tr className="border-b">
						{headers.map((header) => (
							<th
								key={header}
								className="py-2 pr-4 font-medium last:pr-0"
							>
								{header}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, rowIndex) => (
						<tr
							key={rowIndex}
							className="border-b align-top last:border-0"
						>
							{row.map((cell, cellIndex) => (
								<td
									key={cellIndex}
									className="py-2.5 pr-4 break-words whitespace-pre-wrap last:pr-0"
								>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
